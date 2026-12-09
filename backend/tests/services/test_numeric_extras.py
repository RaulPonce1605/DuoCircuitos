"""Diagramas y pasos de solución en los ejercicios numéricos (contenido/README.md)."""

from random import Random

import pytest

from app.content_import.schema import NumericExercise
from app.schemas.exercises import NumericPublic
from app.services.exercises import get_validator
from app.services.exercises.templating import render, template_errors

SPEC = NumericExercise.model_validate(
    {
        "id": "num-diagrama",
        "tipo": "numeric",
        "enunciado": "Una fuente de {V} V alimenta dos resistores en serie de {R1} Ω y {R2} Ω.",
        "parametros": {
            "V": {"min": 12, "max": 12, "paso": 1},
            "R1": {"min": 1000, "max": 1000, "paso": 100},
            "R2": {"min": 2200, "max": 2200, "paso": 100},
        },
        "solucion": "V / (R1 + R2)",
        "unidad": "A",
        "tolerancia": {"tipo": "relativa", "valor": 0.02},
        "explicacion": "En serie la resistencia total es la suma.",
        "pistas": ["¿Cómo se suman resistencias en serie?", "Usa la Ley de Ohm."],
        "pasos": [
            r"Suma las resistencias: $R_T = R_1 + R_2 = [[= R1 + R2 | Ω]]$",
            r"Divide: $I = \frac{V}{R_T} = \frac{[[V]]}{[[= R1 + R2]]} = [[= V / (R1 + R2) | A]]$",
        ],
        "diagrama": {
            "elementos": [
                {
                    "id": "v1",
                    "tipo": "fuente_voltaje",
                    "desde": [0, 2],
                    "hasta": [0, 0],
                    "etiqueta": "[[V | V]]",
                },
                {
                    "id": "r1",
                    "tipo": "resistor",
                    "desde": [0, 0],
                    "hasta": [2, 0],
                    "etiqueta": "R1 = [[R1 | Ω]]",
                },
                {
                    "id": "r2",
                    "tipo": "resistor",
                    "desde": [2, 0],
                    "hasta": [2, 2],
                    "etiqueta": "R2 = [[R2 | Ω]]",
                },
                {"id": "w1", "tipo": "cable", "desde": [2, 2], "hasta": [0, 2]},
            ],
        },
    }
)


def test_public_view_draws_the_circuit_with_the_drawn_values() -> None:
    validator = get_validator("numeric")
    state = validator.generate_state(SPEC, Random(1))
    public = validator.public_view(SPEC, state)

    assert isinstance(public, NumericPublic)
    assert public.diagram is not None
    labels = [element.label for element in public.diagram.elements]
    assert labels == ["12 V", "R1 = 1 kΩ", "R2 = 2.2 kΩ", None]
    assert public.diagram.elements[0].kind == "voltage_source"
    # El diagrama no dice el resultado.
    assert "mA" not in public.model_dump_json()


def test_steps_are_rendered_with_the_instance_values() -> None:
    validator = get_validator("numeric")
    state = validator.generate_state(SPEC, Random(1))

    steps = validator.solution_steps(SPEC, state)

    assert steps[0] == r"Suma las resistencias: $R_T = R_1 + R_2 = 3.2 kΩ$"
    assert steps[1] == r"Divide: $I = \frac{V}{R_T} = \frac{12}{3200} = 3.75 mA$"


def test_other_types_return_their_steps_as_written() -> None:
    from app.content_import.schema import MultipleChoiceExercise

    spec = MultipleChoiceExercise.model_validate(
        {
            "id": "mc",
            "tipo": "multiple_choice",
            "enunciado": "¿?",
            "opciones": ["a", "b"],
            "correcta": 0,
            "explicacion": "e",
            "pistas": ["x", "y"],
            "pasos": ["Primero", "Después"],
        }
    )
    validator = get_validator("multiple_choice")
    assert validator.solution_steps(spec, {}) == ["Primero", "Después"]


def test_steps_are_optional() -> None:
    spec = NumericExercise.model_validate(
        SPEC.model_dump(by_alias=True, exclude={"steps", "diagram"})
    )
    validator = get_validator("numeric")
    state = validator.generate_state(spec, Random(1))
    assert validator.solution_steps(spec, state) == []
    public = validator.public_view(spec, state)
    assert isinstance(public, NumericPublic)
    assert public.diagram is None


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("[[R]]", "2200"),
        ("[[R | Ω]]", "2.2 kΩ"),
        ("[[= V / R]]", "0.005455"),
        ("[[= V / R | A]]", "5.45 mA"),
        ("sin valores", "sin valores"),
    ],
)
def test_render(text: str, expected: str) -> None:
    assert render(text, {"V": 12, "R": 2200}) == expected


@pytest.mark.parametrize(
    ("text", "problem"),
    [
        ("[[X]]", "'[[X]]' no está en 'parametros'"),
        ("[[= V / X]]", "usa 'X'"),
        ("[[= V +]]", "'[[= V +]]'"),
        ("[[V", "sin cerrar"),
    ],
)
def test_template_errors(text: str, problem: str) -> None:
    errors = template_errors(text, {"V", "R"})
    assert any(problem in error for error in errors), errors


def test_template_errors_accepts_valid_text() -> None:
    assert template_errors(r"$I = \frac{[[V]]}{[[R | Ω]]} = [[= V/R | A]]$", {"V", "R"}) == []
