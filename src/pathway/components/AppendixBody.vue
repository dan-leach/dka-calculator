<script setup>
/**
 * Flowing text area for the appendix pages: below the running header,
 * inside the blue section borders. Headings, paragraphs and tables inside
 * use the appendix typography tokens.
 */
</script>

<template>
  <div class="pw-appendix">
    <slot />
  </div>
</template>

<style scoped>
.pw-appendix {
  position: absolute;
  left: 7mm;
  right: 7mm;
  top: 17.6mm;
  bottom: 14mm;
  font-family: var(--font-data);
  font-size: var(--fs-appendix);
  line-height: 1.17;
}
.pw-appendix :deep(h3) {
  font-size: var(--fs-appendix-heading);
  font-weight: bold;
  text-align: center;
  margin: 0 0 1mm;
}
.pw-appendix :deep(h4) {
  font-weight: bold;
  margin: 0;
}
.pw-appendix :deep(p) {
  margin: 0 0 1.4mm;
}
.pw-appendix :deep(.gap) {
  height: 4.2mm;
}
.pw-appendix :deep(.formula-row) {
  text-align: center;
  font-size: 15pt;
  margin: 1.5mm 0 2.5mm;
}
.pw-appendix :deep(table) {
  margin: 0 auto;
  border-collapse: collapse;
  text-align: center;
}
.pw-appendix :deep(td),
.pw-appendix :deep(th) {
  padding: 0.7mm 1.4mm;
  font-weight: normal;
}
</style>
