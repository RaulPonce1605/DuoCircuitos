import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { type AdvisorExchange, type AdvisorOverview, advisorService } from "@/services/advisor-service";

export const ADVISOR_QUERY_KEY = ["advisor"] as const;

/**
 * La pestaña Asesor: el diagnóstico del alumno, la conversación guardada y las acciones de
 * mandar un mensaje y vaciar la conversación. Las respuestas las escribe y filtra el backend.
 */
export function useAdvisor() {
  const queryClient = useQueryClient();
  const overview = useQuery({ queryKey: ADVISOR_QUERY_KEY, queryFn: advisorService.overview });

  const send = useMutation({
    mutationFn: (message: string) => advisorService.send(message),
    onSuccess: (exchange: AdvisorExchange) => {
      queryClient.setQueryData<AdvisorOverview>(ADVISOR_QUERY_KEY, (previous) =>
        previous
          ? {
              ...previous,
              remaining_requests: exchange.remaining_requests,
              messages: [...previous.messages, exchange.student, exchange.advisor],
            }
          : previous,
      );
    },
  });

  const clear = useMutation({
    mutationFn: advisorService.clear,
    onSuccess: (updated: AdvisorOverview) => {
      queryClient.setQueryData(ADVISOR_QUERY_KEY, updated);
    },
  });

  const data = overview.data;
  const canSend = data !== undefined && data.available && data.remaining_requests > 0 && !send.isPending;

  return {
    overview,
    /** Lo que el alumno está preguntando mientras llega la respuesta (aún no está guardado). */
    pendingMessage: send.isPending ? send.variables : undefined,
    sendError: send.error,
    isSending: send.isPending,
    canSend,
    /** Devuelve `true` si se mandó (para limpiar el campo de texto). */
    send: (message: string): boolean => {
      const trimmed = message.trim();
      if (!canSend || trimmed === "") return false;
      send.reset();
      send.mutate(trimmed);
      return true;
    },
    clear: () => clear.mutate(),
    isClearing: clear.isPending,
  };
}
