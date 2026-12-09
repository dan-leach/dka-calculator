<script setup>
/**
 * Page 13 – Flow chart 11 (hypoglycaemia) and flow chart 12 (persisting acidosis).
 * LAYOUT ONLY: wording is in content/fc11-hypoglycaemia.js and
 * content/fc12-persisting-acidosis.js.
 */
import c11 from "../content/fc11-hypoglycaemia.js";
import c12 from "../content/fc12-persisting-acidosis.js";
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
const ag = c12.anionGap;
/** +3SD weight message for the weight-based glucose bolus. */
const wcap = model.caps.weight;
</script>

<template>
  <PathwayPage :section="c11.section" :title="c11.title">
    <template #wires>
      <Wire :points="[[105, 34.5], [105, 41.3]]" />
      <Wire :points="[[86, 49], [56.5, 49], [56.5, 60.8]]" />
      <Wire :points="[[100.5, 77.5], [111.3, 77.5]]" />
      <Wire :points="[[124, 94], [124, 97.5], [105, 97.5], [105, 101.8]]" />

      <Wire :points="[[105, 169], [105, 175.3]]" />
      <Wire :points="[[105, 190.5], [105, 196.8]]" />
      <Wire :points="[[105, 212.5], [105, 218.8]]" />
      <Wire :points="[[127, 204.75], [132.8, 204.75]]" />
      <Wire :points="[[67, 244.5], [67, 248.3]]" />
      <Wire :points="[[130, 256.5], [148.8, 256.5]]" />
    </template>

    <!-- Flow chart 11 – hypoglycaemia -->
    <StartNode :at="[91, 16, 28, 18.5]" :text="c11.start" />
    <ProcessBox :at="[86, 41.5, 38, 15]" :text="c11.trigger" />
    <ProcessBox :at="[13, 61, 87, wcap.capped ? 36 : 32.5]" />
    <TextBlock :at="[13.8, 64.3, 85]" :text="c11.bolus" />
    <TextBlock :at="[13.8, 70.9]" size="xxl" :text="c11.volume" />
    <Field :at="[34, 70, 15.5, 9]" :value="model.values.glucoseBolus" :capped="wcap.capped" />
    <TextBlock :at="[50.5, 70.9]" size="xxl" :text="c11.volumeUnit" />
    <TextBlock :at="[13.8, 80.4]" size="xxl" :text="c11.started" />
    <Field :at="[34, 80.5, 39.5, 8.5]" :placeholder="c11.startedPlaceholder" />
    <TextBlock v-if="wcap.capped" :at="[13.8, 89.8, 85]" size="xs" colour="c-cap-alert" :text="wcap.message" />
    <ProcessBox :at="[111.5, 61, 87, 32.5]" align="left" valign="top" pad="2mm 1.5mm" size="m" :text="c11.actions" />
    <EndNode :at="[88.5, 102, 33, 12.5]" :text="c11.end" />
    <SignOff :at="[142, 97, 56.5, 22]" />

    <!-- Flow chart 12 – persisting acidosis -->
    <TextBlock :at="[45, 141.6, 120]" align="center" size="m" bold :text="c12.title" />
    <StartNode :at="[91, 150.5, 28, 18.5]" :text="c12.start" />
    <ProcessBox :at="[83, 175.5, 44, 15]" :text="c12.notImproving" />
    <ProcessBox :at="[83, 197, 44, 15.5]" :text="c12.checkLines" />
    <ProcessBox :at="[133, 197, 64, 15.5]" size="s" :text="c12.increaseInsulin" />
    <Callout :at="[7.5, 174.5, 59, 39]" :tail="{ to: [30, 219], base: [[30.5, 213.5], [38.5, 213.5]] }" :text="c12.anionGapInfo" />

    <ProcessBox :at="[7, 219, 196, 25.5]" />
    <TextBlock :at="[9, 226.8]" size="xl" :text="ag.label" />
    <Field variant="calc" :at="[37, 222, 29.5, 13]" :placeholder="ag.sodium" placeholder-size="xl" />
    <TextBlock :at="[67.8, 225.6]" size="xxl" text="-" />
    <TextBlock :at="[71, 222]" class="bracket" text="(" />
    <Field variant="calc" :at="[77.5, 222, 29.5, 13]" :placeholder="ag.chloride" placeholder-size="xl" />
    <TextBlock :at="[110, 226.4]" size="xxl" text="+" />
    <Field variant="calc" :at="[114.5, 222, 29.5, 13]" :placeholder="ag.bicarbonate" placeholder-size="xl" />
    <TextBlock :at="[146.5, 222]" class="bracket" text=")" />
    <TextBlock :at="[151, 226.4]" size="xxl" text="=" />
    <Field variant="calc" :at="[155.5, 222, 28, 13]" />
    <TextBlock :at="[184.5, 226.4]" size="xxl" :text="ag.unit" />
    <TextBlock :at="[100, 238.6, 102.5]" align="right" size="m" class="example" :text="ag.example" />

    <ProcessBox :at="[8, 248.5, 122, 45]" align="left" valign="top" pad="1mm 1.5mm" :text="c12.consider" />
    <EndNode :at="[149, 250.5, 33.5, 12.5]" :text="c12.end" />
    <SignOff :at="[138.5, 266.5, 56.5, 22]" />
  </PathwayPage>
</template>

<style scoped>
.bracket :deep(p) {
  font-size: 28pt;
  line-height: 1;
  font-weight: 200;
}
.example {
  color: var(--c-placeholder);
}
</style>
