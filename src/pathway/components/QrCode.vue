<script setup>
/**
 * QR code drawn as SVG, using the vendored encoder (lib/qrEnc.js, the one the
 * legacy pdfmake PDF used), so the encoded content and error-correction level
 * are unchanged. A 2-module white quiet zone is added to help scanners when
 * the code sits on a grey panel.
 */
import { computed } from "vue";
import { qrMatrix } from "../lib/qrEnc.js";
import { atProp, atStyle } from "../lib/geometry.js";

const props = defineProps({
  at: atProp, // [x, y, size] in mm
  value: { type: String, required: true },
});

const QUIET = 2;

const qr = computed(() => {
  const matrix = qrMatrix(props.value);
  let d = "";
  matrix.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) d += `M${x + QUIET} ${y + QUIET}h1v1h-1z`;
    }),
  );
  return { size: matrix.length + QUIET * 2, d };
});
const style = computed(() => {
  const [x, y, s] = props.at;
  // Above callouts (z-index 1): the serial data sheet QR sits on its info box.
  return { ...atStyle([x, y, s, s]), zIndex: 2 };
});
</script>

<template>
  <!-- The code is also a link, so it can be clicked on screen or in a PDF. -->
  <a class="pw-qr-link" :href="value" target="_blank" rel="noopener" :style="style">
    <svg class="pw-qr" :viewBox="`0 0 ${qr.size} ${qr.size}`" shape-rendering="crispEdges">
      <rect :width="qr.size" :height="qr.size" fill="#fff" />
      <path :d="qr.d" fill="#000" />
    </svg>
  </a>
</template>
