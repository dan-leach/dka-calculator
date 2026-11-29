<script setup>
/**
 * Page 12 – Flow chart 9 (cerebral oedema) and flow chart 10 (hypokalaemia).
 * LAYOUT ONLY: wording is in content/fc09-cerebral-oedema.js and
 * content/fc10-hypokalaemia.js.
 */
import c9 from "../content/fc09-cerebral-oedema.js";
import c10 from "../content/fc10-hypokalaemia.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import Decision from "../components/Decision.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Field from "../components/Field.vue";
import SignOff from "../components/SignOff.vue";
import Wire from "../components/Wire.vue";

// The two treatment options: [box x, field x]
const OPTIONS = [
  [c9.hypertonicSaline, 6, 25],
  [c9.mannitol, 152.5, 171],
];
</script>

<template>
  <PathwayPage :section="c9.section" :title="c9.title" overlay-key="flowChart910">
    <template #wires>
      <Wire :points="[[105, 47], [105, 50.3]]" />
      <Wire :points="[[105, 60.5], [105, 64.8]]" />
      <Wire :points="[[93, 74], [31.5, 74], [31.5, 82.8]]" />
      <Wire :points="[[117.5, 74], [178, 74], [178, 82.8]]" />
      <Wire :points="[[31.5, 109], [31.5, 112.5], [178, 112.5], [178, 109]]" :arrow="false" />
      <Wire :points="[[105, 112.5], [105, 116.8]]" />
      <Wire :points="[[105, 145.5], [105, 151.8]]" />

      <Wire :points="[[105, 231], [105, 238.3]]" />
      <Wire :points="[[117.5, 246], [126.8, 246]]" />
      <Wire :points="[[163.5, 256.5], [163.5, 263.3]]" />
    </template>

    <!-- Flow chart 9 – cerebral oedema -->
    <StartNode :at="[91, 28.5, 28, 18.5]" :text="c9.start" />
    <Callout :at="[35, 38.5, 45, 22]" :tail="{ to: [92.5, 56], base: [[80, 48.5], [80, 54]] }" :text="c9.earlySigns" />
    <ProcessBox :at="[92.5, 50.5, 25, 10]" :text="c9.suspicion" />
    <Callout
      kind="warning"
      :at="[130, 37.5, 67, 25]"
      :tail="{ to: [118.5, 57], base: [[130, 51.5], [130, 57]] }"
      :text="c9.lateSigns"
    />
    <Decision :at="[93, 65, 24.5, 18]" :text="c9.choose" />

    <template v-for="[opt, x, fx] in OPTIONS" :key="x">
      <ProcessBox :at="[x, 83, x === 6 ? 51 : 49, 26]" />
      <TextBlock :at="[x, 85.2, x === 6 ? 51 : 49]" align="center" size="m" :text="opt.name" />
      <TextBlock :at="[x, 90.8, x === 6 ? 51 : 49]" align="center" :text="opt.dose" />
      <TextBlock :at="[x + 1, 97.6]" :text="c9.treatmentStarted" />
      <Field :at="[fx, 97.5, 25.5, 10.5]" class="two-line" :placeholder="c9.timeDatePlaceholder" placeholder-size="m" />
    </template>
    <Callout :at="[63.5, 85, 82.5, 25.5]" :tail="{ to: [152.5, 95], base: [[146, 90], [146, 96]] }" :text="c9.mannitolInfo" />

    <Callout :at="[8, 119.5, 46, 25]" size="xs" :tail="{ to: [57.5, 123.5], base: [[54, 124.5], [54, 131]] }" :text="c9.otherEventsInfo" />
    <ProcessBox :at="[57.5, 117, 95, 28.5]" align="left" valign="top" pad="0.8mm 1.5mm" :text="c9.actions" />
    <EndNode :at="[88.5, 152, 33, 13]" :text="c9.end" />
    <SignOff :at="[139.5, 147, 56, 22.5]" />

    <!-- Flow chart 10 – hypokalaemia -->
    <TextBlock :at="[45, 198.2, 120]" align="center" size="m" bold :text="c10.title" />
    <StartNode :at="[91, 212.5, 28, 18.5]" :text="c10.start" />
    <Callout :at="[9.5, 219.5, 74.5, 52]" :tail="{ to: [92.5, 244], base: [[84, 238.5], [84, 245]] }" :text="c10.info" />
    <ProcessBox :at="[92.5, 238.5, 25, 15]" :text="c10.trigger" />
    <ProcessBox :at="[127, 234, 73, 22.5]" align="left" pad="0.8mm 1.5mm" :text="c10.actions" />
    <EndNode :at="[146.5, 263.5, 33.5, 12.5]" :text="c10.end" />
  </PathwayPage>
</template>

<style scoped>
.two-line :deep(.pw-placeholder) {
  white-space: pre-line;
  text-align: center;
  line-height: 1.15;
}
</style>
