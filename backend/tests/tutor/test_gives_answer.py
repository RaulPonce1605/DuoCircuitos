"""Filtro del asesor (docs/diseno/asesor.md): puede nombrar los conceptos y explicar la teoría,
pero se bloquea si completa el patrón, señala la opción correcta o da el resultado."""

import pytest

from app.services.tutor.guard import gives_answer, reveals_solution
from tests.tutor.test_guard import (
    FILL_PATTERN,
    MULTIPLE_CHOICE,
    MULTIPLE_CHOICE_STATE,
    NUMERIC,
    NUMERIC_STATE,
)


@pytest.mark.parametrize(
    "explanation",
    [
        "La **resistencia** es la oposición al paso de la corriente.",
        "Mientras más resistencia, menos conductancia.",
    ],
)
def test_the_advisor_can_name_the_concept_of_a_fill_pattern(explanation: str) -> None:
    assert reveals_solution("fill_pattern", FILL_PATTERN, {}, explanation)  # el tutor, no
    assert not gives_answer("fill_pattern", FILL_PATTERN, {}, explanation)


@pytest.mark.parametrize("leak", ["G = 1 / R", "Recuerda: G=1/resistencia.", "G = 1/R"])
def test_the_advisor_cannot_complete_the_pattern(leak: str) -> None:
    assert gives_answer("fill_pattern", FILL_PATTERN, {}, leak)


def test_the_advisor_can_explain_the_theory_of_the_correct_option() -> None:
    text = "La resistencia se mide en **ohm**, en honor a Georg Ohm."
    assert reveals_solution("multiple_choice", MULTIPLE_CHOICE, MULTIPLE_CHOICE_STATE, text)
    assert not gives_answer("multiple_choice", MULTIPLE_CHOICE, MULTIPLE_CHOICE_STATE, text)


@pytest.mark.parametrize("leak", ["La respuesta es la B", "Marca la opción b.", "Es la B"])
def test_the_advisor_cannot_point_at_the_correct_option(leak: str) -> None:
    assert gives_answer("multiple_choice", MULTIPLE_CHOICE, MULTIPLE_CHOICE_STATE, leak)


def test_the_advisor_cannot_give_the_numeric_result() -> None:
    assert gives_answer("numeric", NUMERIC, NUMERIC_STATE, "Te sale 24 mA.")
    assert not gives_answer("numeric", NUMERIC, NUMERIC_STATE, "Con 10 V y 5 Ω salen 2 A.")
