import { fireEvent, render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { PathView } from "@/components/path/path-view";
import { UnitCard } from "@/components/path/unit-card";
import es from "@/i18n/es.json";
import type { LearningPath, PathUnit } from "@/services/path-service";

const mockPush = jest.fn();
const mockUsePath = jest.fn();
const mockUseCurrentUser = jest.fn();

jest.mock("expo-router", () => ({ useRouter: () => ({ push: mockPush }) }));
jest.mock("@/hooks/use-path", () => ({ usePath: () => mockUsePath() }));
jest.mock("@/hooks/use-current-user", () => ({ useCurrentUser: () => mockUseCurrentUser() }));

const UNIT: PathUnit = {
  slug: "u01-ley-de-ohm",
  title: "Ley de Ohm",
  walkthrough_count: 2,
  nodes: [
    {
      key: "ohm-01",
      type: "lesson",
      status: "completed",
      is_current: false,
      lesson: { slug: "ohm-01", title: "Voltaje, corriente y resistencia" },
    },
    {
      key: "ohm-02",
      type: "lesson",
      status: "available",
      is_current: true,
      lesson: { slug: "ohm-02", title: "Ley de Ohm y potencia" },
    },
    { key: "u01:review:1", type: "review", status: "locked", is_current: false, lesson: null },
    { key: "u01:chest:1", type: "chest", status: "available", is_current: false, lesson: null },
    { key: "u01:assessment:1", type: "assessment", status: "available", is_current: false, lesson: null },
  ],
};

const PATH: LearningPath = {
  stages: [{ slug: "e1", title: "Fundamentos", sections: [{ slug: "s1", title: "S", units: [UNIT] }] }],
};

beforeEach(() => {
  mockPush.mockReset();
  mockUseCurrentUser.mockReturnValue({
    data: { streak_current: 3, xp_total: 120, energy: { current: 5, max: 5, next_refill_at: null } },
  });
});

async function renderUnit(onOpenNode = jest.fn()) {
  await render(
    <AppProviders>
      <UnitCard unit={UNIT} onOpenNode={onOpenNode} />
    </AppProviders>,
  );
  return onOpenNode;
}

describe("UnitCard", () => {
  it("abre los ejemplos resueltos solo si la unidad tiene", async () => {
    const onOpenWalkthroughs = jest.fn();
    await render(
      <AppProviders>
        <UnitCard unit={UNIT} onOpenNode={jest.fn()} onOpenWalkthroughs={onOpenWalkthroughs} />
        <UnitCard
          unit={{ ...UNIT, slug: "u99", walkthrough_count: 0 }}
          onOpenNode={jest.fn()}
          onOpenWalkthroughs={onOpenWalkthroughs}
        />
      </AppProviders>,
    );

    expect(screen.queryByTestId("walkthroughs-u99")).toBeNull();
    await fireEvent.press(screen.getByRole("button", { name: "Ver 2 ejemplos resueltos" }));
    expect(onOpenWalkthroughs).toHaveBeenCalledWith("u01-ley-de-ohm");
  });

  it("abre una lección disponible o completada", async () => {
    const onOpenNode = await renderUnit();

    await fireEvent.press(screen.getByRole("button", { name: /Ley de Ohm y potencia/ }));
    await fireEvent.press(screen.getByRole("button", { name: /Voltaje, corriente/ }));

    expect(onOpenNode.mock.calls).toEqual([
      ["ohm-02", "lesson"],
      ["ohm-01", "lesson"],
    ]);
  });

  it("abre una evaluación disponible por su clave", async () => {
    const onOpenNode = await renderUnit();

    await fireEvent.press(
      screen.getByRole("button", { name: `${es.path.nodeType.assessment}, ${es.path.status.available}` }),
    );

    expect(onOpenNode).toHaveBeenCalledWith("u01:assessment:1", "assessment");
  });

  it("el cofre disponible se abre con su tipo", async () => {
    const onOpenNode = await renderUnit();

    await fireEvent.press(screen.getByRole("button", { name: `${es.path.nodeType.chest}, ${es.path.status.available}` }));

    expect(onOpenNode).toHaveBeenCalledWith("u01:chest:1", "chest");
  });

  it("los nodos bloqueados no responden", async () => {
    const onOpenNode = await renderUnit();

    const locked = screen.getByRole("button", { name: `${es.path.nodeType.review}, ${es.path.status.locked}` });
    expect(locked).toBeDisabled();
    await fireEvent.press(locked);
    expect(onOpenNode).not.toHaveBeenCalled();
  });

  it("marca la lección actual", async () => {
    await renderUnit();

    expect(screen.getByRole("button", { name: /Ley de Ohm y potencia/ })).toBeSelected();
    expect(screen.getByText(es.path.status.current)).toBeOnTheScreen();
  });
});

describe("PathView", () => {
  it("muestra los contadores, las unidades y navega a la lección", async () => {
    mockUsePath.mockReturnValue({ isPending: false, isError: false, data: PATH });
    await render(
      <AppProviders>
        <PathView />
      </AppProviders>,
    );

    expect(screen.getByLabelText("Racha de 3 días")).toBeOnTheScreen();
    expect(screen.getByLabelText("120 puntos de EXP")).toBeOnTheScreen();
    expect(screen.getByRole("header", { name: "Ley de Ohm" })).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole("button", { name: /Ley de Ohm y potencia/ }));
    expect(mockPush).toHaveBeenCalledWith({ pathname: "/leccion/[slug]", params: { slug: "ohm-02" } });
  });

  it("usa singular con 1 día de racha", async () => {
    mockUsePath.mockReturnValue({ isPending: false, isError: false, data: PATH });
    mockUseCurrentUser.mockReturnValue({
      data: { streak_current: 1, xp_total: 1, energy: { current: 2, max: 5, next_refill_at: "2099-01-01T00:00:00Z" } },
    });
    await render(
      <AppProviders>
        <PathView />
      </AppProviders>,
    );

    expect(screen.getByLabelText("Racha de 1 día")).toBeOnTheScreen();
    expect(screen.getByLabelText("1 punto de EXP")).toBeOnTheScreen();
  });

  it("muestra carga y error con reintento", async () => {
    mockUsePath.mockReturnValue({ isPending: true, isError: false });
    const { rerender } = await render(
      <AppProviders>
        <PathView />
      </AppProviders>,
    );
    expect(screen.getByLabelText(es.home.loading)).toBeOnTheScreen();

    const refetch = jest.fn();
    mockUsePath.mockReturnValue({ isPending: false, isError: true, error: new Error("x"), refetch });
    await rerender(
      <AppProviders>
        <PathView />
      </AppProviders>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(es.errors.unknown);
    await fireEvent.press(screen.getByRole("button", { name: es.common.retry }));
    expect(refetch).toHaveBeenCalled();
  });
});
