<script setup>
/**
 * Patient-identifying running header printed at the top of pages 2 onwards.
 * Same fields, order and wording as the ICP v1.7 (pdfmake) header.
 * Demographics come from the browser only and are never sent to the server.
 */
import { usePathway } from "../lib/context.js";

defineProps({
  pageNumber: { type: Number, required: true },
  pageCount: { type: Number, required: true },
  width: { type: Number, required: true },
});
const { model } = usePathway();
</script>

<template>
  <div class="pw-header" :style="{ width: `${width}mm` }">
    <div class="hdr-row">
      <span class="l">Name: {{ model.patient.name }}</span>
      <span class="c">{{ model.versionLabel }}</span>
      <span class="r">Protocol page {{ pageNumber }} of {{ pageCount }}</span>
    </div>
    <div class="hdr-row">
      <span class="l">Date of birth: {{ model.patient.dob }}</span>
      <span class="c" />
      <span class="r">{{ model.blank ? "" : `Audit ID: ${model.audit.id}` }}</span>
    </div>
    <div class="hdr-row">
      <span class="l">{{ model.patient.idLine }}</span>
      <span class="c" />
      <span class="r">{{
        model.blank ? "" : `Protocol start: ${model.protocolStart.time} ${model.protocolStart.date}`
      }}</span>
    </div>
  </div>
</template>

<style scoped>
.pw-header {
  position: absolute;
  left: 0;
  top: 0.6mm;
  padding: 0 calc(2% + 1.4mm);
  font-family: var(--font-data);
  font-size: var(--fs-header);
  line-height: 5.3mm;
}
.hdr-row {
  display: grid;
  grid-template-columns: 33fr 30fr 33fr;
  column-gap: 2.8mm;
}
/* Never truncate identifiers: a clipped name could hide distinguishing
   characters. Very long values are visible on proof-reading instead. */
.l { text-align: left; white-space: nowrap; }
.c { text-align: center; white-space: nowrap; }
.r { text-align: right; white-space: nowrap; }
</style>
