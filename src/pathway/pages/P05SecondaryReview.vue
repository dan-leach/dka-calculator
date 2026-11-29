<script setup>
/** Page 5 – Flow chart 3, secondary review. LAYOUT ONLY: wording is in content/fc03-secondary-review.js. */
import c from "../content/fc03-secondary-review.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import SignOff from "../components/SignOff.vue";
import Wire from "../components/Wire.vue";

const s = c.sections;
// [section, box top, box height, info top, info height]
const rows = [
  [s.history, 37.5, 45, 41.5, 27],
  [s.pastMedical, 85, 35.5, 89, 13],
  [s.drug, 123.5, 32, 127.5, 11.5],
  [s.familySocial, 158.5, 26, 162, 15],
  [s.examination, 187, 79.5, 190.5, 21.5],
];
</script>

<template>
  <PathwayPage section="main" :title="c.title" :title-top="4.6" overlay-key="flowChart3">
    <template #wires>
      <Wire :points="[[105, 28], [105, 34.3]]" />
      <Wire :points="[[105, 269.5], [105, 275.8]]" />
    </template>

    <StartNode :at="[90.5, 9.5, 28.5, 19]" :text="c.start" />
    <ProcessBox :at="[5.5, 34.5, 199, 235]" variant="panel" />

    <template v-for="[sec, top, h, infoTop, infoH] in rows" :key="sec.label">
      <ProcessBox :at="[7, top, 196, h]" variant="sheet" />
      <TextBlock :at="[8, top + 0.6]" size="m" bold :text="sec.label" />
      <Callout :at="[158.5, infoTop, 39.5, infoH]" :text="sec.info" />
    </template>
    <ProcessBox :at="[142.5, 141.5, 55.5, 12.5]" class="allergies" align="left" valign="top" bold :text="s.drug.allergies" />

    <ProcessBox :at="[6, 271, 80, 21]" variant="alert" size="s" :text="c.sepsisWarning" />
    <EndNode :at="[88.5, 276, 33.5, 16]" :text="c.end" />
    <SignOff :at="[146, 269.5, 56.5, 22.5]" />
  </PathwayPage>
</template>

<style scoped>
.allergies {
  background: #fff;
  border: var(--stroke-box) solid var(--c-warning-border);
}
</style>
