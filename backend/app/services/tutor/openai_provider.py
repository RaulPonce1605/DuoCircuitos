"""Adaptador de OpenAI (GPT) para el tutor y el asesor. Es el ÚNICO archivo que usa ese SDK."""

from typing import Any, Literal

import openai
from openai.types.chat import (
    ChatCompletionAssistantMessageParam,
    ChatCompletionMessageParam,
    ChatCompletionSystemMessageParam,
    ChatCompletionUserMessageParam,
)

from app.services.tutor.provider import PromptMessage, TutorPrompt, TutorProviderError

# Las respuestas son cortas, pero los modelos de razonamiento gastan tokens pensando antes.
_MAX_TOKENS = 4096

Effort = Literal["low", "medium", "high"]


class OpenAITutorProvider:
    def __init__(
        self,
        *,
        model: str,
        api_key: str,
        effort: Effort | None,
        timeout_seconds: float,
    ) -> None:
        self._client = openai.AsyncOpenAI(api_key=api_key, timeout=timeout_seconds, max_retries=1)
        self._model = model
        self._effort = effort

    async def complete(self, prompt: TutorPrompt) -> str:
        messages: list[ChatCompletionMessageParam] = [
            ChatCompletionSystemMessageParam(role="system", content=prompt.system),
            *(_message_param(message) for message in prompt.messages),
        ]
        try:
            response = await self._create(messages, effort=self._effort)
        except openai.BadRequestError as exc:
            # Los modelos sin razonamiento rechazan `reasoning_effort`: se reintenta sin él.
            if self._effort is None or "reasoning" not in str(exc).lower():
                raise TutorProviderError(f"el proveedor respondió {exc.status_code}") from exc
            try:
                response = await self._create(messages, effort=None)
            except openai.APIError as retry_exc:
                raise TutorProviderError("el proveedor no respondió") from retry_exc
        except openai.APIConnectionError as exc:
            raise TutorProviderError("sin conexión con el proveedor") from exc
        except openai.APIStatusError as exc:
            raise TutorProviderError(f"el proveedor respondió {exc.status_code}") from exc

        if not response.choices:
            raise TutorProviderError("respuesta vacía")
        choice = response.choices[0]
        if choice.message.refusal or choice.finish_reason == "content_filter":
            raise TutorProviderError("el modelo rechazó la petición")
        text = choice.message.content or ""
        if not text.strip():
            raise TutorProviderError("respuesta vacía")
        return text

    async def _create(
        self, messages: list[ChatCompletionMessageParam], *, effort: Effort | None
    ) -> Any:
        options: dict[str, Any] = {}
        if effort:
            options["reasoning_effort"] = effort
        return await self._client.chat.completions.create(
            model=self._model,
            messages=messages,
            max_completion_tokens=_MAX_TOKENS,
            **options,
        )


def _message_param(message: PromptMessage) -> ChatCompletionMessageParam:
    if message.role == "user":
        return ChatCompletionUserMessageParam(role="user", content=message.content)
    return ChatCompletionAssistantMessageParam(role="assistant", content=message.content)
