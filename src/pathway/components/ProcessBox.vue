<script setup>
/**
 * Rectangular content box.
 *
 * variant:
 *   process  grey action/instruction box (default)
 *   option   white box with a thin black outline (criteria at a branch)
 *   panel    grey grouping panel with a grey outline (form sections)
 *   sheet    white box with a grey outline (an area to write in)
 *   alert    red box with a warning triangle (an instruction box, not a bubble)
 *   pill     grey rounded box (an outcome that leaves the pathway)
 *   plain    no fill or outline (layout helper)
 *
 * Content comes from `text` (rich-text blocks) or the default slot.
 */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";
import StatusIcon from "./StatusIcon.vue";

defineProps({
  at: atProp,
  text: { type: [String, Array, Object], default: null },
  variant: {
    type: String,
    default: "process",
    validator: (v) => ["process", "option", "panel", "sheet", "alert", "pill", "plain"].includes(v),
  },
  align: { type: String, default: "center", validator: (v) => ["left", "center"].includes(v) },
  valign: { type: String, default: "center", validator: (v) => ["top", "center"].includes(v) },
  size: sizeProp,
  bold: { type: Boolean, default: false },
  pad: { type: String, default: "" },
});
</script>

<template>
  <div
    class="pw-box"
    :class="[`pw-${variant}`, `fs-${size}`, `a-${align}`, `v-${valign}`, { bold }]"
    :style="{ ...atStyle(at), ...(pad ? { padding: pad } : {}) }"
  >
    <div class="inner">
      <span v-if="variant === 'alert'" class="icon-gap" aria-hidden="true" />
      <RichText v-if="text != null" :content="text" />
      <slot />
    </div>
    <StatusIcon v-if="variant === 'alert'" kind="warning" />
  </div>
</template>

<style scoped>
.pw-box {
  display: flex;
  padding: var(--pad-box);
  line-height: var(--lh-body);
}
.inner { width: 100%; }
.a-center { text-align: center; justify-content: center; }
.a-left { text-align: left; }
.v-center { align-items: center; }
.v-top { align-items: flex-start; }
.bold { font-weight: bold; }

.pw-process { background: var(--c-process); }
.pw-option {
  background: var(--c-option);
  border: var(--stroke-box) solid var(--c-option-border);
  border-radius: var(--radius-option);
}
.pw-panel {
  background: var(--c-process);
  border: var(--stroke-box) solid var(--c-process-border);
  border-radius: var(--radius-option);
}
.pw-sheet {
  background: #fff;
  border: var(--stroke-box) solid var(--c-process-border);
  border-radius: var(--radius-option);
}
.pw-alert {
  background: var(--c-warning-fill);
  border: var(--stroke-callout) solid var(--c-warning-border);
  border-radius: var(--radius-box);
}
.pw-pill {
  background: var(--c-process);
  border-radius: 999px;
}
.pw-plain { padding: 0; }
/* Pushes only the first line(s) clear of the corner warning triangle. */
.icon-gap {
  float: right;
  width: calc(var(--icon-size) / 2 - 0.2mm);
  height: 1.9mm;
}
</style>
