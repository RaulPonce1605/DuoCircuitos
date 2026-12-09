"""Test de nivel del onboarding: ubica al alumno nuevo en el camino (docs/diseno/onboarding.md).

1. El alumno dice cuánto sabe: `little` (sé poco), `some` (algo) o `lots` (mucho).
2. Con `little` no hay test: empieza en la primera unidad.
3. Con `some` o `lots` contesta unas preguntas de opción múltiple tomadas del temario (una por
   unidad, repartidas a lo largo de las unidades que cubre su nivel).
4. Se ubica en la primera unidad cuya pregunta falló; si acertó todas, en la que sigue a la
   última evaluada. Las unidades anteriores quedan completadas.

Las preguntas salen del temario (CLAUDE.md 5.3) y se validan aquí (CLAUDE.md 5.4): la app solo
manda el índice elegido. El orden de las opciones se baraja con una semilla fija por alumno y
ejercicio, así que no hace falta guardar nada entre pedir el test y responderlo.
"""

from dataclasses import dataclass
from datetime import datetime
from random import Random
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.content_import.schema import MultipleChoiceExercise
from app.core.config import get_settings
from app.models import Exercise, NodeProgress, Unit, User
from app.schemas.exercises import MultipleChoiceAnswer
from app.schemas.placement import (
    PlacementAnswer,
    PlacementLevel,
    PlacementQuestionRead,
    PlacementQuizRead,
    PlacementResultRead,
    PlacementUnitRead,
)
from app.services import path as path_service
from app.services.errors import InvalidAnswer, NotFound, PlacementAlreadyDone
from app.services.exercises import get_validator

_QUESTION_TYPE = "multiple_choice"


@dataclass(frozen=True)
class _Question:
    id: str
    unit: Unit
    exercise: Exercise
    spec: MultipleChoiceExercise


async def get_quiz(db: AsyncSession, user: User, level: PlacementLevel) -> PlacementQuizRead:
    _require_pending(user)
    questions = await _questions(db, level)
    validator = get_validator(_QUESTION_TYPE)
    return PlacementQuizRead(
        level=level,
        questions=[
            PlacementQuestionRead(
                question_id=q.id,
                unit_title=q.unit.title,
                exercise=validator.public_view(q.spec, _state(user, q)),
            )
            for q in questions
        ],
    )


async def submit(
    db: AsyncSession,
    user: User,
    level: PlacementLevel,
    answers: list[PlacementAnswer],
    now: datetime,
) -> PlacementResultRead:
    _require_pending(user)
    questions = await _questions(db, level)
    by_id = {answer.question_id: answer for answer in answers}
    if len(by_id) != len(answers) or set(by_id) != {q.id for q in questions}:
        raise InvalidAnswer  # faltan, sobran o se repiten preguntas: no viene de la app

    validator = get_validator(_QUESTION_TYPE)
    results = [
        validator.check(
            q.spec,
            _state(user, q),
            MultipleChoiceAnswer(type="multiple_choice", option=by_id[q.id].option),
        ).correct
        for q in questions
    ]

    units = await path_service.ordered_units(db)
    if not units:  # pragma: no cover - el temario siempre tiene al menos una unidad
        raise NotFound
    position = {unit.id: index for index, unit in enumerate(units)}
    failed = next((q for q, ok in zip(questions, results, strict=True) if not ok), None)
    if failed is not None:
        placed_index = position[failed.unit.id]
    elif questions:
        placed_index = min(position[questions[-1].unit.id] + 1, len(units) - 1)
    else:
        placed_index = 0

    skipped = units[:placed_index]
    await _complete_units(db, user, skipped, now)
    user.placement_completed_at = now
    await db.commit()
    placed = units[placed_index]
    return PlacementResultRead(
        level=level,
        correct=sum(results),
        total=len(results),
        placed_unit=PlacementUnitRead(slug=placed.slug, title=placed.title),
        skipped_units=len(skipped),
    )


def _require_pending(user: User) -> None:
    if user.placement_completed_at is not None:
        raise PlacementAlreadyDone


def _rng_for(user: User, question: _Question) -> Random:
    # Misma semilla al pedir y al responder: el alumno ve y contesta el mismo orden.
    return Random(f"placement:{user.id}:{question.id}")  # noqa: S311 - no es criptográfico


def _state(user: User, question: _Question) -> dict[str, Any]:
    return get_validator(_QUESTION_TYPE).generate_state(question.spec, _rng_for(user, question))


def _pool(sections: list[list[Unit]], level: PlacementLevel) -> list[Unit]:
    """Las unidades que puede evaluar cada nivel. `lots` deja fuera la última sección: siempre
    queda algo nuevo por aprender."""
    if level == "little" or not sections:
        return []
    if level == "some":
        return sections[0]
    covered = sections[:-1] if len(sections) > 1 else sections
    return [unit for section in covered for unit in section]


def _spread[T](items: list[T], count: int) -> list[T]:
    """`count` elementos repartidos de forma pareja (siempre el primero y el último)."""
    if count <= 0 or not items:
        return []
    if len(items) <= count:
        return list(items)
    if count == 1:
        return [items[0]]
    indexes = sorted({round(i * (len(items) - 1) / (count - 1)) for i in range(count)})
    return [items[i] for i in indexes]


async def _questions(db: AsyncSession, level: PlacementLevel) -> list[_Question]:
    settings = get_settings()
    count = {
        "little": 0,
        "some": settings.placement_questions_some,
        "lots": settings.placement_questions_lots,
    }[level]
    candidates: list[_Question] = []
    for unit in _pool(await path_service.ordered_sections(db), level):
        question = await _question_for(db, unit)
        if question is not None:
            candidates.append(question)
    return _spread(candidates, count)


async def _question_for(db: AsyncSession, unit: Unit) -> _Question | None:
    """La primera pregunta de opción múltiple de la unidad, en el orden del camino."""
    lesson_ids = [
        node.lesson_id
        for node in sorted(unit.nodes, key=lambda n: n.position)
        if not node.archived and node.lesson_id is not None
    ]
    if not lesson_ids:
        return None
    exercises = list(
        await db.scalars(
            select(Exercise).where(
                Exercise.lesson_id.in_(lesson_ids),
                Exercise.type == _QUESTION_TYPE,
                Exercise.archived.is_(False),
            )
        )
    )
    if not exercises:
        return None
    lesson_order = {lesson_id: i for i, lesson_id in enumerate(lesson_ids)}
    exercise = min(exercises, key=lambda e: (lesson_order[e.lesson_id], e.position))
    spec = MultipleChoiceExercise.model_validate(exercise.spec)
    return _Question(id=f"{unit.slug}:{exercise.slug}", unit=unit, exercise=exercise, spec=spec)


async def _complete_units(db: AsyncSession, user: User, units: list[Unit], now: datetime) -> None:
    """Marca como completados todos los nodos de las unidades que el alumno ya domina."""
    node_ids = [node.id for unit in units for node in unit.nodes if not node.archived]
    if not node_ids:
        return
    existing = set(
        await db.scalars(
            select(NodeProgress.node_id).where(
                NodeProgress.user_id == user.id, NodeProgress.node_id.in_(node_ids)
            )
        )
    )
    db.add_all(
        NodeProgress(
            user_id=user.id,
            node_id=node_id,
            first_completed_at=now,
            last_completed_at=now,
            times_completed=1,
            best_accuracy=None,
        )
        for node_id in node_ids
        if node_id not in existing
    )
    await db.flush()
