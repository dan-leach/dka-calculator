<script setup>
/**
 * Page 12 – Flow chart 9 (cerebral oedema) and flow chart 10 (hypokalaemia).
 * LAYOUT ONLY: wording is in content/fc09-cerebral-oedema.js and
 * content/fc10-hypokalaemia.js.
 */
import c9 from "../content/fc09-cerebral-oedema.js";
import c10 from "../content/fc10-hypokalaemia.js";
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
import PathLabel from "../components/PathLabel.vue";

const { model } = usePathway();
const v = model.values;
const hs = c9.hypertonicSaline;
const mn = c9.mannitol;
const rr = c9.restrictedRate;
/** +3SD weight message (short form: narrow boxes); all three doses are weight-based. */
const wcap = model.caps.weightShort;
</script>

<template>
  <PathwayPage :section="c9.section" :title="c9.title">
    <template #wires>
      <Wire :points="[[105, 47], [105, 50.3]]" />
      <Wire :points="[[105, 60.5], [105, 64.3]]" />
      <Wire :points="[[80, 71.5], [31.5, 71.5], [31.5, 79.8]]" />
      <Wire :points="[[130, 71.5], [177.25, 71.5], [177.25, 79.8]]" />
      <Wire :points="[[31.5, 119], [31.5, 122.5], [177.25, 122.5], [177.25, 119]]" :arrow="false" />
      <Wire :points="[[105, 122.5], [105, 126.8]]" />
      <Wire :points="[[105, 181.5], [105, 184.8]]" />

      <Wire :points="[[105, 237], [105, 244.3]]" />
      <Wire :points="[[117.5, 252], [126.8, 252]]" />
      <Wire :points="[[163.5, 272], [163.5, 277.8]]" />
    </template>

    <!-- Flow chart 9 – cerebral oedema -->
    <StartNode :at="[91, 28.5, 28, 18.5]" :text="c9.start" />
    <Callout :at="[7, 28, 76, 34]" size="xs" class="dense" :tail="{ to: [92.5, 56], base: [[83, 50], [83, 56]] }" :text="c9.earlySigns" />
    <ProcessBox :at="[92.5, 50.5, 25, 10]" :text="c9.suspicion" />
    <Callout
      kind="warning"
      :at="[130, 37.5, 67, 25]"
      :tail="{ to: [118.5, 57], base: [[130, 51.5], [130, 57]] }"
      :text="c9.lateSigns"
    />
    <ProcessBox :at="[80, 64.5, 50, 14]" size="xs" class="dense" bold :text="c9.treat" />
    <PathLabel :at="[55.5, 71.5]" :text="c9.preferred" />
    <PathLabel :at="[153.5, 71.5]" :text="c9.alternative" />

    <!-- Hypertonic saline -->
    <ProcessBox :at="[6, 80, 51, 39]" />
    <TextBlock :at="[6, 81.5, 51]" align="center" size="m" :text="hs.name" />
    <TextBlock :at="[6, 87.5, 51]" align="center" :text="hs.dose" />
    <TextBlock :at="[7.5, 95.6]" size="l" :text="hs.amount" />
    <Field :at="[24, 94.5, 18, 8]" :value="v.hypertonicSaline" :capped="wcap.capped" />
    <TextBlock :at="[43, 95.6]" size="l" :text="hs.unit" />
    <TextBlock v-if="wcap.capped" :at="[6.4, 103.3, 50.4]" size="xs" colour="c-cap-alert" :text="wcap.message" />
    <TextBlock :at="[7, 109.2]" :text="c9.treatmentStarted" />
    <Field :at="[25, 108.8, 25.5, 10]" class="two-line" :placeholder="c9.timeDatePlaceholder" placeholder-size="m" />

    <!-- Mannitol -->
    <ProcessBox :at="[150.5, 80, 53.5, 39]" />
    <TextBlock :at="[150.5, 81.3, 53.5]" align="center" size="m" :text="mn.name" />
    <TextBlock :at="[150.5, 86, 53.5]" align="center" :text="mn.dose" />
    <TextBlock :at="[151.5, 90.4, 51.5]" align="center" size="xs" class="dense" :text="mn.when" />
    <TextBlock :at="[152, 98.1]" :text="mn.amount" />
    <Field :at="[162, 97, 14.5, 7.5]" :value="v.mannitolMin" :capped="wcap.capped" size="data" />
    <TextBlock :at="[177.5, 98.1]" :text="mn.to" />
    <Field :at="[182.5, 97, 14.5, 7.5]" :value="v.mannitolMax" :capped="wcap.capped" size="data" />
    <TextBlock :at="[198, 98.1]" :text="mn.unit" />
    <TextBlock v-if="wcap.capped" :at="[152, 105, 51]" size="xs" colour="c-cap-alert" :text="wcap.message" />
    <TextBlock :at="[152, 109.2]" :text="c9.treatmentStarted" />
    <Field :at="[171, 108.8, 25.5, 10]" class="two-line" :placeholder="c9.timeDatePlaceholder" placeholder-size="m" />

    <Callout :at="[62, 83.5, 83.5, 22.5]" size="xs" :tail="{ to: [150.5, 95], base: [[145.5, 91], [145.5, 97]] }" :text="c9.mannitolInfo" />

    <Callout :at="[7, 129.5, 46, 25]" size="xs" :tail="{ to: [57.5, 133.5], base: [[53, 134.5], [53, 141]] }" :text="c9.otherEventsInfo" />
    <ProcessBox :at="[57.5, 127, 95, 54.5]" align="left" valign="top" pad="0.8mm 1.5mm" :text="c9.actions" />
    <!-- Pre-filled restricted fluid rate (50% maintenance + deficit over 72 hours) -->
    <TextBlock :at="[59.5, 164.4]" bold :text="rr.label" />
    <Field :at="[91, 163, 20, 7.5]" :value="v.cerebralOedemaRate" :capped="wcap.capped" size="data" />
    <TextBlock :at="[112, 164.4]" :text="rr.unit" />
    <TextBlock v-if="wcap.capped" :at="[59.5, 171, 91]" size="xs" colour="c-cap-alert" :text="wcap.message" />
    <TextBlock v-if="!model.blank" :at="[59.5, wcap.capped ? 174.6 : 172.3, 91]" size="xs" italic :text="rr.note" />
    <EndNode :at="[88.5, 185, 33, 13]" :text="c9.end" />
    <SignOff :at="[139.5, 181, 56, 22]" />

    <!-- Flow chart 10 – hypokalaemia -->
    <TextBlock :at="[45, 204.2, 120]" align="center" size="m" bold :text="c10.title" />
    <StartNode :at="[91, 218.5, 28, 18.5]" :text="c10.start" />
    <Callout :at="[9.5, 225.5, 74.5, 52]" :tail="{ to: [92.5, 250], base: [[84, 244.5], [84, 251]] }" :text="c10.info" />
    <ProcessBox :at="[92.5, 244.5, 25, 15]" :text="c10.trigger" />
    <ProcessBox :at="[127, 232, 73, 40]" align="left" pad="0.8mm 1.5mm" :text="c10.actions" />
    <EndNode :at="[146.5, 278, 33.5, 12.5]" :text="c10.end" />
  </PathwayPage>
</template>

<style scoped>
.dense {
  line-height: 1.05;
}
.two-line :deep(.pw-placeholder) {
  white-space: pre-line;
  text-align: center;
  line-height: 1.05;
}
</style>
