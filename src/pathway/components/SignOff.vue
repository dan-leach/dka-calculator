<script setup>
/** "Chart completed by / GMC number / Signature / Time / Date" sign-off block. */
import { atProp, atStyle } from "../lib/geometry.js";
import common from "../content/common.js";

defineProps({ at: atProp });
</script>

<template>
  <div class="pw-signoff" :style="atStyle(at)">
    <div v-for="label in common.signOff" :key="label" class="line">
      <span class="label">{{ label }}</span>
      <span class="rule" />
    </div>
  </div>
</template>

<style scoped>
.pw-signoff {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #fff;
  border: var(--stroke-box) solid var(--c-text);
  border-radius: var(--radius-box);
  padding: 0.3mm 1.2mm 0.8mm;
  font-size: var(--fs-xxs);
  font-style: italic;
}
.line {
  display: flex;
  align-items: flex-end;
  gap: 1mm;
}
.label { white-space: nowrap; }
.rule {
  flex: 1;
  border-bottom: 0.2mm solid var(--c-signoff-rule);
  margin-bottom: 0.2mm;
}
.line:first-child .rule { align-self: flex-end; }
</style>
