<script setup>
import { usePathway } from "../lib/context.js";
import { firstPageNumber, pageHref } from "../lib/links.js";
/** Page 2 – Introductory notes. LAYOUT ONLY: wording is in content/p02-intro.js. */
import c from "../content/p02-intro.js";
import common from "../content/common.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import Decision from "../components/Decision.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Field from "../components/Field.vue";
import Checkbox from "../components/Checkbox.vue";
import PathLabel from "../components/PathLabel.vue";
import Wire from "../components/Wire.vue";

const L = c.legend;
const { idPrefix } = usePathway();
const DESC_X = 67.5;
const sectionTop = { main: 157.5, complications: 215.5, appendix: 257 };
</script>

<template>
  <PathwayPage section="none">
    <template #wires>
      <Wire :points="[[20, 98.8], [10, 98.8]]" />
      <Wire :points="[[37.5, 98.8], [47.5, 98.8]]" />
    </template>

    <TextBlock :at="[10, 22.5, 190]" align="center" size="m" bold :text="c.heading" />
    <TextBlock :at="[11, 29.5, 189]" size="m" :text="c.intro" />
    <TextBlock :at="[11, 46, 189]" size="m" :text="c.structured" />

    <!-- Legend: miniature examples of each component -->
    <StartNode :at="[18, 57, 22.5, 13]" size="xxs" :text="L.start.example" />
    <TextBlock :at="[DESC_X, 61.8, 130]" size="xs" :text="L.start.text" />

    <ProcessBox :at="[14, 72.5, 30, 9]" variant="process" align="left" size="xxs" pad="0 1mm">
      <span class="mini-field">{{ L.entry.label }}<span class="mini-box" />{{ L.entry.unit }}</span>
    </ProcessBox>
    <TextBlock :at="[DESC_X, 75.5, 130]" size="xs" :text="L.entry.text" />

    <ProcessBox :at="[20.5, 84.5, 16.5, 5.5]" variant="process" align="left" size="xs" pad="0 1mm">{{ L.tick.label }}</ProcessBox>
    <Checkbox :at="[29.6, 85, 4.6, 4.6]" />
    <TextBlock :at="[DESC_X, 85.8, 130]" size="xs" :text="L.tick.text" />

    <Decision :at="[20, 93, 17.5, 11.5]" size="xxs" italic :text="L.decision.example" />
    <PathLabel :at="[16.6, 98.8]" size="xxs" :text="common.yes" />
    <PathLabel :at="[41, 98.8]" size="xxs" :text="common.no" />
    <TextBlock :at="[DESC_X, 95.9, 130]" size="xs" :text="L.decision.text" />

    <ProcessBox :at="[10, 107.5, 19, 8.5]" variant="alert" size="s" :text="L.callouts.alert" />
    <Callout :at="[34.5, 107.5, 20.5, 8.5]" size="s" align="center" valign="center" :text="L.callouts.info" />
    <TextBlock :at="[DESC_X, 109.5, 130]" size="xs" :text="L.callouts.text" />

    <EndNode :at="[17, 121, 24, 9.5]" size="xxs" :text="L.end.example" />
    <TextBlock :at="[DESC_X, 123.2, 130]" size="xs" :text="L.end.text" />

    <TextBlock :at="[10, 145.5, 190]" align="center" size="m" :text="c.sectionsIntro" />

    <template v-for="s in c.sections" :key="s.section">
      <div class="bar" :class="s.section" :style="{ top: `${sectionTop[s.section]}mm`, left: '18mm', height: `${s.entries.length * 4.1 + 4.4}mm` }" />
      <div class="bar" :class="s.section" :style="{ top: `${sectionTop[s.section]}mm`, left: '189mm', height: `${s.entries.length * 4.1 + 4.4}mm` }" />
      <TextBlock :at="[10, sectionTop[s.section] - 0.2, 190]" align="center" size="m" bold :text="s.heading" />
      <div class="index" :style="{ top: `${sectionTop[s.section] + 4}mm` }">
        <template v-for="[pg, title] in s.entries" :key="pg + title">
          <a class="pw-link" :href="pageHref(idPrefix, firstPageNumber(pg))">{{ pg }}</a>
          <a class="pw-link" :href="pageHref(idPrefix, firstPageNumber(pg))">{{ title }}</a>
        </template>
      </div>
    </template>
  </PathwayPage>
</template>

<style scoped>
.mini-field {
  display: flex;
  align-items: center;
  gap: 1mm;
}
.mini-box {
  display: inline-block;
  width: 8.5mm;
  height: 3.6mm;
  background: #fff;
  border-radius: var(--radius-field);
}
.bar {
  position: absolute;
  width: 5mm;
}
.bar.main { background: var(--c-border-main); }
.bar.complications { background: var(--c-border-complications); }
.bar.appendix { background: var(--c-border-appendix); }
.index {
  position: absolute;
  left: 65.5mm;
  display: grid;
  grid-template-columns: max-content max-content;
  column-gap: 2.2mm;
  font-size: var(--fs-m);
  line-height: 4.1mm;
}
</style>
