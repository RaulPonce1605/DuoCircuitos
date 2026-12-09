import type { components } from "@/api/schema";
import { api } from "@/services/api-client";
import { authService } from "@/services/auth-service";

export type UnitWalkthroughs = components["schemas"]["UnitWalkthroughsRead"];
export type Walkthrough = components["schemas"]["WalkthroughRead"];
export type WalkthroughStep = components["schemas"]["WalkthroughStepRead"];
export type WalkthroughState = components["schemas"]["WalkthroughStateRead"];
export type WalkthroughChart = components["schemas"]["WalkthroughChartRead"];

export const walkthroughService = {
  /** Los ejemplos resueltos paso a paso de una unidad. Solo se leen: no gastan energía. */
  forUnit: (unitSlug: string): Promise<UnitWalkthroughs> =>
    authService.authed(() =>
      api.GET("/units/{unit_slug}/walkthroughs", {
        params: { path: { unit_slug: unitSlug } },
      }),
    ),
};
