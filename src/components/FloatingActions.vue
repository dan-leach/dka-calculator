<script setup>
/*
 * FloatingActions.vue
 * A column of round icon buttons fixed to the right edge of the window, so
 * they stay in reach while the user scrolls a long page (e.g. the care
 * pathway on /generate-protocol). Each button's label slides out to the left
 * on hover or keyboard focus; it is always in the DOM, so screen readers
 * announce it as the button's name.
 *
 * actions: [{ key, label, icon: ['fas', 'print'], variant: 'primary', onClick }]
 * top: distance of the top button from the top of the window (px); when
 *   null the column is centred vertically.
 * expanded: show every label (e.g. to draw attention when the buttons first
 *   become useful); hover and focus still show a label when false.
 */
import { computed } from "vue";

const props = defineProps({
  actions: { type: Array, required: true },
  label: { type: String, default: "Page actions" },
  top: { type: Number, default: null },
  expanded: { type: Boolean, default: false },
});
const position = computed(() =>
  props.top == null ? {} : { top: `${props.top}px`, transform: "none" },
);
</script>

<template>
  <nav
    class="floating-actions"
    :class="{ expanded }"
    :style="position"
    :aria-label="label"
  >
    <button
      v-for="a in actions"
      :key="a.key"
      type="button"
      class="fab btn rounded-pill shadow"
      :class="`btn-${a.variant || 'primary'}`"
      @click="a.onClick"
    >
      <font-awesome-icon :icon="a.icon" class="fab-icon" fixed-width aria-hidden="true" />
      <span class="fab-label">{{ a.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.floating-actions {
  position: fixed;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1030; /* above page content, below Bootstrap modals */
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.6rem;
}
.fab {
  /* Icon on the right; the label grows out to its left. */
  display: inline-flex;
  flex-direction: row-reverse;
  align-items: center;
  height: 3rem;
  min-width: 3rem;
  padding: 0 0.9rem;
  white-space: nowrap;
}
.fab-icon {
  font-size: 1.15rem;
  flex: none;
}
.fab-label {
  display: inline-block;
  max-width: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-width 0.25s ease, opacity 0.2s ease, margin 0.25s ease;
}
.expanded .fab-label,
.fab:hover .fab-label,
.fab:focus-visible .fab-label {
  max-width: 20rem;
  opacity: 1;
  margin-right: 0.5rem;
}
@media (prefers-reduced-motion: reduce) {
  .fab-label {
    transition: none;
  }
}
@media print {
  .floating-actions {
    display: none;
  }
}
</style>
