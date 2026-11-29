<script setup>
/** Free-standing text positioned on the page (labels, units, headings). */
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";

defineProps({
  at: atProp,
  text: { type: [String, Array, Object, Number], default: null },
  size: sizeProp,
  align: { type: String, default: "left", validator: (v) => ["left", "center", "right"].includes(v) },
  bold: { type: Boolean, default: false },
  italic: { type: Boolean, default: false },
  data: { type: Boolean, default: false }, // use the data font (pre-filled values)
  colour: { type: String, default: "" }, // a token name, e.g. "c-cap-alert"
  nowrap: { type: Boolean, default: false },
});
</script>

<template>
  <div
    class="pw-text"
    :class="[`fs-${size}`, `a-${align}`, { bold, italic, data, nowrap }]"
    :style="{ ...atStyle(at), ...(colour ? { color: `var(--${colour})` } : {}) }"
  >
    <RichText v-if="text != null" :content="text" />
    <slot />
  </div>
</template>

<style scoped>
.pw-text { line-height: var(--lh-body); }
.a-center { text-align: center; }
.a-right { text-align: right; }
.bold { font-weight: bold; }
.italic { font-style: italic; }
.data { font-family: var(--font-data); }
.nowrap { white-space: nowrap; }
</style>
