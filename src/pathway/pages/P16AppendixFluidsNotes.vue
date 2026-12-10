<script setup>
/** Page 16 – Appendix 3 (making up IV fluids) and the start of appendix 4. Wording: content/appendices.js. */
import { computed } from "vue";
import c0 from "../content/appendices.js";
import formulae from "../content/formulae.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";
import RichText from "../components/RichText.vue";
import Formula from "../components/Formula.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
</script>

<template>
  <PathwayPage :section="c.section">
    <AppendixBody>
      <h3>{{ c.ivFluids.heading }}</h3>
      <p><RichText inline :content="c.ivFluids.intro" /></p>
      <div class="gap" />
      <template v-for="r in c.ivFluids.recipes" :key="r.name">
        <h4 class="centre">{{ r.name }}</h4>
        <ol>
          <li v-for="step in r.steps" :key="step">{{ step }}</li>
        </ol>
        <div class="gap" />
      </template>
      <p><RichText inline :content="c.ivFluids.plasmalyte" /></p>
      <div class="gap" /><div class="gap" />

      <h3>{{ c.notes.heading }}</h3>
      <div class="gap" />
      <h4><RichText inline :content="c.notes.sodium.heading" /></h4>
      <p v-for="p in c.notes.sodium.body" :key="p"><RichText inline :content="p" /></p>
      <div class="formula-row"><Formula :tokens="formulae.correctedSodium" /></div>
      <p v-for="p in c.notes.sodium.after" :key="p"><RichText inline :content="p" /></p>
      <div class="gap" />
      <!-- ICP C5 -->
      <h4>{{ c.notes.hypernatraemia.heading }}</h4>
      <p v-for="p in c.notes.hypernatraemia.body" :key="p"><RichText inline :content="p" /></p>
      <div class="gap" />
      <h4>{{ c.notes.chloride.heading }}</h4>
      <p v-for="p in c.notes.chloride.body" :key="p"><RichText inline :content="p" /></p>
    </AppendixBody>
  </PathwayPage>
</template>

<style scoped>
.centre {
  text-align: center;
}
ol {
  margin: 0 0 0.5mm;
  padding-left: 7mm;
}
li {
  margin-bottom: 1mm;
}
</style>
