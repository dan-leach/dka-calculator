<script setup>
/** Page 4 – Flow chart 2, resuscitation. LAYOUT ONLY: wording is in content/fc02-resuscitation.js. */
import c from "../content/fc02-resuscitation.js";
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
import PathLabel from "../components/PathLabel.vue";
import PathHighlight from "../components/PathHighlight.vue";
import RichText from "../components/RichText.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const v = model.values;
const shockCap = model.caps.shockBolus;
const initialCap = model.caps.initialFluids;
const weightCap = model.caps.weight;
// Red message under each arm's volumes. A volume held at its maximum
// (500 mL bolus, 1000 mL initial fluids) no longer depends on the weight, so
// the +3SD weight message is shown only for a volume that is not held.
const shockMsg = shockCap.capped ? shockCap : weightCap.capped ? weightCap : null;
const initialMsg = initialCap.capped ? initialCap : weightCap.capped ? weightCap : null;
// The shocked box grows to hold the message and, when the bolus is held at
// 500 mL, the "4 x 500 mL < 40 mL/kg" note.
const shockedBottom = shockCap.capped ? 238.5 : shockMsg ? 232 : 226;
const joinY = shockCap.capped ? 241.5 : 238;
const YES = [79.5, 141.5];
const NO = [133.5, 141.5];
const shockTag = model.branch.shocked ? YES : NO;
const repeatBolusRows = [188.5, 199, 209.5];
</script>

<template>
  <PathwayPage section="main" :title="c.title">
    <template #wires>
      <Wire :points="[[105, 34.5], [105, 40.8]]" />
      <Wire :points="[[105, 72], [105, 81.8]]" />
      <Wire :points="[[105, 105], [105, 114.8]]" />
      <Wire :points="[[105, 134.5], [105, 141.5], [57, 141.5], [57, 149.8]]" />
      <Wire :points="[[105, 141.5], [154, 141.5], [154, 149.8]]" />
      <Wire :points="[[57, shockedBottom], [57, joinY], [154, joinY], [154, 188]]" :arrow="false" />
      <Wire :points="[[105, joinY], [105, 244.8]]" />
      <Wire :points="[[75, 266.5], [75, 272.8]]" />
      <Wire :points="[[62.5, 282], [46.7, 282]]" />
      <Wire :points="[[87.5, 282], [102.3, 282]]" />
    </template>

    <StartNode :at="[90.5, 15.5, 28.5, 19]" :text="c.start" />

    <ProcessBox :at="[37.5, 41, 135, 31]" class="abc" :text="c.abc" />

    <Callout :at="[12.5, 82, 60.5, 17]" :tail="{ to: [81, 87], base: [[73, 85], [73, 89.5]] }" :text="c.weightInfo" />
    <ProcessBox :at="[81, 82, 48, 23]" />
    <TextBlock :at="[82.5, 85.8]" size="xl" :text="c.weight.label" />
    <Field :at="[99.5, 84, 20, 8.5]" :value="v.weight" />
    <TextBlock :at="[120.5, 85.8]" size="xl" :text="c.weight.unit" />
    <TextBlock :at="[81, 94.3, 48]" align="center" size="l" :text="c.weight.type" />

    <Callout :at="[133.5, 81, 67.5, 28]" :tail="{ to: [158.5, 72], base: [[155, 81], [162, 81]] }">
      <div class="bloods">
        <RichText :content="c.bloods.recommended" />
        <div class="newly"><RichText :content="c.bloods.newlyDiagnosed" /></div>
      </div>
    </Callout>

    <Decision :at="[93, 115, 24, 19.5]" italic :text="c.shockedQuestion" />
    <Callout :at="[126, 110.5, 75, 22]" size="xs" class="dense" valign="center" :tail="{ to: [117.3, 126.5], base: [[126, 119.5], [126, 126]] }" :text="c.shockSigns" />
    <Callout kind="warning" :at="[6, 100.5, 74, 21.5]" size="xs" class="dense" :text="c.criticalCareWarning" />
    <Callout
      kind="warning"
      :at="[12, 124.5, 56, 13]"
      size="xs"
      :tail="{ to: [36, 150.5], base: [[33, 137.5], [41, 137.5]] }"
      :text="c.shockedWarning"
    />

    <PathLabel :at="YES" :text="common.yes" />
    <PathLabel :at="NO" :text="common.no" />
    <PathHighlight v-if="!model.blank" :at="[shockTag[0] - 8.5, shockTag[1] - 8, 17, 16]" />

    <!-- Shocked arm -->
    <ProcessBox :at="[13, 150, 88, shockedBottom - 150]" />
    <TextBlock :at="[14, 152.5, 86]" :text="c.shocked.bolus" />
    <TextBlock :at="[14, 159.8]" size="xl" :text="c.volume" />
    <Field :at="[32, 159, 16, 8.5]" :value="v.shockBolus" :capped="!!shockMsg" />
    <TextBlock :at="[51, 159.8]" size="xl" :text="c.volumeUnit" />
    <TextBlock :at="[14, 169.2]" size="xl" :text="c.started" />
    <Field :at="[31.5, 168.5, 40.5, 9]" :placeholder="common.timeDate" />
    <TextBlock :at="[14, 179.6, 86]" :text="c.shocked.reassess" />
    <template v-for="y in repeatBolusRows" :key="y">
      <TextBlock :at="[14, y + 0.8]" size="xl" :text="c.volume" />
      <Field :at="[32, y, 16, 8.5]" :value="v.shockBolus" :capped="!!shockMsg" />
      <TextBlock :at="[49.5, y + 0.8]" size="xl" :text="c.volumeUnit" />
      <Field :at="[55.5, y, 39.5, 8.5]" :placeholder="common.timeDate" />
    </template>
    <TextBlock :at="[14, 220.6, 86]" :text="c.shocked.escalate" />
    <TextBlock v-if="shockMsg" :at="[14, 225.6, 86]" size="xs" colour="c-cap-alert" :text="shockMsg.message" />
    <TextBlock v-if="shockCap.capped" :at="[14, 230, 86]" size="xs" :text="c.shocked.capNote" />

    <!-- Non-shocked arm -->
    <ProcessBox :at="[110, 150, 87.5, 38]" />
    <TextBlock :at="[111, 151.5, 86]" :text="c.notShocked.bolus" />
    <TextBlock :at="[111, 163.3]" size="xl" :text="c.volume" />
    <Field :at="[130, 162.5, 19, 8.5]" :value="v.initialFluids" :capped="!!initialMsg" />
    <TextBlock :at="[150.5, 163.3]" size="xl" :text="c.volumeUnit" />

    <TextBlock :at="[111, 172.3]" size="xl" :text="c.started" />
    <Field :at="[130.5, 171.5, 39.5, 9]" :placeholder="common.timeDate" />
    <TextBlock v-if="initialMsg" :at="[111, 181.4, 86]" size="xs" colour="c-cap-alert" :text="initialMsg.message" />

    <Callout :at="[106.5, 190.5, 42.5, 42.5]" :tail="{ to: [100.5, 208.5], base: [[106.5, 205], [106.5, 212]] }" :text="c.perfusionInfo" />
    <Callout :at="[161.5, 191.5, 35.5, 23.5]" size="xs" :tail="{ to: [183.5, 187.5], base: [[183, 191.5], [189, 191.5]] }" :text="c.subtractInfo" />
    <Callout
      kind="warning"
      :at="[158, 219, 43, 20.5]"
      :tail="{ to: [163.5, 245], base: [[164.5, 239.5], [172, 239.5]] }"
      :text="c.bicarbonateWarning"
    />
    <Callout kind="warning" :at="[5, 239.5, 28, 21.5]" size="xs" :tail="{ to: [36, 251], base: [[33, 248], [33, 253.5]] }" :text="c.ngWarning" />

    <ProcessBox :at="[36, 245, 152, 21.5]" size="xs" class="abc dense" :text="c.cerebralOedema" />

    <Decision :at="[62.5, 273, 25, 18.5]" :text="c.oedemaQuestion" />
    <PathLabel :at="[56.5, 282]" :text="common.no" />
    <PathLabel :at="[94, 282]" :text="common.yes" />
    <EndNode :at="[12.5, 274.5, 34, 15.5]" :text="c.endNo" />
    <EndNode :at="[102.5, 274.5, 34, 15.5]" alert :text="c.endYes" />
    <SignOff :at="[144.5, 269.5, 53.5, 21.5]" />
  </PathwayPage>
</template>

<style scoped>
.dense {
  line-height: 1.05;
}
.abc :deep(strong) {
  font-size: var(--fs-l);
}
.bloods {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 1.5mm;
}
.newly {
  border: 0.25mm solid var(--c-process-border);
  border-radius: var(--radius-option);
  padding: 0.5mm 0.8mm;
  margin: 0.5mm -0.5mm 0 0;
}
</style>
