from datetime import UTC, datetime

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.models import User
from app.schemas.user import EnergyRead, UserRead, UserUpdate
from app.services import energy
from app.services.gamification import effective_streak, local_date


def energy_read(user: User, now: datetime) -> EnergyRead:
    current = energy.state(user, now)
    return EnergyRead(
        current=current.current, max=current.max, next_refill_at=current.next_refill_at
    )


def user_read(user: User, now: datetime | None = None) -> UserRead:
    """El usuario como lo ve la app: con la racha efectiva (rota si ya pasó más de un día) y la
    energía recargada hasta ahora."""
    now = now or datetime.now(UTC)
    tiers = get_settings().league_tiers
    return UserRead(
        id=user.id,
        email=user.email,
        display_name=user.display_name,
        timezone=user.timezone,
        xp_total=user.xp_total,
        streak_current=effective_streak(user, now),
        streak_longest=user.streak_longest,
        created_at=user.created_at,
        energy=energy_read(user, now),
        notify_streak_reminder=user.notify_streak_reminder,
        notify_challenges=user.notify_challenges,
        profile_public=user.profile_public,
        league_tier=min(user.league_tier or 0, len(tiers) - 1),
        league_tier_id=tiers[min(user.league_tier or 0, len(tiers) - 1)],
        coins=user.coins or 0,
        streak_freezes=user.streak_freezes or 0,
        practiced_today=user.streak_last_date == local_date(now, user.timezone),
        placement_done=user.placement_completed_at is not None,
        is_superuser=bool(user.is_superuser),
    )


async def update(db: AsyncSession, user: User, changes: UserUpdate) -> UserRead:
    """Aplica solo los campos que mandó la app; un `null` se ignora."""
    for field, value in changes.model_dump(exclude_unset=True).items():
        if value is not None:
            setattr(user, field, value)
    await db.commit()
    return user_read(user)
