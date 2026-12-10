<script setup>
/**
 * The complete care pathway document: every page, in order.
 *
 * Usage:
 *   <PathwayDocument :model="buildPathwayModel(req)" />
 */
import { computed } from "vue";
import { providePathway } from "./lib/context.js";
import { pages } from "./pages/index.js";
import "./styles/pathway.css";

const props = defineProps({
  model: { type: Object, required: true },
  /** Render only these page numbers (1-based); all pages when empty. */
  only: { type: Array, default: () => [] },
  /**
   * Prefix for the page anchors (#<prefix>-page-<n>) used by the links in the
   * document. Give each copy on the same web page its own prefix.
   */
  idPrefix: { type: String, default: "pw" },
});

providePathway({
  model: props.model,
  pageCount: pages.length,
  idPrefix: props.idPrefix,
});

const shown = computed(() =>
  pages.map((component, i) => ({ component, n: i + 1 })).filter((p) => !props.only.length || props.only.includes(p.n)),
);
</script>

<template>
  <div class="pathway">
    <component :is="p.component" v-for="p in shown" :key="p.n" :page-number="p.n" />
  </div>
</template>
