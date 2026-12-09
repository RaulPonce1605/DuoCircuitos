"""Superusuario de demo: se crea desde el .env, ve todo desbloqueado y no gasta energía."""

from datetime import UTC, datetime

import pytest
from pydantic import SecretStr
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import verify_password
from app.models import User
from app.services import auth as auth_service
from app.services import energy
from app.services import path as path_service
from app.services.superuser import ensure_superuser

EMAIL = "demo@example.com"
PASSWORD = "contraseña-de-prueba-larga"


@pytest.fixture
def superuser_settings(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(get_settings(), "superuser_email", EMAIL)
    monkeypatch.setattr(get_settings(), "superuser_password", SecretStr(PASSWORD))


@pytest.mark.usefixtures("superuser_settings")
async def test_creates_superuser_from_settings(db: AsyncSession) -> None:
    user = await ensure_superuser(db)

    assert user is not None
    assert user.email == EMAIL and user.is_superuser
    assert user.placement_completed_at is not None
    assert verify_password(PASSWORD, user.password_hash)
    session = await auth_service.login(db, email=EMAIL, password=PASSWORD)
    assert session.user.id == user.id


@pytest.mark.usefixtures("superuser_settings")
async def test_is_idempotent_and_promotes_an_existing_account(db: AsyncSession) -> None:
    existing = await auth_service.register(
        db, email=EMAIL, password="otra-contraseña-larga", display_name="Ya", timezone="UTC"
    )
    assert not existing.user.is_superuser

    first = await ensure_superuser(db)
    second = await ensure_superuser(db)

    assert first is not None and second is not None
    assert first.id == second.id == existing.user.id
    assert second.is_superuser
    assert verify_password(PASSWORD, second.password_hash)
    count = await db.scalar(select(func.count()).select_from(User).where(User.email == EMAIL))
    assert count == 1


async def test_does_nothing_without_settings(
    db: AsyncSession, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(get_settings(), "superuser_email", None)
    assert await ensure_superuser(db) is None


@pytest.mark.usefixtures("superuser_settings", "syllabus")
async def test_superuser_sees_the_whole_path_unlocked(db: AsyncSession) -> None:
    user = await ensure_superuser(db)
    assert user is not None

    path = await path_service.get_path(db, user)
    nodes = [
        node
        for stage in path.stages
        for section in stage.sections
        for unit in section.units
        for node in unit.nodes
    ]

    assert nodes and all(node.status == "available" for node in nodes)
    assert sum(node.is_current for node in nodes) == 1
    last = await path_service.get_unlocked_node(db, user, nodes[-1].key)
    assert last.key == nodes[-1].key


@pytest.mark.usefixtures("superuser_settings")
async def test_superuser_never_runs_out_of_energy(db: AsyncSession) -> None:
    user = await ensure_superuser(db)
    assert user is not None
    now = datetime.now(UTC)

    energy.spend(user, get_settings().energy_max * 3, now)

    assert user.energy_used == 0
    assert energy.state(user, now).current == get_settings().energy_max
    energy.require(user, now)  # no lanza NotEnoughEnergy
