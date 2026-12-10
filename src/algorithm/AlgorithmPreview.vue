<script setup>
/**
 * DEV-ONLY preview of the overview algorithm (registered only when
 * import.meta.env.DEV; see router/index.js). Print from the browser
 * (A4, scale 100%) to make the PDF.
 *
 * Query parameters:
 *   draft=1   add a "DRAFT" watermark
 *
 * Runs the same overflow check as the care pathway preview and exposes the
 * result as data-pathway-overflow on <html> for headless checks. It also
 * fails the check if the page content runs past one A4 sheet.
 */
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import AlgorithmDocument from "./AlgorithmDocument.vue";

const route = useRoute();
const watermark = route.query.draft === "1" ? "DRAFT – not for clinical use" : "";

function checkOverflow() {
  const found = [];
  const icons = [...document.querySelectorAll(".pathway .pw-icon")];
  icons.forEach((i) => (i.style.display = "none"));
  for (const el of document.querySelectorAll(
    ".pathway .pw-box, .pathway .bubble, .pathway .pw-decision .label, .pathway .pw-text",
  )) {
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
      el.style.outline = "0.6mm dashed magenta";
      found.push(`"${el.textContent.trim().slice(0, 60)}"`);
    }
  }
  icons.forEach((i) => (i.style.display = ""));
  // Anything below the bottom of the A4 sheet would print on a second page.
  const page = document.querySelector(".pathway .pw-page").getBoundingClientRect();
  for (const el of document.querySelectorAll(".pathway .pw-page *")) {
    if (el.getBoundingClientRect().bottom > page.bottom + 0.5) found.push(`below page: ${el.className}`);
  }
  found.forEach((m) => console.warn(`ALGORITHM OVERFLOW ${m}`));
  console.info(`ALGORITHM OVERFLOW CHECK: ${found.length}`);
  document.documentElement.dataset.pathwayOverflow = String(found.length);
  document.documentElement.dataset.pathwayOverflowList = found.join(" | ");
}

onMounted(async () => {
  await document.fonts?.ready;
  setTimeout(checkOverflow, 300);
});
</script>

<template>
  <Teleport to="body">
    <div class="pathway-print-root pathway-preview">
      <AlgorithmDocument :watermark="watermark" />
    </div>
  </Teleport>
</template>
