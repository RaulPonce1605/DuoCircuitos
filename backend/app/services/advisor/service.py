"""Asesor: chat libre con la mascota, que enseña según el avance del alumno.

    profile = await build_profile(...)          avance real del alumno (base de datos)
    prompt = build_advisor_prompt(...)          solo temario + avance, sin soluciones
    raw = await provider.complete(prompt)       el mismo adaptador que usa el tutor
    filtro                                       si revela la solución de un ejercicio que el
                                                 alumno tiene pendiente, se descarta

Sin proveedor configurado el diagnóstico funciona, pero no se puede platicar.
"""

import logging
import uuid
from datetime import UTC, datetime, timedelta
from typing import Literal

from sqlalchemy import func, select, update
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.config import get_settings
from app.models import AdvisorMessage, ExerciseInstance, LessonAttempt, User
from app.schemas.advisor import (
    AdvisorExchangeRead,
    AdvisorMessageRead,
    AdvisorOverviewRead,
    AdvisorTopicRead,
)
from app.services.advisor.profile import LessonInfo, build_profile
from app.services.advisor.prompt import AdvisorTurn, build_advisor_prompt
from app.services.errors import AdvisorFailed, AdvisorRateLimited, AdvisorUnavailable
from app.services.tutor.guard import reveals_solution
from app.services.tutor.provider import TutorProvider, TutorProviderError

logger = logging.getLogger(__name__)

# Mensajes de la conversación que se le muestran al alumno.
_HISTORY_SHOWN = 60
# Una respuesta más larga que esto se salió de las reglas (máximo ~120 palabras).
MAX_REPLY_CHARS = 2000
# Ejercicios pendientes que revisa el filtro (los más recientes).
_PENDING_CHECKED = 40


async def overview(
    db: AsyncSession, user: User, provider: TutorProvider | None, now: datetime | None = None
) -> AdvisorOverviewRead:
    now = now or datetime.now(UTC)
    settings = get_settings()
    profile = await build_profile(db, user)
    used = await _replies_since(db, user.id, now - timedelta(hours=1))
    rows = await db.scalars(
        select(AdvisorMessage)
        .where(AdvisorMessage.user_id == user.id, AdvisorMessage.hidden.is_(False))
        .order_by(AdvisorMessage.created_at.desc())
        .limit(_HISTORY_SHOWN)
    )
    return AdvisorOverviewRead(
        available=provider is not None,
        remaining_requests=max(0, settings.advisor_requests_per_hour - used),
        xp_total=profile.xp_total,
        streak_current=profile.streak_current,
        accuracy=profile.accuracy,
        lessons_completed=profile.lessons_completed,
        lessons_total=profile.lessons_total,
        current_section=profile.current_section,
        current_unit=profile.current_unit,
        next_lesson=_topic(profile.next_lesson) if profile.next_lesson else None,
        strengths=[_topic(info) for info in profile.strengths],
        focus=[_topic(info) for info in profile.focus],
        messages=[AdvisorMessageRead.model_validate(row) for row in reversed(list(rows))],
    )


async def send(
    db: AsyncSession,
    user: User,
    message: str,
    provider: TutorProvider | None,
    now: datetime | None = None,
) -> AdvisorExchangeRead:
    now = now or datetime.now(UTC)
    settings = get_settings()
    if provider is None:
        raise AdvisorUnavailable
    used = await _replies_since(db, user.id, now - timedelta(hours=1))
    if used >= settings.advisor_requests_per_hour:
        raise AdvisorRateLimited

    text = message.strip()
    profile = await build_profile(db, user)
    prompt = build_advisor_prompt(
        profile, await _context(db, user.id, settings.advisor_context_messages), text
    )
    try:
        raw = (await provider.complete(prompt)).strip()
    except TutorProviderError as exc:
        logger.warning("el proveedor no respondió al asesor: %s", exc)
        raise AdvisorFailed from exc
    if not raw or len(raw) > MAX_REPLY_CHARS:
        raise AdvisorFailed

    blocked = await _reveals_pending_solution(db, user.id, raw)
    student = AdvisorMessage(
        user_id=user.id, role="student", content=text, source=None, created_at=now
    )
    advisor = AdvisorMessage(
        user_id=user.id,
        role="advisor",
        content="" if blocked else raw,
        source="blocked" if blocked else "llm",
        # Un instante después: así la pregunta siempre queda antes que su respuesta.
        created_at=now + timedelta(microseconds=1),
    )
    db.add_all([student, advisor])
    await db.commit()
    return AdvisorExchangeRead(
        student=AdvisorMessageRead.model_validate(student),
        advisor=AdvisorMessageRead.model_validate(advisor),
        remaining_requests=max(0, settings.advisor_requests_per_hour - used - 1),
    )


async def clear(db: AsyncSession, user: User) -> None:
    """Vacía la conversación. Solo la oculta: el límite por hora sigue contando esos mensajes."""
    await db.execute(
        update(AdvisorMessage)
        .where(AdvisorMessage.user_id == user.id, AdvisorMessage.hidden.is_(False))
        .values(hidden=True)
    )
    await db.commit()


def _topic(info: LessonInfo) -> AdvisorTopicRead:
    return AdvisorTopicRead(slug=info.slug, title=info.title, concepts=info.concepts)


async def _replies_since(db: AsyncSession, user_id: uuid.UUID, since: datetime) -> int:
    count = await db.scalar(
        select(func.count()).where(
            AdvisorMessage.user_id == user_id,
            AdvisorMessage.role == "advisor",
            AdvisorMessage.created_at > since,
        )
    )
    return int(count or 0)


async def _context(db: AsyncSession, user_id: uuid.UUID, limit: int) -> list[AdvisorTurn]:
    """Los últimos turnos de la conversación, sin las respuestas bloqueadas ni sus preguntas."""
    if limit == 0:
        return []
    rows = list(
        await db.scalars(
            select(AdvisorMessage)
            .where(AdvisorMessage.user_id == user_id, AdvisorMessage.hidden.is_(False))
            .order_by(AdvisorMessage.created_at.desc())
            .limit(limit)
        )
    )
    rows.reverse()
    turns: list[AdvisorTurn] = []
    for row in rows:
        if row.role == "advisor" and row.source == "blocked":
            if turns and turns[-1].role == "student":
                turns.pop()
            continue
        role: Literal["student", "advisor"] = "student" if row.role == "student" else "advisor"
        turns.append(AdvisorTurn(role=role, content=row.content))
    # La conversación que recibe el modelo empieza con el alumno.
    while turns and turns[0].role == "advisor":
        turns.pop(0)
    return turns


async def _reveals_pending_solution(db: AsyncSession, user_id: uuid.UUID, text: str) -> bool:
    """¿El texto trae la solución de algún ejercicio que el alumno tiene sin responder?"""
    pending = await db.scalars(
        select(ExerciseInstance)
        .join(LessonAttempt, ExerciseInstance.attempt_id == LessonAttempt.id)
        .where(
            LessonAttempt.user_id == user_id,
            LessonAttempt.completed_at.is_(None),
            ExerciseInstance.answered_at.is_(None),
        )
        .order_by(LessonAttempt.started_at.desc())
        .limit(_PENDING_CHECKED)
        .options(selectinload(ExerciseInstance.exercise))
    )
    return any(
        reveals_solution(instance.exercise.type, instance.exercise.spec, instance.state, text)
        for instance in pending
    )
