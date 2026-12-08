/**
 * Document-level context shared with every page: the view model (patient
 * demographics + calculated values), the total page count and `idPrefix`,
 * which makes the page anchors unique to this copy of the document (see
 * lib/links.js).
 */
import { inject, provide } from "vue";

const KEY = Symbol("pathway");

export function providePathway(ctx) {
  provide(KEY, ctx);
}

/** The context if inside a pathway document, otherwise null (never throws). */
export function usePathwayOptional() {
  return inject(KEY, null);
}

export function usePathway() {
  const ctx = inject(KEY, null);
  if (!ctx) throw new Error("Pathway pages must be rendered inside <PathwayDocument>.");
  return ctx;
}
