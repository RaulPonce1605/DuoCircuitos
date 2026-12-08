// Personajes de DuoCircuitos: robots vintage propios (docs/diseno/tokens.md, "Personajes").
// La mascota es Volti; los demás hacen las preguntas de los ejercicios. Sus nombres viven en
// i18n (`characters.<id>`). Los colores solo se editan aquí.

export type CharacterId = "volti" | "ohmi" | "capi" | "indu" | "faradia";

/** Forma de la cabeza y cuántas antenas tiene: así se distinguen aunque no se vea el color. */
export type CharacterShape = {
  head: "square" | "round" | "tall" | "wide";
  antennas: 1 | 2;
};

export type CharacterColors = {
  /** Carcasa de la cabeza y el cuerpo. */
  body: string;
  /** Sombra de la carcasa (orejas, cuello, brazos). */
  bodyShade: string;
  /** Pantalla de la cara. */
  face: string;
  /** Ojos y boca, sobre la pantalla. */
  features: string;
  /** Punta de las antenas y mejillas. */
  glow: string;
  /** Contorno de todo el dibujo. */
  outline: string;
};

export type Character = { id: CharacterId; shape: CharacterShape; colors: CharacterColors };

export const characters: Record<CharacterId, Character> = {
  volti: {
    id: "volti",
    shape: { head: "square", antennas: 2 },
    colors: {
      body: "#6C63E8",
      bodyShade: "#4A3FD1",
      face: "#E9F4FF",
      features: "#1A1D33",
      glow: "#FFC53D",
      outline: "#2A2466",
    },
  },
  ohmi: {
    id: "ohmi",
    shape: { head: "round", antennas: 1 },
    colors: {
      body: "#F08A3C",
      bodyShade: "#C7631C",
      face: "#FFF4E6",
      features: "#3A1F0B",
      glow: "#FF5C7A",
      outline: "#5A2C0C",
    },
  },
  capi: {
    id: "capi",
    shape: { head: "tall", antennas: 2 },
    colors: {
      body: "#20A889",
      bodyShade: "#137A63",
      face: "#E7FFF8",
      features: "#0C2E26",
      glow: "#B7F34D",
      outline: "#0D4A3C",
    },
  },
  indu: {
    id: "indu",
    shape: { head: "wide", antennas: 1 },
    colors: {
      body: "#E5539B",
      bodyShade: "#B83677",
      face: "#FFEFF7",
      features: "#3B0C24",
      glow: "#7FD8FF",
      outline: "#5C1239",
    },
  },
  faradia: {
    id: "faradia",
    shape: { head: "round", antennas: 2 },
    colors: {
      body: "#3E8FE0",
      bodyShade: "#2569B0",
      face: "#EEF7FF",
      features: "#0D2440",
      glow: "#FFD166",
      outline: "#123A66",
    },
  },
};

/** Los que hacen preguntas (todos menos la mascota). */
export const QUESTION_CHARACTERS: CharacterId[] = ["ohmi", "capi", "indu", "faradia"];
