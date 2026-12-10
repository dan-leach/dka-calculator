<script setup>
/** Page 3 – Flow chart 1, assessment & diagnosis. LAYOUT ONLY: wording is in content/fc01-assessment.js. */
import c from "../content/fc01-assessment.js";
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
import Wire from "../components/Wire.vue";
import RichText from "../components/RichText.vue";
import { FLOW_CHART_PAGES, firstPageNumber } from "../lib/links.js";

const { model } = usePathway();
const a = c.assessment;
// Rows of the "Record initial values" panel: [label, model value key, field top, show unit]
const initialRows = [
  [c.record.glucose, "glucose", 76, true],
  [c.record.pH, "pH", 86, false],
  [c.record.ketones, "ketones", 96, true],
  [c.record.bicarbonate, "bicarbonate", 106, true],
];
</script>

<template>
  <PathwayPage section="main" :title="c.title">
    <template #wires>
      <Wire :points="[[104, 34.5], [104, 40.8]]" />
      <Wire :points="[[91.5, 50.5], [50.3, 50.5]]" />
      <Wire :points="[[37.2, 60.5], [37.2, 78.7]]" />
      <Wire :points="[[56, 90.5], [63.5, 90.5]]" :arrow="false" />
      <Wire :points="[[101.5, 90.5], [104.5, 90.5]]" :arrow="false" />
      <Wire :points="[[108.5, 68.8], [104.5, 68.8], [104.5, 116.8], [108.5, 116.8]]" :arrow="false" />
      <Wire :points="[[104.5, 90.5], [108.5, 90.5]]" :arrow="false" />
      <Wire :points="[[161, 68.8], [167.3, 68.8]]" />
      <Wire :points="[[161, 89.5], [167.3, 89.5]]" />
      <Wire :points="[[161, 116.8], [167.3, 116.8]]" />
      <Wire :points="[[184, 123.5], [184, 129.6], [105, 129.6], [105, 136.3]]" />
      <Wire :points="[[105, 258.5], [105, 266.3]]" />
    </template>

    <StartNode :at="[90, 15.5, 28.5, 19]" size="l" :text="c.start" />

    <Callout :at="[120.5, 16.5, 80, 44]" :tail="{ to: [117.6, 51], base: [[120.5, 45], [120.5, 52.5]] }">
      <div class="features">
        <div>
          <p>{{ c.features.history.heading }}</p>
          <RichText :content="{ ul: c.features.history.ul }" />
        </div>
        <div>
          <p>{{ c.features.signs.heading }}</p>
          <RichText :content="{ ul: c.features.signs.ul }" />
        </div>
      </div>
      <p>{{ c.features.biochemistry.heading }}</p>
      <RichText :content="{ ul: c.features.biochemistry.ul }" />
    </Callout>

    <ProcessBox :at="[91.5, 41, 25.5, 19.5]" :text="c.suspect" />
    <ProcessBox :at="[24.5, 41, 25.5, 19.5]" variant="alert" :text="c.seniorSupport" />
    <Decision :at="[19, 78.8, 37, 23.5]" :text="c.check" />

    <!-- Record initial values (pre-filled from the values entered) -->
    <ProcessBox :at="[63.5, 66.8, 38, 47.4]" variant="process" />
    <TextBlock :at="[64.5, 70.3, 37]" :text="c.record.heading" />
    <template v-for="[label, key, top, unit] in initialRows" :key="key">
      <TextBlock :at="[64.5, top + 2.2, 12]" :text="label" />
      <Field :at="[76, top, 13.5, 7]" size="data" :value="model.initial[key]" />
      <TextBlock v-if="unit" :at="[89.8, top + 2.2, 12]" :text="c.record.unit" />
    </template>

    <ProcessBox :at="[108.5, 64, 52.5, 9.5]" variant="option" size="xs" :text="c.outcomes.newDiabetes.criteria" />
    <ProcessBox :at="[167.5, 61.5, 32.5, 14.5]" variant="pill" :text="c.outcomes.newDiabetes.result" />

    <ProcessBox :at="[108.5, 82.5, 52.5, 15]" variant="option" size="xs" :text="c.outcomes.hhs.criteria" />
    <EndNode :at="[167.5, 80.5, 33, 19]" alert :text="c.outcomes.hhs.result" />
    <!-- Links to flow chart 13, HHS (page 14) -->
    <Callout
      :at="[109, 100.3, 91.3, 9.4]"
      :tail="{ to: [151.5, 97.6], base: [[152.5, 100.5], [157, 100.5]] }"
      :link-page="FLOW_CHART_PAGES[13]"
      :text="c.outcomes.hhs.info"
    />

    <ProcessBox :at="[108.5, 110.5, 52.5, 13]" variant="option" size="xs" :text="c.outcomes.dka.criteria" />
    <ProcessBox :at="[167.5, 110.5, 33, 13]" bold :text="c.outcomes.dka.result" />

    <Callout
      :at="[24.5, 119.5, 75.5, 12.5]"
      size="xs"
      :tail="{ to: [108.4, 119.5], base: [[100, 122], [100, 127]] }"
      :text="c.normoglycaemiaInfo"
    />

    <!-- Rapid emergency assessment -->
    <ProcessBox :at="[10, 136.5, 190, 122]" variant="panel" />
    <TextBlock :at="[10, 143.5, 190]" align="center" size="m" bold :text="a.heading" />
    <TextBlock :at="[10, 148, 190]" align="center" :text="a.subheading" />

    <!-- Airway -->
    <ProcessBox :at="[12, 155.5, 70, 19]" variant="panel" />
    <TextBlock :at="[13, 161.8]" class="abcde" :text="a.airway.label" />
    <ProcessBox :at="[37, 156.5, 39.5, 17]" variant="sheet" align="left" valign="center" size="xs" :text="a.airway.question" />
    <TextBlock :at="[56.5, 158.9]" size="xs" :text="common.yes" />
    <TextBlock :at="[56.5, 166.2]" size="xs" :text="common.no" />
    <Checkbox :at="[64.5, 158.5, 4.6, 4.6]" />
    <Checkbox :at="[64.5, 165.8, 4.6, 4.6]" />

    <!-- Breathing -->
    <ProcessBox :at="[85, 155.5, 115, 19]" variant="panel" />
    <TextBlock :at="[86, 161.8]" class="abcde" :text="a.breathing.label" />
    <ProcessBox :at="[107.5, 156.5, 34.5, 7.6]" variant="sheet" align="left" size="xs" :text="a.breathing.rr" />
    <Field :at="[115.5, 157.4, 12.5, 5.6]" />
    <TextBlock :at="[130, 158.3]" size="xs" :text="a.breathing.rrUnit" />
    <ProcessBox :at="[107.5, 165.5, 34.5, 7.6]" variant="sheet" align="left" size="xs" :text="a.breathing.spo2" />
    <Field :at="[115.5, 166.4, 12.5, 5.6]" />
    <TextBlock :at="[130.5, 167.3]" size="xs" :text="a.breathing.spo2Unit" />
    <ProcessBox :at="[151.5, 156, 38.5, 17.5]" variant="sheet" align="left" valign="center" size="xs" :text="a.breathing.question" />
    <TextBlock :at="[168.8, 158.4]" size="xs" :text="common.yes" />
    <TextBlock :at="[169.2, 166.2]" size="xs" :text="common.no" />
    <Checkbox :at="[177.5, 158.2, 4.6, 4.6]" />
    <Checkbox :at="[177.5, 165.8, 4.6, 4.6]" />

    <!-- Circulation -->
    <ProcessBox :at="[12, 178, 103.5, 27.5]" variant="panel" />
    <TextBlock :at="[13, 188.5]" class="abcde" :text="a.circulation.label" />
    <ProcessBox :at="[37, 179, 34.5, 7.8]" variant="sheet" align="left" size="xs" :text="a.circulation.hr" />
    <Field :at="[45.5, 180, 12.5, 5.8]" />
    <TextBlock :at="[60, 181]" size="xs" :text="a.circulation.hrUnit" />
    <ProcessBox :at="[37, 188, 34.5, 7.8]" variant="sheet" align="left" size="xs" :text="a.circulation.crt" />
    <Field :at="[45.5, 189, 12.5, 5.8]" />
    <TextBlock :at="[60, 190]" size="xs" :text="a.circulation.crtUnit" />
    <ProcessBox :at="[37, 197, 34.5, 7.8]" variant="sheet" align="left" size="xs" :text="a.circulation.bp" />
    <Field :at="[45.5, 198, 24, 5.8]" />
    <TextBlock :at="[57, 199]" size="xs" :text="a.circulation.bpSeparator" />
    <ProcessBox :at="[73, 179, 39, 17.5]" variant="sheet" align="left" valign="center" size="xs" :text="a.circulation.question" />
    <TextBlock :at="[92.5, 182.8]" size="xs" :text="common.yes" />
    <TextBlock :at="[93, 190]" size="xs" :text="common.no" />
    <Checkbox :at="[101.5, 182.5, 4.6, 4.6]" />
    <Checkbox :at="[101.5, 189.6, 4.6, 4.6]" />
    <Callout
      :at="[73.5, 198, 39, 6.5]"
      icon-placement="inline"
      align="center"
      valign="center"
      size="s"
      :tail="{ to: [86.5, 196.5], base: [[86, 198], [89.5, 198]] }"
      :link-page="firstPageNumber(a.circulation.seeAlso)"
      :text="a.circulation.seeAlso"
    />

    <!-- Disability -->
    <ProcessBox :at="[119, 178, 78.5, 27.5]" variant="panel" />
    <TextBlock :at="[120, 188.5]" class="abcde" :text="a.disability.label" />
    <ProcessBox :at="[139, 179, 56.5, 17.5]" variant="sheet" />
    <TextBlock :at="[140, 181.4]" size="xs" :text="a.disability.gcs" />
    <Field :at="[150.5, 180, 9.5, 5.6]" />
    <TextBlock :at="[161, 181.4]" size="xs" :text="a.disability.gcsUnit" />
    <TextBlock :at="[143.8, 189.6]" size="xs" :text="a.disability.m" />
    <Field :at="[148, 188.2, 7.5, 5.6]" />
    <TextBlock :at="[156.8, 189.6]" size="xs" :text="a.disability.mUnit" />
    <TextBlock :at="[161.6, 189.6]" size="xs" :text="a.disability.v" />
    <Field :at="[165, 188.2, 8, 5.6]" />
    <TextBlock :at="[174, 189.6]" size="xs" :text="a.disability.vUnit" />
    <TextBlock :at="[179, 189.6]" size="xs" :text="a.disability.e" />
    <Field :at="[182.5, 188.2, 7.5, 5.6]" />
    <TextBlock :at="[191.2, 189.6]" size="xs" :text="a.disability.eUnit" />
    <Callout
      :at="[139, 198, 56.5, 6.5]"
      icon-placement="inline"
      align="center"
      valign="center"
      size="s"
      :tail="{ to: [149.5, 196.5], base: [[149, 198], [152.5, 198]] }"
      :link-page="firstPageNumber(a.disability.seeAlso)"
      :text="a.disability.seeAlso"
    />

    <ProcessBox :at="[12, 209, 185, 45]" variant="sheet" />
    <TextBlock :at="[13, 209.6]" italic class="pw-placeholder" :text="a.furtherDetails" />

    <Callout
      :at="[10, 263.5, 75, 22]"
      size="xs"
      class="dense"
      :tail="{ to: [89.3, 272], base: [[85, 268], [85, 276]] }"
      :text="c.oralInfo"
    />
    <EndNode :at="[89.5, 266.5, 32, 13.5]" :text="c.end" />
    <SignOff :at="[140, 263, 57, 22.5]" />

  </PathwayPage>
</template>

<style scoped>
.abcde :deep(p) {
  font-size: 12pt;
}
.dense {
  line-height: 1.06;
}
.features {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.pw-placeholder {
  color: var(--c-placeholder);
}
</style>
