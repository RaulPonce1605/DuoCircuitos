"""El superusuario de demo por la API: `/me` lo marca y puede abrir cualquier lección."""

import pytest
from httpx import AsyncClient
from pydantic import SecretStr
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.services.superuser import ensure_superuser

pytestmark = pytest.mark.usefixtures("syllabus")

EMAIL = "demo@example.com"
PASSWORD = "contraseña-de-prueba-larga"


@pytest.fixture
def superuser_settings(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(get_settings(), "superuser_email", EMAIL)
    monkeypatch.setattr(get_settings(), "superuser_password", SecretStr(PASSWORD))


async def _login(client: AsyncClient) -> dict[str, str]:
    response = await client.post("/auth/login", json={"email": EMAIL, "password": PASSWORD})
    assert response.status_code == 200, response.text
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


@pytest.mark.usefixtures("superuser_settings")
async def test_superuser_can_open_any_lesson(client: AsyncClient, db: AsyncSession) -> None:
    await ensure_superuser(db)
    await db.commit()
    headers = await _login(client)

    me = (await client.get("/me", headers=headers)).json()
    assert me["is_superuser"] is True
    assert me["placement_done"] is True

    started = await client.post("/lessons/ca-02/attempts", headers=headers)
    assert started.status_code == 201, started.text


async def test_regular_user_is_not_superuser_and_stays_locked(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    me = (await client.get("/me", headers=auth_headers)).json()
    assert me["is_superuser"] is False

    locked = await client.post("/lessons/ca-02/attempts", headers=auth_headers)
    assert locked.status_code == 409
