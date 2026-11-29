<script setup>
/**
 * The complete care pathway document: every page, in order.
 *
 * Usage:
 *   <PathwayDocument :model="buildPathwayModel(req)" />
 *
 * `overlays` (dev preview only) maps imageStore keys to the original
 * Lucidchart page images, which are drawn semi-transparently over each page
 * for visual comparison. It is never used in production output.
 */
import { computed, toRef } from "vue";
import { providePathway } from "./lib/context.js";
import { pages } from "./pages/index.js";
import "./styles/pathway.css";

const props = defineProps({
  model: { type: Object, required: true },
  overlays: { type: Object, default: null },
  /** Render only these page numbers (1-based); all pages when empty. */
  only: { type: Array, default: () => [] },
});

providePathway({
  model: props.model,
  pageCount: pages.length,
  overlays: toRef(props, "overlays"),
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
