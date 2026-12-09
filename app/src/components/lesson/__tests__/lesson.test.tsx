import { fireEvent, render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { LessonView } from "@/components/lesson/lesson-view";
import { SummaryView } from "@/components/lesson/summary-view";
import es from "@/i18n/es.json";
import { ApiError } from "@/services/api-client";
import type { CheckResult, LessonAttempt, LessonSummary } from "@/services/lesson-service";

const mockRouter = {
  replace: jest.fn(),
  back: jest.fn(),
  canGoBack: jest.fn(() => true),
};
const mockStart = jest.fn();
const mockCheck = jest.fn();
const mockSummary = jest.fn();
const mockLearn = jest.fn();

jest.mock("expo-router", () => ({ useRouter: () => mockRouter }));
jest.mock("@/services/lesson-service", () => ({
  lessonService: {
    start: (...args: unknown[]) => mockStart(...args),
    check: (...args: unknown[]) => mockCheck(...args),
    summary: (...args: unknown[]) => mockSummary(...args),
    learn: (...args: unknown[]) => mockLearn(...args),
  },
}));

const MC = {
  instance_id: "i-1",
  exercise: {
    type: "multiple_choice" as const,
    prompt: "¿Unidad de la resistencia?",
    options: ["Volt", "Ohm"],
  },
};
const NUM = {
  instance_id: "i-2",
  exercise: {
    type: "numeric" as const,
    prompt: "Un resistor de 220 Ω a 5 V. ¿Corriente?",
    unit: "A",
  },
};
const ATTEMPT: LessonAttempt = {
  attempt_id: "a-1",
  node: { key: "ohm-01", type: "lesson", unit_title: "Ley de Ohm" },
  lesson: { slug: "ohm-01", title: "Voltaje, corriente y resistencia" },
  progress: { completed: 0, total: 2 },
  current_exercise: MC,
  energy: { current: 5, max: 5, next_refill_at: null },
};

const LEARN = {
  slug: "ohm-01",
  title: "Resistencias y fuentes",
  objectives: [],
  theory: "",
  cards: [
    {
      title: "El resistor",
      text: "Se opone a la corriente.",
      formula: null,
      diagram: null,
      example: null,
    },
  ],
};

function result(overrides: Partial<CheckResult>): CheckResult {
  return {
    correct: true,
    correct_answer: "Ohm",
    explanation: "La resistencia se mide en ohms.",
    steps: [],
    progress: { completed: 1, total: 2 },
    next_exercise: NUM,
    attempt_completed: false,
    energy: { current: 5, max: 5, next_refill_at: null },
    ...overrides,
  };
}

beforeEach(() => {
  jest.clearAllMocks();
  mockStart.mockResolvedValue(ATTEMPT);
  mockLearn.mockResolvedValue(LEARN);
});

async function renderLesson() {
  await render(
    <AppProviders>
      <LessonView lessonSlug="ohm-01" />
    </AppProviders>,
  );
  // Primero se ve "Aprende"; el intento se crea al pulsar "¡A practicar!".
  expect(mockStart).not.toHaveBeenCalled();
  await fireEvent.press(await screen.findByRole("button", { name: es.learn.start }));
  await screen.findByText(MC.exercise.prompt);
}

describe("LessonView", () => {
  it("inicia la lección y no deja Comprobar sin respuesta", async () => {
    await renderLesson();

    expect(mockStart).toHaveBeenCalledWith("ohm-01");
    expect(screen.getByRole("progressbar")).toHaveAccessibilityValue({
      now: 0,
    });
    expect(screen.getByRole("button", { name: es.lesson.check })).toBeDisabled();
  });

  it("Comprobar manda la respuesta al backend y muestra la retroalimentación correcta", async () => {
    mockCheck.mockResolvedValue(result({}));
    await renderLesson();

    await fireEvent.press(screen.getByRole("radio", { name: "Ohm" }));
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.check }));

    expect(mockCheck).toHaveBeenCalledWith("i-1", {
      type: "multiple_choice",
      option: 1,
    });
    expect(await screen.findByText(es.lesson.correct)).toBeOnTheScreen();
    expect(screen.getByText("La resistencia se mide en ohms.")).toBeOnTheScreen();
    expect(screen.getByRole("progressbar")).toHaveAccessibilityValue({
      now: 50,
    });
    // Después de Comprobar ya no se puede cambiar la respuesta.
    expect(screen.getByRole("radio", { name: "Volt" })).toBeDisabled();
  });

  it("si falla, muestra la respuesta correcta y avisa que se repetirá", async () => {
    mockCheck.mockResolvedValue(
      result({
        correct: false,
        progress: { completed: 0, total: 2 },
        next_exercise: NUM,
      }),
    );
    await renderLesson();

    await fireEvent.press(screen.getByRole("radio", { name: "Volt" }));
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.check }));

    expect(await screen.findByText(es.lesson.incorrect)).toBeOnTheScreen();
    expect(screen.getByText("Respuesta correcta: Ohm")).toBeOnTheScreen();
    expect(screen.getByText(es.lesson.willRepeat)).toBeOnTheScreen();
  });

  it("al fallar muestra la solución paso a paso, a Volti triste y una frase de ánimo", async () => {
    mockCheck.mockResolvedValue(
      result({
        correct: false,
        steps: [String.raw`Ley de Ohm: $I = \frac{V}{R}$`, "Resultado: 22.7 mA"],
        progress: { completed: 0, total: 2 },
      }),
    );
    await renderLesson();

    await fireEvent.press(screen.getByRole("radio", { name: "Volt" }));
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.check }));

    expect(await screen.findByTestId("feedback-steps")).toBeOnTheScreen();
    expect(screen.getByText(es.lesson.steps)).toBeOnTheScreen();
    expect(screen.getByText("Resultado: 22.7 mA")).toBeOnTheScreen();
    expect(screen.getByLabelText("Volti está triste")).toBeOnTheScreen();
    const cheers = Object.entries(es.lesson.cheer)
      .filter(([key]) => key.startsWith("incorrect"))
      .map(([, text]) => text);
    expect(cheers).toContain(screen.getByTestId("feedback-cheer").props.children);
  });

  it("cada ejercicio lo pregunta uno de los robots secundarios", async () => {
    await renderLesson();
    expect(screen.getByText("Ohmi pregunta")).toBeOnTheScreen();
  });

  it("Continuar pasa al siguiente ejercicio con la respuesta en blanco", async () => {
    mockCheck.mockResolvedValue(result({}));
    await renderLesson();

    await fireEvent.press(screen.getByRole("radio", { name: "Ohm" }));
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.check }));
    await fireEvent.press(await screen.findByRole("button", { name: es.lesson.continue }));

    expect(screen.getByText(NUM.exercise.prompt)).toBeOnTheScreen();
    expect(screen.queryByTestId("feedback-panel")).toBeNull();
    expect(screen.getByRole("button", { name: es.lesson.check })).toBeDisabled();
  });

  it("al terminar la lección va al resumen", async () => {
    mockCheck.mockResolvedValue(
      result({
        progress: { completed: 2, total: 2 },
        next_exercise: null,
        attempt_completed: true,
      }),
    );
    await renderLesson();

    await fireEvent.press(screen.getByRole("radio", { name: "Ohm" }));
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.check }));
    await fireEvent.press(await screen.findByRole("button", { name: es.lesson.continue }));

    expect(mockRouter.replace).toHaveBeenCalledWith({
      pathname: "/leccion/resumen/[attemptId]",
      params: { attemptId: "a-1" },
    });
  });

  it("muestra el error del backend traducido si la lección está bloqueada", async () => {
    mockLearn.mockRejectedValue(new ApiError("node_locked", 409));
    await render(
      <AppProviders>
        <LessonView lessonSlug="ohm-02" />
      </AppProviders>,
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(es.errors.node_locked);
  });

  it("la teoría se puede abrir otra vez durante la lección y volver al mismo ejercicio", async () => {
    await renderLesson();

    await fireEvent.press(screen.getByRole("button", { name: es.learn.open }));
    expect(await screen.findByText("Se opone a la corriente.")).toBeOnTheScreen();
    await fireEvent.press(screen.getAllByRole("button", { name: es.learn.backToExercise })[0]);

    expect(await screen.findByText(MC.exercise.prompt)).toBeOnTheScreen();
    expect(mockStart).toHaveBeenCalledTimes(1);
  });

  it("el botón de cerrar regresa", async () => {
    await renderLesson();
    await fireEvent.press(screen.getByRole("button", { name: es.lesson.exit }));
    expect(mockRouter.back).toHaveBeenCalled();
  });
});

const SUMMARY: LessonSummary = {
  attempt_id: "a-1",
  node: { key: "ohm-01", type: "lesson", unit_title: "Ley de Ohm" },
  lesson: { slug: "ohm-01", title: "Voltaje, corriente y resistencia" },
  exercise_count: 5,
  first_try_correct: 4,
  accuracy: 80,
  xp_awarded: 45,
  concepts: ["Voltaje", "Corriente eléctrica"],
  streak: 3,
  streak_extended: true,
  chest_id: "c-1",
  new_badges: [
    {
      achievement_id: "lessons",
      level: 1,
      threshold: 1,
      earned_at: "2026-11-26T12:00:00Z",
    },
  ],
};

describe("SummaryView", () => {
  it("muestra EXP, precisión, conceptos y racha del backend", async () => {
    mockSummary.mockResolvedValue(SUMMARY);
    await render(
      <AppProviders>
        <SummaryView attemptId="a-1" />
      </AppProviders>,
    );

    expect(await screen.findByText(es.summary.title)).toBeOnTheScreen();
    expect(screen.getByLabelText("EXP ganada: +45")).toBeOnTheScreen();
    expect(screen.getByLabelText("Precisión: 80 %")).toBeOnTheScreen();
    expect(screen.getByText("Al primer intento: 4 de 5")).toBeOnTheScreen();
    expect(screen.getByText("Voltaje")).toBeOnTheScreen();
    expect(screen.getByText("Corriente eléctrica")).toBeOnTheScreen();
    expect(screen.getByText("¡Ganaste una medalla!")).toBeOnTheScreen();
    expect(screen.getByText("Aprendiz de circuitos: Bronce")).toBeOnTheScreen();

    // Resumen → cofre (y después racha).
    await fireEvent.press(screen.getByRole("button", { name: es.summary.continue }));
    expect(mockRouter.replace).toHaveBeenCalledWith({
      pathname: "/leccion/cofre/[chestId]",
      params: { chestId: "c-1", attemptId: "a-1" },
    });
  });

  it("sin cofre pasa directo a la racha", async () => {
    mockSummary.mockResolvedValue({
      ...SUMMARY,
      chest_id: null,
      new_badges: [],
    });
    await render(
      <AppProviders>
        <SummaryView attemptId="a-1" />
      </AppProviders>,
    );

    await fireEvent.press(await screen.findByRole("button", { name: es.summary.continue }));
    expect(screen.queryByTestId("new-badges")).toBeNull();
    expect(mockRouter.replace).toHaveBeenCalledWith({
      pathname: "/leccion/racha/[attemptId]",
      params: { attemptId: "a-1" },
    });
  });

  it("en un repaso el título sale de la unidad", async () => {
    mockSummary.mockResolvedValue({
      ...SUMMARY,
      node: {
        key: "u01-ley-de-ohm:review:1",
        type: "review",
        unit_title: "Ley de Ohm",
      },
      lesson: null,
    });
    await render(
      <AppProviders>
        <SummaryView attemptId="a-1" />
      </AppProviders>,
    );

    expect(await screen.findByText("Repaso: Ley de Ohm")).toBeOnTheScreen();
  });
});
