"""Superusuario de demo (docs/bitacora-decisiones.md): ve todo el camino desbloqueado y no gasta
energía. Sus datos de acceso viven solo en `backend/.env` (SUPERUSER_EMAIL, SUPERUSER_PASSWORD).
"""

from datetime import UTC, datetime

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import hash_password, verify_password
from app.models import User
from app.services.auth import normalize_email


async def ensure_superuser(db: AsyncSession, now: datetime | None = None) -> User | None:
    """Crea o actualiza el superusuario del `.env`. Si falta el correo o la contraseña, no hace
    nada y devuelve None. Es idempotente: se puede correr en cada arranque."""
    settings = get_settings()
    if not settings.superuser_email or settings.superuser_password is None:
        return None
    password = settings.superuser_password.get_secret_value()
    if not password:
        return None
    now = now or datetime.now(UTC)
    email = normalize_email(settings.superuser_email)

    user = await db.scalar(select(User).where(User.email == email))
    if user is None:
        user = User(
            email=email,
            display_name=settings.superuser_name,
            password_hash=hash_password(password),
            timezone="UTC",
        )
        db.add(user)
    elif not verify_password(password, user.password_hash):
        user.password_hash = hash_password(password)  # cambió en el .env
    user.is_superuser = True
    if user.placement_completed_at is None:
        user.placement_completed_at = now  # no le pide el test de nivel
    await db.flush()
    return user
