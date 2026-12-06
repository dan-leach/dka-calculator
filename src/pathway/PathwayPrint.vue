<script setup>
/**
 * Renders the care pathway off-screen and prints it with the browser's print
 * dialogue (print, or "Save as PDF").
 *
 * The document is teleported to <body>: it is hidden on screen and is the
 * only thing printed. Everything happens in the browser; demographics are
 * never sent anywhere.
 *
 *   <PathwayPrint ref="printer" :request="req" />
 *   await printer.value.print()
 *
 * `request` is the object built by GenerateProtocol.vue buildPathwayRequest().
 */
import { computed, nextTick, ref } from "vue";
import PathwayDocument from "./PathwayDocument.vue";
import { buildPathwayModel } from "./model/buildPathwayModel.js";

const props = defineProps({ request: { type: Object, required: true } });

// Built once, so the "Generated" time does not change between reprints.
// Throws (to the caller) if the calculations are incomplete.
const model = buildPathwayModel(props.request);
const root = ref(null);
const title = computed(() => `DKA Protocol for ${props.request.patientName}`);

/** Waits until fonts and images are ready, then opens the print dialogue. */
async function print() {
  await nextTick();
  await document.fonts?.ready;
  const imgs = [...(root.value?.querySelectorAll("img") || [])];
  await Promise.all(imgs.map((img) => img.decode().catch(() => {})));

  // The default "Save as PDF" file name follows the document title; match
  // the previous download name, then restore the page title afterwards.
  const previous = document.title;
  document.title = title.value;
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
}

defineExpose({ print });
</script>

<template>
  <Teleport to="body">
    <div ref="root" class="pathway-print-root pathway-print-only">
      <PathwayDocument :model="model" />
    </div>
  </Teleport>
</template>
