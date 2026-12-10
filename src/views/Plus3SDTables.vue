<script setup>
/*
 * Plus3SDTables.vue
 * The +3SD above mean for age weight tables (2026 BSPED DKA guideline 13.6),
 * linked from appendix 2 of the care pathway (QR code). Values come from
 * config.weightLimits3SD (rows of [age in years, kg]), the same values the
 * calculations use, so the page cannot drift from the limit applied.
 * Layout follows the guideline: one table per sex, split into two halves.
 */
import { computed, inject } from "vue";

const config = inject("config");

/** "Birth", "6 months", "1 year", "1.5 years"… */
function ageLabel(years) {
  if (years === 0) return "Birth";
  if (years < 1) return `${Math.round(years * 12)} months`;
  return years === 1 ? "1 year" : `${years} years`;
}

/** Splits the rows into the two halves shown side by side (first half the longer). */
function halves(rows) {
  const mid = Math.ceil(rows.length / 2);
  const left = rows.slice(0, mid);
  const right = rows.slice(mid);
  return left.map((row, i) => [row, right[i] || null]);
}

const tables = computed(() => {
  const data = config.value?.weightLimits3SD;
  if (!data) return [];
  return [
    { title: "Table 1 – Boys", all: data.male || [], rows: halves(data.male || []) },
    { title: "Table 2 – Girls", all: data.female || [], rows: halves(data.female || []) },
  ];
});

const guidelineUrl = computed(
  () => config.value?.organisations?.bsped?.dkaGuidelines || "",
);
</script>

<template>
  <div class="container my-4">
    <h2 class="display-5">+3SD above mean for age weight tables</h2>
    <p>
      From the BSPED Paediatric DKA guideline (section 13.6). Use the actual
      weight, up to the +3SD weight for the child's age, for fluid, insulin and
      any other calculations based on weight. Use the row at or below the
      child's age. The DKA Calculator applies this limit automatically.
    </p>
    <p v-if="guidelineUrl">
      Full guideline:
      <a :href="guidelineUrl" target="_blank" rel="noopener">{{ guidelineUrl }}</a>
    </p>

    <p v-if="!tables.length" class="text-danger">
      The weight tables could not be loaded. Please see the full guideline.
    </p>

    <div v-for="table in tables" :key="table.title" class="sd-table">
      <h3 class="h5">{{ table.title }}</h3>
      <!-- Phones (the QR code's usual reader): one column -->
      <table class="table table-sm table-bordered text-center align-middle d-md-none">
        <thead class="table-light">
          <tr>
            <th>Age</th>
            <th>+3SD above mean for age weight (kg)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[age, kg] in table.all" :key="age">
            <td class="age">{{ ageLabel(age) }}</td>
            <td>{{ kg.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
      <!-- Wider screens and print: split in two, as in the guideline -->
      <div class="table-responsive d-none d-md-block">
        <table class="table table-sm table-bordered text-center align-middle">
          <thead class="table-light">
            <tr>
              <th>Age</th>
              <th>+3SD above mean for age weight (kg)</th>
              <th class="gap" aria-hidden="true"></th>
              <th>Age</th>
              <th>+3SD above mean for age weight (kg)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="([a, b], i) in table.rows" :key="i">
              <td class="age">{{ ageLabel(a[0]) }}</td>
              <td>{{ a[1].toFixed(2) }}</td>
              <td class="gap" aria-hidden="true"></td>
              <td class="age">{{ b ? ageLabel(b[0]) : "" }}</td>
              <td>{{ b ? b[1].toFixed(2) : "" }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sd-table {
  max-width: 46rem;
  margin-top: 1.5rem;
}
th {
  vertical-align: middle;
}
.age {
  white-space: nowrap;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}
.gap {
  width: 1rem;
  border-top-style: hidden;
  border-bottom-style: hidden;
  background: transparent;
}
@media print {
  .sd-table {
    break-inside: avoid;
  }
  .sd-table .d-md-none {
    display: none !important;
  }
  .sd-table .d-md-block {
    display: block !important;
  }
}
</style>
