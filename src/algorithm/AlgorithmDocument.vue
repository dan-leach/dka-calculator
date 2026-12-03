<script setup>
/**
 * The one-page overview algorithm as a printable document.
 * Provides the minimal document context the shared pathway components need
 * (no patient data: the algorithm is not patient-specific).
 */
import { ref } from "vue";
import { providePathway } from "../pathway/lib/context.js";
import AlgorithmPage from "./AlgorithmPage.vue";
import "../pathway/styles/pathway.css";

const props = defineProps({
  /** Diagonal watermark, e.g. "DRAFT – not for clinical use". */
  watermark: { type: String, default: "" },
});

providePathway({ model: { watermark: props.watermark }, pageCount: 1, overlays: ref(null) });
</script>

<template>
  <div class="pathway">
    <AlgorithmPage />
  </div>
</template>
