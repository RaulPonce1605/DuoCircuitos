import type { TextStyle } from "react-native";

import { type ColorTokens, darkColors, lightColors } from "./colors";

/** Familias de fuente. Se cargan en `src/components/app-providers.tsx`. */
export const fonts = {
  /** Títulos grandes y números de gamificación. */
  display: "Nunito_900Black",
  heading: "Nunito_800ExtraBold",
  headingMedium: "Nunito_700Bold",
  body: "Nunito_600SemiBold",
} as const;

/** Duraciones de las animaciones (ms). Cortas: acompañan, no hacen esperar. */
export const motion = {
  fast: 160,
  normal: 260,
  slow: 420,
} as const;

/** Escala de 4 pt. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 14,
  lg: 24,
  pill: 999,
} as const;

export const borders = {
  thin: 1,
  thick: 2,
} as const;

export const sizes = {
  /** Área táctil mínima (accesibilidad). */
  touchTarget: 48,
  /** Alto del "labio" 3D de botones (presionado baja a 1) y de tarjetas. */
  lip: 5,
  cardLip: 6,
  iconSm: 18,
  iconMd: 24,
  iconLg: 32,
  progressBar: 14,
  /** Ancho máximo del contenido en pantallas grandes (web). */
  contentMaxWidth: 560,
} as const;

type Typography = Record<
  "display" | "title" | "subtitle" | "body" | "bodyStrong" | "caption" | "button" | "math",
  TextStyle
>;

export const typography: Typography = {
  display: { fontFamily: fonts.display, fontSize: 34, lineHeight: 42, letterSpacing: -0.5 },
  title: { fontFamily: fonts.heading, fontSize: 24, lineHeight: 32, letterSpacing: -0.2 },
  subtitle: { fontFamily: fonts.heading, fontSize: 19, lineHeight: 26 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
  bodyStrong: { fontFamily: fonts.heading, fontSize: 16, lineHeight: 23 },
  caption: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  button: { fontFamily: fonts.heading, fontSize: 15, lineHeight: 20, letterSpacing: 0.6 },
  /** Fórmulas: un poco más grandes que el cuerpo para que se lean los subíndices. */
  math: { fontFamily: fonts.heading, fontSize: 18, lineHeight: 24 },
};

export type Theme = {
  dark: boolean;
  colors: ColorTokens;
  spacing: typeof spacing;
  radii: typeof radii;
  borders: typeof borders;
  sizes: typeof sizes;
  typography: Typography;
  motion: typeof motion;
};

const shared = { spacing, radii, borders, sizes, typography, motion };

export const lightTheme: Theme = { dark: false, colors: lightColors, ...shared };
export const darkTheme: Theme = { dark: true, colors: darkColors, ...shared };

export type { ColorTokens };
export { characters, QUESTION_CHARACTERS } from "./characters";
export type { Character, CharacterColors, CharacterId, CharacterShape } from "./characters";
