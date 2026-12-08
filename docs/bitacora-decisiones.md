# Bitácora de decisiones

Registro de las decisiones de diseño y de producto que no se ven en el código. Cada entrada dice
qué se decidió, qué otras opciones había y por qué se eligió esa. Las más nuevas van al final.

Formato de cada entrada:

- **Fecha**
- **Decisión**
- **Alternativas**
- **Por qué**

---

## 2026-12-08 · Rediseño DuoCircuitos: alcance y forma de trabajo

- **Decisión:** el rediseño se hace en una sola rama, `feature/rediseno-duocircuitos`, en 8 commits
  coherentes: documentación, identidad visual, fórmulas y animaciones, test de nivel (backend),
  onboarding (app), temario nuevo, superusuario de demo y retroalimentación. Las tareas nuevas
  quedan en una sección propia de `task.md`, asignadas a Alex.
- **Alternativas:** una rama y un PR por cada parte; o seguir con el temario y la identidad
  actuales y solo pulir pantallas.
- **Por qué:** las partes dependen entre sí (el temario nuevo usa diagramas y pasos que agrega el
  backend; la app los dibuja), así que revisarlas juntas evita PRs que no se pueden probar solos.
  Los commits separados por módulo mantienen el historial legible (CLAUDE.md 5.5).

## 2026-12-08 · Temario en tres secciones, cada unidad ≈ una semana

- **Decisión:** el camino se reorganiza en tres secciones: (1) CD básica, (2) CD análisis y
  (3) circuitos RC/RL y corriente alterna. La sección 1 empieza muy fácil (qué es una
  resistencia, dos en serie, dos en paralelo) y sube poco a poco hasta potencia. Las lecciones que
  ya estaban en `main` conservan su `id` y se reacomodan dentro de las secciones nuevas.
- **Alternativas:** borrar las lecciones viejas y empezar de cero; o dejar el camino como estaba y
  agregar unidades al final.
- **Por qué:** cambiar un `id` publicado borra el progreso de los alumnos (contenido/CLAUDE.md
  2.1). El importador ya archiva lo que desaparece y mueve unidades entre secciones sin perder
  datos, así que reacomodar es seguro.
