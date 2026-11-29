<script setup>
/** Green pentagon marking the start of a chart ("START HERE", "From flow chart …"). */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";

defineProps({ at: atProp, text: { type: String, required: true }, size: sizeProp });
</script>

<template>
  <div class="pw-start" :class="`fs-${size}`" :style="atStyle(at)">
    <div class="label"><RichText inline :content="text" /></div>
  </div>
</template>

<style scoped>
.pw-start {
  background: var(--c-node-green);
  clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%);
  border-radius: var(--radius-box) var(--radius-box) 0 0;
  display: flex;
  justify-content: center;
}
.label {
  height: 72%;
  display: flex;
  align-items: center;
  text-align: center;
  line-height: var(--lh-body);
  padding: 0 1mm;
}
</style>
