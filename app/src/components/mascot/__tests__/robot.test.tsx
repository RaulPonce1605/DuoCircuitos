import { render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { Logo } from "@/components/brand/logo";
import { type RobotMood, Robot } from "@/components/mascot/robot";
import es from "@/i18n/es.json";
import { characters, QUESTION_CHARACTERS } from "@/theme";

const MOODS: RobotMood[] = ["happy", "thinking", "sad", "celebrating", "love", "surprised"];

describe("Robot", () => {
  it.each(MOODS)("se dibuja en el estado %s con su etiqueta", async (mood) => {
    await render(<Robot mood={mood} accessibilityLabel="Volti" testID="robot" />);
    expect(screen.getByRole("image", { name: "Volti" })).toBeOnTheScreen();
  });

  it.each(Object.keys(characters))("dibuja al personaje %s", async (id) => {
    await render(<Robot character={id as keyof typeof characters} animated={false} testID="robot" />);
    expect(screen.getByTestId("robot", { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it("sin etiqueta es decorativo", async () => {
    await render(<Robot testID="robot" />);
    expect(screen.queryByRole("image")).toBeNull();
  });

  it("cada personaje tiene nombre en i18n y una silueta distinta a la mascota", () => {
    for (const id of Object.keys(characters)) {
      expect(es.characters[id as keyof typeof es.characters]).toBeTruthy();
    }
    for (const id of QUESTION_CHARACTERS) {
      expect(characters[id].colors.body).not.toBe(characters.volti.colors.body);
    }
  });
});

describe("Logo", () => {
  it("muestra el nombre de la app", async () => {
    await render(
      <AppProviders>
        <Logo />
      </AppProviders>,
    );
    expect(screen.getByRole("image", { name: es.app.name })).toBeOnTheScreen();
    expect(screen.getByText("DuoCircuitos")).toBeOnTheScreen();
  });
});
