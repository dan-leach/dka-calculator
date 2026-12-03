<script setup>
/**
 * DEV-ONLY preview of the care pathway using synthetic fixtures.
 * Registered only when import.meta.env.DEV (see router/index.js).
 *
 * Query parameters:
 *   fixture=a|b|c which synthetic case to render (default a)
 *   blank=1       the blank ICP (no patient data or calculated values)
 *   overlay=1     draw the original Lucidchart images over each page
 *   page=3,4      render only these pages
 *   watermark=1   show the development watermark
 */
import { computed, ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import PathwayDocument from "../PathwayDocument.vue";
import { buildPathwayModel, buildBlankPathwayModel } from "../model/buildPathwayModel.js";
import { fixtures, blankConfig } from "./fixtures.js";

const route = useRoute();
const fixtureKey = String(route.query.fixture || "a");
const fixture = structuredClone(fixtures[fixtureKey] || fixtures.a);
if (route.query.watermark === "1") fixture.config.client.underDevelopment = true;
const model =
  route.query.blank === "1" ? buildBlankPathwayModel(structuredClone(blankConfig)) : buildPathwayModel(fixture);
const only = computed(() =>
  String(route.query.page || "")
    .split(",")
    .map(Number)
    .filter(Boolean),
);
const overlays = ref(null);

/**
 * Flags any box whose text spills outside its border (e.g. after a wording
 * change in a content file): outlined in magenta on screen and logged as
 * "PATHWAY OVERFLOW" in the console. Run the preview after editing content.
 */
function checkOverflow() {
  const boxes = document.querySelectorAll(
    ".pathway .pw-box, .pathway .bubble, .pathway .pw-end, .pathway .pw-field, .pathway .pw-decision .label, .pathway .pw-appendix",
  );
  let n = 0;
  const found = [];
  const icons = [...document.querySelectorAll(".pathway .pw-icon")];

  // Text running underneath an "i" / warning icon.
  for (const icon of icons) {
    const r = icon.getBoundingClientRect();
    const inset = r.width * 0.18; // the glyph does not fill its square
    const box = { l: r.left + inset, r: r.right - inset, t: r.top + inset, b: r.bottom - inset };
    const host = icon.parentElement;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    let hit = false;
    while (!hit && walker.nextNode()) {
      if (!walker.currentNode.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      for (const t of range.getClientRects()) {
        if (t.left < box.r && t.right > box.l && t.top < box.b && t.bottom > box.t) hit = true;
      }
    }
    if (hit) {
      host.style.outline = "0.6mm dashed magenta";
      const page = host.closest("[data-page]")?.dataset.page;
      const msg = `page ${page} (icon over text): "${host.textContent.trim().slice(0, 60)}"`;
      console.warn(`PATHWAY OVERFLOW ${msg}`);
      found.push(msg);
      n++;
    }
  }

  // Corner icons deliberately overhang their box; ignore them while measuring.
  icons.forEach((i) => (i.style.display = "none"));
  for (const el of boxes) {
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
      el.style.outline = "0.6mm dashed magenta";
      const page = el.closest("[data-page]")?.dataset.page;
      const msg = `page ${page}: "${el.textContent.trim().slice(0, 60)}"`;
      console.warn(`PATHWAY OVERFLOW ${msg}`);
      found.push(msg);
      n++;
    }
  }
  icons.forEach((i) => (i.style.display = ""));
  console.info(`PATHWAY OVERFLOW CHECK: ${n} overflowing box(es)`);
  // Also exposed on the page for headless checks (chrome --dump-dom).
  document.documentElement.dataset.pathwayOverflow = String(n);
  document.documentElement.dataset.pathwayOverflowList = found.join(" | ");
}

onMounted(async () => {
  await document.fonts?.ready;
  setTimeout(checkOverflow, 300);
  if (route.query.overlay === "1") {
    const { imageStore } = await import("@/assets/imageStore.js");
    overlays.value = imageStore;
  }
});
</script>

<template>
  <Teleport to="body">
    <div class="pathway-print-root pathway-preview" :class="{ flush: route.query.flush === '1' }">
      <PathwayDocument :model="model" :overlays="overlays" :only="only" />
    </div>
  </Teleport>
</template>

<style>
/* Screenshots: pages stacked flush from the top-left corner. */
.pathway-preview.flush .pw-page {
  margin: 0 !important;
  box-shadow: none !important;
}
</style>
