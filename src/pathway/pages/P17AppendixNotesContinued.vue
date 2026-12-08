<script setup>
/** Page 17 – Appendix 4 continued. Wording: content/appendices.js. */
import RichText from "../components/RichText.vue";
import { computed } from "vue";
import c0 from "../content/appendices.js";
import formulae from "../content/formulae.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";
import AppendixSections from "../components/AppendixSections.vue";
import Formula from "../components/Formula.vue";
import { SPLIT } from "./appendix4Split.js";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const n = computed(() => c.value.notes);
</script>

<template>
  <PathwayPage :section="c.section">
    <AppendixBody>
      <p><RichText inline :content="n.chloride.formulaIntro" /></p>
      <div class="formula-row"><Formula :tokens="formulae.baseExcessChloride" /></div>
      <p v-for="p in n.chloride.after" :key="p"><RichText inline :content="p" /></p>
      <div class="gap" />

      <h4>{{ n.albumin.heading }}</h4>
      <p v-for="p in n.albumin.body" :key="p"><RichText inline :content="p" /></p>
      <div class="formula-row"><Formula :tokens="formulae.baseExcessAlbumin" /></div>
      <div class="gap" />

      <AppendixSections :sections="n.sections.slice(0, SPLIT)" />
    </AppendixBody>
  </PathwayPage>
</template>
