# Tokens de diseño

Identidad visual **propia** de DuoCircuitos (CLAUDE.md 1.7): nada de la paleta, tipografía, mascota ni ilustraciones de las apps de referencia. Los valores viven en `app/src/theme/` y los componentes solo los usan por nombre (`theme.colors.primary`), nunca con valores sueltos (`app/CLAUDE.md` 4.4).

## Idea

Un tablero de juego de noche: fondo **azul noche**, **lavanda eléctrica** como color principal, **naranja de LED** como acento, **verde** de circuito cerrado y **dorado** para la EXP. Botones, tarjetas, opciones y nodos tienen **relieve 3D**: un "labio" sólido abajo (`*Lip`) que se aplasta al presionar, como una tecla. La tipografía es **Nunito** (títulos en ExtraBold/Black, cuerpo en SemiBold), redonda y amable. El tema es **oscuro siempre**: `useTheme()` devuelve `darkTheme`; `lightTheme` se conserva con las mismas pruebas de contraste por si después se agrega un selector.

Las capturas de `imagenes_referencia/` (no se versionan) inspiraron el flujo y el estilo; los dibujos (mascota, cofre, nodos) son SVG propios.

## Logo

`app/src/components/brand/logo.tsx`: un cuadro redondeado violeta con una "D" hecha de pista de circuito que se cierra con un resistor en zigzag color chispa y dos nodos de soldadura. `LogoMark` es solo el ícono; `Logo` le agrega el nombre.

## Personajes

Robots propios en `app/src/components/mascot/robot.tsx` (SVG) con colores en `app/src/theme/characters.ts`: **carcasa de huevo** crema que se degrada al color del personaje, **visor oscuro** con ojos luminosos que parpadean, una o dos **antenas con foco**, **brazos de cable** y una sola **rueda** (monociclo).

| Personaje | Carcasa | Antenas | Papel |
|---|---|---|---|
| Volti | huevo clásico, lavanda | 1 | Mascota y asesor |
| Ohmi | redonda, naranja | 1 | Hace preguntas en los ejercicios |
| Capi | alta, verde | 2 | Hace preguntas en los ejercicios |
| Indu | ancha, rosa | 1 | Hace preguntas en los ejercicios |
| Faradia | redonda, azul | 2 | Hace preguntas en los ejercicios |

Estados de ánimo: `happy` (flota y parpadea), `thinking` (mira arriba, antena enrollada, signos de pregunta), `sad` (ojos caídos, lágrima, brazos abajo), `celebrating` (ojos ^ ^, brazos arriba, destellos), `love` (ojos de corazón) y `surprised` (ojos grandes, signos de admiración). Las animaciones usan Reanimated y se apagan si el sistema pide reducir movimiento.

## Colores

| Token | Oscuro | Uso |
|---|---|---|
| `background` · `surface` · `surfaceMuted` · `border` | `#11131F` · `#181A28` · `#212436` · `#2D3148` | Superficies |
| `surfaceLip` | `#0B0C14` | Relieve de tarjetas y botones claros |
| `text` · `textMuted` · `textOnPrimary` | `#F3F4FA` · `#9BA1BE` · `#11131F` | Texto |
| `primary` / `primarySoft` / `primaryLip` | `#A69BFF` / `#2D1E7E` / `#756ACA` | Botón principal, nodo disponible, progreso |
| `accent` / `accentSoft` / `accentLip` | `#FF9F43` / `#45291A` / `#C86D14` | Naranja: aro del nodo actual, ejemplos resueltos, cofre |
| `success` / `successSoft` / `successLip` | `#58CC82` / `#12392A` / `#2A8C4E` | Respuesta correcta |
| `error` / `errorSoft` / `errorLip` | `#FF8A8A` / `#4A1D27` / `#D65A5A` | Respuesta incorrecta |
| `xp` / `xpLip` · `coins` | `#FACC15` / `#B36300` | EXP, nodos completados (monedas doradas), monedas |
| `energy` / `energyLip` | `#60A5FA` / `#1E40AF` | Energía |
| `streak` | `#FF9F43` | Racha |
| `spark` · `highlight` | `#FACC15` · `#FFFFFF` | Solo decorativo: destellos y brillos (con opacidad) |
| `locked` | `#5D6283` | Nodos bloqueados |

**Accesibilidad:** una prueba (`app/src/theme/__tests__/theme.test.ts`) exige contraste WCAG AA en los dos temas: 4.5:1 para texto y 3:1 para íconos y texto grande. Si cambias un color y el contraste no alcanza, el CI falla.

## Tipografía

Nunito (`@expo-google-fonts/nunito`), cargada en `app-providers.tsx`.

| Estilo | Fuente | Tamaño / interlineado |
|---|---|---|
| `display` | Nunito Black | 34 / 42 |
| `title` | Nunito ExtraBold | 24 / 32 |
| `subtitle` | Nunito ExtraBold | 19 / 26 |
| `button` | Nunito ExtraBold | 15 / 20, en mayúsculas |
| `body` · `bodyStrong` | Nunito SemiBold · ExtraBold | 16 / 23 |
| `caption` | Nunito SemiBold | 13 / 18 |

## Fórmulas

`math`: Nunito ExtraBold 18/24. Las fórmulas se dibujan con `Formula` y `RichText` (`app/src/components/formula/`): fracciones apiladas con raya, subíndices y superíndices más chicos, raíz con barra, símbolos (Ω, µ, τ, ·) y unidades. La notación es un subconjunto de LaTeX y se documenta en `contenido/README.md`.

## Movimiento

Duraciones en `theme.motion`: `fast 160 · normal 260 · slow 420` ms. Piezas en `app/src/components/ui/motion.tsx`: `Appear` (sube y aparece, o crece con rebote), `Pulse` (late: el nodo actual del camino) y `Shake` (sacudida corta al fallar). La barra de progreso avanza suave. Todo se apaga si el sistema pide reducir movimiento.

## Espaciado, radios y tamaños

- **Espaciado** en escala de 4: `xxs 2 · xs 4 · sm 8 · md 16 · lg 24 · xl 32 · xxl 48`.
- **Radios:** `sm 8 · md 14 · lg 24 · pill 999`.
- **Bordes:** `thin 1 · thick 2`.
- **Relieve:** labio de 5 en botones (`sizes.lip`) y de 6 en tarjetas (`sizes.cardLip`).
- **Tamaños:** área táctil mínima de 48, íconos de 18/24/32, barra de progreso de 14 y ancho máximo del contenido de 560 en web.

## Pendiente

Los íconos de la app y la imagen del splash todavía son los genéricos de Expo; el color de fondo del splash ya usa la paleta. El logo SVG está listo para exportarse a PNG cuando se cambien.
