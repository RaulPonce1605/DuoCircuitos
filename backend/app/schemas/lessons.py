import uuid

from pydantic import BaseModel

from app.schemas.achievements import BadgeRead
from app.schemas.exercises import DiagramPublic, ExerciseAnswer, ExercisePublic
from app.schemas.path import NodeType
from app.schemas.user import EnergyRead


class LessonRefRead(BaseModel):
    slug: str
    title: str


class NodeRefRead(BaseModel):
    """El nodo del intento. La app arma el título de un repaso o evaluación con `unit_title`."""

    key: str
    type: NodeType
    unit_title: str


class LearnExampleRead(BaseModel):
    prompt: str
    # Pasos con fórmulas entre `$...$` y valores fijos.
    steps: list[str]


class LearnCardRead(BaseModel):
    title: str
    # Texto con fórmulas entre `$...$`.
    text: str
    # La fórmula clave sin `$`; null si la tarjeta no lleva.
    formula: str | None
    diagram: DiagramPublic | None
    example: LearnExampleRead | None


class LessonLearnRead(BaseModel):
    """La pantalla "Aprende" de una lección: se ve antes del primer ejercicio y no gasta energía.

    Si el temario aún no tiene tarjetas para la lección, `cards` viene vacía y la app muestra
    `theory` (Markdown con fórmulas entre `$...$`).
    """

    slug: str
    title: str
    objectives: list[str]
    cards: list[LearnCardRead]
    theory: str


class LessonProgressRead(BaseModel):
    # Ejercicios distintos ya respondidos bien / ejercicios de la lección.
    completed: int
    total: int


class ExerciseInstanceRead(BaseModel):
    instance_id: uuid.UUID
    exercise: ExercisePublic


class LessonAttemptRead(BaseModel):
    attempt_id: uuid.UUID
    node: NodeRefRead
    # Solo en los nodos de lección; null en repaso y evaluación.
    lesson: LessonRefRead | None
    progress: LessonProgressRead
    current_exercise: ExerciseInstanceRead
    energy: EnergyRead


class CheckRequest(BaseModel):
    answer: ExerciseAnswer


class CheckResultRead(BaseModel):
    correct: bool
    # Se muestran DESPUÉS de Comprobar, nunca antes (CLAUDE.md 5.4).
    correct_answer: str
    explanation: str
    # Solución paso a paso (fórmulas entre `$...$`), con los valores de esta instancia.
    steps: list[str]
    progress: LessonProgressRead
    # El siguiente ejercicio de la cola; null si la lección terminó.
    next_exercise: ExerciseInstanceRead | None
    attempt_completed: bool
    # La energía después de esta respuesta (un fallo gasta).
    energy: EnergyRead


class LessonAttemptSummaryRead(BaseModel):
    attempt_id: uuid.UUID
    node: NodeRefRead
    lesson: LessonRefRead | None
    exercise_count: int
    first_try_correct: int
    accuracy: int
    xp_awarded: int
    concepts: list[str]
    streak: int
    streak_extended: bool
    # El cofre que dejó este intento (se abre en la pantalla "Pulsa para abrir").
    chest_id: uuid.UUID | None
    # Medallas que se ganaron al terminar este intento.
    new_badges: list[BadgeRead]
