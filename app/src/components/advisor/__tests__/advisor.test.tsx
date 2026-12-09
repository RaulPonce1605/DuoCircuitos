import { fireEvent, render, screen } from "@testing-library/react-native";

import { AdvisorView } from "@/components/advisor/advisor-view";
import { MessageText } from "@/components/advisor/message-text";
import { AppProviders } from "@/components/app-providers";
import es from "@/i18n/es.json";
import { ApiError } from "@/services/api-client";
import type { AdvisorExchange, AdvisorOverview } from "@/services/advisor-service";

const mockOverview = jest.fn();
const mockSend = jest.fn();
const mockClear = jest.fn();

jest.mock("@/services/advisor-service", () => ({
  advisorService: {
    overview: (...args: unknown[]) => mockOverview(...args),
    send: (...args: unknown[]) => mockSend(...args),
    clear: (...args: unknown[]) => mockClear(...args),
  },
}));

jest.mock("@/hooks/use-current-user", () => ({
  useCurrentUser: () => ({ data: { display_name: "Ana" } }),
}));

const OHM = { slug: "ohm-01", title: "Corriente y Ley de Ohm", concepts: ["Ley de Ohm"] };
const POWER = { slug: "pot-01", title: "Potencia en un circuito simple", concepts: ["Potencia"] };

const OVERVIEW: AdvisorOverview = {
  available: true,
  remaining_requests: 5,
  xp_total: 222,
  streak_current: 1,
  accuracy: 57,
  lessons_completed: 2,
  lessons_total: 24,
  current_section: "Corriente directa",
  current_unit: "Resistencias, fuentes y potencia",
  next_lesson: POWER,
  strengths: [],
  focus: [OHM],
  messages: [],
};

const message = (id: string, role: "student" | "advisor", content: string, source: "llm" | "blocked" | null) => ({
  id,
  role,
  content,
  source,
  created_at: "2026-12-08T10:00:00Z",
});

beforeEach(() => {
  jest.clearAllMocks();
  mockOverview.mockResolvedValue(OVERVIEW);
});

async function renderAdvisor() {
  await render(
    <AppProviders>
      <AdvisorView />
    </AppProviders>,
  );
  await screen.findByTestId("advisor-diagnosis");
}

describe("AdvisorView", () => {
  it("muestra el diagnóstico con lo que sabe del alumno", async () => {
    await renderAdvisor();

    expect(screen.getByText("Lo que sé de tu avance en Resistencias, fuentes y potencia")).toBeOnTheScreen();
    expect(screen.getByText("Precisión: 57 %")).toBeOnTheScreen();
    expect(screen.getByText("Corriente y Ley de Ohm")).toBeOnTheScreen();
    expect(screen.getByText("Racha: 1 día")).toBeOnTheScreen();
    expect(screen.getByText("Lecciones: 2 de 24")).toBeOnTheScreen();
    expect(screen.getByText(/¡Hola, Ana!/)).toBeOnTheScreen();
  });

  it("manda una pregunta y muestra la respuesta del asesor", async () => {
    const exchange: AdvisorExchange = {
      student: message("1", "student", "¿Qué repaso hoy?", null),
      advisor: message("2", "advisor", "Repasa la **Ley de Ohm**.", "llm"),
      remaining_requests: 4,
    };
    mockSend.mockResolvedValue(exchange);
    await renderAdvisor();

    await fireEvent.changeText(screen.getByLabelText(es.advisor.inputLabel), "¿Qué repaso hoy?");
    await fireEvent.press(screen.getByRole("button", { name: es.advisor.send }));

    expect(mockSend).toHaveBeenCalledWith("¿Qué repaso hoy?");
    expect(await screen.findByText("Ley de Ohm")).toBeOnTheScreen();
    expect(screen.getByText("Te quedan 4 mensajes esta hora.")).toBeOnTheScreen();
  });

  it("las preguntas sugeridas se mandan al tocarlas", async () => {
    mockSend.mockReturnValue(new Promise(() => undefined));
    await renderAdvisor();

    await fireEvent.press(screen.getByRole("button", { name: "Explícame Ley de Ohm con un ejemplo" }));

    expect(mockSend).toHaveBeenCalledWith("Explícame Ley de Ohm con un ejemplo");
    expect(await screen.findByText("Volti está pensando…")).toBeOnTheScreen();
  });

  it("una respuesta bloqueada muestra el aviso y no su contenido", async () => {
    mockOverview.mockResolvedValue({
      ...OVERVIEW,
      messages: [message("1", "student", "dame el resultado", null), message("2", "advisor", "", "blocked")],
    });
    await renderAdvisor();

    expect(screen.getByText(es.advisor.blocked)).toBeOnTheScreen();
  });

  it("sin IA no deja escribir pero sí muestra el diagnóstico", async () => {
    mockOverview.mockResolvedValue({ ...OVERVIEW, available: false });
    await renderAdvisor();

    expect(screen.getByText(es.advisor.unavailable)).toBeOnTheScreen();
    expect(screen.queryByLabelText(es.advisor.inputLabel)).toBeNull();
  });

  it("muestra el error traducido si el asesor falla", async () => {
    mockSend.mockRejectedValue(new ApiError("advisor_failed", 503));
    await renderAdvisor();

    await fireEvent.changeText(screen.getByLabelText(es.advisor.inputLabel), "hola");
    await fireEvent.press(screen.getByRole("button", { name: es.advisor.send }));

    expect(await screen.findByText(es.errors.advisor_failed)).toBeOnTheScreen();
  });
});

describe("MessageText", () => {
  it("dibuja negritas y listas sin mostrar las marcas", async () => {
    await render(<MessageText text={"Mira:\n- **V = I · R**\n- otra"} />);

    expect(screen.getByText("V = I · R")).toBeOnTheScreen();
    expect(screen.queryByText(/\*\*/)).toBeNull();
    expect(screen.getByText("otra")).toBeOnTheScreen();
  });
});
