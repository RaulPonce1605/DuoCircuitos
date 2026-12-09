# Asesor

Pestaña **Asesor**: un chat con la mascota (Volti) que sabe en qué va el alumno y le enseña según eso. Complementa al tutor: el tutor da pistas sobre **un** ejercicio dentro de la lección; el asesor platica de todo el temario fuera de las lecciones.

## Qué ve el alumno

1. **Diagnóstico personal** (funciona aunque no haya IA): precisión reciente, la unidad en la que va, en qué lecciones le va muy bien, en cuáles se equivoca más, cuál sigue, su racha y cuántas lecciones lleva.
2. **Conversación** guardada con el asesor, con burbujas del alumno y de Volti.
3. **Preguntas sugeridas** armadas con su diagnóstico ("Explícame *concepto* con un ejemplo", "¿Qué voy a ver en *lección*?", "¿Cómo subo mi precisión?"...).
4. **Barra para escribir** (máximo 500 caracteres) y cuántos mensajes le quedan en la hora.
5. **Nueva conversación**: vacía el chat.

Sin proveedor de LLM configurado el diagnóstico se ve igual y la barra se cambia por un aviso.

## Lo que sabe del alumno

`backend/app/services/advisor/profile.py`, todo desde la base:

| Dato | Cómo se calcula |
|---|---|
| Precisión | Promedio de las últimas 10 lecciones terminadas |
| Lecciones terminadas / total | Nodos de lección completados del camino |
| Unidad y lección que siguen | El nodo actual del camino |
| Le va muy bien | Lecciones con 3 o más respuestas al primer intento y 10 % de errores o menos |
| Debe reforzar | Lecciones con 3 o más respuestas al primer intento y 30 % de errores o más |

## Prompt

`backend/app/services/advisor/prompt.py`. Incluye reglas, los datos de arriba, todas las lecciones del camino en orden (título, si ya la terminó, si es la siguiente o si aún no llega, y sus conceptos) y la teoría completa **solo** de las lecciones a reforzar y de la siguiente. Nunca incluye enunciados, soluciones, respuestas aceptadas ni explicaciones de ejercicios (hay una prueba que lo revisa con todo el temario).

Explica con libertad: analogías, ejemplos completos con sus propios valores, comparaciones y una mini pregunta al final. Reglas principales: enseñar solo temas del temario, no resolver ejercicios de las lecciones (enseñar el método con otros valores o mandar a "Pedir ayuda"), respuestas de hasta 200 palabras, solo **negritas** y listas con guion.

El modelo recibe los últimos `ADVISOR_CONTEXT_MESSAGES` mensajes de la conversación (12 por defecto).

## Filtro

Toda respuesta del modelo se revisa contra los ejercicios que el alumno tiene **sin responder** (los 40 más recientes de intentos sin terminar) con `answer_spans` de cada validador. Es más permisivo que el `solution_spans` del tutor: el asesor sí puede nombrar el concepto (decir "corriente" aunque sea la palabra de un hueco pendiente, o explicar la teoría de una opción), pero se bloquea si completa el patrón del hueco ("La corriente se mide..."), señala la opción correcta ("la B") o da el resultado numérico dentro de la tolerancia. Si la respuesta da una solución, se guarda como `blocked` sin contenido y la app muestra su propio aviso. Una respuesta vacía o de más de 3000 caracteres cuenta como fallo (`advisor_failed`) y no se guarda nada.

## Límites y errores

| Variable | Por defecto | Qué hace |
|---|---|---|
| `ADVISOR_REQUESTS_PER_HOUR` | 20 | Respuestas del asesor por alumno por hora |
| `ADVISOR_CONTEXT_MESSAGES` | 12 | Mensajes anteriores que recibe el modelo |

Vaciar la conversación solo **oculta** los mensajes (`hidden`): siguen contando para el límite por hora.

| Código | HTTP | Cuándo |
|---|---|---|
| `advisor_unavailable` | 503 | No hay `LLM_PROVIDER` configurado |
| `advisor_failed` | 503 | El proveedor no respondió o respondió algo inválido |
| `advisor_rate_limited` | 429 | Se acabaron los mensajes de la hora |

## API

| Método | Ruta | Respuesta |
|---|---|---|
| `GET` | `/advisor` | `AdvisorOverviewRead`: diagnóstico, si hay IA, mensajes que le quedan y la conversación |
| `POST` | `/advisor/messages` | `AdvisorExchangeRead`: la pregunta guardada y la respuesta |
| `DELETE` | `/advisor/messages` | `AdvisorOverviewRead` ya sin mensajes |
