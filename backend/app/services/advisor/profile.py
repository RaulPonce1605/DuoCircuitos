"""Lo que el asesor sabe del alumno: su avance en el camino y cómo le va en cada lección.

Todo sale de la base (progreso, intentos y respuestas); nada lo manda el cliente.
"""

import uuid
from dataclasses import dataclass

from sqlalchemy import case, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ExerciseInstance, Lesson, LessonAttempt, User
from app.models.syllabus import Exercise
from app.services import path as path_service

# Cuántos intentos terminados promedia la precisión.
_ACCURACY_WINDOW = 10
# Respuestas al primer intento que hacen falta para juzgar una lección.
_MIN_ANSWERS = 3
# Proporción de errores al primer intento: a partir de aquí la lección se refuerza; hasta aquí
# se considera dominada.
_FOCUS_ERROR_RATE = 0.3
_STRENGTH_ERROR_RATE = 0.1
_MAX_TOPICS = 3


@dataclass(frozen=True)
class LessonInfo:
    slug: str
    title: str
    concepts: list[str]
    objectives: list[str]
    theory: str
    # "completed", "next" (la que sigue) o "later" (aún no la alcanza).
    status: str


@dataclass(frozen=True)
class StudentProfile:
    display_name: str
    xp_total: int
    streak_current: int
    accuracy: int | None
    lessons_completed: int
    lessons_total: int
    current_section: str | None
    current_unit: str | None
    next_lesson: LessonInfo | None
    strengths: list[LessonInfo]
    focus: list[LessonInfo]
    # Todas las lecciones del camino, en orden.
    lessons: list[LessonInfo]


async def build_profile(db: AsyncSession, user: User) -> StudentProfile:
    path = await path_service.get_path(db, user)
    order: list[tuple[str, str]] = []  # (slug de la lección, estado)
    current_section: str | None = None
    current_unit: str | None = None
    next_slug: str | None = None
    for stage in path.stages:
        for section in stage.sections:
            for unit in section.units:
                for node in unit.nodes:
                    if node.is_current:
                        current_section, current_unit = section.title, unit.title
                        if node.lesson is not None:
                            next_slug = node.lesson.slug
                    if node.lesson is None:
                        continue
                    if node.status == "completed":
                        status = "completed"
                    elif node.lesson.slug == next_slug:
                        status = "next"
                    else:
                        status = "later"
                    order.append((node.lesson.slug, status))

    rows = await db.scalars(select(Lesson).where(Lesson.slug.in_([slug for slug, _ in order])))
    by_slug = {lesson.slug: lesson for lesson in rows}
    lessons = [_info(by_slug[slug], status) for slug, status in order if slug in by_slug]
    info_by_id = {by_slug[info.slug].id: info for info in lessons}

    stats = await _first_try_stats(db, user.id)
    judged = [
        (info_by_id[lesson_id], wrong / total, total)
        for lesson_id, (total, wrong) in stats.items()
        if lesson_id in info_by_id and total >= _MIN_ANSWERS
    ]
    focus = sorted(
        (item for item in judged if item[1] >= _FOCUS_ERROR_RATE), key=lambda item: -item[1]
    )
    strengths = sorted(
        (item for item in judged if item[1] <= _STRENGTH_ERROR_RATE), key=lambda item: -item[2]
    )

    return StudentProfile(
        display_name=user.display_name,
        xp_total=user.xp_total,
        streak_current=user.streak_current,
        accuracy=await _recent_accuracy(db, user.id),
        lessons_completed=sum(1 for info in lessons if info.status == "completed"),
        lessons_total=len(lessons),
        current_section=current_section,
        current_unit=current_unit,
        next_lesson=next((info for info in lessons if info.status == "next"), None),
        strengths=[info for info, _, _ in strengths[:_MAX_TOPICS]],
        focus=[info for info, _, _ in focus[:_MAX_TOPICS]],
        lessons=lessons,
    )


def _info(lesson: Lesson, status: str) -> LessonInfo:
    return LessonInfo(
        slug=lesson.slug,
        title=lesson.title,
        concepts=list(lesson.concepts),
        objectives=list(lesson.objectives),
        theory=lesson.theory,
        status=status,
    )


async def _recent_accuracy(db: AsyncSession, user_id: uuid.UUID) -> int | None:
    recent = (
        select(LessonAttempt.accuracy)
        .where(
            LessonAttempt.user_id == user_id,
            LessonAttempt.completed_at.is_not(None),
            LessonAttempt.accuracy.is_not(None),
        )
        .order_by(LessonAttempt.completed_at.desc())
        .limit(_ACCURACY_WINDOW)
        .subquery()
    )
    average = await db.scalar(select(func.avg(recent.c.accuracy)))
    return None if average is None else round(float(average))


async def _first_try_stats(db: AsyncSession, user_id: uuid.UUID) -> dict[int, tuple[int, int]]:
    """Por lección: (respuestas al primer intento, cuántas fueron incorrectas)."""
    result = await db.execute(
        select(
            Exercise.lesson_id,
            func.count(),
            func.sum(case((ExerciseInstance.is_correct.is_(False), 1), else_=0)),
        )
        .select_from(ExerciseInstance)
        .join(LessonAttempt, ExerciseInstance.attempt_id == LessonAttempt.id)
        .join(Exercise, ExerciseInstance.exercise_id == Exercise.id)
        .where(
            LessonAttempt.user_id == user_id,
            ExerciseInstance.answered_at.is_not(None),
            ExerciseInstance.is_retry.is_(False),
        )
        .group_by(Exercise.lesson_id)
    )
    return {lesson_id: (int(total), int(wrong or 0)) for lesson_id, total, wrong in result.all()}
