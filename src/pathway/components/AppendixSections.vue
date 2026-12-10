<script setup>
/**
 * Appendix 4 note sections (heading, paragraphs, optional table and
 * paragraphs after it), as defined in content/appendices.js notes.sections.
 */
import RichText from "./RichText.vue";
defineProps({ sections: { type: Array, required: true } });
</script>

<template>
  <template v-for="s in sections" :key="s.heading">
    <h4>{{ s.heading }}</h4>
    <p v-for="p in s.body" :key="p"><RichText inline :content="p" /></p>
    <table v-if="s.table" class="note-table">
      <thead>
        <tr>
          <th v-for="col in s.table.columns" :key="col">{{ col }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in s.table.rows" :key="row[0]">
          <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
    <p v-for="p in s.after || []" :key="p"><RichText inline :content="p" /></p>
    <div class="gap" />
  </template>
</template>

<style scoped>
.note-table {
  margin: 0.5mm auto 1.8mm !important;
}
.note-table td,
.note-table th {
  border: 0.25mm solid var(--c-text);
  text-align: left;
}
.note-table th {
  font-weight: bold !important;
}
</style>
