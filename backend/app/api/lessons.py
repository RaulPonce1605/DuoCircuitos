import uuid

from fastapi import APIRouter

from app.api.deps import CurrentUser
from app.api.errors import VALIDATION_ERROR_RESPONSES, error_responses
from app.core.db import DbSession
from app.schemas.lessons import (
    CheckRequest,
    CheckResultRead,
    LessonAttemptRead,
    LessonAttemptSummaryRead,
    LessonLearnRead,
)
from app.services import lessons as lesson_service
from app.services.errors import (
    AlreadyAnswered,
    AttemptNotCompleted,
    InvalidAnswer,
    InvalidToken,
    NodeLocked,
    NodeNotPlayable,
    NotCurrentExercise,
    NotEnoughEnergy,
    NotFound,
)

router = APIRouter(tags=["lessons"], responses=VALIDATION_ERROR_RESPONSES)


@router.post(
    "/lessons/{lesson_slug}/attempts",
    response_model=LessonAttemptRead,
    status_code=201,
    operation_id="startLesson",
    responses=error_responses(InvalidToken, NotFound, NodeLocked, NotEnoughEnergy),
)
async def start_lesson(lesson_slug: str, db: DbSession, user: CurrentUser) -> LessonAttemptRead:
    return await lesson_service.start_attempt(db, user, lesson_slug)


@router.get(
    "/lessons/{lesson_slug}/learn",
    response_model=LessonLearnRead,
    operation_id="getLessonLearn",
    responses=error_responses(InvalidToken, NotFound, NodeLocked, NodeNotPlayable),
)
async def get_lesson_learn(lesson_slug: str, db: DbSession, user: CurrentUser) -> LessonLearnRead:
    """La teoría de la lección en tarjetas ("Aprende"). No crea intento ni gasta energía."""
    return await lesson_service.get_learn(db, user, lesson_slug)


@router.post(
    "/nodes/{node_key}/attempts",
    response_model=LessonAttemptRead,
    status_code=201,
    operation_id="startNode",
    responses=error_responses(InvalidToken, NotFound, NodeLocked, NodeNotPlayable, NotEnoughEnergy),
)
async def start_node(node_key: str, db: DbSession, user: CurrentUser) -> LessonAttemptRead:
    """Inicia cualquier nodo jugable: lección (su clave es el slug), repaso o evaluación."""
    return await lesson_service.start_attempt(db, user, node_key)


@router.post(
    "/exercise-instances/{instance_id}/check",
    response_model=CheckResultRead,
    operation_id="checkExercise",
    responses=error_responses(
        InvalidToken, NotFound, AlreadyAnswered, NotCurrentExercise, NotEnoughEnergy, InvalidAnswer
    ),
)
async def check_exercise(
    instance_id: uuid.UUID, body: CheckRequest, db: DbSession, user: CurrentUser
) -> CheckResultRead:
    return await lesson_service.check_answer(db, user, instance_id, body.answer)


@router.get(
    "/lesson-attempts/{attempt_id}/summary",
    response_model=LessonAttemptSummaryRead,
    operation_id="getLessonSummary",
    responses=error_responses(InvalidToken, NotFound, AttemptNotCompleted),
)
async def get_lesson_summary(
    attempt_id: uuid.UUID, db: DbSession, user: CurrentUser
) -> LessonAttemptSummaryRead:
    return await lesson_service.get_summary(db, user, attempt_id)
