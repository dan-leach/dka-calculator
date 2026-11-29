/**
 * Document-level context shared with every page: the view model (patient
 * demographics + calculated values), the total page count and, in the dev
 * preview only, the original Lucidchart images for overlay comparison.
 */
import { inject, provide } from "vue";

const KEY = Symbol("pathway");

export function providePathway(ctx) {
  provide(KEY, ctx);
}

export function usePathway() {
  const ctx = inject(KEY, null);
  if (!ctx) throw new Error("Pathway pages must be rendered inside <PathwayDocument>.");
  return ctx;
}
