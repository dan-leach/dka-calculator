<script setup>
/** Page 1 – Title page. LAYOUT ONLY: wording is in content/p01-title.js. */
import RichText from "../components/RichText.vue";
import { computed } from "vue";
import c0 from "../content/p01-title.js";
import { fill } from "../lib/fill.js";
import { usePathway } from "../lib/context.js";
import logo from "../assets/bsped-logo.png";
import PathwayPage from "../components/PathwayPage.vue";
import ProcessBox from "../components/ProcessBox.vue";
import Callout from "../components/Callout.vue";
import TextBlock from "../components/TextBlock.vue";
import Field from "../components/Field.vue";

const { model } = usePathway();
const c = computed(() => fill(c0, model.vars));
const m = model;
</script>

<template>
  <PathwayPage section="none" :header="false">
    <img class="logo" :src="logo" alt="British Society for Paediatric Endocrinology and Diabetes" />

    <TextBlock :at="[10, 49, 190]" align="center" size="xl" :text="c.subtitle" />
    <TextBlock :at="[10, 54, 190]" align="center" class="display" :text="c.heading" />

    <ProcessBox :at="[11.5, 79, 184.5, 10]" variant="alert" size="m" :text="c.seniorHelp" />

    <!-- Patient demographics (entered in the browser; never sent to the server) -->
    <ProcessBox :at="[11.5, 101.5, 89, 44]" variant="process" />
    <template v-if="m.blank">
      <TextBlock :at="[11.5, 103.2, 89]" align="center" size="xs" :text="c.blank.demographicsHeading" />
      <Field
        v-for="(label, i) in c.blank.demographics"
        :key="label"
        :at="[15, 108.5 + i * 12, 82, 9.5]"
        align="left"
        :placeholder="label"
      />
    </template>
    <div v-else class="demographics">
      <p>Name: {{ m.patient.name }}</p>
      <p>Date of birth: {{ m.patient.dob }}</p>
      <p>{{ m.patient.idLine }}</p>
      <p>Audit ID: {{ m.audit.id }}</p>
      <p>Generated: {{ m.generated }}</p>
    </div>

    <ProcessBox :at="[108.5, 101.5, 88.5, 44]" variant="process" />
    <TextBlock :at="[108.5, 103, 88.5]" align="center" size="xl" bold :text="c.protocolStartedAt" />
    <Field :at="[130, 113, 41.5, 10]" variant="calc" size="data" :value="m.protocolStart.time" :placeholder="c.blank.time" />
    <Field :at="[130, 129, 41.5, 10]" variant="calc" size="data" :value="m.protocolStart.date" :placeholder="c.blank.date" />

    <Callout :at="[13, 155.5, 184, 57]" size="m">
      <div class="safety">
        <p class="safety-heading">{{ c.safety.heading }}</p>
        <template v-for="(p, i) in c.safety.paragraphs" :key="i">
          <p v-if="p"><RichText inline :content="p" /></p>
          <p v-else class="gap" />
        </template>
      </div>
    </Callout>

    <!-- Blank ICP: pointer to the calculator -->
    <div v-if="m.blank" class="inputs-check calculator">
      <p class="calc-heading"><RichText inline :content="c.blank.calculatorHeading" /></p>
      <p><RichText inline :content="c.blank.calculator" /></p>
    </div>

    <!-- Values used for the calculations, for the clinician to check -->
    <div v-else class="inputs-check">
      <p><RichText inline :content="c.inputsCheckIntro" /></p>
      <div class="grid">
        <span>{{ m.inputsCheck.weight }}</span><span>{{ m.inputsCheck.pHBicarb }}</span>
        <span>{{ m.inputsCheck.shock }}</span><span>{{ m.inputsCheck.insulin }}</span>
        <span>{{ m.inputsCheck.diabetes }}</span><span>{{ m.inputsCheck.sex }}</span>
      </div>
    </div>

    <TextBlock :at="[10, 279.5, 190]" align="center" size="m" :text="c.footer.join('\n')" />
  </PathwayPage>
</template>

<style scoped>
.logo {
  position: absolute;
  left: 35.9mm;
  top: 10.1mm;
  width: 137.1mm;
}
.display :deep(p) {
  font-size: var(--fs-display);
  line-height: 1.15;
}
.demographics {
  position: absolute;
  left: 14.5mm;
  top: 104.5mm;
  width: 82.5mm;
  height: 38.5mm;
  border: var(--stroke-box) solid var(--c-text);
  background: #fff;
  padding: 2.4mm 0 0 7mm;
  font-family: var(--font-data);
  font-size: var(--fs-l);
  line-height: 6.35mm;
}
.safety {
  padding: 2mm 2.5mm;
  line-height: 1.05;
}
.safety-heading {
  text-align: center;
  font-weight: bold;
  font-size: var(--fs-l);
  margin-bottom: 4mm !important;
}
.gap {
  height: 3mm;
}
.inputs-check {
  position: absolute;
  left: 12.5mm;
  top: 225mm;
  width: 184.5mm;
  height: 44.5mm;
  border: 1mm solid var(--c-title-check-border);
  padding: 2.5mm 6mm;
  font-family: var(--font-data);
  font-size: var(--fs-m);
  line-height: 5.6mm;
}
.calculator {
  font-family: var(--font-chart);
  line-height: 1.2;
}
.calc-heading {
  text-align: center;
  font-size: var(--fs-xl);
  color: var(--c-link);
  text-decoration: underline;
  margin-bottom: 1.5mm !important;
}
.grid {
  display: grid;
  grid-template-columns: 91mm auto;
  margin-top: 5mm;
}
</style>
