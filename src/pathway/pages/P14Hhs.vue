<script setup>
/** Page 14 – Flow chart 13, hyperosmolar hyperglycaemic state. LAYOUT ONLY: wording is in content/fc13-hhs.js. */
import { computed } from "vue";
import c0 from "../content/fc13-hhs.js";
import common from "../content/common.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Field from "../components/Field.vue";
import SignOff from "../components/SignOff.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
// Blank bolus rows in the "additional boluses" box: [volume top, started top]
const extraRows = [
  [138.5, 148.5],
  [158, 168],
];
</script>

<template>
  <PathwayPage :section="c.section" :title="c.title" :title-width="100">
    <template #wires>
      <Wire :points="[[105, 41], [105, 47.3]]" />
      <Wire :points="[[105, 62.5], [105, 69.8]]" />
      <Wire :points="[[66.5, 120], [66.5, 125.3]]" />
      <Wire :points="[[104.5, 161.5], [113.3, 161.5]]" />
      <Wire :points="[[105, 185.5], [105, 197.3]]" />
      <Wire :points="[[105, 242.5], [105, 247.3]]" />
    </template>

    <StartNode :at="[91, 22.5, 28, 18.5]" :text="c.start" />
    <Callout :at="[13, 35, 70, 28.5]" size="xs" :tail="{ to: [92.5, 52], base: [[83, 49], [83, 55]] }" :text="c.featuresInfo" />
    <ProcessBox :at="[92.5, 47.5, 25, 15]" :text="c.suspicion" />
    <Callout kind="warning" :at="[130.5, 47, 50.5, 16]" size="xs" :tail="{ to: [118, 58], base: [[130.5, 52.5], [130.5, 58]] }" :text="c.seniorWarning" />

    <ProcessBox :at="[10, 70, 190, 115.5]" variant="panel" />
    <TextBlock :at="[10, 75.6, 190]" align="center" size="l" :text="c.fluidTherapy.heading" />
    <TextBlock :at="[10, 80.6, 190]" align="center" :text="c.fluidTherapy.goal" />

    <ProcessBox :at="[28.5, 89, 76, 31]" variant="sheet" class="dark-edge" />
    <TextBlock :at="[29.5, 92.6, 74]" :text="c.initialBolus" />
    <TextBlock :at="[29.5, 99.6]" size="xl" :text="c.volume" />
    <Field :at="[47.5, 98, 18, 9]" :value="model.values.hhsBolus" :capped="model.caps.weightShort.capped" />
    <TextBlock :at="[66.5, 99.6]" size="xl" :text="c.volumeUnit" />
    <TextBlock :at="[29.5, 109.3]" size="xl" :text="c.started" />
    <Field :at="[47.5, 108, 39.5, 9]" :placeholder="common.timeDate" />
    <!-- weight-based bolus: +3SD weight message (short form, narrow box) -->
    <TextBlock v-if="model.caps.weightShort.capped" :at="[29.5, 116.3, 74]" size="xs" colour="c-cap-alert" :text="model.caps.weightShort.message" />

    <ProcessBox :at="[28.5, 125.5, 76, 55.5]" variant="sheet" class="dark-edge" />
    <TextBlock :at="[29.5, 129.3, 74]" :text="c.additionalBoluses" />
    <template v-for="[vy, sy] in extraRows" :key="vy">
      <TextBlock :at="[29.5, vy + 1.6]" size="xl" :text="c.volume" />
      <Field :at="[48, vy, 16, 8.5]" />
      <TextBlock :at="[66.5, vy + 1.6]" size="xl" :text="c.volumeUnit" />
      <TextBlock :at="[29.5, sy + 1.2]" size="xl" :text="c.started" />
      <Field :at="[48, sy, 40, 9]" :placeholder="common.timeDate" />
    </template>

    <Callout :at="[113.5, 89.5, 76, 50]" size="xs" class="dense" :text="c.sodiumInfo" />
    <ProcessBox :at="[113.5, 142, 76, 39]" variant="sheet" class="dark-edge" />
    <TextBlock :at="[114.5, 144.3, 74]" :text="c.thereafter" />
    <TextBlock :at="[114.5, 159.2]" size="xl" :text="c.rate" />
    <Field :at="[132.5, 157.5, 16, 8.5]" />
    <TextBlock :at="[149.5, 159.2]" size="xl" :text="c.rateUnit" />
    <TextBlock :at="[114.5, 168.7]" size="xl" :text="c.started" />
    <Field :at="[132.5, 167, 40, 9]" :placeholder="common.timeDate" />

    <ProcessBox :at="[10, 197.5, 190, 45]" align="left" valign="top" size="xs" pad="0.6mm 1.2mm" class="further" :text="c.further" />
    <EndNode :at="[88.5, 247.5, 33, 12.5]" :text="c.end" />
    <SignOff :at="[143.5, 244, 56.5, 22.5]" />
  </PathwayPage>
</template>

<style scoped>
.dark-edge {
  border-color: var(--c-text);
}
.dense {
  line-height: 1.08;
}
.further {
  line-height: 1.1;
}
.further :deep(ul) {
  padding-left: 7mm;
}
</style>
