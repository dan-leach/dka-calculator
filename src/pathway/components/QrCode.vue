<script setup>
/**
 * QR code drawn as SVG. Uses the encoder bundled with pdfmake (already a
 * dependency, and the one the legacy PDF used) so the encoded content and
 * error-correction level are unchanged. A 2-module white quiet zone is added
 * to help scanners when the code sits on a grey panel.
 */
import { computed } from "vue";
import qrEnc from "pdfmake/src/qrEnc.js";
import { atProp, atStyle } from "../lib/geometry.js";

const props = defineProps({
  at: atProp, // [x, y, size] in mm
  value: { type: String, required: true },
});

const QUIET = 2;

const qr = computed(() => {
  // measure() returns the module grid as pdfmake canvas rectangles (5 units each).
  const node = qrEnc.measure({ qr: props.value });
  const MOD = 5;
  const n = Math.round(node._width / MOD);
  const d = node._canvas
    .slice(1) // first rect is the background
    .map((r) => `M${r.x / MOD + QUIET} ${r.y / MOD + QUIET}h1v1h-1z`)
    .join("");
  return { size: n + QUIET * 2, d };
});
const style = computed(() => {
  const [x, y, s] = props.at;
  // Above callouts (z-index 1): the serial data sheet QR sits on its info box.
  return { ...atStyle([x, y, s, s]), zIndex: 2 };
});
</script>

<template>
  <svg class="pw-qr" :style="style" :viewBox="`0 0 ${qr.size} ${qr.size}`" shape-rendering="crispEdges">
    <rect :width="qr.size" :height="qr.size" fill="#fff" />
    <path :d="qr.d" fill="#000" />
  </svg>
</template>
