import { act, fireEvent, render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { STEP_MS } from "@/components/walkthrough/walkthrough-player";
import { WalkthroughView } from "@/components/walkthrough/walkthrough-view";
import es from "@/i18n/es.json";
import type { UnitWalkthroughs, WalkthroughStep } from "@/services/walkthrough-service";

const mockUseWalkthroughs = jest.fn();
jest.mock("@/hooks/use-walkthroughs", () => ({ useWalkthroughs: () => mockUseWalkthroughs() }));

const DIAGRAM: WalkthroughStep["diagram"] = {
  elements: [
    { id: "v1", kind: "voltage_source", start: { x: 0, y: 3 }, end: { x: 0, y: 0 }, label: "V1 = 12 V" },
    { id: "r1", kind: "resistor", start: { x: 0, y: 0 }, end: { x: 4, y: 0 }, label: "R1 = 4 Ω" },
  ],
  nodes: [],
};

const step = (text: string, state: WalkthroughStep["state"], chart: WalkthroughStep["chart"] = null) => ({
  text,
  diagram: DIAGRAM,
  highlighted: ["r1"],
  state,
  chart,
});

const DATA: UnitWalkthroughs = {
  unit_slug: "u01-ley-de-ohm",
  unit_title: "Resistencias, fuentes y potencia",
  walkthroughs: [
    {
      slug: "u01-a",
      title: "Una fuente y un resistor",
      description: "Primer ejemplo.",
      steps: [
        step("Identificamos los elementos.", [
          { name: "R1", resistance: "4 Ω", voltage: null, current: null, power: null, note: null },
          { name: "τ", resistance: null, voltage: null, current: null, power: null, note: "1 s" },
        ]),
        step(
          "Ley de Ohm: 3 A.",
          [{ name: "R1", resistance: "4 Ω", voltage: "12 V", current: "3 A", power: null, note: null }],
          { title: "Corriente", unit: "A", bars: [{ label: "R1", value: 3 }] },
        ),
        step("Potencia: 36 W.", [
          { name: "R1", resistance: "4 Ω", voltage: "12 V", current: "3 A", power: "36 W", note: null },
        ]),
      ],
    },
    {
      slug: "u01-b",
      title: "Una fuente de corriente",
      description: "Segundo ejemplo.",
      steps: [step("Fuente de 2 A.", []), step("Voltaje de 10 V.", [])],
    },
  ],
};

beforeEach(() => {
  mockUseWalkthroughs.mockReturnValue({ isPending: false, isError: false, data: DATA });
});

async function renderView() {
  const onExit = jest.fn();
  await render(
    <AppProviders>
      <WalkthroughView unitSlug="u01-ley-de-ohm" onExit={onExit} />
    </AppProviders>,
  );
  return onExit;
}

const counter = () => screen.getByTestId("walkthrough-counter");

describe("WalkthroughView", () => {
  it("avanza y retrocede paso a paso y marca lo nuevo en la tabla", async () => {
    await renderView();

    expect(counter()).toHaveTextContent("Paso 1 de 3");
    expect(screen.getByText("Identificamos los elementos.")).toBeTruthy();
    expect(screen.getByTestId("new-R1-resistance")).toBeTruthy();
    expect(screen.getByTestId("note-τ")).toHaveTextContent("1 s");
    expect(screen.queryByTestId("walkthrough-chart")).toBeNull();

    await fireEvent.press(screen.getByRole("button", { name: es.walkthroughs.next }));
    expect(counter()).toHaveTextContent("Paso 2 de 3");
    expect(screen.getByTestId("new-R1-current")).toBeTruthy();
    expect(screen.queryByTestId("new-R1-resistance")).toBeNull();
    expect(screen.getByTestId("walkthrough-chart")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: es.walkthroughs.previous }));
    expect(counter()).toHaveTextContent("Paso 1 de 3");

    await fireEvent.press(screen.getByRole("button", { name: "Ir al paso 3" }));
    expect(screen.getByText("Potencia: 36 W.")).toBeTruthy();
    expect(screen.getByRole("button", { name: es.walkthroughs.next })).toBeDisabled();
  });

  it("se reproduce solo hasta el último paso", async () => {
    jest.useFakeTimers();
    try {
      await renderView();
      await fireEvent.press(screen.getByRole("button", { name: es.walkthroughs.play }));
      expect(screen.getByRole("button", { name: es.walkthroughs.pause })).toBeTruthy();

      await act(async () => {
        jest.advanceTimersByTime(STEP_MS);
      });
      expect(counter()).toHaveTextContent("Paso 2 de 3");
      await act(async () => {
        jest.advanceTimersByTime(STEP_MS);
      });
      expect(counter()).toHaveTextContent("Paso 3 de 3");
      await act(async () => {
        jest.advanceTimersByTime(STEP_MS);
      });
      expect(counter()).toHaveTextContent("Paso 3 de 3");
      expect(screen.getByRole("button", { name: es.walkthroughs.play })).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });

  it("cambia de ejemplo y empieza desde el primer paso", async () => {
    await renderView();
    await fireEvent.press(screen.getByRole("button", { name: es.walkthroughs.next }));

    await fireEvent.press(screen.getByRole("tab", { name: "Una fuente de corriente" }));

    expect(counter()).toHaveTextContent("Paso 1 de 2");
    expect(screen.getByText("Fuente de 2 A.")).toBeTruthy();
  });

  it("vuelve al camino", async () => {
    const onExit = await renderView();
    await fireEvent.press(screen.getByRole("button", { name: es.walkthroughs.back }));
    expect(onExit).toHaveBeenCalled();
  });
});
