// Personajes de DuoCircuitos: robots de carcasa de huevo con visor y monociclo, dibujados en SVG
// propio (docs/diseno/tokens.md, "Personajes").
// La mascota es Volti; los demás hacen las preguntas de los ejercicios. Sus nombres viven en
// i18n (`characters.<id>`). Los colores solo se editan aquí.

export type CharacterId = "volti" | "ohmi" | "capi" | "indu" | "faradia";

/** Proporción de la carcasa y cuántas antenas tiene: así se distinguen aunque no se vea el color.
 * `square` es el huevo clásico de Volti; `round` más redondo, `tall` más alto y `wide` más ancho. */
export type CharacterShape = {
  head: "square" | "round" | "tall" | "wide";
  antennas: 1 | 2;
};

export type CharacterColors = {
  /** Carcasa, parte iluminada (arriba a la izquierda). */
  body: string;
  /** Carcasa, parte en sombra; también las manos y el aro de la rueda. */
  bodyShade: string;
  /** Visor oscuro de la cara. */
  face: string;
  /** Ojos luminosos sobre el visor. */
  features: string;
  /** Foco de la antena y destellos. */
  glow: string;
  /** Brazos de cable, llanta y contornos. */
  outline: string;
};

export type Character = { id: CharacterId; shape: CharacterShape; colors: CharacterColors };

export const characters: Record<CharacterId, Character> = {
  volti: {
    id: "volti",
    shape: { head: "square", antennas: 1 },
    colors: {
      body: "#FFF7E8",
      bodyShade: "#B8AEFF",
      face: "#2A1540",
      features: "#FFFFFF",
      glow: "#FF9F43",
      outline: "#3B1D52",
    },
  },
  ohmi: {
    id: "ohmi",
    shape: { head: "round", antennas: 1 },
    colors: {
      body: "#FFF3E6",
      bodyShade: "#FFB77A",
      face: "#3A1F0B",
      features: "#FFF4E0",
      glow: "#FF5C7A",
      outline: "#5A2C0C",
    },
  },
  capi: {
    id: "capi",
    shape: { head: "tall", antennas: 2 },
    colors: {
      body: "#EFFFF6",
      bodyShade: "#7FD9A6",
      face: "#0C2E26",
      features: "#EFFFF6",
      glow: "#B7F34D",
      outline: "#0D4A3C",
    },
  },
  indu: {
    id: "indu",
    shape: { head: "wide", antennas: 1 },
    colors: {
      body: "#FFF0F7",
      bodyShade: "#F29CC4",
      face: "#3B0C24",
      features: "#FFEFF7",
      glow: "#7FD8FF",
      outline: "#5C1239",
    },
  },
  faradia: {
    id: "faradia",
    shape: { head: "round", antennas: 2 },
    colors: {
      body: "#EEF7FF",
      bodyShade: "#8EC2F5",
      face: "#0D2440",
      features: "#EEF7FF",
      glow: "#FFD166",
      outline: "#123A66",
    },
  },
};

/** Los que hacen preguntas (todos menos la mascota). */
export const QUESTION_CHARACTERS: CharacterId[] = ["ohmi", "capi", "indu", "faradia"];
