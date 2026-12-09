// Paleta propia de DuoCircuitos: lavanda eléctrica + naranja de LED + verde de circuito cerrado y
// dorado de EXP, sobre un azul noche profundo. Documentada en docs/diseno/tokens.md.
// Para cambiar la identidad se editan SOLO estos valores.

export type ColorTokens = {
  // Superficies
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  /** "Labio" 3D bajo tarjetas y botones claros: la sombra sólida que los hace ver en relieve. */
  surfaceLip: string;
  // Texto
  text: string;
  textMuted: string;
  textOnPrimary: string;
  // Marca
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  primaryLip: string;
  accent: string;
  accentSoft: string;
  accentLip: string;
  /** Chispa: solo decorativo (destellos, confeti). Nunca para texto. */
  spark: string;
  /** Brillo blanco (con opacidad) sobre rellenos: barras, nodos y monedas. Nunca para texto. */
  highlight: string;
  // Estados de una respuesta
  success: string;
  successPressed: string;
  successSoft: string;
  successLip: string;
  error: string;
  errorPressed: string;
  errorSoft: string;
  errorLip: string;
  warning: string;
  // Gamificación
  xp: string;
  xpLip: string;
  streak: string;
  energy: string;
  energyLip: string;
  coins: string;
  locked: string;
};

export const lightColors: ColorTokens = {
  background: "#F4F3FF",
  surface: "#FFFFFF",
  surfaceMuted: "#ECEAFB",
  border: "#D7D3F2",
  surfaceLip: "#C9C4EA",
  text: "#171A2E",
  textMuted: "#535A78",
  textOnPrimary: "#FFFFFF",
  primary: "#5B4FD6",
  primaryPressed: "#4A3FC0",
  primarySoft: "#E6E2FF",
  primaryLip: "#3A3097",
  accent: "#A84A08",
  accentSoft: "#FDEBD7",
  accentLip: "#7A3505",
  spark: "#FACC15",
  highlight: "#FFFFFF",
  success: "#137550",
  successPressed: "#0E5C3E",
  successSoft: "#DAF3E8",
  successLip: "#0A4430",
  error: "#BC2440",
  errorPressed: "#981C33",
  errorSoft: "#FBE1E6",
  errorLip: "#751527",
  warning: "#8C6200",
  xp: "#8F5A00",
  xpLip: "#5C3A00",
  streak: "#C2410C",
  energy: "#1F6FB2",
  energyLip: "#14497A",
  coins: "#7A5C00",
  locked: "#9CA1BA",
};

export const darkColors: ColorTokens = {
  background: "#11131F",
  surface: "#181A28",
  surfaceMuted: "#212436",
  border: "#2D3148",
  surfaceLip: "#0B0C14",
  text: "#F3F4FA",
  textMuted: "#9BA1BE",
  textOnPrimary: "#11131F",
  primary: "#A69BFF",
  primaryPressed: "#8F84E6",
  primarySoft: "#2D1E7E",
  primaryLip: "#756ACA",
  accent: "#FF9F43",
  accentSoft: "#45291A",
  accentLip: "#C86D14",
  spark: "#FACC15",
  highlight: "#FFFFFF",
  success: "#58CC82",
  successPressed: "#4CC078",
  successSoft: "#12392A",
  successLip: "#2A8C4E",
  error: "#FF8A8A",
  errorPressed: "#F27272",
  errorSoft: "#4A1D27",
  errorLip: "#D65A5A",
  warning: "#FACC15",
  xp: "#FACC15",
  xpLip: "#B36300",
  streak: "#FF9F43",
  energy: "#60A5FA",
  energyLip: "#1E40AF",
  coins: "#FACC15",
  locked: "#5D6283",
};
