<script setup>
/**
 * Pill marking where a chart sequence ends ("Go to flow chart …", "Return to …").
 * `alert` styles it red with a warning triangle, used when it leads to a
 * complication chart.
 */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";
import StatusIcon from "./StatusIcon.vue";

defineProps({
  at: atProp,
  text: { type: String, required: true },
  alert: { type: Boolean, default: false },
  size: sizeProp,
});
</script>

<template>
  <div class="pw-end" :class="[`fs-${size}`, { 'is-alert': alert }]" :style="atStyle(at)">
    <RichText inline :content="text" />
    <StatusIcon v-if="alert" kind="warning" />
  </div>
</template>

<style scoped>
.pw-end {
  background: var(--c-node-green);
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: var(--lh-body);
  padding: 0 2mm;
}
.is-alert {
  background: var(--c-node-alert-fill);
  border: var(--stroke-alert-node) solid var(--c-node-alert-border);
}
</style>
