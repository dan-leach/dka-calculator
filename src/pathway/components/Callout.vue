<script setup>
/**
 * Speech-bubble callout.
 *   kind="info"     light-blue bubble with an "i" icon (useful guidance)
 *   kind="warning"  red bubble with a warning triangle (critical guidance)
 *
 * `tail` (optional) draws a pointer from the bubble to the item it refers to:
 *   { to: [x, y], base: [[x1, y1], [x2, y2]] }
 * All points are page coordinates in mm; the two base points must lie on one
 * edge of the bubble.
 */
import { computed } from "vue";
import { atProp, atStyle, sizeProp } from "../lib/geometry.js";
import RichText from "./RichText.vue";
import { usePathwayOptional } from "../lib/context.js";
import { pageHref } from "../lib/links.js";
import StatusIcon from "./StatusIcon.vue";

const props = defineProps({
  at: atProp,
  kind: { type: String, default: "info", validator: (v) => ["info", "warning"].includes(v) },
  text: { type: [String, Array, Object], default: null },
  tail: { type: Object, default: null },
  icon: { type: Boolean, default: true },
  iconPlacement: { type: String, default: "corner" },
  align: { type: String, default: "left", validator: (v) => ["left", "center"].includes(v) },
  valign: { type: String, default: "top", validator: (v) => ["top", "center"].includes(v) },
  size: sizeProp,
  /**
   * Make the whole box a link to this page of the document (e.g. "See also
   * page 4" boxes, or a box about a condition covered by another flow chart).
   */
  linkPage: { type: Number, default: null },
});

const ctx = usePathwayOptional();
const href = computed(() => pageHref(ctx?.idPrefix, props.linkPage));

// Tail stroke in mm = --stroke-callout (2px; 1 CSS px = 25.4/96 mm), so the
// pointer outline is exactly as thick as the bubble border.
const STROKE = (2 * 25.4) / 96;

const tailGeom = computed(() => {
  if (!props.tail) return null;
  const [x, y, w, h] = props.at;
  const rel = ([px, py]) => [px - x, py - y];
  const [b1, b2] = props.tail.base.map(rel);
  const tip = rel(props.tail.to);
  // n: inward normal of the edge the tail sits on; d: unit vector b1 -> b2.
  const vertical = Math.abs(b1[0] - b2[0]) < 0.01;
  const n = vertical ? [b1[0] < w / 2 ? 1 : -1, 0] : [0, b1[1] < h / 2 ? 1 : -1];
  const d = vertical ? [0, Math.sign(b2[1] - b1[1])] : [Math.sign(b2[0] - b1[0]), 0];
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  // The pointer is a borderless fill that reaches just past the bubble's
  // border (hiding it where the pointer joins), plus an outline on its two
  // sides only — so no line crosses the pointer's base.
  const half = STROKE / 2;
  const deep = STROKE + 0.08;
  const f1 = add(b1, d, half);
  const f2 = add(b2, d, -half);
  const fill = [add(f1, n, deep), f1, tip, f2, add(f2, n, deep)];
  const pts = (arr) => arr.map((p) => p.map((v) => +v.toFixed(3)).join(",")).join(" ");
  return { w, h, fill: pts(fill), sides: pts([b1, tip, b2]) };
});
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    class="pw-callout"
    :class="[kind, `fs-${size}`, { 'pw-link': href }]"
    :style="atStyle(at)"
  >
    <div class="bubble" :class="[`a-${align}`, `v-${valign}`, icon ? `icon-${iconPlacement}` : '']">
      <div class="inner">
        <span v-if="icon && iconPlacement === 'corner'" class="icon-gap" aria-hidden="true" />
        <RichText v-if="text != null" :links="!href" :content="text" />
        <slot />
      </div>
    </div>
    <svg
      v-if="tailGeom"
      class="tail"
      :viewBox="`0 0 ${tailGeom.w} ${tailGeom.h}`"
      :style="{ width: `${tailGeom.w}mm`, height: `${tailGeom.h}mm` }"
      aria-hidden="true"
    >
      <polygon :points="tailGeom.fill" class="tail-fill" />
      <polyline :points="tailGeom.sides" class="tail-sides" :stroke-width="STROKE" />
    </svg>
    <StatusIcon v-if="icon" :kind="kind" :placement="iconPlacement" />
  </component>
</template>

<style scoped>
/* Above boxes (so a pointer that touches a box is not hidden behind it), below connectors. */
.pw-callout { line-height: 1.17; z-index: 1; }
.bubble {
  width: 100%;
  height: 100%;
  display: flex;
  padding: var(--pad-box);
  border: var(--stroke-callout) solid var(--edge);
  border-radius: var(--radius-box);
  background: var(--fill);
}
.inner { width: 100%; }
.info { --fill: var(--c-info-fill); --edge: var(--c-info-border); }
.warning { --fill: var(--c-warning-fill); --edge: var(--c-warning-border); }
/* Keep text clear of the icon. The corner icon overhangs the top-right
   corner, so a small float pushes only the first line(s) away from it; the
   inline icon sits inside the right-hand end, so that side is padded. */
.icon-gap {
  float: right;
  width: calc(var(--icon-size) / 2 - 0.2mm);
  height: 1.9mm;
}
.icon-inline { padding-right: calc(var(--icon-size) + 1.6mm); }
.a-center { text-align: center; justify-content: center; }
.v-center { align-items: center; }
.v-top { align-items: flex-start; }
.tail {
  position: absolute;
  left: 0;
  top: 0;
  overflow: visible;
}
.tail-fill { fill: var(--fill); stroke: none; }
.tail-sides { fill: none; stroke: var(--edge); stroke-linejoin: round; stroke-linecap: butt; }
</style>
