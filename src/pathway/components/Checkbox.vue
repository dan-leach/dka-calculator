<script setup>
/** Tick box. `checked` pre-ticks it (e.g. "N/A" for a patient not on a pump). */
import { atProp, atStyle } from "../lib/geometry.js";

defineProps({ at: atProp, checked: { type: Boolean, default: false } });
</script>

<template>
  <div class="pw-check" :style="atStyle(at)">
    <svg v-if="checked" viewBox="0 0 10 10" aria-label="ticked">
      <polyline points="2,5.2 4.2,7.4 8.2,2.4" />
    </svg>
  </div>
</template>

<style scoped>
.pw-check {
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  background: #fff;
  border: var(--stroke-box) solid var(--c-checkbox-border);
  border-radius: var(--radius-option);
}
svg {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: var(--c-text);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
