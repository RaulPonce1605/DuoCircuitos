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

## 2026-12-08 · Identidad: paleta, logo y mascota robot

- **Decisión:** paleta violeta eléctrico (`#4A3FD1`) con ámbar de LED como acento y un amarillo
  "chispa" solo decorativo. Logo SVG propio: una "D" de pista de circuito cerrada por un resistor.
  Mascota: Volti, un robot vintage de cabeza cuadrada y dos antenas, con cuatro estados de ánimo;
  cuatro robots secundarios (Ohmi, Capi, Indu, Faradia) con otra forma de cabeza y otro color.
  Todo dibujado en código con `react-native-svg` y animado con Reanimated.
- **Alternativas:** mantener la paleta verde azulado y cobre anterior; ilustraciones en PNG o
  Lottie; una mascota animal.
- **Por qué:** la paleta anterior era sobria y se sentía apagada para una app de juego; el violeta
  y el ámbar no se parecen a la marca de referencia (CLAUDE.md 1.7) y pasan las pruebas de
  contraste AA en los dos temas. El SVG escala en cualquier pantalla, sigue el tema claro/oscuro,
  no agrega dependencias y deja cambiar el estado de ánimo con una prop. Un robot encaja con
  circuitos y evita cualquier parecido con mascotas animales conocidas. Los personajes se
  distinguen por silueta y no solo por color (accesibilidad).
- **Nota técnica:** Reanimated 4 necesita el motor nativo de worklets; en Jest se usa un mock
  mínimo propio (`app/jest/reanimated-mock.tsx`) porque el oficial también lo carga.

## 2026-12-08 · Fórmulas con un subconjunto de LaTeX dibujado con vistas nativas

- **Decisión:** las fórmulas del temario se escriben entre `$...$` con un subconjunto pequeño de
  LaTeX (`\frac`, `_`, `^`, `\sqrt`, símbolos griegos, `\text`) y la app las dibuja con su propio
  parser y vistas de React Native: fracciones apiladas, subíndices y unidades con la tipografía
  del tema.
- **Alternativas:** KaTeX/MathJax en un WebView; imágenes PNG de cada fórmula; texto plano
  (`R_T = (R1·R2)/(R1+R2)`).
- **Por qué:** un WebView es pesado, lento al hacer scroll y se ve distinto en web y móvil; las
  imágenes no siguen el tema oscuro ni se pueden corregir sin herramientas. El parser es corto, se
  prueba con Jest, no agrega dependencias y un comando desconocido se muestra tal cual en lugar de
  romper la pantalla. La sintaxis es la que el equipo ya usaba en `docs/material/`.

## 2026-12-08 · Animaciones cortas con Reanimated y respeto a "reducir movimiento"

- **Decisión:** entradas de 260 ms para ejercicios y retroalimentación, pulso en el nodo actual,
  barra de progreso que avanza suave y sacudida al fallar. Duraciones en `theme.motion`.
- **Alternativas:** `Animated` de React Native; Lottie; sin animaciones.
- **Por qué:** Reanimated ya venía con Expo y corre en el hilo de UI, así que no traba la lección.
  Duraciones cortas acompañan sin hacer esperar. Con "reducir movimiento" todo aparece sin
  animación (accesibilidad).
