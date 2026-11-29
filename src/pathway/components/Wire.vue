<script setup>
/**
 * Connector line. Use inside a page's `wires` slot.
 * `points` is a list of [x, y] page coordinates in mm; an arrowhead is drawn
 * at the last point unless `arrow` is false.
 */
import { computed } from "vue";

const props = defineProps({
  points: {
    type: Array,
    required: true,
    validator: (p) => p.length >= 2 && p.every((pt) => Array.isArray(pt) && pt.length === 2),
  },
  arrow: { type: Boolean, default: true },
  startArrow: { type: Boolean, default: false },
  width: { type: Number, default: null },
});
const d = computed(() => props.points.map((p) => p.join(",")).join(" "));
</script>

<template>
  <polyline
    :points="d"
    :marker-end="arrow ? 'url(#pw-arrow)' : null"
    :marker-start="startArrow ? 'url(#pw-arrow)' : null"
    :stroke-width="width"
    stroke-linejoin="round"
  />
</template>
