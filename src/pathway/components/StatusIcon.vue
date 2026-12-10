<script setup>
/**
 * The "i" information icon and the warning triangle that sit on the
 * top-right corner of callouts. Drawn as inline SVG so they print crisply.
 */
defineProps({
  kind: { type: String, required: true, validator: (v) => ["info", "warning"].includes(v) },
  /** corner: centred on the top-right corner (default); inline: inside, right-hand end. */
  placement: { type: String, default: "corner", validator: (v) => ["corner", "inline"].includes(v) },
});
</script>

<template>
  <svg class="pw-icon" :class="placement" viewBox="0 0 20 20" aria-hidden="true">
    <template v-if="kind === 'info'">
      <circle cx="10" cy="10" r="9.6" fill="var(--c-info-icon)" />
      <circle cx="10" cy="5.2" r="1.8" fill="#fff" />
      <path d="M7.4 8.3h4.1v7.2h1.6v1.6H7.4v-1.6h1.6V9.9H7.4z" fill="#fff" />
    </template>
    <template v-else>
      <path
        d="M10 1.2 19.2 18.4H0.8Z"
        fill="var(--c-warning-icon)"
        stroke="var(--c-warning-icon)"
        stroke-width="1.2"
        stroke-linejoin="round"
      />
      <path d="M8.8 6.4h2.4l-0.5 6.6H9.3z" fill="#fff" />
      <circle cx="10" cy="15.4" r="1.35" fill="#fff" />
    </template>
  </svg>
</template>

<style scoped>
.pw-icon {
  position: absolute;
  width: var(--icon-size);
  height: var(--icon-size);
  right: calc(var(--icon-size) / -2);
  top: calc(var(--icon-size) / -2);
  overflow: visible;
}
.inline {
  right: 1mm;
  top: 50%;
  transform: translateY(-50%);
}
</style>
