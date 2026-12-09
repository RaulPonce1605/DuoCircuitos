from fastapi import APIRouter

from app.api.deps import CurrentUser
from app.api.errors import VALIDATION_ERROR_RESPONSES, error_responses
from app.core.db import DbSession
from app.schemas.walkthroughs import UnitWalkthroughsRead
from app.services import walkthroughs as walkthrough_service
from app.services.errors import InvalidToken, NotFound

router = APIRouter(tags=["walkthroughs"], responses=VALIDATION_ERROR_RESPONSES)


@router.get(
    "/units/{unit_slug}/walkthroughs",
    response_model=UnitWalkthroughsRead,
    operation_id="getUnitWalkthroughs",
    responses=error_responses(InvalidToken, NotFound),
)
async def get_unit_walkthroughs(
    unit_slug: str, db: DbSession, user: CurrentUser
) -> UnitWalkthroughsRead:
    """Los ejemplos resueltos paso a paso de la unidad. Solo se leen: no gastan energía."""
    return await walkthrough_service.get_unit_walkthroughs(db, unit_slug)
