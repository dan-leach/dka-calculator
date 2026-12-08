<script setup>
/**
 * Pill marking where a chart sequence ends ("Go to flow chart …", "Return to …").
 * `alert` styles it red with a warning triangle, used when it leads to a
 * complication chart.
 */
import { computed } from "vue";
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import { usePathwayOptional } from "../lib/context.js";
import { firstPageNumber, MAIN_PROTOCOL_RETURN_PAGE, pageHref } from "../lib/links.js";
import RichText from "./RichText.vue";
import StatusIcon from "./StatusIcon.vue";

const props = defineProps({
  at: atProp,
  text: { type: String, required: true },
  alert: { type: Boolean, default: false },
  size: sizeProp,
});

// "Go to flow chart 9 … Page 12": the whole node links to that page.
// "Return to MAIN PROTOCOL section" (complications) links to flow chart 6.
const ctx = usePathwayOptional();
const target = computed(() =>
  /return to\s+main protocol/i.test(props.text) ? MAIN_PROTOCOL_RETURN_PAGE : firstPageNumber(props.text),
);
const href = computed(() => pageHref(ctx?.idPrefix, target.value));
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    class="pw-end"
    :class="[`fs-${size}`, { 'is-alert': alert, 'pw-link': href }]"
    :style="atStyle(at)"
  >
    <RichText inline :links="false" :content="text" />
    <StatusIcon v-if="alert" kind="warning" />
  </component>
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
