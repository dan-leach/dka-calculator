/**
 * @file useFloatingActions.js
 * Shared behaviour for <FloatingActions> (the round icon buttons fixed to the
 * right of the window):
 *
 * - `top`: places the top button just below an element (usually the page
 *   title), measured when the page is at the top; kept up to date on resize.
 * - `labelsOut` / `showLabels()`: shows every button label, then slides them
 *   back in once the page has been scrolled. Small movements, and anything in
 *   the first half second (the page settling), are ignored.
 *
 * @param {import("vue").Ref<HTMLElement|null>} anchor - element to sit below
 * @returns {{ top: import("vue").Ref<number|null>, labelsOut: import("vue").Ref<boolean>, showLabels: () => void, hideLabels: () => void }}
 */
import { ref, onMounted, onBeforeUnmount } from "vue";

const GAP_PX = 8;
const SCROLL_PX = 20;
const SETTLE_MS = 500;

export function useFloatingActions(anchor) {
  const top = ref(null);
  const labelsOut = ref(false);

  function place() {
    if (!anchor.value) return;
    top.value = Math.round(anchor.value.getBoundingClientRect().bottom + window.scrollY + GAP_PX);
  }

  let scrollStart = 0;
  let settleTimer = null;
  function onScroll() {
    if (Math.abs(window.scrollY - scrollStart) < SCROLL_PX) return;
    hideLabels();
  }
  function hideLabels() {
    labelsOut.value = false;
    clearTimeout(settleTimer);
    window.removeEventListener("scroll", onScroll);
  }
  function showLabels() {
    hideLabels();
    labelsOut.value = true;
    settleTimer = setTimeout(() => {
      scrollStart = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
    }, SETTLE_MS);
  }

  onMounted(() => {
    place();
    window.addEventListener("resize", place);
  });
  onBeforeUnmount(() => {
    window.removeEventListener("resize", place);
    hideLabels();
  });

  return { top, labelsOut, showLabels, hideLabels };
}
