from typing import Annotated

from fastapi import APIRouter, Depends

from app.api.deps import CurrentUser
from app.api.errors import VALIDATION_ERROR_RESPONSES, error_responses
from app.core.db import DbSession
from app.schemas.advisor import AdvisorExchangeRead, AdvisorMessageCreate, AdvisorOverviewRead
from app.services.advisor import service as advisor_service
from app.services.errors import (
    AdvisorFailed,
    AdvisorRateLimited,
    AdvisorUnavailable,
    InvalidToken,
)
from app.services.tutor import TutorProvider, get_tutor_provider

router = APIRouter(prefix="/advisor", tags=["advisor"], responses=VALIDATION_ERROR_RESPONSES)

Provider = Annotated[TutorProvider | None, Depends(get_tutor_provider)]


@router.get(
    "",
    response_model=AdvisorOverviewRead,
    operation_id="getAdvisor",
    responses=error_responses(InvalidToken),
)
async def get_advisor(db: DbSession, user: CurrentUser, provider: Provider) -> AdvisorOverviewRead:
    return await advisor_service.overview(db, user, provider)


@router.post(
    "/messages",
    response_model=AdvisorExchangeRead,
    operation_id="sendAdvisorMessage",
    responses=error_responses(InvalidToken, AdvisorUnavailable, AdvisorFailed, AdvisorRateLimited),
)
async def send_advisor_message(
    body: AdvisorMessageCreate, db: DbSession, user: CurrentUser, provider: Provider
) -> AdvisorExchangeRead:
    return await advisor_service.send(db, user, body.message, provider)


@router.delete(
    "/messages",
    response_model=AdvisorOverviewRead,
    operation_id="clearAdvisorMessages",
    responses=error_responses(InvalidToken),
)
async def clear_advisor_messages(
    db: DbSession, user: CurrentUser, provider: Provider
) -> AdvisorOverviewRead:
    """Vacía la conversación y devuelve el diagnóstico ya sin mensajes."""
    await advisor_service.clear(db, user)
    return await advisor_service.overview(db, user, provider)
