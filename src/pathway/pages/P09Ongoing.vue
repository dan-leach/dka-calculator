<script setup>
/** Page 9 – Flow chart 7, ongoing management. LAYOUT ONLY: wording is in content/fc07-ongoing.js. */
import c from "../content/fc07-ongoing.js";
import common from "../content/common.js";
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
import Wire from "../components/Wire.vue";
</script>

<template>
  <PathwayPage section="main" :title="c.title" overlay-key="flowChart7">
    <template #wires>
      <Wire :points="[[105, 37.5], [105, 49.3]]" />
      <Wire :points="[[117, 58.5], [144.3, 58.5]]" />
      <Wire :points="[[105, 68], [105, 75.8]]" />
      <Wire :points="[[105, 100.5], [105, 106.3]]" />
      <Wire :points="[[105, 122], [105, 128.3]]" />
      <Wire :points="[[117, 137.5], [165.5, 137.5], [165.5, 146.3]]" />
      <Wire :points="[[105, 149], [105, 156.3]]" />
      <Wire :points="[[130, 165], [117.3, 165]]" />
      <Wire :points="[[93, 165], [79.8, 165]]" />
      <Wire :points="[[105, 177.5], [105, 184.3]]" />
      <Wire :points="[[105, 231.5], [105, 235.8]]" />
      <Wire :points="[[105, 250.5], [105, 257.3]]" />
    </template>

    <StartNode :at="[91, 19, 28, 18.5]" :text="c.start" />
    <Callout :at="[124, 16.5, 77, 33]" size="xs" class="dense" :tail="{ to: [130, 55.5], base: [[131, 49.5], [138, 49.5]] }" :text="c.notImprovingInfo" />

    <Decision :at="[93, 49.5, 24, 18.5]" size="xs" :text="c.glucose14" />
    <PathLabel :at="[128.5, 58.5]" :text="common.no" />
    <EndNode :at="[144.5, 51.5, 33.5, 14.5]" :text="c.returnToMonitoring" />
    <PathLabel :at="[105, 70.5]" :text="common.yes" />

    <ProcessBox :at="[50, 76, 110.5, 24.5]" valign="top" pad="1.2mm 1mm" :text="c.glucose5.text" />
    <TextBlock :at="[73.5, 89.6]" :text="c.glucose5.when" />
    <Field :at="[99, 89.5, 27, 9.5]" :placeholder="common.timeDate" placeholder-size="xs" />
    <Callout :at="[7, 81, 38.5, 41.5]" size="xs" class="dense" :tail="{ to: [51.5, 110], base: [[45.5, 105.5], [45.5, 112.5]] }" :text="c.higherRateInfo" />
    <Callout :at="[165.5, 79, 32, 13]" size="xs" class="dense" :tail="{ to: [160.5, 87.5], base: [[165.5, 84], [165.5, 89]] }" :text="c.preparingInfo" />

    <ProcessBox :at="[50, 106.5, 110.5, 15.5]" :text="c.continueInsulin" />
    <Callout
      kind="warning"
      :at="[165.5, 104.5, 34.5, 19.5]"
      size="xs"
      class="dense"
     
      :tail="{ to: [159, 115], base: [[165.5, 110.5], [165.5, 116.5]] }"
      :text="c.doNotStopWarning"
    />

    <Decision :at="[93, 128, 24, 21]" size="xs" :text="c.glucose6" />
    <Callout
      kind="warning"
      :at="[49.5, 130.5, 38, 19]"
      size="xs"
      class="dense"
     
      :tail="{ to: [93.3, 136.5], base: [[87.5, 133.5], [87.5, 139]] }"
      :text="c.hypoglycaemiaWarning"
    />
    <PathLabel :at="[139.5, 137.5]" :text="common.yes" />
    <ProcessBox :at="[130, 146.5, 73, 25]" valign="top" pad="1mm 1mm" :text="c.glucose10.text" />
    <TextBlock :at="[136.5, 160.4]" :text="c.glucose10.when" />
    <Field :at="[160, 159, 35.5, 10.5]" :placeholder="common.timeDate" placeholder-size="m" />
    <PathLabel :at="[105, 151]" :text="common.no" />

    <Decision :at="[93, 156.5, 24, 21]" size="xs" :text="c.ketones1" />
    <PathLabel :at="[87.5, 165]" :text="common.no" />
    <EndNode :at="[46, 158, 33.5, 14.5]" :text="c.returnToMonitoring" />
    <PathLabel :at="[105, 179.5]" :text="common.yes" />

    <ProcessBox :at="[38, 184.5, 133, 47]" variant="process" />
    <TextBlock :at="[38, 186, 133]" align="center" :text="c.switchToSc.heading" />
    <TextBlock :at="[38, 191.6, 133]" align="center" :text="c.switchToSc.timing" />
    <!-- ICP B40 -->
    <TextBlock :at="[38, 196.2, 133]" align="center" :text="c.switchToSc.ivFluids" />
    <TextBlock :at="[38, 200.8, 133]" align="center" :text="c.switchToSc.longActing" />
    <TextBlock :at="[44.5, 206]" :text="c.switchToSc.scStarted" />
    <Field :at="[60, 206.2, 34, 10.5]" :placeholder="common.timeDate" placeholder-size="m" />
    <TextBlock :at="[113, 206]" :text="c.switchToSc.ivStopped" />
    <Field :at="[130, 206.2, 34.5, 10.5]" :placeholder="common.timeDate" placeholder-size="m" />
    <TextBlock :at="[39, 220.2, 131]" :text="c.switchToSc.regimen" />

    <Callout :at="[8, 235, 39, 35.5]" size="xs" class="dense" :tail="{ to: [40, 231.5], base: [[32, 235], [40, 235]] }" :text="c.pumpInfo" />
    <ProcessBox :at="[55, 236, 99.5, 14.5]" :text="c.ongoing" />
    <Callout :at="[164.5, 236, 35.5, 25.5]" size="xs" class="dense" :tail="{ to: [166, 231.5], base: [[168.5, 236], [175, 236]] }" :text="c.ivToScInfo" />

    <EndNode :at="[88.5, 257.5, 33, 16]" :text="c.end" />
    <SignOff :at="[144.5, 272.5, 56, 22]" />
  </PathwayPage>
</template>

<style scoped>
.dense {
  line-height: 1.0;
}
</style>
