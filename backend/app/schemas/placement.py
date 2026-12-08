"""Test de nivel del onboarding (docs/diseno/onboarding.md)."""

from typing import Literal

from pydantic import BaseModel, Field

from app.schemas.exercises import MultipleChoicePublic

# Lo que el alumno dice saber: "sé poco", "algo" o "mucho".
PlacementLevel = Literal["little", "some", "lots"]


class PlacementQuestionRead(BaseModel):
    question_id: str
    # La unidad que evalúa la pregunta (se muestra como tema).
    unit_title: str
    # Sin la opción correcta, como en una lección (CLAUDE.md 5.4).
    exercise: MultipleChoicePublic


class PlacementQuizRead(BaseModel):
    level: PlacementLevel
    # Vacía con "sé poco": ese nivel empieza desde el principio sin test.
    questions: list[PlacementQuestionRead]


class PlacementAnswer(BaseModel):
    question_id: str = Field(max_length=200)
    # Índice de la opción elegida, en el orden en que se mostró.
    option: int = Field(ge=0, le=50)


class PlacementSubmit(BaseModel):
    level: PlacementLevel
    answers: list[PlacementAnswer] = Field(max_length=20)


class PlacementUnitRead(BaseModel):
    slug: str
    title: str


class PlacementResultRead(BaseModel):
    level: PlacementLevel
    correct: int
    total: int
    # Donde queda ubicado: su primera unidad sin completar.
    placed_unit: PlacementUnitRead
    # Cuántas unidades se dieron por completadas.
    skipped_units: int
