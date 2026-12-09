import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { CURRENT_USER_QUERY_KEY } from "@/hooks/use-current-user";
import { PATH_QUERY_KEY } from "@/hooks/use-path";
import {
  type PlacementAnswer,
  type PlacementLevel,
  placementService,
} from "@/services/placement-service";

/** Las preguntas del nivel elegido; no se pide nada hasta que el alumno elige. */
export function usePlacementQuiz(level: PlacementLevel | null) {
  return useQuery({
    queryKey: ["placement", level],
    queryFn: () => placementService.quiz(level ?? "little"),
    enabled: level !== null,
    staleTime: Infinity,
    retry: false,
  });
}

/** Manda el test; al terminar, el camino y el usuario (placement_done) cambiaron. */
export function useSubmitPlacement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (args: { level: PlacementLevel; answers: PlacementAnswer[] }) =>
      placementService.submit(args.level, args.answers),
    onSuccess: () => {
      // Se marca ya en la caché: si "me" no tiene observadores (la bienvenida está fuera de las
      // pestañas), invalidar no lo vuelve a pedir y las pestañas leerían el valor viejo y
      // regresarían a la bienvenida.
      queryClient.setQueryData<{ placement_done: boolean }>(CURRENT_USER_QUERY_KEY, (old) =>
        old ? { ...old, placement_done: true } : old,
      );
      void queryClient.invalidateQueries({ queryKey: CURRENT_USER_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: PATH_QUERY_KEY });
    },
  });
}
