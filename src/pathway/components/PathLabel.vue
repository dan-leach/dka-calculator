<script setup>
/**
 * Small "Yes"/"No" tag sitting on a wire leaving a decision.
 * `at` is the tag's centre point [x, y].
 */
import { computed } from "vue";
import { sizeProp } from "../lib/geometry.js";

const props = defineProps({
  at: { type: Array, required: true },
  text: { type: String, required: true },
  size: { ...sizeProp, default: "xs" },
});
const style = computed(() => ({ left: `${props.at[0]}mm`, top: `${props.at[1]}mm` }));
</script>

<template>
  <span class="pw-pathlabel" :class="`fs-${size}`" :style="style">{{ text }}</span>
</template>

<style scoped>
.pw-pathlabel {
  position: absolute;
  z-index: 3; /* above the connector layer */
  transform: translate(-50%, -50%);
  background: #fff;
  border: var(--stroke-box) solid var(--c-text);
  border-radius: var(--radius-field);
  padding: 0 1.2mm;
  font-style: italic;
  line-height: 1.25;
  white-space: nowrap;
}
</style>
