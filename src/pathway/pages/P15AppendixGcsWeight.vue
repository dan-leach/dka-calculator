<script setup>
/** Page 15 – Appendix 1 (Glasgow Coma Score) and appendix 2 (estimated weight). Wording: content/appendices.js. */
import c from "../content/appendices.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";

const g = c.gcs;
const w = c.weights;
</script>

<template>
  <PathwayPage :section="c.section" overlay-key="appendixBG">
    <AppendixBody>
      <h3>{{ g.heading }}</h3>
      <table>
        <thead>
          <tr>
            <th v-for="h in g.motorEye.headings" :key="h">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in g.motorEye.rows" :key="i">
            <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
      <div class="gap" />
      <table>
        <thead>
          <tr><th colspan="3">{{ g.verbal.heading }}</th></tr>
          <tr>
            <th v-for="band in g.verbal.ageBands" :key="band">{{ band }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in g.verbal.rows" :key="i">
            <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
          </tr>
        </tbody>
      </table>

      <div class="gap" /><div class="gap" /><div class="gap" />

      <h3>{{ w.heading }}</h3>
      <table>
        <thead>
          <tr><th /><th colspan="2">{{ w.guide }}</th></tr>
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
      <p class="source">{{ w.source }}</p>
    </AppendixBody>
  </PathwayPage>
</template>

<style scoped>
td,
th {
  padding-top: 0.45mm !important;
  padding-bottom: 0.45mm !important;
}
.source {
  text-align: center;
  font-weight: bold;
  font-style: italic;
  margin-top: 1.5mm !important;
}
</style>
