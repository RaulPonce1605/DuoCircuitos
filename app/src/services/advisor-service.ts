import type { components } from "@/api/schema";
import { api } from "@/services/api-client";
import { authService } from "@/services/auth-service";

export type AdvisorOverview = components["schemas"]["AdvisorOverviewRead"];
export type AdvisorMessage = components["schemas"]["AdvisorMessageRead"];
export type AdvisorExchange = components["schemas"]["AdvisorExchangeRead"];
export type AdvisorTopic = components["schemas"]["AdvisorTopicRead"];

/**
 * El asesor vive en el backend: él sabe el avance del alumno, arma el prompt con el temario,
 * llama al LLM y filtra la respuesta. La app solo manda la pregunta y muestra lo que vuelve.
 */
export const advisorService = {
  overview: (): Promise<AdvisorOverview> => authService.authed(() => api.GET("/advisor")),
  send: (message: string): Promise<AdvisorExchange> =>
    authService.authed(() => api.POST("/advisor/messages", { body: { message } })),
  clear: (): Promise<AdvisorOverview> => authService.authed(() => api.DELETE("/advisor/messages")),
};
