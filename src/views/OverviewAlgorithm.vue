<script setup>
/**
 * Public page showing the one-page overview algorithm (Version 3), linked
 * from the start page. Shown on screen, and printed (or saved as PDF) from a
 * hidden print-only copy so that only the A4 page is printed.
 *
 * While the ICP is a draft (config.icp.isDraft) the algorithm carries a
 * "DRAFT" watermark.
 */
import { computed, inject, ref, onMounted } from "vue";
import router from "../router";
import AlgorithmDocument from "../algorithm/AlgorithmDocument.vue";
import FloatingActions from "../components/FloatingActions.vue";
import { useFloatingActions } from "../composables/useFloatingActions.js";

const config = inject("config");
const watermark = computed(() =>
  config.value?.icp?.isDraft ? "DRAFT – not for clinical use" : ""
);

/** Floating buttons (as on the generate-protocol page): below the title, labels shown on arrival. */
const titleEl = ref(null);
const { top: actionsTop, labelsOut, showLabels } = useFloatingActions(titleEl);
onMounted(showLabels);
const pageActions = [
  { key: "print", label: "Print / save as PDF", icon: ["fas", "print"], onClick: () => print() },
  { key: "back", label: "Back", icon: ["fas", "arrow-left"], variant: "secondary", onClick: () => router.push("/") },
];

async function print() {
  await document.fonts?.ready;
  const previous = document.title;
  document.title = "BSPED DKA overview algorithm";
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
}
</script>

<template>
  <div class="container my-4">
    <h2 ref="titleEl" class="display-3">Overview algorithm</h2>
    <p class="mx-1">
      A one-page summary of the care pathway. It is not a complete guide to the
      management of paediatric DKA: use the care pathway for treatment.
    </p>
    <div class="algorithm-screen">
      <AlgorithmDocument :key="watermark" :watermark="watermark" />
    </div>
  </div>

  <FloatingActions
    :actions="pageActions"
    :top="actionsTop"
    :expanded="labelsOut"
    label="Overview algorithm actions"
  />

  <!-- Print-only copy: the only thing printed (see pathway.css) -->
  <Teleport to="body">
    <div class="pathway-print-root pathway-print-only">
      <AlgorithmDocument :key="watermark" :watermark="watermark" />
    </div>
  </Teleport>
</template>

<style scoped>
.algorithm-screen {
  overflow-x: auto;
  padding: 2mm 0 6mm;
}
.algorithm-screen :deep(.pw-page) {
  margin: 0 auto;
  box-shadow: 0 0 0 1px #ccc, 0 2px 8px rgba(0, 0, 0, 0.15);
}
</style>
