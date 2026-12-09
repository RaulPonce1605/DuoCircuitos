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

## 2026-12-08 · Test de nivel: preguntas del temario y ubicación en el backend

- **Decisión:** el alumno elige "sé poco / algo / mucho". Con "algo" o "mucho" contesta 4 o 5
  preguntas de opción múltiple, una por unidad, repartidas entre las unidades de su nivel. Queda
  en la primera unidad que falló y lo anterior se marca completado. Las preguntas son la primera
  de opción múltiple de cada unidad; el orden de las opciones se baraja con una semilla fija por
  alumno, así que no hay tabla nueva para el test. Detalle en `docs/diseno/onboarding.md`.
- **Alternativas:** un archivo aparte de preguntas de diagnóstico en `contenido/`; calificar en
  la app; un test adaptativo que sube o baja de dificultad.
- **Por qué:** reutilizar ejercicios del temario mantiene una sola fuente (CLAUDE.md 5.3) y el
  test se actualiza solo cuando cambia el camino. Calificar en el backend evita que se manipule la
  ubicación (5.4). Un test adaptativo era más preciso pero más largo de construir y de probar; con
  una pregunta por unidad y "primer fallo" la regla se explica en una frase. "Mucho" deja fuera la
  última sección para que nadie quede sin nada que aprender.

## 2026-12-08 · Diagrama y pasos de solución en los ejercicios de cálculo

- **Decisión:** un ejercicio `numeric` puede llevar `diagrama` (mismo formato que
  `circuit_diagram`, solo para mostrar) y cualquier ejercicio puede llevar `pasos`, la solución
  paso a paso con fórmulas. Los valores sorteados se insertan con `[[R1 | Ω]]` y
  `[[= V / R | A]]`, que el backend calcula con el mismo evaluador seguro de `solucion`. Los pasos
  viajan solo en la respuesta de Comprobar. Se agregan fuentes dependientes (rombo) al diagrama.
- **Alternativas:** imágenes PNG de cada circuito; dibujar el circuito en la app a partir de una
  lista de conexiones; calcular los pasos en la app.
- **Por qué:** el formato de cuadrícula ya existía, se valida y se dibuja en SVG; reutilizarlo
  no agrega un segundo sistema. Las imágenes no muestran los valores sorteados y no se pueden
  revisar en un PR. Calcular en la app enviaría la fórmula al cliente (CLAUDE.md 5.4). Se usan
  `[[...]]` y no `{...}` porque las llaves ya son de las fórmulas (`\frac{V}{R}`).
- **Nota:** en YAML, `"\frac"` entre comillas dobles se convierte en un salto de página. El
  validador ahora rechaza caracteres de control y el formato pide comillas simples.

## 2026-12-08 · Onboarding como pantalla propia antes de las pestañas

- **Decisión:** la ruta `/bienvenida` muestra el onboarding en cuatro pasos (bienvenida,
  "¿cuánto sabes?", test y resultado). Las pestañas redirigen ahí mientras `/me` diga
  `placement_done: false`. El test no muestra si cada respuesta fue correcta: solo el resultado
  final y dónde empieza. Cada pregunta la "hace" uno de los robots secundarios.
- **Alternativas:** un modal encima del camino; preguntar el nivel en el registro; corregir cada
  pregunta como en una lección.
- **Por qué:** una ruta propia se puede probar sola y no se mezcla con la navegación de
  pestañas. Preguntar en el registro alargaba un formulario que ya tiene 3 campos. Sin
  corrección por pregunta el test es más rápido y se siente como diagnóstico, no como examen.

## 2026-12-08 · Temario en tres secciones sin cambiar ids

- **Decisión:** el camino queda en tres secciones: **CD básica** (magnitudes y resistencia →
  serie → paralelo → mixtos → conversiones → Ley de Ohm y corrientes → potencia), **CD análisis**
  (Kirchhoff → nodos → mallas → superposición y transformación de fuentes → estrella-delta →
  Thévenin y Norton, con fuentes dependientes en nodos, mallas y Thévenin) y **RC, RL y CA**
  (RC → RL → fasores e impedancia → potencia en CA). Son 16 unidades, una por semana. Las lecciones
  que ya existían conservan su id y se movieron de unidad cuando el orden lo pedía (`ohm-02` pasa a
  Potencia y `sp-02` a Ley de Ohm y corrientes). Todo cálculo lleva `diagrama`, `pasos`,
  explicación y dos o más pistas; cada unidad tiene al menos una opción múltiple para el test de
  nivel.
- **Alternativas:** renumerar las unidades (u01 a u16 en orden) y renombrar lecciones; dejar la
  Ley de Ohm al principio como estaba; escribir el temario nuevo en otra carpeta.
- **Por qué:** el progreso de los alumnos se liga a los ids (contenido/CLAUDE.md 2.1), así que
  renombrar habría borrado avances; el orden vive solo en `camino.yaml` y el importador mueve las
  lecciones de unidad sin perder nada. La Ley de Ohm se movió después de conversiones porque los
  cálculos de corriente necesitan pasar kΩ y mA a la unidad base. Por eso los números de las
  unidades ya no siguen el orden del camino (está anotado en `camino.yaml`).
- **Nota:** la app dibuja solo el subconjunto de LaTeX de `contenido/README.md`; funciones como
  cos, sen o arctan se escriben con `\text{...}`.

## 2026-12-08 · Superusuario de demo con una columna y un comando

- **Decisión:** la tabla `users` gana `is_superuser` (migración `3a7c5e9b1d24`, falso por defecto).
  El comando `uv run python -m app.seed_superuser` crea o actualiza la cuenta con
  `SUPERUSER_EMAIL` y `SUPERUSER_PASSWORD` del `.env` y le marca el test de nivel como hecho. Para
  esa cuenta el camino calcula todos los nodos como disponibles (sin tocar el progreso guardado) y
  la energía nunca se gasta. `GET /me` expone `is_superuser` para que la app lo sepa.
- **Alternativas:** marcar todos los nodos como completados en la base de datos; un correo fijo
  en el código; una ruta de administración para promover cuentas; desactivar la energía con una
  variable global.
- **Por qué:** completar nodos a mano inventaría EXP, rachas y cofres que no se ganaron, y al
  agregar lecciones habría que repetirlo; con la bandera, lo nuevo aparece desbloqueado solo. Las
  credenciales en `.env` cumplen la regla de secretos y cada integrante tiene la suya. Sin ruta de
  administración no hay forma de volverse superusuario desde la API. La energía se salta solo para
  esa cuenta, así la demo no cambia cómo juegan los demás.

## 2026-12-08 · Retroalimentación con pasos, robots y diagrama compartido

- **Decisión:** el panel de Comprobar muestra un mensaje de ánimo, la explicación y la lista
  "Paso a paso" con fórmulas (`RichText`), y a Volti feliz o triste según el resultado; si fue
  incorrecto, el panel tiembla. Cada ejercicio lo "pregunta" uno de los personajes, que va rotando
  y reacciona igual. El dibujo del circuito pasó a `CircuitDrawing`, que usan tanto el ejercicio de
  diagrama (con zonas tocables encima) como los numéricos (solo lectura). Las fuentes dependientes
  se dibujan con rombo.
- **Alternativas:** abrir los pasos en otra pantalla o en un modal; mensajes de ánimo al azar;
  copiar el dibujo del diagrama dentro del componente numérico.
- **Por qué:** los pasos sirven justo cuando se acaba de fallar, así que van en el mismo panel
  sin un toque extra. El mensaje se elige con una suma sobre el id de la instancia: cambia entre
  ejercicios pero es estable en cada uno, y las pruebas no dependen del azar. Un solo dibujo evita
  que los dos tipos de ejercicio se vean distinto. La app solo muestra lo que el backend devuelve
  después de Comprobar; los pasos nunca llegan antes.

## 2026-12-08 · Pantalla "Aprende" antes de cada lección

- **Decisión:** cada lección abre con la pantalla "Aprende": tarjetas con el concepto, la fórmula
  clave, el dibujo del circuito y un ejemplo resuelto, explicadas por Volti. Se escriben en el
  campo opcional `aprende` del frontmatter (formato en `contenido/README.md`, sección 2.5) y se
  guardan en `lessons.learn_cards` (migración `5b8d2f7c9e13`). La app las pide con
  `GET /lessons/{slug}/learn`, que no crea intento ni gasta energía; el intento empieza al pulsar
  "¡A practicar!". Durante la lección, el ícono del libro vuelve a abrirlas sin perder el ejercicio.
  Si una lección aún no tiene tarjetas, cada párrafo de su teoría se muestra como tarjeta.
- **Alternativas:** mostrar solo el Markdown de la teoría; poner la teoría dentro del intento
  (`POST /attempts`); escribir tarjetas como un tipo de ejercicio más.
- **Por qué:** al probar la app, la primera lección pedía calcular sin haber explicado nada. Las
  tarjetas con ejemplo resuelto enseñan antes de preguntar. Un endpoint aparte permite leer la
  teoría antes de gastar energía y volver a abrirla a mitad de la lección. Un tipo de ejercicio
  habría mezclado teoría con validación en el backend.

## 2026-12-08 · Unidad 1 desde los apuntes de clase y orden de los ejercicios

- **Decisión:** la unidad 1 pasa a llamarse "Resistencias, fuentes y potencia" y sigue el orden de
  los apuntes del curso: (1) resistores, fuentes independientes de voltaje y de corriente,
  elementos activos y pasivos (`ohm-01`); (2) corriente y Ley de Ohm con los ejemplos de clase,
  0.5 V con 4.7 kΩ y 20 V con 35 mA (`res-01`); (3) potencia, P = V·I = V²/R = I²·R, la secadora de
  1200 W en 127 V y si un elemento absorbe o entrega (`pot-00`, nueva). Lo que antes abría el
  camino (carga y tiempo, resistividad, amperímetro, conductancia, tolerancia) pasa a `mag-01` y
  `res-02` en la unidad de conversiones. En todas las lecciones, los ejercicios van primero de
  concepto (opción múltiple, completar), luego de diagrama y al final de cálculo, del que tiene
  menos datos al que tiene más.
- **Alternativas:** dejar la unidad como estaba y solo agregar teoría; borrar los ejercicios de
  magnitudes; ordenar los ejercicios a mano lección por lección.
- **Por qué:** empezar con resistividad y conversión de minutos asustaba a quien no sabe nada.
  Los `id` de `ohm-01` y `res-01` se conservan (contenido/CLAUDE.md 2.1) y el importador archiva
  los ejercicios que salieron sin romper intentos viejos. El orden por tipo se aplicó con un
  script sobre el texto del temario, así que se puede repetir y no cambia el contenido.

## 2026-12-09 · Ejemplos resueltos paso a paso por unidad

- **Decisión:** cada unidad puede tener ejemplos resueltos que se reproducen como un timelapse. Se
  escriben en `contenido/recorridos/<unidad>.yaml` (formato en `contenido/README.md`, sección 4):
  el circuito inicial y una lista de pasos con texto, el dibujo nuevo cuando el circuito se reduce
  o se transforma, los elementos que se iluminan, los valores que se descubren (R, V, I, P) y una
  gráfica de barras opcional. Se guardan en `units.walkthroughs` (migración `7c4e1a9d2b56`) y la
  app los pide con `GET /units/{slug}/walkthroughs`, que ya entrega cada paso completo: el dibujo
  vigente y la tabla acumulada. La tarjeta de la unidad muestra "Ver N ejemplos resueltos"; el
  visor tiene reproducir y pausar, paso anterior y siguiente, ir al inicio y puntos para saltar a
  cualquier paso, y marca en la tabla lo que cambió en ese paso. Hay 10 ejemplos, dos por unidad:
  unidad 1 (fuente de voltaje y de corriente con un resistor), serie y paralelo, LCK y LVK,
  delta a estrella y estrella a delta, y Thévenin (divisor de voltaje y fuente de corriente).
- **Alternativas:** un simulador que resuelva cualquier circuito en la app; animaciones de video;
  ejemplos dentro de las tarjetas "Aprende" de cada lección; que la app acumule el estado.
- **Por qué:** un simulador general es mucho más trabajo y no explica el razonamiento; los pasos
  escritos sí. Al estar en el temario se revisan sin tocar código, como el resto del contenido. El
  backend arma cada paso para que la app solo dibuje y no repita la lógica de acumular valores.
  Son ejemplos con valores fijos: no tienen respuesta que proteger y no gastan energía. Cada
  ejemplo cierra con una comprobación (LCK, LVK, balance de potencias o el circuito original) y
  los números se resolvieron a mano antes de escribirlos.

## 2026-12-09 · Ejemplos resueltos y tarjetas "Aprende" en todo el temario

- **Decisión:** las 16 unidades tienen al menos dos ejemplos resueltos (32 en total) y las 34
  lecciones tienen tarjetas "Aprende" escritas a mano, con concepto, fórmula y, donde ayuda, dibujo
  y ejemplo resuelto. En los ejemplos de RC y RL el timelapse avanza en el tiempo (0, τ, 2τ, 3τ y
  5τ) y la gráfica muestra la curva de carga o de corriente. Para datos que no son R, V, I ni P
  (constante de tiempo, carga, energía, factor de potencia) se agregó el campo `nota` al estado de
  cada paso, que la app muestra debajo del nombre. La prueba del temario ahora exige dos ejemplos
  en cada unidad del camino.
- **Alternativas:** dejar las lecciones con la teoría partida en tarjetas; meter τ o el factor de
  potencia en la columna de resistencia o de potencia.
- **Por qué:** las tarjetas automáticas no tenían dibujo ni ejemplo, que es lo que más ayuda antes
  de practicar. Poner τ como "resistencia" confundía la tabla; una nota aparte la mantiene limpia.
  Los números de cada tarjeta y ejemplo se resolvieron a mano y son fijos, sin `[[...]]`.
