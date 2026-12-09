import pytest
from httpx import AsyncClient

pytestmark = pytest.mark.usefixtures("syllabus")


async def test_unit_walkthroughs_build_each_step(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    response = await client.get("/units/u02-serie-y-paralelo/walkthroughs", headers=auth_headers)

    assert response.status_code == 200
    data = response.json()
    assert data["unit_slug"] == "u02-serie-y-paralelo"
    series = data["walkthroughs"][0]
    assert series["slug"] == "u02-dos-en-serie"
    steps = series["steps"]
    # Paso 2 reduce el circuito: el dibujo cambia y sigue así en el paso 3.
    labels = [[e["label"] for e in step["diagram"]["elements"] if e["label"]] for step in steps]
    assert "Req = 6 Ω" not in labels[0]
    assert "Req = 6 Ω" in labels[1] and labels[2] == labels[1]
    assert steps[1]["highlighted"] == ["req"]
    # La tabla acumula: lo del paso 1 sigue y los valores nuevos se agregan.
    state = {row["name"]: row for row in steps[2]["state"]}
    assert state["R1"]["resistance"] == "2 Ω"
    assert state["Req"] == {
        "name": "Req",
        "resistance": "6 Ω",
        "voltage": "24 V",
        "current": "4 A",
        "power": None,
    }
    assert steps[4]["chart"]["unit"] == "V"
    assert [bar["value"] for bar in steps[4]["chart"]["bars"]] == [24, 8, 16]


async def test_reset_clears_the_state(client: AsyncClient, auth_headers: dict[str, str]) -> None:
    data = (await client.get("/units/u13-estrella-delta/walkthroughs", headers=auth_headers)).json()
    steps = data["walkthroughs"][0]["steps"]
    before = {row["name"] for row in steps[4]["state"]}
    after = [row["name"] for row in steps[5]["state"]]
    assert {"Rab", "Rbc", "Rca"} <= before
    assert after == ["Ra", "Rb", "Rc"]


async def test_unit_without_walkthroughs_returns_an_empty_list(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    response = await client.get("/units/u16-potencia-ca/walkthroughs", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["walkthroughs"] == []


async def test_walkthrough_errors(client: AsyncClient, auth_headers: dict[str, str]) -> None:
    assert (
        await client.get("/units/no-existe/walkthroughs", headers=auth_headers)
    ).status_code == 404
    assert (await client.get("/units/u01-ley-de-ohm/walkthroughs")).status_code == 401
