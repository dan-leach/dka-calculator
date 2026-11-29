<script setup>
/** Page 17 – Appendix 4 continued, disclaimer and end of pathway. Wording: content/appendices.js. */
import { computed } from "vue";
import c0 from "../content/appendices.js";
import formulae from "../content/formulae.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";
import Formula from "../components/Formula.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const n = computed(() => c.value.notes);
</script>

<template>
  <PathwayPage :section="c.section" overlay-key="appendixBG">
    <AppendixBody>
      <p>{{ n.chloride.formulaIntro }}</p>
      <div class="formula-row"><Formula :tokens="formulae.baseExcessChloride" /></div>
      <p v-for="p in n.chloride.after" :key="p">{{ p }}</p>
      <div class="gap" />

      <h4>{{ n.albumin.heading }}</h4>
      <p v-for="p in n.albumin.body" :key="p">{{ p }}</p>
      <div class="formula-row"><Formula :tokens="formulae.baseExcessAlbumin" /></div>
      <div class="gap" />

      <template v-for="s in n.sections" :key="s.heading">
        <h4>{{ s.heading }}</h4>
        <p v-for="p in s.body" :key="p">{{ p }}</p>
        <div class="gap" />
      </template>

      <h4>{{ c.disclaimer.heading }}</h4>
      <p>{{ c.disclaimer.body }}</p>
      <div class="gap" /><div class="gap" />
      <h4 class="centre">{{ c.end }}</h4>
    </AppendixBody>
  </PathwayPage>
</template>

<style scoped>
.centre {
  text-align: center;
}
</style>
