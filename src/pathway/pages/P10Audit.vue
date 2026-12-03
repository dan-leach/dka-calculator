<script setup>
/** Page 10 – Flow chart 8, retrospective audit. LAYOUT ONLY: wording is in content/fc08-audit.js. */
import { computed } from "vue";
import c0 from "../content/fc08-audit.js";
import common from "../content/common.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import PathwayPage from "../components/PathwayPage.vue";
import StartNode from "../components/StartNode.vue";
import EndNode from "../components/EndNode.vue";
import Decision from "../components/Decision.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Checkbox from "../components/Checkbox.vue";
import SignOff from "../components/SignOff.vue";
import PathLabel from "../components/PathLabel.vue";
import QrCode from "../components/QrCode.vue";
import Wire from "../components/Wire.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
</script>

<template>
  <PathwayPage section="main" :title="c.title" overlay-key="flowChart8">
    <template #wires>
      <Wire :points="[[105, 38], [105, 52.8]]" />
      <Wire :points="[[105, 161], [105, 172.5], [54, 172.5], [54, 181.3]]" />
      <Wire :points="[[75.5, 198.5], [105, 198.5], [105, 270.8]]" />
      <Wire :points="[[105, 279], [105, 281.8]]" />
      <Wire :points="[[54, 215.5], [54, 237.3]]" />
      <Wire :points="[[54, 250.5], [54, 265], [105, 265]]" :arrow="false" />
      <!-- "Or" divider: broken around the word, as in the original -->
      <line x1="106.5" y1="66.5" x2="106.5" y2="69.2" stroke-width="0.6" />
      <line x1="106.5" y1="77" x2="106.5" y2="144.5" stroke-width="0.6" />
    </template>

    <StartNode :at="[91, 19, 28, 19]" :text="c.start" />
    <ProcessBox :at="[23, 53, 164, 110]" />
    <TextBlock :at="[23, 59.2, 164]" align="center" size="l" :text="c.prompt" />
    <TextBlock :at="[24.5, 70]" size="l" :text="c.online" />
    <TextBlock :at="[102.4, 68.4]" size="xxl" class="or" :text="c.or" />
    <TextBlock :at="[126, 70]" size="l" :text="c.scan" />

    <template v-if="!model.blank">
      <div class="audit-pill">
        <span class="label">{{ c.auditId }}</span>
        <span class="id">{{ model.audit.id }}</span>
      </div>
      <TextBlock :at="[24.5, 120, 82]" size="l" class="loose" :text="c.identifiers" />
      <TextBlock :at="[109.5, 136.8, 78]" size="l" :text="c.prefill" />
    </template>
    <!-- Blank ICP: no audit ID yet, so a retrospective episode is created -->
    <TextBlock v-else :at="[24.5, 84, 80]" size="l" class="loose" :text="c.blank.noAuditId" />
    <QrCode :at="[124.2, 82.5, 52.9]" :value="model.audit.qrUrl" />

    <ProcessBox :at="[79, 148, 54.5, 13]" variant="sheet" class="dark-edge" align="left" pad="0 1mm" :text="c.tick" />
    <ProcessBox :at="[121.5, 151.5, 10.5, 6]" />
    <Checkbox :at="[124.3, 152.2, 4.6, 4.6]" />

    <Decision :at="[32.5, 181.5, 43, 34]" :text="c.question" />
    <PathLabel :at="[54, 223.5]" size="xxs" :text="common.yes" />
    <PathLabel :at="[105, 236]" size="xxs" :text="common.no" />
    <ProcessBox :at="[27, 237.5, 54, 13]" :text="c.actions" />

    <Callout :at="[111.5, 172, 89, 98.5]" class="factors" :text="c.factorsInfo" />

    <!-- ICP B44 -->
    <ProcessBox :at="[68, 271, 74, 8]" size="s" :text="c.diabetesTeam" />
    <EndNode :at="[89, 282, 32.5, 12]" :text="c.end" />
    <SignOff :at="[144.5, 273, 56, 21.5]" />
  </PathwayPage>
</template>

<style scoped>
.or :deep(p) {
  font-size: 15pt;
}
.loose {
  line-height: 1.55;
}
.audit-pill {
  position: absolute;
  left: 30.5mm;
  top: 88.5mm;
  width: 64.5mm;
  height: 23mm;
  border: 1mm solid var(--c-audit-pill);
  border-radius: 999px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 0.6mm;
}
.audit-pill .label {
  font-size: var(--fs-m);
}
.audit-pill .id {
  font-family: var(--font-data);
  font-size: 32pt;
  line-height: 1.1;
}
.dark-edge {
  border-color: var(--c-text);
}
.factors {
  line-height: 1.25;
}
.factors :deep(ul) {
  padding-left: 0.9em;
}
</style>
