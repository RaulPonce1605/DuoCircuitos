"""Valores sorteados dentro de los pasos de solución y las etiquetas de los diagramas.

Notación (contenido/README.md, "Pasos y diagramas"):

- `[[R1]]`            el valor del parámetro: "2200".
- `[[R1 | Ω]]`        con unidad y el prefijo SI que mejor queda: "2.2 kΩ".
- `[[= V / R]]`       el resultado de una expresión con los parámetros (mismo evaluador seguro
                      que `solucion`, sin `eval`).
- `[[= V / R | A]]`   la expresión con unidad: "22.7 mA".

Se usan corchetes dobles y no llaves porque las fórmulas de los pasos ya usan llaves
(`\\frac{V}{R}`).
"""

import re
from collections.abc import Mapping

from app.services.exercises.formula import Formula, FormulaError
from app.services.exercises.units import format_number, format_quantity

TEMPLATE = re.compile(r"\[\[\s*(=)?\s*([^\]|]+?)\s*(?:\|\s*([^\]]+?)\s*)?\]\]")


def render(text: str, params: Mapping[str, float]) -> str:
    """Sustituye cada `[[...]]` por su valor. El temario ya se validó: no debería fallar."""

    def value_of(match: re.Match[str]) -> str:
        is_expression, body, unit = match.groups()
        value = Formula(body).evaluate(params) if is_expression else params[body]
        return format_quantity(value, unit) if unit else format_number(value)

    return TEMPLATE.sub(value_of, text)


def template_errors(text: str, param_names: set[str]) -> list[str]:
    """Problemas de los `[[...]]` de un texto (para el validador del temario)."""
    errors: list[str] = []
    for match in TEMPLATE.finditer(text):
        is_expression, body, _unit = match.groups()
        if is_expression:
            try:
                unknown = Formula(body).variables - param_names
            except FormulaError as exc:
                errors.append(f"'[[= {body}]]': {exc}")
                continue
            errors.extend(
                f"'[[= {body}]]' usa '{name}', que no está en 'parametros'"
                for name in sorted(unknown)
            )
        elif body not in param_names:
            errors.append(f"'[[{body}]]' no está en 'parametros'")
    leftover = TEMPLATE.sub("", text)
    if "[[" in leftover or "]]" in leftover:
        errors.append("hay corchetes '[[' o ']]' sin cerrar")
    return errors
