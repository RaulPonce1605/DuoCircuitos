import { fireEvent, render, screen } from "@testing-library/react-native";

import { AppProviders } from "@/components/app-providers";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import es from "@/i18n/es.json";
import type { PlacementQuiz, PlacementResult } from "@/services/placement-service";

const mockQuiz = jest.fn();
const mockSubmit = jest.fn();

jest.mock("@/services/placement-service", () => ({
  placementService: {
    quiz: (...args: unknown[]) => mockQuiz(...args),
    submit: (...args: unknown[]) => mockSubmit(...args),
  },
}));

const QUIZ: PlacementQuiz = {
  level: "some",
  questions: [
    {
      question_id: "u01:q1",
      unit_title: "¿Qué es una resistencia?",
      exercise: { type: "multiple_choice", prompt: "¿En qué se mide la resistencia?", options: ["Volts", "Ohms"] },
    },
    {
      question_id: "u02:q1",
      unit_title: "Serie",
      exercise: { type: "multiple_choice", prompt: "En serie, la corriente…", options: ["Es la misma", "Se reparte"] },
    },
  ],
};

const RESULT: PlacementResult = {
  level: "some",
  correct: 1,
  total: 2,
  placed_unit: { slug: "u02", title: "Serie" },
  skipped_units: 1,
};

async function renderFlow(onDone = jest.fn()) {
  await render(
    <AppProviders>
      <OnboardingFlow onDone={onDone} />
    </AppProviders>,
  );
  return onDone;
}

beforeEach(() => {
  jest.clearAllMocks();
  mockQuiz.mockResolvedValue(QUIZ);
  mockSubmit.mockResolvedValue(RESULT);
});

it("da la bienvenida con la mascota", async () => {
  await renderFlow();
  expect(screen.getByText("¡Hola! Soy Volti")).toBeOnTheScreen();
  expect(screen.getByRole("image", { name: "Volti está feliz" })).toBeOnTheScreen();
});

it("con 'sé poco' se ubica sin test", async () => {
  mockSubmit.mockResolvedValue({ ...RESULT, level: "little", correct: 0, total: 0, skipped_units: 0, placed_unit: { slug: "u01", title: "Resistencia" } });
  const onDone = await renderFlow();

  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.start }));
  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.levels.little.title }));

  expect(await screen.findByText("Resistencia")).toBeOnTheScreen();
  expect(mockQuiz).not.toHaveBeenCalled();
  expect(mockSubmit).toHaveBeenCalledWith("little", []);
  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.goToPath }));
  expect(onDone).toHaveBeenCalled();
});

it("con 'sé algo' hace el test pregunta por pregunta y manda los índices elegidos", async () => {
  await renderFlow();

  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.start }));
  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.levels.some.title }));

  expect(await screen.findByText("¿En qué se mide la resistencia?")).toBeOnTheScreen();
  const next = screen.getByRole("button", { name: es.onboarding.next });
  expect(next).toBeDisabled();
  await fireEvent.press(screen.getByText("Ohms"));
  await fireEvent.press(next);

  expect(await screen.findByText("En serie, la corriente…")).toBeOnTheScreen();
  await fireEvent.press(screen.getByText("Se reparte"));
  await fireEvent.press(screen.getByRole("button", { name: es.onboarding.finish }));

  expect(mockQuiz).toHaveBeenCalledWith("some");
  expect(mockSubmit).toHaveBeenCalledWith("some", [
    { question_id: "u01:q1", option: 1 },
    { question_id: "u02:q1", option: 1 },
  ]);
  expect(await screen.findByText("Acertaste 1 de 2.")).toBeOnTheScreen();
  expect(screen.getByText("Serie")).toBeOnTheScreen();
  expect(screen.getByText("Saltaste 1 unidad que ya dominas.")).toBeOnTheScreen();
});
