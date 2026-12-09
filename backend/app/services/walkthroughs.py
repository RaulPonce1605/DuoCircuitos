"""Ejemplos resueltos paso a paso de una unidad (contenido/README.md, "Ejemplos resueltos").

El temario guarda solo lo que cambia en cada paso; aquí se arma cada paso completo: el dibujo
vigente (el último que se dio) y la tabla de estado acumulada, para que la app solo dibuje.
Son material de estudio con valores fijos: no tienen respuesta que proteger.
"""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.content_import.schema import Walkthrough, WalkthroughState
from app.models import Unit
from app.schemas.walkthroughs import (
    UnitWalkthroughsRead,
    WalkthroughBarRead,
    WalkthroughChartRead,
    WalkthroughRead,
    WalkthroughStateRead,
    WalkthroughStepRead,
)
from app.services.errors import NotFound
from app.services.exercises.circuit_diagram import diagram_public


async def get_unit_walkthroughs(db: AsyncSession, unit_slug: str) -> UnitWalkthroughsRead:
    unit = await db.scalar(select(Unit).where(Unit.slug == unit_slug, Unit.archived.is_(False)))
    if unit is None:
        raise NotFound
    return UnitWalkthroughsRead(
        unit_slug=unit.slug,
        unit_title=unit.title,
        walkthroughs=[_read(Walkthrough.model_validate(item)) for item in unit.walkthroughs],
    )


def _merge(known: dict[str, WalkthroughState], new: WalkthroughState) -> WalkthroughState:
    """Un valor nuevo reemplaza al anterior; lo que no se menciona se conserva."""
    old = known.get(new.name)
    if old is None:
        return new
    return old.model_copy(
        update={
            "resistance": new.resistance or old.resistance,
            "voltage": new.voltage or old.voltage,
            "current": new.current or old.current,
            "power": new.power or old.power,
            "note": new.note or old.note,
        }
    )


def _read(walkthrough: Walkthrough) -> WalkthroughRead:
    steps: list[WalkthroughStepRead] = []
    diagram = walkthrough.diagram
    known: dict[str, WalkthroughState] = {}
    for step in walkthrough.steps:
        diagram = step.diagram or diagram
        if step.reset_state:
            known = {}
        for entry in step.state:
            known[entry.name] = _merge(known, entry)
        steps.append(
            WalkthroughStepRead(
                text=step.text,
                diagram=diagram_public(diagram),
                highlighted=list(step.highlight),
                state=[
                    WalkthroughStateRead(
                        name=entry.name,
                        resistance=entry.resistance,
                        voltage=entry.voltage,
                        current=entry.current,
                        power=entry.power,
                        note=entry.note,
                    )
                    for entry in known.values()
                ],
                chart=(
                    WalkthroughChartRead(
                        title=step.chart.title,
                        unit=step.chart.unit,
                        bars=[
                            WalkthroughBarRead(label=bar.label, value=bar.value)
                            for bar in step.chart.bars
                        ],
                    )
                    if step.chart is not None
                    else None
                ),
            )
        )
    return WalkthroughRead(
        slug=walkthrough.id,
        title=walkthrough.title,
        description=walkthrough.description,
        steps=steps,
    )
