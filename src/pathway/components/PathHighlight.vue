<script setup>
/**
 * Thick green frame drawn around the branch that applies to this patient
 * (shocked / not shocked, DKA severity, pre-existing diabetes yes / no).
 * Replaces the pdfmake canvas rectangles whose coordinates used to come from
 * the API config. `at` is the area to frame; the frame is drawn around it.
 */
import { atProp, atStyle } from "../lib/geometry.js";

defineProps({ at: atProp });
</script>

<template>
  <div class="pw-highlight" :style="atStyle(at)" aria-hidden="true" />
</template>

<style scoped>
.pw-highlight {
  outline: var(--stroke-path-highlight) solid var(--c-path-highlight);
  outline-offset: calc(var(--stroke-path-highlight) / -2);
  pointer-events: none;
}
</style>
