from collections.abc import Callable
from typing import Any

import pytest
from httpx import AsyncClient
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.models import AdvisorMessage, Exercise, ExerciseInstance, Lesson
from app.services.exercises import get_validator
from app.services.exercises.numeric import correct_value
from app.services.exercises.units import format_quantity
from app.services.tutor import TutorPrompt, TutorProvider, TutorProviderError
from tests.helpers import FakeTutorProvider, answer_for

pytestmark = pytest.mark.usefixtures("syllabus")

Json = dict[str, Any]
UseProvider = Callable[[TutorProvider | None], None]


async def _overview(client: AsyncClient, headers: dict[str, str]) -> Json:
    response = await client.get("/advisor", headers=headers)
    assert response.status_code == 200, response.text
    data: Json = response.json()
    return data


async def _send(client: AsyncClient, headers: dict[str, str], message: str) -> Json:
    response = await client.post("/advisor/messages", json={"message": message}, headers=headers)
    assert response.status_code == 200, response.text
    data: Json = response.json()
    return data


async def _finish_lesson(
    client: AsyncClient, db: AsyncSession, headers: dict[str, str], slug: str, *, mistakes: int
) -> None:
    """Termina la lección equivocándose en los primeros `mistakes` ejercicios."""
    current = (await client.post(f"/lessons/{slug}/attempts", headers=headers)).json()[
        "current_exercise"
    ]
    errors_left = mistakes
    while current is not None:
        correct = errors_left == 0
        errors_left = max(0, errors_left - 1)
        answer = await answer_for(db, current["instance_id"], correct=correct)
        result = await client.post(
            f"/exercise-instances/{current['instance_id']}/check",
            json={"answer": answer},
            headers=headers,
        )
        assert result.status_code == 200, result.text
        current = result.json()["next_exercise"]


async def _pending(
    client: AsyncClient, db: AsyncSession, headers: dict[str, str], slug: str, exercise_type: str
) -> ExerciseInstance:
    """Avanza la lección hasta su primer ejercicio del tipo dado y lo deja sin responder."""
    current = (await client.post(f"/lessons/{slug}/attempts", headers=headers)).json()[
        "current_exercise"
    ]
    while current["exercise"]["type"] != exercise_type:
        answer = await answer_for(db, current["instance_id"], correct=True)
        result = await client.post(
            f"/exercise-instances/{current['instance_id']}/check",
            json={"answer": answer},
            headers=headers,
        )
        current = result.json()["next_exercise"]
    instance = await db.scalar(
        select(ExerciseInstance).where(ExerciseInstance.id == current["instance_id"])
    )
    assert instance is not None
    return instance


async def test_the_overview_knows_the_progress_without_a_provider(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    use_tutor_provider(None)

    fresh = await _overview(client, auth_headers)
    await _finish_lesson(client, db, auth_headers, "ohm-01", mistakes=3)
    after = await _overview(client, auth_headers)

    assert fresh["available"] is False
    assert fresh["lessons_completed"] == 0
    assert fresh["accuracy"] is None
    assert fresh["next_lesson"]["slug"] == "ohm-01"
    assert fresh["messages"] == []
    assert after["lessons_completed"] == 1
    assert after["lessons_total"] == fresh["lessons_total"] > 1
    assert after["accuracy"] is not None and after["accuracy"] < 100
    assert after["next_lesson"]["slug"] != "ohm-01"
    assert [topic["slug"] for topic in after["focus"]] == ["ohm-01"]
    assert after["xp_total"] > 0


async def test_without_a_provider_the_chat_is_unavailable(
    client: AsyncClient, auth_headers: dict[str, str], use_tutor_provider: UseProvider
) -> None:
    use_tutor_provider(None)

    response = await client.post(
        "/advisor/messages", json={"message": "hola"}, headers=auth_headers
    )

    assert response.status_code == 503
    assert response.json()["code"] == "advisor_unavailable"


async def test_the_advisor_answers_with_the_student_progress_and_the_syllabus(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    provider = FakeTutorProvider(lambda _: "¡Hola! Repasemos la **Ley de Ohm**.")
    use_tutor_provider(provider)
    await _finish_lesson(client, db, auth_headers, "ohm-01", mistakes=3)

    first = await _send(client, auth_headers, "¿qué repaso hoy?")
    await _send(client, auth_headers, "¿y después?")
    overview = await _overview(client, auth_headers)

    assert first["advisor"]["content"] == "¡Hola! Repasemos la **Ley de Ohm**."
    assert first["advisor"]["source"] == "llm"
    assert first["remaining_requests"] == get_settings().advisor_requests_per_hour - 1
    prompt = provider.prompts[-1]
    lesson = await db.scalar(select(Lesson).where(Lesson.slug == "ohm-01"))
    assert lesson is not None
    assert "Alumna" in prompt.system  # el nombre del alumno
    assert f"Se equivoca más en: {lesson.title}" in prompt.system
    assert [(m.role, m.content) for m in prompt.messages] == [
        ("user", "¿qué repaso hoy?"),
        ("assistant", "¡Hola! Repasemos la **Ley de Ohm**."),
        ("user", "¿y después?"),
    ]
    assert [(m["role"], m["source"]) for m in overview["messages"]] == [
        ("student", None),
        ("advisor", "llm"),
        ("student", None),
        ("advisor", "llm"),
    ]
    assert overview["available"] is True


async def test_the_prompt_never_carries_exercise_solutions_or_explanations(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    provider = FakeTutorProvider(lambda _: "Vamos paso a paso.")
    use_tutor_provider(provider)
    await _finish_lesson(client, db, auth_headers, "ohm-01", mistakes=2)

    await _send(client, auth_headers, "explícame lo que sigue")

    text = provider.prompts[-1].full_text()
    exercises = list(await db.scalars(select(Exercise)))
    for exercise in exercises:
        assert exercise.explanation.strip() not in text
        assert exercise.prompt.strip() not in text


async def test_a_reply_with_the_solution_of_a_pending_exercise_is_blocked(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    instance = await _pending(client, db, auth_headers, "ohm-01", "numeric")
    exercise = await db.get(Exercise, instance.exercise_id)
    assert exercise is not None
    spec = get_validator(exercise.type).parse_spec(exercise.spec)
    result = format_quantity(correct_value(spec, instance.state), spec.unit)
    use_tutor_provider(FakeTutorProvider(lambda _: f"Te sale {result}, fácil."))

    exchange = await _send(client, auth_headers, "resuélveme el ejercicio")

    assert exchange["advisor"] == {**exchange["advisor"], "content": "", "source": "blocked"}
    stored = list(await db.scalars(select(AdvisorMessage.content)))
    assert all(result not in content for content in stored)


async def test_the_advisor_can_name_the_concept_of_a_pending_blank(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    instance = await _pending(client, db, auth_headers, "ohm-01", "fill_pattern")
    exercise = await db.get(Exercise, instance.exercise_id)
    assert exercise is not None
    word = exercise.spec["respuestas_aceptadas"][0]
    reply = f"Los elementos **{word}** entregan energía; los pasivos la absorben."
    use_tutor_provider(FakeTutorProvider(lambda _: reply))

    exchange = await _send(client, auth_headers, "¿qué es un elemento activo?")

    assert exchange["advisor"]["source"] == "llm"
    assert exchange["advisor"]["content"] == reply


async def test_the_advisor_has_an_hourly_limit(
    client: AsyncClient,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(get_settings(), "advisor_requests_per_hour", 2)
    use_tutor_provider(FakeTutorProvider(lambda _: "Claro."))

    await _send(client, auth_headers, "uno")
    last = await _send(client, auth_headers, "dos")
    blocked = await client.post("/advisor/messages", json={"message": "tres"}, headers=auth_headers)

    assert last["remaining_requests"] == 0
    assert blocked.status_code == 429
    assert blocked.json()["code"] == "advisor_rate_limited"


async def test_a_provider_failure_saves_nothing(
    client: AsyncClient,
    db: AsyncSession,
    auth_headers: dict[str, str],
    use_tutor_provider: UseProvider,
) -> None:
    def fail(_: TutorPrompt) -> str:
        raise TutorProviderError("sin red")

    use_tutor_provider(FakeTutorProvider(fail))

    response = await client.post(
        "/advisor/messages", json={"message": "hola"}, headers=auth_headers
    )

    assert response.status_code == 503
    assert response.json()["code"] == "advisor_failed"
    assert list(await db.scalars(select(AdvisorMessage))) == []


async def test_clearing_the_conversation(
    client: AsyncClient, auth_headers: dict[str, str], use_tutor_provider: UseProvider
) -> None:
    use_tutor_provider(FakeTutorProvider(lambda _: "Claro."))
    await _send(client, auth_headers, "hola")

    response = await client.delete("/advisor/messages", headers=auth_headers)

    assert response.status_code == 200
    assert response.json()["messages"] == []
    # El límite por hora no se reinicia al vaciar.
    assert response.json()["remaining_requests"] == get_settings().advisor_requests_per_hour - 1


async def test_the_advisor_needs_a_session(client: AsyncClient) -> None:
    response = await client.get("/advisor")

    assert response.status_code == 401
