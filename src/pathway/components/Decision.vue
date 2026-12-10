<script setup>
/**
 * Amber diamond for a decision point. Follow the labelled wires out of it.
 * Only the amber background is clipped to the diamond; the text is not, so
 * longer questions can run slightly past the diamond's edges (as in the
 * original charts) instead of being cut off.
 */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";

defineProps({
  at: atProp,
  text: { type: String, required: true },
  size: sizeProp,
  italic: { type: Boolean, default: false },
});
</script>

<template>
  <div class="pw-decision" :class="[`fs-${size}`, { italic }]" :style="atStyle(at)">
    <div class="label"><RichText inline :content="text" /></div>
  </div>
</template>

<style scoped>
.pw-decision {
  display: flex;
  align-items: center;
  justify-content: center;
}
.pw-decision::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--c-decision);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}
.label {
  position: relative;
  width: 80%;
  text-align: center;
  line-height: var(--lh-tight);
}
.italic {
  font-style: italic;
}
</style>
