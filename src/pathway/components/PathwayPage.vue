<script setup>
/**
 * One printed A4 page of the care pathway.
 *
 * - `section` is the single token that sets the coloured side borders
 *   (main = green, complications = red, appendix = blue, none = no border).
 * - The running header (patient demographics, page x of y, audit ID, protocol
 *   start) is drawn on every page except the title page.
 * - Content is absolutely positioned in mm via the default slot; connectors
 *   go in the `wires` slot, which is an SVG whose user units are mm.
 * - `landscape` pages are laid out at 297 x 210 mm and rotated onto a portrait
 *   sheet, so every browser prints them the same way.
 */
import { computed } from "vue";
import { usePathway } from "../lib/context.js";
import RunningHeader from "./RunningHeader.vue";

const props = defineProps({
  pageNumber: { type: Number, required: true },
  section: {
    type: String,
    required: true,
    validator: (v) => ["main", "complications", "appendix", "none"].includes(v),
  },
  title: { type: String, default: "" },
  titleTop: { type: Number, default: 7.4 },
  titleWidth: { type: Number, default: 90 },
  header: { type: Boolean, default: true },
  landscape: { type: Boolean, default: false },
  /** imageStore key of the original Lucidchart page (dev overlay only). */
  overlayKey: { type: String, default: "" },
});

const ctx = usePathway();
const w = computed(() => (props.landscape ? 297 : 210));
const h = computed(() => (props.landscape ? 210 : 297));
const overlaySrc = computed(() => ctx.overlays?.value?.[props.overlayKey] || "");
</script>

<template>
  <section class="pw-page" :data-page="pageNumber">
    <div
      class="pw-sheet"
      :class="[`pw-section-${section}`, { 'pw-landscape': landscape }]"
      :style="{ width: `${w}mm`, height: `${h}mm` }"
    >
      <div class="pw-band pw-band-a" />
      <div class="pw-band pw-band-b" />

      <svg
        class="pw-wires"
        :viewBox="`0 0 ${w} ${h}`"
        :style="{ width: `${w}mm`, height: `${h}mm` }"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="pw-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="3.6"
            markerHeight="3.6"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0 0.8 10 5 0 9.2z" fill="var(--c-connector)" />
          </marker>
        </defs>
        <slot name="wires" />
      </svg>

      <RunningHeader
        v-if="header"
        :page-number="pageNumber"
        :page-count="ctx.pageCount"
        :width="w"
      />
      <h2
        v-if="title"
        class="pw-title"
        :style="{ top: `${titleTop}mm`, width: `${titleWidth}mm`, left: `${(w - titleWidth) / 2}mm` }"
      >
        {{ title }}
      </h2>

      <slot />

      <div v-if="ctx.model.watermark" class="pw-watermark">{{ ctx.model.watermark }}</div>
      <img
        v-if="overlaySrc"
        class="pw-overlay pathway-no-print"
        :class="{ 'pw-overlay-landscape': landscape }"
        :src="overlaySrc"
        alt=""
      />
    </div>
  </section>
</template>

<style scoped>
.pw-page {
  position: relative;
  width: var(--page-w);
  height: var(--page-h);
  overflow: hidden;
  /* Keep each page's contents (notably the rotated landscape sheet, which is
     297 mm wide before rotation) out of the document's layout width.
     Without this, Chrome shrinks the whole printout to fit that width. */
  contain: strict;
  background: #fff;
  break-after: page;
  page-break-after: always;
  break-inside: avoid;
}
.pw-page:last-child {
  break-after: auto;
  page-break-after: auto;
}
.pw-sheet {
  position: absolute;
  left: 0;
  top: 0;
}
.pw-landscape {
  transform-origin: 0 0;
  transform: translate(0, var(--page-h)) rotate(-90deg);
}
.pw-band {
  position: absolute;
  background: var(--section-colour, transparent);
}
.pw-section-main { --section-colour: var(--c-border-main); }
.pw-section-complications { --section-colour: var(--c-border-complications); }
.pw-section-appendix { --section-colour: var(--c-border-appendix); }
.pw-section-none { --section-colour: transparent; }

/* Portrait: bands on the left and right edges. */
.pw-band-a,
.pw-band-b {
  top: 0;
  bottom: 0;
  width: var(--page-border-w);
}
.pw-band-a { left: 0; }
.pw-band-b { right: 0; }
/* Landscape: bands on the top and bottom edges (the long sides). */
.pw-landscape .pw-band-a,
.pw-landscape .pw-band-b {
  left: 0;
  right: 0;
  width: auto;
  height: var(--page-border-w);
}
.pw-landscape .pw-band-a { top: 0; bottom: auto; }
.pw-landscape .pw-band-b { bottom: 0; top: auto; }

/* Connectors are drawn above boxes and panels (lines crossing a grey panel
   must stay visible) but below the Yes/No path labels (z-index 3). */
.pw-wires {
  position: absolute;
  z-index: 2;
  pointer-events: none;
  left: 0;
  top: 0;
  overflow: visible;
  fill: none;
  stroke: var(--c-connector);
  stroke-width: var(--stroke-connector);
}
.pw-title {
  position: absolute;
  margin: 0;
  text-align: center;
  font-family: var(--font-chart);
  font-size: var(--fs-m);
  font-weight: bold;
  margin: 0;
  line-height: var(--lh-body);
  white-space: pre-line;
}
/* The development watermark is always the topmost layer. */
.pw-watermark {
  position: absolute;
  z-index: 10;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) rotate(-54.7deg);
  white-space: nowrap;
  font-size: 22pt;
  font-weight: bold;
  color: var(--c-watermark);
  pointer-events: none;
}
.pw-overlay {
  position: absolute;
  left: 0;
  top: 0;
  width: 210mm;
  opacity: 0.4;
  pointer-events: none;
  mix-blend-mode: multiply;
}
.pw-overlay-landscape {
  width: 297mm;
}
</style>
