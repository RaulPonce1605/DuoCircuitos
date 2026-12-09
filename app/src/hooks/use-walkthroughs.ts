import { useQuery } from "@tanstack/react-query";

import { walkthroughService } from "@/services/walkthrough-service";

/** Los ejemplos resueltos de una unidad. Son contenido fijo del temario: no se vuelven a pedir. */
export function useWalkthroughs(unitSlug: string) {
  return useQuery({
    queryKey: ["walkthroughs", unitSlug],
    queryFn: () => walkthroughService.forUnit(unitSlug),
    staleTime: Infinity,
  });
}
