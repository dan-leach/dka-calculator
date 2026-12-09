<script setup>
/** Page 6 – Flow chart 4, fluids. LAYOUT ONLY: wording is in content/fc04-fluids.js. */
import c from "../content/fc04-fluids.js";
import common from "../content/common.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import Decision from "../components/Decision.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Field from "../components/Field.vue";
import SignOff from "../components/SignOff.vue";
import PathHighlight from "../components/PathHighlight.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const v = model.values;
const caps = model.caps;
const b = c.blank;
const blank = model.blank;

// Severity option boxes: [x, y, w, h]
const SEV = {
  severe: [62, 43.9, 60.5, 9.5],
  moderate: [62, 56.3, 60.5, 9.3],
  mild: [62, 68.6, 60.5, 9.3],
};
// No severity on the blank ICP (no highlight drawn).
const sel = SEV[model.branch.severity] || SEV.severe;
const highlight = [sel[0] - 3.3, sel[1] - 3.1, sel[2] + 6.6, sel[3] + 6.2];

// Calculation rows share these column positions (calculated-value boxes).
const ROW = { x: 13.5, w: 184.5 };
</script>

<template>
  <PathwayPage section="main" :title="c.title">
    <template #wires>
      <Wire :points="[[36.3, 39], [36.3, 50.8]]" />
      <Wire :points="[[49, 61], [55.5, 61]]" :arrow="false" />
      <Wire :points="[[62, 48.6], [55.5, 48.6], [55.5, 73.2], [62, 73.2]]" :arrow="false" />
      <Wire :points="[[55.5, 61], [62, 61]]" :arrow="false" />
      <Wire :points="[[122.5, 48.6], [134, 48.6]]" />
      <Wire :points="[[122.5, 61], [128.3, 61], [128.3, 73.2], [122.5, 73.2]]" :arrow="false" />
      <Wire :points="[[128.3, 67.3], [134, 67.3]]" />
      <Wire :points="[[160.4, 48.6], [166.8, 48.6], [166.8, 89.1], [111.1, 89.1], [111.1, 95.6]]" />
      <Wire :points="[[160.4, 67.3], [166.8, 67.3]]" :arrow="false" />
      <Wire :points="[[158.5, 109], [158.5, 119.8], [67.5, 119.8], [67.5, 135.3]]" />
      <Wire :points="[[158.5, 148], [158.5, 158], [85.5, 158], [85.5, 163.8]]" />
      <Wire :points="[[158.5, 176.5], [158.5, 178.5], [199.5, 178.5], [199.5, 221], [123, 221], [123, 227.3]]" />
      <Wire :points="[[146, 211], [146, 221.2], [78, 221.2], [78, 227.3]]" />
      <Wire :points="[[82, 250], [82, 254.3]]" />
      <Wire :points="[[110.2, 272.4], [113.3, 272.4]]" />
    </template>

    <StartNode :at="[22.5, 20, 28, 19]" :text="c.start" />
    <ProcessBox :at="[66.5, 19, 134, 20.5]" variant="alert" :text="c.weightWarning" />
    <Decision :at="[23.5, 51, 25.5, 20]" :text="c.severityQuestion" />

    <ProcessBox :at="SEV.severe" variant="option" :text="c.severity.severe" />
    <ProcessBox :at="SEV.moderate" variant="option" :text="c.severity.moderate" />
    <ProcessBox :at="SEV.mild" variant="option" :text="c.severity.mild" />
    <PathHighlight v-if="!blank" :at="highlight" />
    <ProcessBox :at="[134.2, 44, 26.2, 9.4]" :text="c.dehydration.severe" />
    <ProcessBox :at="[134.2, 63, 26.2, 9.5]" :text="c.dehydration.moderateMild" />
    <Callout :at="[170.5, 44, 29.5, 21]" size="xs" class="dense" valign="center" :text="c.severityNote" />

    <ProcessBox :at="[10, 81.9, 190, 168.1]" variant="panel" />
    <TextBlock :at="[10, 85, 190]" align="center" size="m" bold :text="c.calculations" />

    <!-- Fluid deficit = weight × % dehydration × 10 -->
    <ProcessBox :at="[ROW.x, 93, ROW.w, 25]" variant="sheet" />
    <TextBlock :at="[17.5, 101.5]" size="xl" :text="c.deficit.label" />
    <Field variant="calc" :at="[51.5, 96, 30, 13]" :value="v.weightUsed" :capped="caps.weight.capped" :placeholder="b.weight" />
    <TextBlock :at="[83, 101.5]" size="xl" :text="c.deficit.kg" />
    <Field variant="calc" :at="[96, 96, 30, 13]" :value="v.deficitPercent" :placeholder="b.percent" />
    <TextBlock :at="[127.5, 101.5]" size="xl" :text="c.deficit.times10" />
    <Field variant="calc" :at="[143.5, 96, 30, 13]" :value="v.deficitVolume" />
    <TextBlock :at="[175, 101.5]" size="xl" :text="c.deficit.unit" />
    <TextBlock v-if="caps.weight.capped" :at="[51.5, 112.2, 145]" size="s" colour="c-cap-alert" :text="caps.weight.message" />
    <TextBlock v-if="blank" :at="[100, 113, 96]" align="right" size="m" class="example" :text="b.examples.deficit" />

    <Callout
      kind="warning"
      :at="[76, 121.5, 122, 10]"
      size="xs"
      align="center"
      valign="center"
      :tail="{ to: [110, 135], base: [[110, 131.5], [116.5, 131.5]] }"
      :text="c.subtractWarning"
    />

    <!-- Fluid deficit less bolus -->
    <ProcessBox :at="[ROW.x, 132.5, ROW.w, 23]" variant="sheet" />
    <TextBlock :at="[21.5, 138.3]" size="xl" :text="c.lessBolus.label" />
    <TextBlock :at="[18.5, 145]" size="l" :text="c.lessBolus.sublabel" />
    <Field variant="calc" :at="[52.5, 135.5, 31, 12.5]" :value="v.deficitVolume" :placeholder="b.deficit" />
    <TextBlock :at="[84, 140]" size="xl" :text="c.lessBolus.minus" />
    <Field variant="calc" :at="[97, 135.5, 30.5, 12.5]" :value="v.initialFluidsToSubtract" class="two-line" :placeholder="b.initialFluids" placeholder-size="m" />
    <TextBlock :at="[129.5, 140]" size="xl" :text="c.lessBolus.equals" />
    <Field variant="calc" :at="[143.5, 135.5, 30.5, 12.5]" :value="v.deficitLessInitialFluids" />
    <TextBlock :at="[174.5, 140]" size="xl" :text="c.lessBolus.unit" />
    <TextBlock v-if="blank" :at="[100, 150.6, 96]" align="right" size="m" class="example" :text="b.examples.lessBolus" />

    <!-- Deficit replacement rate (over 48 hours) -->
    <ProcessBox :at="[ROW.x, 160.5, ROW.w, 22.5]" variant="sheet" />
    <TextBlock :at="[14, 165.8, 56]" align="center" size="xl" :text="c.deficitRate.label" />
    <Field variant="calc" :at="[70.5, 164, 30, 12.5]" :value="v.deficitLessInitialFluids" class="two-line" :placeholder="b.deficitLess" placeholder-size="s" />
    <TextBlock :at="[101.5, 167.2]" size="xl" :text="c.deficitRate.divide" />
    <Field variant="calc" :at="[143.5, 164, 30, 12.5]" :value="v.deficitRate" />
    <TextBlock :at="[174.5, 167.2]" size="xl" :text="c.deficitRate.unit" />
    <TextBlock v-if="blank" :at="[96, 178.6, 60]" align="right" size="m" class="example" :text="b.examples.deficitRate" />

    <Callout :at="[23, 184.5, 83.5, 9]" align="center" valign="center" :tail="{ to: [69, 197], base: [[60, 193.5], [68, 193.5]] }" :text="c.hollidaySegarInfo" />
    <Callout :at="[113, 184.5, 71.5, 9]" align="center" valign="center" :text="c.replacementNote" />

    <!-- Maintenance rate (over 24 hours) -->
    <ProcessBox :at="[ROW.x, 196, 168, 22]" variant="sheet" />
    <TextBlock :at="[14, 200.3, 44]" align="center" size="xl" :text="c.maintenance.label" />
    <Field variant="calc" :at="[57.5, 198, 30.5, 13]" :value="v.maintenanceVolume" :capped="caps.weight.capped" class="two-line" :placeholder="b.dailyMaintenance" placeholder-size="m" />
    <TextBlock :at="[89, 201.8]" size="xl" :text="c.maintenance.divide" />
    <Field variant="calc" :at="[131, 198, 30, 13]" :value="v.maintenanceRate" />
    <TextBlock :at="[162, 201.8]" size="xl" :text="c.maintenance.unit" />
    <TextBlock v-if="blank" :at="[60, 213.3, 117]" align="right" size="m" class="example" :text="b.examples.maintenance" />
    <!-- maintenance volume is weight-based, so the +3SD message is repeated here -->
    <TextBlock v-if="caps.weight.capped" :at="[57.5, 212.4, 118]" size="s" colour="c-cap-alert" :text="caps.weight.message" />

    <!-- Starting fluid rate = maintenance + deficit replacement -->
    <ProcessBox :at="[ROW.x, 224.5, ROW.w, 22.5]" variant="sheet" />
    <TextBlock :at="[17, 228.8]" size="xl" :text="c.startingRate.label" />
    <TextBlock :at="[17, 234.8]" size="xl">
      {{ c.startingRate.label2 }} <span class="qualifier">{{ c.startingRate.qualifier }}</span>
    </TextBlock>
    <Field variant="calc" :at="[62.5, 227.5, 30, 12.5]" :value="v.maintenanceRate" class="two-line" :placeholder="b.maintenanceRate" placeholder-size="m" />
    <TextBlock :at="[93, 228.8]" size="xl" class="unit-op">
      <span>{{ c.startingRate.plus }}</span><span class="op">{{ c.startingRate.plusSign }}</span>
    </TextBlock>
    <Field variant="calc" :at="[106.5, 227.5, 33.5, 12.5]" :value="v.deficitRate" class="two-line" :placeholder="b.deficitRate" placeholder-size="m" />
    <TextBlock :at="[140.5, 228.8]" size="xl" class="unit-op">
      <span>{{ c.startingRate.plus }}</span><span class="op">{{ c.startingRate.equalsSign }}</span>
    </TextBlock>
    <Field variant="key" :at="[153.5, 227.5, 30.5, 12.5]" :value="v.startingFluidRate" />
    <TextBlock :at="[184.5, 228.8]" size="xl" class="unit-op" :text="c.startingRate.unit" />
    <TextBlock v-if="blank" :at="[100, 242, 96]" align="right" size="m" class="example" :text="b.examples.startingRate" />

    <Callout :at="[6, 251.5, 46.5, 42.5]" size="xs" class="dense" :tail="{ to: [56, 270.5], base: [[52.5, 266.5], [52.5, 274]] }" :text="c.plasmalyteInfo" />
    <ProcessBox :at="[56.2, 254.5, 54, 39]" valign="top" size="xs" class="dense" pad="1mm 1mm" :text="[c.startFluids, c.startFluidsGlucose]" />
    <TextBlock :at="[57, 282.4]" :text="c.fluidStart" />
    <Field :at="[70.2, 282, 37, 10]" :placeholder="common.timeDate" placeholder-size="m" />
    <EndNode :at="[113.5, 264.7, 27, 15.2]" :text="c.end" />
    <SignOff :at="[141.5, 258.6, 56.5, 22.2]" />
  </PathwayPage>
</template>

<style scoped>
.example {
  color: var(--c-placeholder);
}
.two-line :deep(.pw-placeholder) {
  white-space: pre-line;
  text-align: center;
  line-height: 1.05;
}
.dense {
  line-height: 1.05;
}
.qualifier {
  font-size: var(--fs-s);
}
.unit-op :deep(.pw-rich),
.unit-op {
  line-height: 1.05;
  white-space: pre-line;
}
.unit-op span {
  display: inline-block;
  vertical-align: top;
}
.op {
  margin-left: 1mm;
}
</style>
