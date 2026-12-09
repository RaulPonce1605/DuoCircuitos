import uuid
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class AdvisorMessageCreate(BaseModel):
    message: str = Field(min_length=1, max_length=500)


class AdvisorMessageRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    role: Literal["student", "advisor"]
    # Vacío cuando `source` es "blocked": la app muestra su propio aviso.
    content: str
    # Solo en las del asesor. "llm": la escribió el modelo y pasó el filtro. "blocked": revelaba
    # la solución de un ejercicio que el alumno está resolviendo y se descartó.
    source: Literal["llm", "blocked"] | None
    created_at: datetime


class AdvisorTopicRead(BaseModel):
    """Una lección del temario que el asesor menciona en el diagnóstico."""

    slug: str
    title: str
    concepts: list[str]


class AdvisorOverviewRead(BaseModel):
    """Lo que el asesor sabe del alumno (el diagnóstico) y la conversación guardada."""

    # Si hay proveedor de LLM configurado. Sin él no se puede platicar, pero sí ver esto.
    available: bool
    remaining_requests: int
    xp_total: int
    streak_current: int
    # Promedio de precisión de las últimas lecciones terminadas; null si aún no termina ninguna.
    accuracy: int | None
    lessons_completed: int
    lessons_total: int
    current_section: str | None
    current_unit: str | None
    # La lección que sigue en el camino (null si el siguiente nodo no es lección o ya acabó).
    next_lesson: AdvisorTopicRead | None
    # Lecciones donde le va muy bien y donde más se equivoca (máximo 3 de cada una).
    strengths: list[AdvisorTopicRead]
    focus: list[AdvisorTopicRead]
    messages: list[AdvisorMessageRead]


class AdvisorExchangeRead(BaseModel):
    """La pregunta del alumno ya guardada y la respuesta del asesor."""

    student: AdvisorMessageRead
    advisor: AdvisorMessageRead
    remaining_requests: int
