"""Test de nivel del onboarding (docs/diseno/onboarding.md).

Las pruebas no dependen de qué preguntas tenga el temario: arman las respuestas leyendo las
mismas preguntas que el servicio (como `tests/helpers.py` con las lecciones).
"""

from datetime import UTC, datetime
from typing import Any

import pytest
from httpx import AsyncClient
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import NodeProgress, User
from app.services import auth as auth_service
from app.services import path as path_service
from app.services import placement
from app.services.exercises import get_validator

pytestmark = pytest.mark.usefixtures("syllabus")


async def _answers(
    db: AsyncSession, user: User, level: str, correct: list[bool]
) -> list[dict[str, Any]]:
    """Respuestas a las preguntas del nivel: correcta o incorrecta según `correct`."""
    questions = await placement._questions(db, level)  # type: ignore[arg-type]
    validator = get_validator("multiple_choice")
    answers = []
    for question, ok in zip(questions, correct, strict=True):
        order = validator.generate_state(question.spec, placement._rng_for(user, question))["order"]
        right = order.index(question.spec.correct)
        answers.append(
            {"question_id": question.id, "option": right if ok else (right + 1) % len(order)}
        )
    return answers


async def _user(db: AsyncSession, session: auth_service.Session) -> User:
    user = await db.get(User, session.user.id)
    assert user is not None
    return user


async def test_new_user_has_pending_placement(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    me = await client.get("/me", headers=auth_headers)
    assert me.json()["placement_done"] is False


async def test_little_has_no_questions_and_starts_at_the_beginning(
    client: AsyncClient, auth_headers: dict[str, str], db: AsyncSession
) -> None:
    quiz = await client.get("/placement", params={"level": "little"}, headers=auth_headers)
    assert quiz.status_code == 200
    assert quiz.json() == {"level": "little", "questions": []}

    result = await client.post(
        "/placement", json={"level": "little", "answers": []}, headers=auth_headers
    )

    assert result.status_code == 200
    first_unit = (await path_service.ordered_units(db))[0]
    assert result.json() == {
        "level": "little",
        "correct": 0,
        "total": 0,
        "placed_unit": {"slug": first_unit.slug, "title": first_unit.title},
        "skipped_units": 0,
    }
    me = await client.get("/me", headers=auth_headers)
    assert me.json()["placement_done"] is True


async def test_quiz_does_not_reveal_answers(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    response = await client.get("/placement", params={"level": "lots"}, headers=auth_headers)

    assert response.status_code == 200
    questions = response.json()["questions"]
    assert 1 <= len(questions) <= 5
    assert all(q["exercise"]["type"] == "multiple_choice" for q in questions)
    assert "correct" not in response.text and "explanation" not in response.text
    assert len({q["question_id"] for q in questions}) == len(questions)


async def test_all_correct_skips_the_evaluated_units(
    client: AsyncClient,
    auth_headers: dict[str, str],
    db: AsyncSession,
    user_session: auth_service.Session,
) -> None:
    user = await _user(db, user_session)
    questions = await placement._questions(db, "lots")
    answers = await _answers(db, user, "lots", [True] * len(questions))

    result = await client.post(
        "/placement", json={"level": "lots", "answers": answers}, headers=auth_headers
    )

    assert result.status_code == 200
    data = result.json()
    assert data["correct"] == data["total"] == len(questions)
    units = await path_service.ordered_units(db)
    last_evaluated = next(i for i, u in enumerate(units) if u.id == questions[-1].unit.id)
    assert data["skipped_units"] == last_evaluated + 1
    assert data["placed_unit"]["slug"] == units[last_evaluated + 1].slug

    # El primer nodo de la unidad donde quedó está disponible; lo anterior, completado.
    path = (await client.get("/path", headers=auth_headers)).json()
    nodes = {
        unit["slug"]: unit["nodes"]
        for stage in path["stages"]
        for section in stage["sections"]
        for unit in section["units"]
    }
    assert all(n["status"] == "completed" for n in nodes[units[0].slug])
    assert nodes[data["placed_unit"]["slug"]][0]["status"] == "available"
    assert nodes[data["placed_unit"]["slug"]][0]["is_current"] is True


async def test_first_mistake_decides_the_unit(
    client: AsyncClient,
    auth_headers: dict[str, str],
    db: AsyncSession,
    user_session: auth_service.Session,
) -> None:
    user = await _user(db, user_session)
    questions = await placement._questions(db, "lots")
    assert len(questions) >= 2
    pattern = [True] + [False] * (len(questions) - 1)
    answers = await _answers(db, user, "lots", pattern)

    result = await client.post(
        "/placement", json={"level": "lots", "answers": answers}, headers=auth_headers
    )

    assert result.json()["placed_unit"]["slug"] == questions[1].unit.slug
    assert result.json()["correct"] == 1
    units = await path_service.ordered_units(db)
    placed = next(i for i, u in enumerate(units) if u.id == questions[1].unit.id)
    expected = sum(1 for unit in units[:placed] for node in unit.nodes if not node.archived)
    completed = await db.scalar(
        select(func.count()).select_from(NodeProgress).where(NodeProgress.user_id == user.id)
    )
    assert completed == expected


async def test_failing_the_first_question_starts_at_the_beginning(
    client: AsyncClient,
    auth_headers: dict[str, str],
    db: AsyncSession,
    user_session: auth_service.Session,
) -> None:
    user = await _user(db, user_session)
    questions = await placement._questions(db, "some")
    answers = await _answers(db, user, "some", [False] * len(questions))

    result = await client.post(
        "/placement", json={"level": "some", "answers": answers}, headers=auth_headers
    )

    assert result.json()["skipped_units"] == 0
    assert result.json()["placed_unit"]["slug"] == (await path_service.ordered_units(db))[0].slug


async def test_missing_answers_are_rejected(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    result = await client.post(
        "/placement", json={"level": "some", "answers": []}, headers=auth_headers
    )

    assert result.status_code == 422
    assert result.json()["code"] == "invalid_answer"


async def test_placement_happens_only_once(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    await client.post("/placement", json={"level": "little", "answers": []}, headers=auth_headers)

    again = await client.post(
        "/placement", json={"level": "little", "answers": []}, headers=auth_headers
    )
    quiz = await client.get("/placement", params={"level": "some"}, headers=auth_headers)

    assert again.status_code == 409
    assert again.json() == {"code": "placement_already_done"}
    assert quiz.status_code == 409


async def test_placement_requires_auth(client: AsyncClient) -> None:
    response = await client.get("/placement", params={"level": "some"})
    assert response.status_code == 401


async def test_completed_at_is_saved(db: AsyncSession, user_session: auth_service.Session) -> None:
    user = await _user(db, user_session)
    now = datetime(2026, 12, 8, 12, tzinfo=UTC)

    await placement.submit(db, user, "little", [], now)

    assert user.placement_completed_at == now


@pytest.mark.parametrize(
    ("items", "count", "expected"),
    [
        ([1, 2, 3], 5, [1, 2, 3]),
        ([1, 2, 3, 4, 5, 6, 7, 8, 9], 3, [1, 5, 9]),
        ([1, 2, 3, 4], 1, [1]),
        ([1, 2, 3], 0, []),
    ],
)
def test_spread(items: list[int], count: int, expected: list[int]) -> None:
    assert placement._spread(items, count) == expected
