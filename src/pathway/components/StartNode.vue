<script setup>
/** Green pentagon marking the start of a chart ("START HERE", "From flow chart …"). */
import { computed } from "vue";
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import { usePathwayOptional } from "../lib/context.js";
import { firstFlowChartPage, pageHref } from "../lib/links.js";
import RichText from "./RichText.vue";

const props = defineProps({ at: atProp, text: { type: String, required: true }, size: sizeProp });

// "From flow chart 3 …": the whole node links back to that flow chart.
const ctx = usePathwayOptional();
const href = computed(() => pageHref(ctx?.idPrefix, firstFlowChartPage(props.text)));
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    class="pw-start"
    :class="[`fs-${size}`, { 'pw-link': href }]"
    :style="atStyle(at)"
  >
    <div class="label"><RichText inline :links="false" :content="text" /></div>
  </component>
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
