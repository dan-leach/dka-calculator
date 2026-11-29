<script setup>
/**
 * A box for a value.
 *
 * variant:
 *   entry  white rounded box a clinician writes into (shows `placeholder`
 *          when empty, or a pre-filled `value`)
 *   calc   white box with a black outline holding a calculated value
 *   key    as calc, with a red outline: the value that is acted on
 *
 * `capped` adds the red asterisk used when a calculated value has been
 * limited by the weight cap (the explanation is printed with <CapAlert>).
 */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";

defineProps({
  at: atProp,
  value: { type: [String, Number], default: null },
  placeholder: { type: String, default: "" },
  variant: { type: String, default: "entry", validator: (v) => ["entry", "calc", "key"].includes(v) },
  capped: { type: Boolean, default: false },
  align: { type: String, default: "center", validator: (v) => ["left", "center"].includes(v) },
  size: { ...sizeProp, default: "calc" },
  placeholderSize: { ...sizeProp, default: "l" },
});
</script>

<template>
  <div class="pw-field" :class="[variant, `a-${align}`]" :style="atStyle(at)">
    <span v-if="value !== null && value !== ''" class="value" :class="`fs-${size}`">
      {{ value }}<span v-if="capped" class="cap">*</span>
    </span>
    <span v-else-if="placeholder" class="pw-placeholder" :class="`fs-${placeholderSize}`">
      {{ placeholder }}
    </span>
  </div>
</template>

<style scoped>
.pw-field {
  display: flex;
  align-items: center;
  background: var(--c-field);
  padding: 0 1mm;
  line-height: 1;
  white-space: nowrap;
}
.entry {
  border: var(--stroke-box) solid var(--c-field-border);
  border-radius: var(--radius-field);
}
.calc { border: var(--stroke-box) solid var(--c-field-calc-border); }
.key { border: var(--stroke-callout) solid var(--c-field-key-border); }
.a-center { justify-content: center; }
.a-left { justify-content: flex-start; }
.value { font-family: var(--font-data); }
.cap { color: var(--c-cap-alert); }
.pw-placeholder { color: var(--c-placeholder); }
</style>
