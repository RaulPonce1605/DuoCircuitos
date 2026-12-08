// Paleta propia de DuoCircuitos: violeta eléctrico (el arco de una chispa) + ámbar de un LED
// encendido, sobre superficies frías y limpias. Documentada en docs/diseno/tokens.md.
// Para cambiar la identidad se editan SOLO estos valores.

export type ColorTokens = {
  // Superficies
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  // Texto
  text: string;
  textMuted: string;
  textOnPrimary: string;
  // Marca
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  /** Chispa: solo decorativo (destellos, confeti). Nunca para texto. */
  spark: string;
  // Estados de una respuesta
  success: string;
  successPressed: string;
  successSoft: string;
  error: string;
  errorPressed: string;
  errorSoft: string;
  warning: string;
  // Gamificación
  xp: string;
  streak: string;
  energy: string;
  coins: string;
  locked: string;
};

export const lightColors: ColorTokens = {
  background: "#F4F5FB",
  surface: "#FFFFFF",
  surfaceMuted: "#E8EAF5",
  border: "#D2D6E8",
  text: "#1A1D33",
  textMuted: "#535A78",
  textOnPrimary: "#FFFFFF",
  primary: "#4A3FD1",
  primaryPressed: "#3A30AD",
  primarySoft: "#E5E3FB",
  accent: "#A84A08",
  accentSoft: "#FDEBD7",
  spark: "#FFC53D",
  success: "#137550",
  successPressed: "#0E5C3E",
  successSoft: "#DAF3E8",
  error: "#BC2440",
  errorPressed: "#981C33",
  errorSoft: "#FBE1E6",
  warning: "#8C6200",
  xp: "#8F5A00",
  streak: "#C2410C",
  energy: "#1F6FB2",
  coins: "#7A5C00",
  locked: "#9CA1BA",
};

export const darkColors: ColorTokens = {
  background: "#11121E",
  surface: "#1B1D2E",
  surfaceMuted: "#262940",
  border: "#363A57",
  text: "#EEF0FA",
  textMuted: "#A9AECB",
  textOnPrimary: "#14122E",
  primary: "#A39BFF",
  primaryPressed: "#8A80F2",
  primarySoft: "#2C2959",
  accent: "#FFA45C",
  accentSoft: "#45291A",
  spark: "#FFD166",
  success: "#4FD69C",
  successPressed: "#38BB84",
  successSoft: "#12392A",
  error: "#FF8A9B",
  errorPressed: "#F06D80",
  errorSoft: "#4A1D27",
  warning: "#F7C64F",
  xp: "#F7C64F",
  streak: "#FF8A57",
  energy: "#7DB8F5",
  coins: "#EBC94B",
  locked: "#5D6283",
};
