# Onboarding y test de nivel

Al crear su cuenta, el alumno ve una bienvenida con la mascota (Volti) y dice cuánto sabe de circuitos. Según eso hace un test corto que lo ubica en el camino. Las decisiones y alternativas están en `docs/bitacora-decisiones.md`.

## Flujo

1. **Bienvenida:** Volti saluda y explica en dos frases qué es DuoCircuitos.
2. **¿Cuánto sabes?** Tres opciones:
   - **Sé poco** (`little`): sin test; empieza en la primera unidad.
   - **Sé algo** (`some`): `PLACEMENT_QUESTIONS_SOME` preguntas (4) de las unidades de la **primera sección**.
   - **Sé mucho** (`lots`): `PLACEMENT_QUESTIONS_LOTS` preguntas (5) de todas las secciones **menos la última**, para que siempre quede algo nuevo.
3. **Test:** preguntas de opción múltiple, una por unidad, repartidas de forma pareja entre las unidades del nivel (siempre la primera y la última). Cada pregunta es la primera de opción múltiple de la unidad en el orden del camino: sale del temario, no se escribe aparte.
4. **Resultado:** el alumno queda en la **primera unidad cuya pregunta falló**. Si acertó todas, en la unidad que sigue a la última evaluada. Todas las unidades anteriores se marcan completadas (sus nodos, cofres incluidos, sin EXP ni monedas: no se ganaron jugando).

## Reglas

- El backend elige las preguntas, baraja las opciones y califica (CLAUDE.md 5.4). La app solo manda el índice que eligió el alumno.
- El orden de las opciones se baraja con una semilla fija por alumno y pregunta: no hay que guardar nada entre pedir el test y responderlo, y recargar la pantalla muestra lo mismo.
- El test se hace **una sola vez** (`placement_already_done`). Las cuentas que ya existían antes del onboarding se marcan como hechas en la migración.
- No gasta energía ni da EXP: es un diagnóstico, no una lección.

## API

| Ruta | Qué hace |
|---|---|
| `GET /placement?level=little\|some\|lots` | Las preguntas del nivel, sin respuestas |
| `POST /placement` `{ level, answers: [{ question_id, option }] }` | Califica, ubica y devuelve `placed_unit`, `correct`, `total`, `skipped_units` |
| `GET /me` → `placement_done` | Si es `false`, la app muestra el onboarding |
