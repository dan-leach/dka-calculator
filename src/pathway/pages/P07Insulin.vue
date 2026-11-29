<script setup>
/** Page 7 – Flow chart 5, insulin. LAYOUT ONLY: wording is in content/fc05-insulin.js. */
import c from "../content/fc05-insulin.js";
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
import Checkbox from "../components/Checkbox.vue";
import SignOff from "../components/SignOff.vue";
import PathLabel from "../components/PathLabel.vue";
import PathHighlight from "../components/PathHighlight.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const v = model.values;
const cap = model.caps.insulin;
const YES = [77.5, 167.5];
const NO = [133.5, 167.5];
const tag = model.branch.preExistingDiabetes ? YES : NO;
</script>

<template>
  <PathwayPage section="main" :title="c.title" overlay-key="flowChart5">
    <template #wires>
      <Wire :points="[[105, 37.5], [105, 44.3]]" />
      <Wire :points="[[105, 57], [105, 63.3]]" />
      <Wire :points="[[105, 89], [105, 113.8]]" />
      <Wire :points="[[105, 143], [105, 146.3]]" />
      <Wire :points="[[105, 165], [105, 169.5], [54, 169.5], [54, 174.3]]" />
      <Wire :points="[[105, 169.5], [155.5, 169.5], [155.5, 174.3]]" />
      <Wire :points="[[51, 185.5], [59.8, 185.5]]" />
      <Wire :points="[[51, 212], [60.3, 212]]" />
      <Wire :points="[[154.5, 188.5], [161.8, 188.5]]" />
      <Wire :points="[[54, 228.5], [54, 243], [155.5, 243], [155.5, 203]]" :arrow="false" />
      <Wire :points="[[105, 243], [105, 256.8]]" />
    </template>

    <StartNode :at="[91, 19.5, 28, 18]" :text="c.start" />
    <Callout kind="warning" :at="[25, 41, 45, 14]" align="center" valign="center" :tail="{ to: [76.5, 49], base: [[70, 46], [70, 52]] }" :text="c.earlyWarning" />
    <ProcessBox :at="[76.5, 44.5, 57, 12.5]" :text="c.wait" />
    <Callout
      kind="warning"
      :at="[141, 37, 56, 20.5]"
      align="center"
      valign="center"
      :tail="{ to: [134.5, 51], base: [[141, 48], [141, 53.5]] }"
      :text="c.potassiumWarning"
    />

    <!-- Insulin hourly rate = Units/kg/hour × weight -->
    <ProcessBox :at="[5, 63.5, 200, 28.5]" />
    <ProcessBox :at="[13, 66, 184, 23]" variant="sheet" />
    <TextBlock :at="[15.5, 70.6]" size="xxl" :text="c.calc.label" />
    <Field variant="calc" :at="[53.5, 69.5, 23, 13]" :value="v.insulinPerKg" />
    <TextBlock :at="[77.5, 70.6]" size="xxl" :text="c.calc.perKg" />
    <TextBlock :at="[98, 72.3]" size="xxl" :text="c.calc.times" />
    <Field variant="calc" :at="[101.5, 69.5, 30.5, 13]" :value="v.weight" />
    <TextBlock :at="[134, 72.3]" size="xxl" :text="c.calc.kg" />
    <TextBlock :at="[142, 72.3]" size="xxl" :text="c.calc.equals" />
    <Field variant="calc" :at="[147, 69.5, 30.5, 13]" :value="v.insulinRate" :capped="cap.capped" />
    <TextBlock :at="[180.5, 70.6]" size="xxl" :text="c.calc.unit" />
    <TextBlock v-if="cap.capped" :at="[101.5, 83.6, 95]" size="m" colour="c-cap-alert" :text="cap.message" />

    <Callout :at="[14, 94, 87.5, 18.5]" :tail="{ to: [68, 84], base: [[69, 94], [77, 94]] }" :text="c.rateInfo" />

    <ProcessBox :at="[30.5, 114, 149.5, 29]" valign="top" pad="1.5mm 1.5mm" :text="c.prepare" />
    <TextBlock :at="[45, 133.2, 30]" align="right" :text="c.insulinStart" />
    <Field :at="[76, 132, 57.5, 9.5]" :placeholder="c.insulinStartPlaceholder" />

    <Decision :at="[92, 146.5, 25.5, 18.5]" :text="c.diabetesQuestion" />
    <PathLabel :at="YES" :text="common.yes" />
    <PathLabel :at="NO" :text="common.no" />
    <PathHighlight :at="[tag[0] - 8.5, tag[1] - 8.5, 17, 17]" />

    <!-- Pre-existing diabetes: yes -->
    <ProcessBox :at="[9.5, 174.5, 89, 54]" />
    <ProcessBox :at="[14.5, 179, 36.5, 13]" variant="panel" class="dark-edge tight" align="left" valign="top" size="xs" pad="0.4mm 0.8mm" :text="c.pumpInfo" />
    <ProcessBox :at="[60, 177, 34, 17.5]" variant="sheet" class="dark-edge" align="left" valign="center" :text="c.pumpStopped" />
    <TextBlock :at="[77, 179.2]" :text="common.yes" />
    <TextBlock :at="[77, 186.7]" :text="common.na" />
    <Checkbox :at="[84, 178.6, 4.6, 4.6]" />
    <Checkbox :at="[84, 186.1, 4.6, 4.6]" :checked="model.branch.pumpStoppedNA" />
    <ProcessBox :at="[15, 199.5, 36, 26]" variant="panel" class="dark-edge tight" align="left" valign="top" size="xs" pad="0.4mm 0.8mm" :text="c.longActingInfo" />
    <ProcessBox :at="[60.5, 200.5, 34, 24]" variant="sheet" class="dark-edge" align="left" valign="center" :text="c.longActingContinued" />
    <TextBlock :at="[77, 202.8]" :text="common.yes" />
    <TextBlock :at="[77, 210.3]" :text="common.no" />
    <TextBlock :at="[77, 217.8]" :text="common.na" />
    <Checkbox :at="[84, 202.3, 4.6, 4.6]" />
    <Checkbox :at="[84, 209.8, 4.6, 4.6]" />
    <Checkbox :at="[84, 217.3, 4.6, 4.6]" />

    <!-- Pre-existing diabetes: no -->
    <ProcessBox :at="[111, 174.5, 93.5, 28.5]" />
    <ProcessBox :at="[118, 179, 36.5, 19]" variant="panel" class="dark-edge tight" align="left" valign="top" size="xs" pad="0.4mm 0.8mm" :text="c.newInfo" />
    <ProcessBox :at="[162, 180.5, 34.5, 16]" variant="sheet" class="dark-edge" align="left" valign="center" :text="c.longActingStarted" />
    <TextBlock :at="[179, 182.8]" :text="common.yes" />
    <TextBlock :at="[179.5, 190.3]" :text="common.no" />
    <Checkbox :at="[187.5, 182.3, 4.6, 4.6]" />
    <Checkbox :at="[187.5, 189.8, 4.6, 4.6]" />

    <EndNode :at="[88, 257, 33.5, 15.5]" :text="c.end" />
    <SignOff :at="[139.5, 254, 56.5, 21.5]" />
  </PathwayPage>
</template>

<style scoped>
.dark-edge {
  border-color: var(--c-text);
}
.tight {
  line-height: 1.04;
}
</style>
