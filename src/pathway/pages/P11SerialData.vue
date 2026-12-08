<script setup>
/**
 * Page 11 – Table 1, serial data sheet (landscape).
 * LAYOUT ONLY: wording is in content/t01-serial-data.js; review times are
 * pre-filled from the protocol start time (model.serial).
 */
import { computed } from "vue";
import c0 from "../content/t01-serial-data.js";
import formulae from "../content/formulae.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import RichText from "../components/RichText.vue";
import Formula from "../components/Formula.vue";
import QrCode from "../components/QrCode.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const VALUE_COLS = c0.columns.length - 3; // columns between date/time and "Initial"
const label = (h) => (h === 0 ? "0" : `+${h}`);
</script>

<template>
  <PathwayPage section="main" landscape :title="c.title" :title-top="9.8" :title-width="120">
    <template #wires>
      <Wire :points="[[241, 199.5], [262, 199.5], [262, 193], [267.8, 193]]" />
    </template>

    <table class="serial">
      <colgroup>
        <col style="width: 21.6mm" />
        <col style="width: 22.9mm" />
        <col v-for="i in VALUE_COLS" :key="i" style="width: 21.7mm" />
        <col style="width: 21.6mm" />
      </colgroup>
      <thead>
        <tr>
          <th v-for="col in c.columns" :key="col">{{ col }}</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(row, i) in model.serial" :key="row.hours">
          <tr :class="{ band: i % 2 === 1 }">
            <th class="hours">{{ label(row.hours) }}</th>
            <td class="timing">
              <span>{{ row.time }}</span><span>{{ row.date }}</span>
            </td>
            <td v-for="n in VALUE_COLS" :key="n" />
            <td :rowspan="row.hours === 0 ? 1 : 2" class="initial" />
          </tr>
          <tr v-if="row.hours !== 0" :class="{ band: i % 2 === 1 }">
            <th class="changes">{{ c.changes }}</th>
            <template v-if="c.weightAtHours.includes(row.hours)">
              <td :colspan="VALUE_COLS - 1" />
              <td colspan="2" class="weight">{{ c.weight }}</td>
            </template>
            <td v-else :colspan="VALUE_COLS + 1" />
          </tr>
        </template>
      </tbody>
    </table>

    <Callout :at="[9, 184.5, 282.5, 19]" size="xs">
      <div class="foot">
        <p class="note"><RichText inline :content="c.footnote" /></p>
        <div class="calc">
          <Formula :tokens="formulae.correctedSodium" class="formula" />
          <RichText :content="c.calculatorLink" class="link" />
        </div>
      </div>
    </Callout>
    <QrCode :at="[268, 184.8, 18.6]" :value="model.links.sodiumOsmo" />
  </PathwayPage>
</template>

<style scoped>
.serial {
  position: absolute;
  left: 8.5mm;
  top: 15.5mm;
  width: 284mm;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: var(--fs-m);
}
.serial th,
.serial td {
  border: 0.3mm solid var(--c-text);
  height: 6.65mm;
  padding: 0 0.8mm;
  text-align: center;
  vertical-align: middle;
}
.serial thead th {
  height: 14.5mm;
  background: var(--c-table-header);
  font-weight: bold;
  line-height: 1.05;
  white-space: pre-line;
}
.serial .band th,
.serial .band td {
  background: var(--c-table-band);
}
.serial th.changes {
  font-weight: normal;
  text-align: left;
}
.serial td.weight {
  text-align: left;
}
.serial .timing {
  font-family: var(--font-data);
  font-size: 7pt;
  line-height: 1;
  color: grey;
}
.serial .timing span {
  display: block;
}
.foot {
  display: grid;
  grid-template-columns: 142mm 90mm;
  column-gap: 3mm;
  align-items: start;
}
.note {
  text-align: center;
  line-height: 1.05;
}
.calc {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1mm;
}
.formula {
  font-size: 12pt;
}
.link {
  text-align: center;
  line-height: 1.05;
}
</style>
