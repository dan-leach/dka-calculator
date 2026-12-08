<script setup>
/** Page 15 – Appendix 1 (Glasgow coma scale) and appendix 2 (estimated weight). Wording: content/appendices.js. */
import RichText from "../components/RichText.vue";
import { computed } from "vue";
import c0 from "../content/appendices.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const g = computed(() => c.value.gcs);
const w = computed(() => c.value.weights);
</script>

<template>
  <PathwayPage :section="c.section">
    <AppendixBody>
      <!-- ICP C1: paediatric GCS (Adelaide/APLS variant) -->
      <h3>{{ g.heading }}</h3>
      <table class="grid gcs">
        <thead>
          <tr>
            <th />
            <th v-for="band in g.ageBands" :key="band">{{ band }}</th>
          </tr>
        </thead>
        <tbody v-for="group in g.groups" :key="group.heading">
          <tr class="group">
            <th colspan="3">{{ group.heading }}</th>
          </tr>
          <tr v-for="row in group.rows" :key="row[0]">
            <td class="code">{{ row[0] }}</td>
            <td :colspan="row.length === 2 ? 2 : 1">{{ row[1] }}</td>
            <td v-if="row.length > 2">{{ row[2] }}</td>
          </tr>
        </tbody>
      </table>
      <p v-for="p in g.notes" :key="p" class="note"><RichText inline :content="p" /></p>
      <p class="source small"><RichText inline :content="g.source" /></p>

      <!-- ICP C2: APLS 7th edition guide weights -->
      <h3>{{ w.heading }}</h3>
      <table class="grid weights">
        <thead>
          <tr>
            <th v-for="col in w.columns" :key="col">{{ col }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in w.rows" :key="row[0]">
            <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
      <p class="source"><RichText inline :content="w.source" /></p>
      <p class="plus3sd"><RichText inline :content="w.plus3SD" /></p>
    </AppendixBody>
  </PathwayPage>
</template>

<style scoped>
.grid td,
.grid th {
  border: 0.25mm solid var(--c-text);
  padding-top: 0.45mm !important;
  padding-bottom: 0.45mm !important;
}
.gcs {
  width: 100%;
  text-align: left;
}
.gcs th {
  font-weight: bold;
  text-align: center;
}
.gcs .group th {
  text-align: left;
  background: var(--c-process);
}
.gcs .code {
  width: 10mm;
  text-align: center;
  font-weight: bold;
}
.weights td,
.weights th {
  min-width: 32mm;
  padding-top: 0.2mm !important;
  padding-bottom: 0.2mm !important;
}
h3 {
  margin-top: 2mm !important;
}
.weights th {
  font-weight: bold;
}
.note {
  margin: 1mm 0 0 !important;
}
.source {
  text-align: center;
  font-weight: bold;
  font-style: italic;
  margin-top: 1.5mm !important;
}
.small {
  font-weight: normal;
}
.plus3sd {
  text-align: center;
  margin-top: 1.5mm !important;
}
</style>
