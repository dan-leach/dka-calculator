<script setup>
/**
 * Overview algorithm (Version 3) – one A4 portrait page.
 * LAYOUT ONLY: wording is in ./content.js. Box positions follow the
 * Version 2 PDF (mm from the top-left corner), enlarged where the 2026
 * wording is longer. Reuses the care pathway components and tokens.
 */
import c from "./content.js";
import logo from "../pathway/assets/bsped-logo.png";
import PathwayPage from "../pathway/components/PathwayPage.vue";
import Decision from "../pathway/components/Decision.vue";
import ProcessBox from "../pathway/components/ProcessBox.vue";
import Callout from "../pathway/components/Callout.vue";
import TextBlock from "../pathway/components/TextBlock.vue";
import PathLabel from "../pathway/components/PathLabel.vue";
import Wire from "../pathway/components/Wire.vue";
import { atStyle } from "../pathway/lib/geometry.js";
</script>

<template>
  <PathwayPage section="none" :header="false" :page-number="1">
    <template #wires>
      <Wire :points="[[105, 79], [105, 83.8]]" />
      <Wire :points="[[93, 93.5], [31, 93.5], [31, 101.3]]" />
      <Wire :points="[[117, 93.5], [178, 93.5], [178, 101.3]]" />
      <Wire :points="[[61, 125], [64.8, 125]]" />
      <Wire :points="[[178, 117], [178, 124.5], [145.2, 124.5]]" />
      <Wire :points="[[105, 139], [105, 155.8]]" />
      <Wire :points="[[67.5, 160], [40.2, 160]]" />
      <Wire :points="[[142.5, 160], [168.8, 160]]" />
      <Wire :points="[[27, 169], [27, 174.8]]" />
      <Wire :points="[[182, 169], [182, 174.8]]" />
      <Wire :points="[[65, 196], [72, 196], [72, 175.2]]" />
      <Wire :points="[[146, 196], [138, 196], [138, 175.2]]" />
      <Wire :points="[[105, 175], [105, 193.8]]" />
      <Wire :points="[[105, 212], [105, 222.8]]" />
      <Wire :points="[[67, 230], [40.2, 230]]" />
      <Wire :points="[[27, 239], [27, 243.8]]" />
      <Wire :points="[[105, 237], [105, 243.8]]" />
      <Wire :points="[[65, 271.5], [138, 271.5], [138, 267.2]]" />
    </template>

    <img class="logo" :src="logo" alt="British Society for Paediatric Endocrinology and Diabetes" />
    <TextBlock :at="[60, 4.5, 146]" align="center" size="l" bold :text="c.title" />
    <TextBlock :at="[60, 15.5, 146]" align="center" size="xs" :text="c.version" />

    <!-- Diagnosis -->
    <Callout :at="[3, 31, 59, 27]" :tail="{ to: [66, 56], base: [[62, 47], [62, 53]] }" :text="c.history" />
    <Callout :at="[82, 22.5, 46, 20.5]" :tail="{ to: [105, 46.5], base: [[101, 43], [108, 43]] }" :text="c.signs" />
    <Callout :at="[148, 29, 59, 21]" :tail="{ to: [144, 56], base: [[148, 43], [148, 49]] }" :text="c.biochemistry" />
    <ProcessBox :at="[66, 46.5, 78, 32.5]" size="m" valign="top" pad="1.5mm 1mm" :text="c.confirm" />
    <!-- Values never wrap; headings wrap between words, so the table stays
         inside the box even where the browser draws small text wider. -->
    <table class="severity fs-xs" :style="atStyle([67.5, 60.3, 75])">
      <thead>
        <tr><th v-for="(h, i) in c.severity.columns" :key="h" :class="{ bicarb: i === 2 }">{{ h }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="row in c.severity.rows" :key="row[0]">
          <td v-for="(cell, i) in row" :key="i">{{ cell }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Shock -->
    <Callout kind="warning" :at="[3, 61.5, 59, 22]" size="xs" class="dense" :tail="{ to: [95.5, 91.2], base: [[62, 77], [62, 82]] }" :text="c.shockSigns" />
    <Decision :at="[93, 84, 24, 19]" italic :text="c.shocked" />
    <PathLabel :at="[50, 93.5]" :text="c.yes" />
    <PathLabel :at="[160, 93.5]" :text="c.no" />

    <ProcessBox :at="[3, 101.5, 58, 42.5]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.resuscitation" />
    <ProcessBox :at="[150, 101.5, 56, 15.5]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.initialFluids" />
    <ProcessBox :at="[65, 110, 80, 29]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.ivTherapy" />

    <!-- Monitoring and complications -->
    <Callout kind="warning" :at="[148, 127.5, 58, 21.5]" size="xs" class="dense" :tail="{ to: [182, 151.5], base: [[178, 149], [185, 149]] }" :text="c.oedemaSigns" />
    <Decision :at="[14, 151, 26, 18]" size="xs" :text="c.acidosisQuestion" />
    <Decision :at="[169, 151, 26, 18]" size="xs" :text="c.oedemaQuestion" />
    <ProcessBox :at="[67.5, 156, 75, 19]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.observations" />
    <ProcessBox :at="[3, 175, 62, 32.5]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.acidosisManagement" />
    <ProcessBox :at="[146, 175, 61, 32.5]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.oedemaManagement" />

    <!-- Falling glucose and resolution -->
    <Decision :at="[93, 194, 24, 18]" size="xs" :text="c.glucose14" />
    <ProcessBox :at="[67, 223, 75, 14]" size="s" align="left" pad="1mm 1.5mm" class="list" :text="c.glucose5" />
    <Decision :at="[14, 221, 26, 18]" size="xs" :text="c.glucose6" />
    <ProcessBox :at="[3, 244, 62, 33]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.fallingGlucose" />
    <Callout :at="[146.5, 224, 60, 18.5]" size="xs" class="dense" :text="c.fluidsNote" />
    <ProcessBox :at="[69, 244, 137, 23]" size="s" align="left" valign="top" pad="1.2mm 1.5mm" class="list" :text="c.resolution" />

    <Callout :at="[70, 274.5, 136, 19]" size="xs" :text="c.footer" />
  </PathwayPage>
</template>

<style scoped>
.logo {
  position: absolute;
  left: 3mm;
  top: 3mm;
  width: 54mm;
}
.dense {
  line-height: 1.05;
}
.severity {
  border-collapse: collapse;
  text-align: center;
  line-height: 1.05;
}
.severity th,
.severity td {
  border: 0.2mm solid var(--c-text);
  padding: 0.1mm 0.8mm;
}
.severity td {
  white-space: nowrap;
}
/* Wide enough that "and/or bicarb. (mmol/L)" takes at most two lines. */
.severity th.bicarb {
  width: 27mm;
}
.severity th {
  font-weight: bold;
}
.list :deep(p:first-child) {
  text-align: center;
  font-size: var(--fs-m);
  margin-bottom: 0.6mm;
}
</style>
