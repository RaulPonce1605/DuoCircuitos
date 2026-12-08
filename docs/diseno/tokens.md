# Tokens de diseño

Identidad visual **propia** de DuoCircuitos (CLAUDE.md 1.7): nada de la paleta, tipografía, mascota ni ilustraciones de las apps de referencia. Los valores viven en `app/src/theme/` y los componentes solo los usan por nombre (`theme.colors.primary`), nunca con valores sueltos (`app/CLAUDE.md` 4.4).

## Idea

Una chispa eléctrica: **violeta eléctrico** como color principal y **ámbar de LED** como acento, sobre superficies frías y limpias. Un tono decorativo (`spark`, amarillo chispa) se usa solo en destellos, nunca en texto. Para títulos, **Space Grotesk**, una tipografía geométrica de aire técnico; el cuerpo usa la fuente del sistema, que es la más legible en cada plataforma.

## Logo

`app/src/components/brand/logo.tsx`: un cuadro redondeado violeta con una "D" hecha de pista de circuito que se cierra con un resistor en zigzag color chispa y dos nodos de soldadura. `LogoMark` es solo el ícono; `Logo` le agrega el nombre.

## Personajes

Robots vintage propios, en `app/src/components/mascot/robot.tsx` (SVG) con colores en `app/src/theme/characters.ts`:

| Personaje | Cabeza | Antenas | Papel |
|---|---|---|---|
| Volti | cuadrada | 2 | Mascota: acompaña al alumno y reacciona a cada respuesta |
| Ohmi | redonda | 1 | Hace preguntas en los ejercicios |
| Capi | alta | 2 | Hace preguntas en los ejercicios |
| Indu | ancha | 1 | Hace preguntas en los ejercicios |
| Faradia | redonda | 2 | Hace preguntas en los ejercicios |

Estados de ánimo: `happy` (respira suave), `thinking` (ladea la cabeza, mira hacia arriba), `sad` (antenas caídas, se mece) y `celebrating` (brazos arriba, salta, destellos). Las animaciones usan Reanimated y se apagan si el sistema pide reducir movimiento. Se distinguen por la forma de la cabeza y no solo por el color.

## Colores

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `primary` | `#4A3FD1` | `#A39BFF` | Botón principal, nodo actual, progreso |
| `primarySoft` | `#E5E3FB` | `#2C2959` | Opción seleccionada, fondos suaves |
| `accent` / `accentSoft` | `#A84A08` / `#FDEBD7` | `#FFA45C` / `#45291A` | Ámbar: detalles y énfasis |
| `spark` | `#FFC53D` | `#FFD166` | Solo decorativo: destellos |
| `success` / `successSoft` | `#137550` / `#DAF3E8` | `#4FD69C` / `#12392A` | Respuesta correcta |
| `error` / `errorSoft` | `#BC2440` / `#FBE1E6` | `#FF8A9B` / `#4A1D27` | Respuesta incorrecta |
| `successPressed` · `errorPressed` · `primaryPressed` | | | Botones presionados |
| `xp` | `#8F5A00` | `#F7C64F` | EXP |
| `streak` | `#C2410C` | `#FF8A57` | Racha |
| `energy` | `#1F6FB2` | `#7DB8F5` | Energía |
| `coins` | `#7A5C00` | `#EBC94B` | Monedas |
| `locked` | `#9CA1BA` | `#5D6283` | Nodos bloqueados |
| `background` · `surface` · `surfaceMuted` · `border` | | | Superficies |
| `text` · `textMuted` · `textOnPrimary` | | | Texto |

**Accesibilidad:** una prueba (`app/src/theme/__tests__/theme.test.ts`) exige contraste WCAG AA en los dos temas: 4.5:1 para texto y 3:1 para íconos y texto grande. Si cambias un color y el contraste no alcanza, el CI falla.

## Tipografía

| Estilo | Fuente | Tamaño / interlineado |
|---|---|---|
| `display` | Space Grotesk Bold | 34 / 40 |
| `title` | Space Grotesk Bold | 26 / 32 |
| `subtitle` | Space Grotesk SemiBold | 19 / 25 |
| `button` | Space Grotesk Bold | 16 / 20 |
| `body` · `bodyStrong` | Sistema | 16 / 23 |
| `caption` | Sistema | 13 / 18 |

## Fórmulas

`math`: Space Grotesk SemiBold 18/24. Las fórmulas se dibujan con `Formula` y `RichText` (`app/src/components/formula/`): fracciones apiladas con raya, subíndices y superíndices más chicos, raíz con barra, símbolos (Ω, µ, τ, ·) y unidades. La notación es un subconjunto de LaTeX y se documenta en `contenido/README.md`.

## Movimiento

Duraciones en `theme.motion`: `fast 160 · normal 260 · slow 420` ms. Piezas en `app/src/components/ui/motion.tsx`: `Appear` (sube y aparece, o crece con rebote), `Pulse` (late: el nodo actual del camino) y `Shake` (sacudida corta al fallar). La barra de progreso avanza suave. Todo se apaga si el sistema pide reducir movimiento.

## Espaciado, radios y tamaños

- **Espaciado** en escala de 4: `xxs 2 · xs 4 · sm 8 · md 16 · lg 24 · xl 32 · xxl 48`.
- **Radios:** `sm 8 · md 14 · lg 20 · pill 999`.
- **Bordes:** `thin 1 · thick 2`.
- **Tamaños:** área táctil mínima de 48, íconos de 18/24/32, barra de progreso de 14 y ancho máximo del contenido de 560 en web.

## Pendiente

Los íconos de la app y la imagen del splash todavía son los genéricos de Expo; el color de fondo del splash ya usa la paleta. El logo SVG está listo para exportarse a PNG cuando se cambien.
