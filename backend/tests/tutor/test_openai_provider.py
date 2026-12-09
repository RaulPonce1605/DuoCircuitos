"""Adaptador de OpenAI con un cliente falso: nunca llama a la API real (backend/CLAUDE.md 3.9)."""

from types import SimpleNamespace
from typing import Any

import httpx2
import openai
import pytest

from app.core.config import get_settings
from app.services.tutor import TutorPrompt, TutorProviderError
from app.services.tutor.openai_provider import OpenAITutorProvider
from app.services.tutor.provider import PromptMessage, get_tutor_provider

# El fixture `_no_real_llm` reemplaza `complete` en cada prueba; aquí se usa el original, pero
# siempre con el cliente falso de abajo.
REAL_COMPLETE = OpenAITutorProvider.complete

PROMPT = TutorPrompt(
    system="reglas y temario",
    messages=(
        PromptMessage(role="user", content="¿qué es la corriente?"),
        PromptMessage(role="assistant", content="Es carga por segundo."),
        PromptMessage(role="user", content="¿y el voltaje?"),
    ),
)

_REQUEST = httpx2.Request("POST", "https://api.openai.invalid/v1/chat/completions")


def _completion(
    content: str | None, *, refusal: str | None = None, finish_reason: str = "stop"
) -> SimpleNamespace:
    message = SimpleNamespace(content=content, refusal=refusal)
    return SimpleNamespace(choices=[SimpleNamespace(message=message, finish_reason=finish_reason)])


class FakeCompletions:
    def __init__(self, *outcomes: Any) -> None:
        self._outcomes = list(outcomes)
        self.calls: list[dict[str, Any]] = []

    async def create(self, **kwargs: Any) -> Any:
        self.calls.append(kwargs)
        outcome = self._outcomes.pop(0)
        if isinstance(outcome, Exception):
            raise outcome
        return outcome


def _provider(*outcomes: Any, effort: Any = "low") -> tuple[OpenAITutorProvider, FakeCompletions]:
    provider = OpenAITutorProvider(
        model="modelo-de-prueba", api_key="llave-falsa", effort=effort, timeout_seconds=5
    )
    completions = FakeCompletions(*outcomes)
    provider._client = SimpleNamespace(chat=SimpleNamespace(completions=completions))  # type: ignore[assignment]
    return provider, completions


async def test_sends_the_system_prompt_first_and_the_conversation_in_order() -> None:
    provider, completions = _provider(_completion("Piensa en la presión del agua."))

    reply = await REAL_COMPLETE(provider, PROMPT)

    assert reply == "Piensa en la presión del agua."
    call = completions.calls[0]
    assert call["model"] == "modelo-de-prueba"
    assert call["reasoning_effort"] == "low"
    assert [(m["role"], m["content"]) for m in call["messages"]] == [
        ("system", "reglas y temario"),
        ("user", "¿qué es la corriente?"),
        ("assistant", "Es carga por segundo."),
        ("user", "¿y el voltaje?"),
    ]


async def test_without_effort_it_does_not_send_reasoning_effort() -> None:
    provider, completions = _provider(_completion("Hola."), effort=None)

    await REAL_COMPLETE(provider, PROMPT)

    assert "reasoning_effort" not in completions.calls[0]


async def test_a_model_without_reasoning_is_retried_without_effort() -> None:
    rejected = openai.BadRequestError(
        "Unsupported parameter: 'reasoning_effort' is not supported with this model.",
        response=httpx2.Response(400, request=_REQUEST),
        body=None,
    )
    provider, completions = _provider(rejected, _completion("Listo."))

    reply = await REAL_COMPLETE(provider, PROMPT)

    assert reply == "Listo."
    assert "reasoning_effort" in completions.calls[0]
    assert "reasoning_effort" not in completions.calls[1]


@pytest.mark.parametrize(
    "outcome",
    [
        openai.APIConnectionError(request=_REQUEST),
        openai.AuthenticationError(
            "llave inválida", response=httpx2.Response(401, request=_REQUEST), body=None
        ),
        openai.BadRequestError(
            "otro error", response=httpx2.Response(400, request=_REQUEST), body=None
        ),
        _completion(None, refusal="No puedo ayudar con eso."),
        _completion("algo", finish_reason="content_filter"),
        _completion("   "),
        SimpleNamespace(choices=[]),
    ],
    ids=[
        "sin-red",
        "llave-invalida",
        "peticion-invalida",
        "rechazo",
        "filtro",
        "vacia",
        "sin-opciones",
    ],
)
async def test_failures_become_provider_errors(outcome: Any) -> None:
    provider, _ = _provider(outcome)

    with pytest.raises(TutorProviderError):
        await REAL_COMPLETE(provider, PROMPT)


def test_the_factory_builds_the_openai_provider(monkeypatch: pytest.MonkeyPatch) -> None:
    settings = get_settings()
    monkeypatch.setattr(settings, "llm_provider", "openai")
    monkeypatch.setattr(settings, "llm_model", "modelo-de-prueba")
    monkeypatch.setattr(settings, "llm_api_key", settings.llm_api_key.__class__("llave-falsa"))
    get_tutor_provider.cache_clear()
    try:
        assert isinstance(get_tutor_provider(), OpenAITutorProvider)
    finally:
        get_tutor_provider.cache_clear()
