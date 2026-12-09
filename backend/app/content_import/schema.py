"""Modelos del temario (`contenido/`).

Los archivos usan claves en español; aquí se traducen a atributos en inglés con alias.
El formato está documentado en `contenido/README.md`.
"""

from typing import Annotated, Literal, Self

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

ID_PATTERN = r"^[a-z0-9]+(-[a-z0-9]+)*$"

SyllabusId = Annotated[str, Field(pattern=ID_PATTERN)]
NonEmptyStr = Annotated[str, Field(min_length=1)]


class SyllabusModel(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True, frozen=True)


# --- camino.yaml -----------------------------------------------------------------------------


class PathNode(SyllabusModel):
    type: Literal["leccion", "repaso", "cofre", "evaluacion"] = Field(alias="tipo")
    lesson: SyllabusId | None = Field(default=None, alias="leccion")

    @model_validator(mode="after")
    def _lesson_only_on_lesson_nodes(self) -> Self:
        if self.type == "leccion" and self.lesson is None:
            raise ValueError("un nodo 'leccion' necesita el campo 'leccion'")
        if self.type != "leccion" and self.lesson is not None:
            raise ValueError(f"un nodo '{self.type}' no lleva el campo 'leccion'")
        return self


class PathUnit(SyllabusModel):
    id: SyllabusId
    title: NonEmptyStr = Field(alias="titulo")
    nodes: list[PathNode] = Field(alias="nodos", min_length=1)


class PathSection(SyllabusModel):
    id: SyllabusId
    title: NonEmptyStr = Field(alias="titulo")
    units: list[PathUnit] = Field(alias="unidades", min_length=1)


class PathStage(SyllabusModel):
    id: SyllabusId
    title: NonEmptyStr = Field(alias="titulo")
    sections: list[PathSection] = Field(alias="secciones", min_length=1)


class LearningPath(SyllabusModel):
    stages: list[PathStage] = Field(alias="etapas", min_length=1)


# --- Ejercicios ------------------------------------------------------------------------------


class ExerciseBase(SyllabusModel):
    id: SyllabusId
    prompt: NonEmptyStr = Field(alias="enunciado")
    explanation: NonEmptyStr = Field(alias="explicacion")
    hints: list[NonEmptyStr] = Field(alias="pistas", min_length=2)
    # Solución paso a paso con fórmulas (`$...$`). Se muestra solo DESPUÉS de Comprobar, como la
    # explicación. En `numeric` puede usar `[[param]]` y `[[= expr | unidad]]`.
    steps: list[NonEmptyStr] = Field(default_factory=list, alias="pasos")


class MultipleChoiceExercise(ExerciseBase):
    type: Literal["multiple_choice"] = Field(alias="tipo")
    options: list[NonEmptyStr] = Field(alias="opciones", min_length=2)
    correct: int = Field(alias="correcta", ge=0)

    @model_validator(mode="after")
    def _correct_in_range(self) -> Self:
        if self.correct >= len(self.options):
            raise ValueError(
                f"'correcta' es {self.correct} pero solo hay {len(self.options)} opciones"
            )
        if len({option.casefold() for option in self.options}) != len(self.options):
            raise ValueError("hay opciones repetidas")
        return self


class FillPatternExercise(ExerciseBase):
    type: Literal["fill_pattern"] = Field(alias="tipo")
    accepted_answers: list[NonEmptyStr] = Field(alias="respuestas_aceptadas", min_length=1)


class NumericParameter(SyllabusModel):
    min: float
    max: float
    step: float = Field(alias="paso", gt=0)

    @model_validator(mode="after")
    def _range_is_valid(self) -> Self:
        if self.min > self.max:
            raise ValueError(f"min ({self.min}) es mayor que max ({self.max})")
        steps = (self.max - self.min) / self.step
        if abs(steps - round(steps)) > 1e-6:
            raise ValueError("(max - min) debe ser múltiplo de 'paso'")
        return self

    def values(self) -> list[float]:
        count = round((self.max - self.min) / self.step)
        return [round(self.min + i * self.step, 10) for i in range(count + 1)]


class Tolerance(SyllabusModel):
    type: Literal["relativa", "absoluta"] = Field(alias="tipo")
    value: float = Field(alias="valor", gt=0)


class NumericExercise(ExerciseBase):
    type: Literal["numeric"] = Field(alias="tipo")
    parameters: dict[str, NumericParameter] = Field(alias="parametros", min_length=1)
    solution: NonEmptyStr = Field(alias="solucion")
    unit: NonEmptyStr = Field(alias="unidad")
    tolerance: Tolerance = Field(alias="tolerancia")
    # Dibujo del circuito del problema (solo se muestra; no se toca). Las etiquetas pueden usar
    # `[[param | unidad]]` para mostrar los valores sorteados.
    diagram: "Diagram | None" = Field(default=None, alias="diagrama")

    @field_validator("parameters")
    @classmethod
    def _parameter_names(cls, value: dict[str, NumericParameter]) -> dict[str, NumericParameter]:
        for name in value:
            if not name.isidentifier():
                raise ValueError(f"nombre de parámetro inválido: {name!r}")
        return value


# Lo que se puede dibujar en un diagrama. "cable" une puntos y no se puede tocar.
DiagramKind = Literal[
    "cable",
    "resistor",
    "capacitor",
    "inductor",
    "fuente_voltaje",
    "fuente_corriente",
    "amperimetro",
    "voltimetro",
    "interruptor",
    "foco",
    "fuente_voltaje_dependiente",
    "fuente_corriente_dependiente",
]
DIAGRAM_MAX_COORD = 12
ELEMENT_ID_PATTERN = r"^[a-z][a-z0-9]*$"
Point = tuple[int, int]


def _check_point(point: Point) -> Point:
    if not all(0 <= value <= DIAGRAM_MAX_COORD for value in point):
        raise ValueError(f"el punto {list(point)} sale de la cuadrícula 0..{DIAGRAM_MAX_COORD}")
    return point


class DiagramElement(SyllabusModel):
    id: Annotated[str, Field(pattern=ELEMENT_ID_PATTERN)]
    kind: DiagramKind = Field(alias="tipo")
    start: Point = Field(alias="desde")
    end: Point = Field(alias="hasta")
    label: NonEmptyStr | None = Field(default=None, alias="etiqueta")

    @model_validator(mode="after")
    def _valid_segment(self) -> Self:
        _check_point(self.start)
        _check_point(self.end)
        if self.start == self.end:
            raise ValueError(f"'{self.id}' empieza y termina en el mismo punto")
        if self.start[0] != self.end[0] and self.start[1] != self.end[1]:
            raise ValueError(f"'{self.id}' debe ser horizontal o vertical")
        if self.kind != "cable" and self.label is None:
            raise ValueError(f"'{self.id}' necesita 'etiqueta' (solo los cables van sin ella)")
        return self


class DiagramNode(SyllabusModel):
    point: Point = Field(alias="punto")
    label: NonEmptyStr = Field(alias="etiqueta")

    @field_validator("point")
    @classmethod
    def _inside(cls, value: Point) -> Point:
        return _check_point(value)


class Diagram(SyllabusModel):
    elements: list[DiagramElement] = Field(alias="elementos", min_length=2)
    nodes: list[DiagramNode] = Field(default_factory=list, alias="nodos")

    @model_validator(mode="after")
    def _unique(self) -> Self:
        ids = [element.id for element in self.elements]
        if len(set(ids)) != len(ids):
            raise ValueError("hay elementos con el mismo id")
        labels = [element.label.casefold() for element in self.elements if element.label]
        if len(set(labels)) != len(labels):
            raise ValueError("hay elementos con la misma etiqueta")
        return self


class CircuitDiagramExercise(ExerciseBase):
    """Tocar en un diagrama los elementos que piden (uno o varios)."""

    type: Literal["circuit_diagram"] = Field(alias="tipo")
    diagram: Diagram = Field(alias="diagrama")
    correct: list[Annotated[str, Field(pattern=ELEMENT_ID_PATTERN)]] = Field(
        alias="correctos", min_length=1
    )

    @model_validator(mode="after")
    def _correct_are_touchable(self) -> Self:
        if len(set(self.correct)) != len(self.correct):
            raise ValueError("'correctos' repite elementos")
        by_id = {element.id: element for element in self.diagram.elements}
        for element_id in self.correct:
            element = by_id.get(element_id)
            if element is None:
                raise ValueError(f"'correctos' tiene '{element_id}', que no está en el diagrama")
            if element.kind == "cable":
                raise ValueError(f"'{element_id}' es un cable: los cables no se pueden tocar")
        return self

    def correct_labels(self) -> list[str]:
        """Las etiquetas de los elementos correctos, en el orden del diagrama."""
        chosen = set(self.correct)
        return [e.label for e in self.diagram.elements if e.id in chosen and e.label]


NumericExercise.model_rebuild()


Exercise = Annotated[
    MultipleChoiceExercise | FillPatternExercise | NumericExercise | CircuitDiagramExercise,
    Field(discriminator="type"),
]


# --- Aprende (teoría antes de los ejercicios) --------------------------------------------------


class LearnExample(SyllabusModel):
    """Un ejemplo resuelto con valores fijos (sin `[[...]]`): enunciado y pasos con `$...$`."""

    prompt: NonEmptyStr = Field(alias="enunciado")
    steps: list[NonEmptyStr] = Field(alias="pasos", min_length=1)


class LearnCard(SyllabusModel):
    """Una tarjeta de la pantalla "Aprende": un concepto, su fórmula, un dibujo y un ejemplo."""

    title: NonEmptyStr = Field(alias="titulo")
    # Texto corto con fórmulas entre `$...$`.
    text: NonEmptyStr = Field(alias="texto")
    # La fórmula clave de la tarjeta, sin `$` (se dibuja grande).
    formula: NonEmptyStr | None = None
    diagram: Diagram | None = Field(default=None, alias="diagrama")
    example: LearnExample | None = Field(default=None, alias="ejemplo")


# --- Ejemplos resueltos paso a paso (`recorridos/<unidad>.yaml`) -------------------------------


class WalkthroughState(SyllabusModel):
    """Lo que ya se sabe de un elemento (o de un equivalente como "Req") en ese paso."""

    name: NonEmptyStr = Field(alias="nombre")
    resistance: NonEmptyStr | None = Field(default=None, alias="resistencia")
    voltage: NonEmptyStr | None = Field(default=None, alias="voltaje")
    current: NonEmptyStr | None = Field(default=None, alias="corriente")
    power: NonEmptyStr | None = Field(default=None, alias="potencia")
    # Otro dato que no es R, V, I ni P: constante de tiempo, carga, energía, factor de potencia...
    note: NonEmptyStr | None = Field(default=None, alias="nota")


class WalkthroughBar(SyllabusModel):
    label: NonEmptyStr = Field(alias="etiqueta")
    value: float = Field(alias="valor")


class WalkthroughChart(SyllabusModel):
    """Gráfica de barras de una magnitud (voltajes, corrientes o potencias) en ese paso."""

    title: NonEmptyStr = Field(alias="titulo")
    unit: NonEmptyStr = Field(alias="unidad")
    bars: list[WalkthroughBar] = Field(alias="barras", min_length=1)


class WalkthroughStep(SyllabusModel):
    # Lo que pasa en este paso, con fórmulas entre `$...$`.
    text: NonEmptyStr = Field(alias="texto")
    # Si el circuito cambia (se reduce o se transforma), el nuevo dibujo desde este paso.
    diagram: Diagram | None = Field(default=None, alias="diagrama")
    # Ids de los elementos del dibujo actual que se iluminan en este paso.
    highlight: list[Annotated[str, Field(pattern=ELEMENT_ID_PATTERN)]] = Field(
        default_factory=list, alias="resaltar"
    )
    # Valores nuevos: se suman a los de los pasos anteriores (por `nombre`).
    state: list[WalkthroughState] = Field(default_factory=list, alias="estado")
    # Borra la tabla de estado antes de agregar la de este paso.
    reset_state: bool = Field(default=False, alias="limpiar")
    chart: WalkthroughChart | None = Field(default=None, alias="grafica")


class Walkthrough(SyllabusModel):
    id: SyllabusId
    title: NonEmptyStr = Field(alias="titulo")
    description: NonEmptyStr = Field(alias="descripcion")
    diagram: Diagram = Field(alias="diagrama")
    steps: list[WalkthroughStep] = Field(alias="pasos", min_length=2)


class UnitWalkthroughs(SyllabusModel):
    unit: SyllabusId = Field(alias="unidad")
    walkthroughs: list[Walkthrough] = Field(alias="recorridos", min_length=1)


# --- Lección ---------------------------------------------------------------------------------


class LessonFrontmatter(SyllabusModel):
    id: SyllabusId
    unit: SyllabusId = Field(alias="unidad")
    title: NonEmptyStr = Field(alias="titulo")
    objectives: list[NonEmptyStr] = Field(alias="objetivos", min_length=1)
    concepts: list[NonEmptyStr] = Field(alias="conceptos", min_length=1)
    # Tarjetas que se ven antes del primer ejercicio. Si no hay, la app muestra la teoría.
    learn: list[LearnCard] = Field(default_factory=list, alias="aprende")
    exercises: list[Exercise] = Field(alias="ejercicios", min_length=1)


class Lesson(SyllabusModel):
    frontmatter: LessonFrontmatter
    theory: str
