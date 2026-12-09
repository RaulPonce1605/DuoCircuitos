"""Ejemplos resueltos paso a paso de una unidad (los "solucionadores" que el alumno reproduce)."""

from pydantic import BaseModel

from app.schemas.exercises import DiagramPublic


class WalkthroughStateRead(BaseModel):
    """Lo que ya se sabe de un elemento en ese paso. Cada valor trae su unidad ("2 A")."""

    name: str
    resistance: str | None
    voltage: str | None
    current: str | None
    power: str | None
    # Otro dato (τ, carga, energía, FP...), ya con su unidad.
    note: str | None


class WalkthroughBarRead(BaseModel):
    label: str
    value: float


class WalkthroughChartRead(BaseModel):
    title: str
    unit: str
    bars: list[WalkthroughBarRead]


class WalkthroughStepRead(BaseModel):
    # Texto con fórmulas entre `$...$`.
    text: str
    # El circuito como está en este paso (ya con las reducciones o transformaciones anteriores).
    diagram: DiagramPublic
    # Ids de los elementos que se iluminan.
    highlighted: list[str]
    # Todo lo que se sabe hasta este paso, en el orden en que se fue descubriendo.
    state: list[WalkthroughStateRead]
    chart: WalkthroughChartRead | None


class WalkthroughRead(BaseModel):
    slug: str
    title: str
    description: str
    steps: list[WalkthroughStepRead]


class UnitWalkthroughsRead(BaseModel):
    unit_slug: str
    unit_title: str
    walkthroughs: list[WalkthroughRead]
