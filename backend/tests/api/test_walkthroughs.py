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
        "note": None,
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


async def test_notes_carry_values_that_are_not_r_v_i_or_p(
    client: AsyncClient, auth_headers: dict[str, str]
) -> None:
    response = await client.get("/units/u05-circuitos-rc/walkthroughs", headers=auth_headers)
    assert response.status_code == 200
    first = response.json()["walkthroughs"][0]["steps"][0]
    tau = next(row for row in first["state"] if row["name"] == "τ")
    assert tau["note"] == "1 s" and tau["resistance"] is None


async def test_walkthrough_errors(client: AsyncClient, auth_headers: dict[str, str]) -> None:
    assert (
        await client.get("/units/no-existe/walkthroughs", headers=auth_headers)
    ).status_code == 404
    assert (await client.get("/units/u01-ley-de-ohm/walkthroughs")).status_code == 401
