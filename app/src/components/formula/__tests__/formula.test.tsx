import { render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { Formula, RichText } from "@/components/formula/formula";
import { mathToSpeech, parseMath, splitRich } from "@/components/formula/parse";

describe("parseMath", () => {
  it("arma fracciones apiladas con subíndices", () => {
    expect(parseMath(String.raw`R_T = \frac{R_1 R_2}{R_1 + R_2}`)).toEqual([
      { kind: "script", base: [{ kind: "text", value: "R" }], sub: [{ kind: "text", value: "T" }], sup: null },
      { kind: "text", value: " = " },
      {
        kind: "frac",
        num: [
          { kind: "script", base: [{ kind: "text", value: "R" }], sub: [{ kind: "text", value: "1" }], sup: null },
          { kind: "text", value: " " },
          { kind: "script", base: [{ kind: "text", value: "R" }], sub: [{ kind: "text", value: "2" }], sup: null },
        ],
        den: [
          { kind: "script", base: [{ kind: "text", value: "R" }], sub: [{ kind: "text", value: "1" }], sup: null },
          { kind: "text", value: " + " },
          { kind: "script", base: [{ kind: "text", value: "R" }], sub: [{ kind: "text", value: "2" }], sup: null },
        ],
      },
    ]);
  });

  it("junta subíndice y superíndice en el mismo símbolo", () => {
    expect(parseMath("I_{rms}^2")).toEqual([
      {
        kind: "script",
        base: [{ kind: "text", value: "I" }],
        sub: [{ kind: "text", value: "rms" }],
        sup: [{ kind: "text", value: "2" }],
      },
    ]);
  });

  it("traduce símbolos y texto de unidades", () => {
    expect(parseMath(String.raw`2.2\text{ k}\Omega \cdot \tau`)).toEqual([{ kind: "text", value: "2.2 kΩ · τ" }]);
  });

  it("muestra un comando desconocido tal cual sin romperse", () => {
    expect(parseMath(String.raw`\foo{x}`)).toEqual([{ kind: "text", value: String.raw`\foox` }]);
  });

  it("se puede leer en voz alta", () => {
    expect(mathToSpeech(parseMath(String.raw`I = \frac{V}{R}`), "entre")).toBe("I = V entre R");
  });
});

describe("splitRich", () => {
  it("separa texto, fórmulas en línea y fórmulas en su renglón", () => {
    const segments = splitRich("La corriente es $I = V/R$ y además $$P = V I$$ fin");
    expect(segments.map((s) => s.kind)).toEqual(["text", "math", "text", "math", "text"]);
    expect(segments[3]).toMatchObject({ kind: "math", display: true });
    expect(segments[1]).toMatchObject({ kind: "math", display: false });
  });
});

describe("Formula y RichText", () => {
  it("dibuja la fórmula con una etiqueta legible", async () => {
    await render(
      <AppProviders>
        <Formula source="P = \frac{V^2}{R}" testID="f" />
      </AppProviders>,
    );
    expect(screen.getByTestId("f")).toHaveProp("accessibilityLabel", "P = V^2 entre R");
    expect(screen.getByText("P = ")).toBeOnTheScreen();
  });

  it("dibuja texto con fórmulas y párrafos", async () => {
    await render(
      <AppProviders>
        <RichText text={"Primero: $R_T = R_1 + R_2$\nLuego divide."} />
      </AppProviders>,
    );
    expect(screen.getByText("Primero:")).toBeOnTheScreen();
    expect(screen.getByText("Luego divide.")).toBeOnTheScreen();
  });
});
