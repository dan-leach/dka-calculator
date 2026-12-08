<script setup>
/** Page 18 – Appendix 4 continued, disclaimer and end of pathway. Wording: content/appendices.js. */
import RichText from "../components/RichText.vue";
import { computed } from "vue";
import c0 from "../content/appendices.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import AppendixBody from "../components/AppendixBody.vue";
import AppendixSections from "../components/AppendixSections.vue";
import { SPLIT } from "./appendix4Split.js";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const n = computed(() => c.value.notes);
</script>

<template>
  <PathwayPage :section="c.section">
    <AppendixBody>
      <AppendixSections :sections="n.sections.slice(SPLIT)" />

      <h4>{{ c.disclaimer.heading }}</h4>
      <p><RichText inline :content="c.disclaimer.body" /></p>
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
