from datetime import UTC, datetime

from fastapi import APIRouter

from app.api.deps import CurrentUser
from app.api.errors import VALIDATION_ERROR_RESPONSES, error_responses
from app.core.db import DbSession
from app.schemas.placement import (
    PlacementLevel,
    PlacementQuizRead,
    PlacementResultRead,
    PlacementSubmit,
)
from app.services import placement as placement_service
from app.services.errors import InvalidAnswer, InvalidToken, PlacementAlreadyDone

router = APIRouter(tags=["placement"], responses=VALIDATION_ERROR_RESPONSES)


@router.get(
    "/placement",
    response_model=PlacementQuizRead,
    operation_id="getPlacementQuiz",
    responses=error_responses(InvalidToken, PlacementAlreadyDone),
)
async def get_placement_quiz(
    level: PlacementLevel, db: DbSession, user: CurrentUser
) -> PlacementQuizRead:
    """Las preguntas del test de nivel para lo que el alumno dice saber (sin las respuestas)."""
    return await placement_service.get_quiz(db, user, level)


@router.post(
    "/placement",
    response_model=PlacementResultRead,
    operation_id="submitPlacement",
    responses=error_responses(InvalidToken, InvalidAnswer, PlacementAlreadyDone),
)
async def submit_placement(
    body: PlacementSubmit, db: DbSession, user: CurrentUser
) -> PlacementResultRead:
    """Califica el test y ubica al alumno en el camino. Con "sé poco" se manda sin respuestas."""
    return await placement_service.submit(db, user, body.level, body.answers, datetime.now(UTC))
