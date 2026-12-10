<script setup>
/** Page 8 – Flow chart 6, monitoring & reviews. LAYOUT ONLY: wording is in content/fc06-monitoring.js. */
import c from "../content/fc06-monitoring.js";
import common from "../content/common.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import Decision from "../components/Decision.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import PathLabel from "../components/PathLabel.vue";
import Wire from "../components/Wire.vue";

// Complication checks, left to right: [decision x, end x]
const CHECK_X = [15, 54.5, 94, 133.5];
const DECISION_W = 25;
const END_W = 34.5;
const cx = (x) => x + DECISION_W / 2;
const noTags = [41.2, 86.5, 125.5, 173];

// The three main boxes (mm). Text enlarged to use the space freed when the
// medical reviews content was shortened (DL, 09/12/2026).
const NURSE_BOTTOM = 66.3;
const OBS_TOP = 71.3;
const OBS_BOTTOM = 133.2;
const MED_TOP = 138.2;
const MED_BOTTOM = 220.5;
</script>

<template>
  <PathwayPage section="main" :title="c.title">
    <template #wires>
      <Wire :points="[[87, 31.5], [87, 33.3], [123, 33.3], [123, 31.5]]" :arrow="false" />
      <Wire :points="[[105, 33.3], [105, 39.3]]" />
      <Wire :points="[[105, NURSE_BOTTOM], [105, OBS_TOP - 0.2]]" />
      <Wire :points="[[105, OBS_BOTTOM], [105, MED_TOP - 0.2]]" />
      <Wire :points="[[105, MED_BOTTOM], [105, 225.3]]" />
      <Wire :points="[[58, 232], [27.5, 232], [27.5, 243.3]]" />
      <Wire v-for="(x, i) in CHECK_X.slice(0, 3)" :key="'h' + i" :points="[[x + DECISION_W, 252.5], [CHECK_X[i + 1], 252.5]]" />
      <Wire :points="[[158.5, 252.5], [184.5, 252.5], [184.5, 272.3]]" />
      <Wire v-for="x in CHECK_X" :key="'v' + x" :points="[[cx(x), 264.5], [cx(x), 271.8]]" />
    </template>

    <StartNode :at="[73, 12.5, 28, 19]" :text="c.startFromInsulin" />
    <StartNode :at="[109, 12.5, 28, 19]" :text="c.startFromOngoing" />

    <ProcessBox :at="[10, 39.5, 131, NURSE_BOTTOM - 39.5]" align="left" valign="top" pad="0.8mm 1mm" class="nursing" :text="c.nursing" />
    <Callout :at="[146, 28, 55.5, 32]" :tail="{ to: [141, 48.5], base: [[146, 42.5], [146, 48]] }" :text="c.picuInfo" />

    <ProcessBox :at="[10, OBS_TOP, 190, OBS_BOTTOM - OBS_TOP]" align="left" valign="top" class="list" pad="0.6mm 1mm" :text="c.observations" />
    <ProcessBox :at="[10, MED_TOP, 190, MED_BOTTOM - MED_TOP]" align="left" valign="top" class="list" pad="0.6mm 1mm" :text="c.medical" />

    <ProcessBox :at="[58, 225.5, 94, 14.5]" size="m" :text="c.review" />

    <template v-for="(chk, i) in c.checks" :key="i">
      <Decision :at="[CHECK_X[i], 243.5, DECISION_W, 21]" size="xs" :text="chk.question" />
      <PathLabel :at="[noTags[i], 252.5]" :text="common.no" />
      <PathLabel :at="[cx(CHECK_X[i]), 266.3]" :text="common.yes" />
      <EndNode :at="[cx(CHECK_X[i]) - END_W / 2, 272, END_W, 17.5]" alert :text="chk.end" />
    </template>
    <EndNode :at="[167.5, 272.5, 34, 16.5]" :text="c.end" />
  </PathwayPage>
</template>

<style scoped>
/* .pw-box raises specificity above the box's own size class (.pathway .fs-s) */
.pw-box.nursing {
  font-size: 8.5pt;
}
.pw-box.list {
  font-size: var(--fs-m);
  line-height: 1.2;
}
.list :deep(ul) {
  padding-left: 7mm;
}
.list :deep(ul ul) {
  padding-left: 7mm;
}
</style>
