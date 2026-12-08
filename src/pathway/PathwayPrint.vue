<script setup>
/**
 * Renders the care pathway and prints it with the browser's print dialogue
 * (print, or "Save as PDF") when print() is called.
 *
 * A print-only copy is teleported to <body>: it is hidden on screen and is
 * the only thing printed. With `on-screen`, the same document (same model,
 * so identical content) is also shown where the component is placed, for
 * the clinician to look through before printing. Everything happens in the
 * browser; demographics are never sent anywhere.
 *
 *   <PathwayPrint ref="printer" :request="req" on-screen />
 *   await printer.value.print()
 *
 * While the pathway is shown, the page title is set to
 * "DKA care pathway – <name> – <protocol start yyyy-mm-dd>", which browsers
 * suggest as the "Save as PDF" file name. It is set when the pathway is
 * generated (not only on the Print button), so Ctrl+P gets it too, and the
 * previous title is restored when the pathway is closed.
 *
 * `request` is the object built by GenerateProtocol.vue buildPathwayRequest().
 */
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import PathwayDocument from "./PathwayDocument.vue";
import { buildPathwayModel } from "./model/buildPathwayModel.js";

const props = defineProps({
  request: { type: Object, required: true },
  /** Also show the pathway on the page (not only in the print-only copy). */
  onScreen: { type: Boolean, default: false },
});

// Built once, so the "Generated" time does not change between reprints.
// Throws (to the caller) if the calculations are incomplete.
const model = buildPathwayModel(props.request);
const root = ref(null);

/** Removes characters that are not allowed in file names. */
const safeForFileName = (text) =>
  String(text ?? "")
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** "DKA care pathway – Joe Bloggs – 2026-12-08" (protocol start date). */
const title = [
  "DKA care pathway",
  safeForFileName(props.request.patientName),
  String(props.request.protocolStartDatetime ?? "").slice(0, 10),
]
  .filter(Boolean)
  .join(" – ");

let previousTitle = null;
onMounted(() => {
  previousTitle = document.title;
  document.title = title;
});
onBeforeUnmount(() => {
  if (previousTitle !== null) document.title = previousTitle;
});

/** Waits until fonts and images are ready, then opens the print dialogue. */
async function print() {
  await nextTick();
  await document.fonts?.ready;
  const imgs = [...(root.value?.querySelectorAll("img") || [])];
  await Promise.all(imgs.map((img) => img.decode().catch(() => {})));

  // The page title (the suggested "Save as PDF" file name) is already set.
  window.print();
}

defineExpose({ print });
</script>

<template>
  <div v-if="onScreen" class="pathway-screen">
    <PathwayDocument :model="model" id-prefix="screen" />
  </div>
  <Teleport to="body">
    <div ref="root" class="pathway-print-root pathway-print-only">
      <PathwayDocument :model="model" id-prefix="print" />
    </div>
  </Teleport>
</template>

<style scoped>
/* On-screen copy: A4 pages one under another, scrollable sideways on
   narrow screens. Printing uses the teleported copy only (pathway.css). */
.pathway-screen {
  overflow-x: auto;
  padding: 2mm 0 8mm;
}
.pathway-screen :deep(.pw-page) {
  margin: 0 auto 6mm;
  box-shadow: 0 0 0 1px #ccc, 0 2px 8px rgba(0, 0, 0, 0.15);
}
</style>
