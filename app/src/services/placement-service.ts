import type { components } from "@/api/schema";
import { api } from "@/services/api-client";
import { authService } from "@/services/auth-service";

export type PlacementLevel = components["schemas"]["PlacementQuizRead"]["level"];
export type PlacementQuiz = components["schemas"]["PlacementQuizRead"];
export type PlacementQuestion = components["schemas"]["PlacementQuestionRead"];
export type PlacementAnswer = components["schemas"]["PlacementAnswer"];
export type PlacementResult = components["schemas"]["PlacementResultRead"];

/** Test de nivel (docs/diseno/onboarding.md): el backend elige, califica y ubica. */
export const placementService = {
  quiz: (level: PlacementLevel): Promise<PlacementQuiz> =>
    authService.authed(() => api.GET("/placement", { params: { query: { level } } })),

  submit: (level: PlacementLevel, answers: PlacementAnswer[]): Promise<PlacementResult> =>
    authService.authed(() => api.POST("/placement", { body: { level, answers } })),
};
