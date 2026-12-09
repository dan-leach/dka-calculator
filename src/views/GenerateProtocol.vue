<script setup>
import { ref, nextTick, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { data } from "../assets/data.js";
import { useFormGuard } from "../composables/useFormGuard.js";
import { createPatientHash } from "../assets/createPatientHash.js";
import router from "../router";
import { api } from "@/assets/api.js";
import { inject } from "vue";
import PathwayPrint from "@/pathway/PathwayPrint.vue";
import FloatingActions from "@/components/FloatingActions.vue";
import { buildPathwayModel } from "@/pathway/model/buildPathwayModel.js";
const config = inject("config");

/** Request for the care pathway (kept in memory only; never transmitted). */
const pathwayRequest = ref(null);
const printer = ref(null);

/**
 * Buttons in the floating widget on the right of the screen. Print and
 * regenerate appear once the care pathway is ready; back is always there
 * (e.g. to leave after a failed generation).
 */
/** Top of the floating buttons: just below the page title (px from the top of the window). */
const titleEl = ref(null);
const actionsTop = ref(null);
function placeActions() {
  if (!titleEl.value) return;
  actionsTop.value = Math.round(titleEl.value.getBoundingClientRect().bottom + window.scrollY + 8);
}
onMounted(() => {
  placeActions();
  window.addEventListener("resize", placeActions);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", placeActions);
  window.removeEventListener("scroll", onScroll);
});

const pageActions = computed(() => {
  const ready = generateSteps.value.download.complete;
  return [
    ...(ready && pathwayRequest.value
      ? [{ key: "print", label: "Print / save care pathway as PDF", icon: ["fas", "print"], onClick: () => printer.value.print() }]
      : []),
    ...(ready
      ? [{ key: "regenerate", label: "Regenerate care pathway", icon: ["fas", "rotate-right"], onClick: () => generate.start() }]
      : []),
    { key: "back", label: "Back to form", icon: ["fas", "arrow-left"], variant: "secondary", onClick: () => router.push("/form-audit-details") },
  ];
});
/**
 * Steps of the generation process.
 * @type {Object<string, Step>}
 */
const generateSteps = ref({
  /**
   * @typedef {Object} Step
   * @property {string} text - Description of the step.
   * @property {boolean} complete - Indicates if the step is complete.
   * @property {string} fail - Error message if the step fails.
   * @property {boolean} current - Indicates if the step is currently being executed.
   */
  transmit: {
    //Generate the payload
    text: "Transmitting data to DKA Calculator",
    complete: false,
    fail: "",
    current: false,
  },
  calculate: {
    //await the response from the server
    text: "Calculating protocol variables",
    complete: false,
    fail: "",
    current: false,
    skip: false,
  },
  audit: {
    //is completed at the same time as the calculate step
    text: "Logging audit data",
    complete: false,
    fail: "",
    current: false,
  },
  build: {
    //build the care pathway pages in the browser
    text: "Generating individualised care pathway",
    complete: false,
    fail: "",
    current: false,
    skip: false,
  },
  download: {
    //show the care pathway on the page (printed with the Print button)
    text: "Displaying care pathway",
    complete: false,
    fail: "",
    current: false,
    skip: false,
  },
});

/**
 * When generation finishes the button labels slide out, so the user sees
 * what the buttons do, then slide back in once the page is scrolled.
 */
const labelsOut = ref(false);
let scrollStart = 0;
function onScroll() {
  if (Math.abs(window.scrollY - scrollStart) < 20) return; // ignore tiny movements
  labelsOut.value = false;
  window.removeEventListener("scroll", onScroll);
}
watch(
  () => generateSteps.value.download.complete,
  (done) => {
    window.removeEventListener("scroll", onScroll);
    labelsOut.value = done;
    if (!done) return;
    // Start listening once the pathway has been laid out, so the page settling is not taken as a scroll.
    setTimeout(() => {
      if (!labelsOut.value) return;
      scrollStart = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 500);
  },
);

const generate = {
  /**
   * Performs the generation process by executing each step in sequence.
   * Handles errors and updates the status of each step.
   */
  start: async function () {
    for (let step in generateSteps.value) {
      generateSteps.value[step].fail = "";
      generateSteps.value[step].complete = false;
      generateSteps.value[step].current = false;
    }

    // Generate payload to send to server
    let payload = {};
    if (
      !(await generate.executeStep("transmit", generate.buildPayload, payload))
    )
      return;

    // Send the payload to server and receive calculations and auditID
    try {
      generateSteps.value.calculate.current = true;
      const res = await api("calculate", payload);
      data.value.auditID = res.auditID;
      data.value.calculations = res.calculations;
    } catch (error) {
      console.log(error);
      generateSteps.value.calculate.fail = error;
      generateSteps.value.calculate.current = false;
      return;
    }
    if (!(await generate.executeStep("calculate"))) return;
    generateSteps.value.audit.complete = true;

    if (data.value.retrospectiveEpisode) {
      generateSteps.value.build.skip = true;
      generateSteps.value.download.skip = true;
      generateSteps.value.calculate.complete = false;
      generateSteps.value.calculate.skip = true;
      return true;
    }

    // Build the care pathway and open the print dialogue
    if (!(await generate.executeStep("build", generate.buildPathway))) return;
    return true;
  },

  /**
   * Builds the care pathway in the browser and shows it on the page. The
   * clinician prints it (or saves it as PDF) with the Print button. Nothing
   * is sent to the server here: the calculations have already been returned.
   */
  buildPathway: async function () {
    pathwayRequest.value = null; // discard any previous document
    await nextTick();
    const req = JSON.parse(JSON.stringify(generate.buildPathwayRequest()));
    buildPathwayModel(req); // validate first so failures show against this step
    pathwayRequest.value = req;
    await nextTick();
    generateSteps.value.build.complete = true;
    generateSteps.value.build.current = false;
    generateSteps.value.download.current = true;
    await nextTick(); // the pathway is now rendered below the steps
    generateSteps.value.download.complete = true;
    generateSteps.value.download.current = false;
  },

  /**
   * Executes a step in the generation process.
   * @param {string} step - The step name.
   * @param {Function} [action] - The action to execute.
   * @param {...any} [params] - Parameters for the action.
   * @returns {boolean} - Returns true if the step is successful, false otherwise.
   */
  executeStep: async function (step, action, ...params) {
    generateSteps.value[step].current = true;
    try {
      if (action) {
        await action(...params);
      }
      generateSteps.value[step].complete = true;
    } catch (error) {
      generateSteps.value[step].fail = [{ msg: error.toString() }];
      console.error(error);
      return false;
    } finally {
      generateSteps.value[step].current = false;
    }
    return true;
  },

  /**
   * Builds the payload to send to the server.
   * @returns {Object} Payload containing input values.
   */
  buildPayload: async function (payload) {
    for (let input in data.value.inputs) {
      payload[input] = data.value.inputs[input].val;
    }

    payload.retrospectiveEpisode = data.value.retrospectiveEpisode;

    payload.protocolStartDatetime = new Date(payload.protocolStartDatetime);
    payload.pH = parseFloat(payload.pH);
    payload.glucose = payload.glucose ? parseFloat(payload.glucose) : undefined;
    payload.bicarbonate = payload.bicarbonate
      ? parseFloat(payload.bicarbonate)
      : undefined;
    payload.ketones = payload.ketones ? parseFloat(payload.ketones) : undefined;
    payload.weight = parseFloat(payload.weight);
    payload.shockPresent = payload.shockPresent == "true";
    payload.preExistingDiabetes = payload.preExistingDiabetes == "true";

    if (data.value.inputs.patientNHS.val && data.value.inputs.patientDOB.val) {
      payload.patientHash = await createPatientHash(
        data.value.inputs.patientNHS.val,
        data.value.inputs.patientDOB.val
      );
    }
    if (!payload.patientPostcode) delete payload.patientPostcode;

    // Remove patient-identifiable fields from the payload before it is
    // transmitted to the server. These fields are used only to build the
    // care pathway in the browser and must not leave the device. The NHS number and date of
    // birth are used above solely to derive the pseudonymous patient hash and
    // are then deleted here. patientPostcode is already conditionally removed
    // above. "other" is a free-text field not needed server-side.
    const excludedFields = [
      "patientName",
      "patientHospNum",
      "patientNHS",
      "patientDOB",
      "other",
    ];
    for (const field of excludedFields) {
      delete payload[field];
    }

    payload.patientAge = data.value.inputs.patientDOB.patientAge.val;
    payload.appVersion = {
      client: config.value.client.version,
      icp: config.value.icp.version,
    };
    payload.clientDatetime = new Date();
    payload.clientUseragent = navigator.userAgent;

    return payload;
  },

  /**
   * The request the care pathway is built from (model/buildPathwayModel.js):
   * the inputs (including patient demographics, which stay in the browser),
   * the calculations returned by the API, the audit ID and the config.
   * @returns {Object}
   */
  buildPathwayRequest: function () {
    const inputs = data.value.inputs;
    return {
      patientName: inputs.patientName.val,
      patientDOB: inputs.patientDOB.val,
      patientNHS: inputs.patientNHS.val,
      patientPostcode: inputs.patientPostcode.val,
      patientStart: inputs.protocolStartDatetime.val,
      region: inputs.region.val,
      centre: inputs.centre.val,
      ethnicGroup: inputs.ethnicGroup.val,
      ethnicSubgroup: inputs.ethnicSubgroup.val,
      patientHospNum: inputs.patientHospNum.val,
      weight: inputs.weight.val,
      pH: inputs.pH.val,
      bicarbonate: inputs.bicarbonate.val,
      glucose: inputs.glucose.val,
      ketones: inputs.ketones.val,
      shockPresent: inputs.shockPresent.val,
      preExistingDiabetes: inputs.preExistingDiabetes.val,
      insulinDeliveryMethod: inputs.insulinDeliveryMethod.val,
      preventableFactors: inputs.preventableFactors.val,
      patientSex: inputs.patientSex.val,
      protocolStartDatetime: inputs.protocolStartDatetime.val,
      calculations: data.value.calculations,
      auditID: data.value.auditID,
      config: config.value,
    };
  },

};

/**
 * Calculations listed under "Show working" (2026 calculation set; see
 * docs/2026-guideline-implementation.md). `path` locates the item in
 * data.calculations; `output` formats its value.
 */
const fixedUnit = (dp, unit) => (c) => `${c.val.toFixed(dp)}${unit}`;
const workingItems = [
  { title: "Weight used for calculations", path: "weight", output: (c) => `${c.used.toFixed(2)}kg` },
  { title: "Severity", path: "severity", output: (c) => c.val },
  { title: "Shock bolus volume", path: "shockBolusVolume", output: fixedUnit(0, "mL") },
  { title: "Initial fluids volume", path: "initialFluidsVolume", output: fixedUnit(0, "mL") },
  { title: "Deficit percentage", path: "deficit.percentage", output: (c) => `${c.val}%` },
  { title: "Deficit volume", path: "deficit.volume", output: fixedUnit(0, "mL") },
  { title: "Deficit volume less initial fluids", path: "deficit.volumeLessInitialFluids", output: fixedUnit(0, "mL") },
  { title: "Deficit replacement rate", path: "deficit.rate", output: fixedUnit(1, "mL/hour") },
  { title: "Daily maintenance volume", path: "maintenance.volume", output: fixedUnit(0, "mL") },
  { title: "Maintenance rate", path: "maintenance.rate", output: fixedUnit(1, "mL/hour") },
  { title: "Starting fluid rate", path: "startingFluidRate", output: fixedUnit(1, "mL/hour") },
  {
    title: "Insulin rate",
    path: "insulinRate",
    output: fixedUnit(2, " Units/hour"),
    note: "Insulin should NOT be started immediately. Wait 1-2 hours after starting IV fluid therapy.",
  },
  { title: "Glucose bolus volume", path: "glucoseBolusVolume", output: fixedUnit(0, "mL") },
  { title: "HHS bolus volume", path: "hhsBolusVolume", output: fixedUnit(0, "mL") },
  { title: "Hypertonic saline volume", path: "hypertonicSalineVolume", output: fixedUnit(0, "mL") },
  { title: "Mannitol dose", path: "mannitolDose", output: (c) => `${c.min.toFixed(1)}-${c.max.toFixed(1)}g` },
  {
    title: "Fluid rate after cerebral oedema treatment",
    path: "cerebralOedemaFluidRate",
    output: fixedUnit(1, "mL/hour"),
  },
];
const calcAt = (path) => path.split(".").reduce((o, k) => o?.[k], data.value.calculations);

// Reactive variable to control button text
let showWorkingBtnText = ref("Show working");

useFormGuard(
  [
    { formIndex: 1, redirect: "/form-disclaimer" },
    { formIndex: 3, redirect: "/form-patient-details" },
    { formIndex: 4, redirect: "/form-clinical-details" },
    { formIndex: 5, redirect: "/form-audit-details" },
  ],
  () => {
    window.scrollTo(0, 0);
    generate.start();

    // Handle show/hide working button text
    if (!data.value.retrospectiveEpisode) {
      let showWorkingCollapse = document.getElementById("showWorking");
      showWorkingCollapse.addEventListener(
        "hidden.bs.collapse",
        () => (showWorkingBtnText.value = "Show working")
      );
      showWorkingCollapse.addEventListener(
        "shown.bs.collapse",
        () => (showWorkingBtnText.value = "Hide working")
      );
    }
  }
);
</script>

<template>
  <div class="container my-4 needs-validation">
    <h2 ref="titleEl" class="display-3">Generating care pathway</h2>
    <h3
      class="retrospective-indicator text-danger mx-1"
      v-if="data.retrospectiveEpisode"
    >
      Adding retrospective episode
    </h3>
    <div v-for="(step, index) in generateSteps" class="mb-3">
      <span
        class="step-text"
        :class="[
          step.complete || step.fail || step.current ? '' : 'text-black-50',
          step.skip ? 'strikethrough' : '',
        ]"
        >{{ step.text }}&nbsp;&nbsp;</span
      >
      <span
        class="spinner-border spinner-border-sm align-middle"
        v-if="step.current"
      ></span>
      <span v-if="step.complete"
        ><font-awesome-icon :icon="['fas', 'check']" style="color: green"
      /></span>
      <span v-if="step.fail"
        ><font-awesome-icon :icon="['fas', 'xmark']" style="color: red"
      /></span>
      <span v-if="index == 'calculate' && !data.retrospectiveEpisode">
        <!--show working-->
        <button
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#showWorking"
          class="btn btn-sm btn-primary mx-2"
          :disabled="!step.complete"
        >
          {{ showWorkingBtnText }}
        </button>

        <div class="collapse my-2" id="showWorking">
          <div v-if="step.complete">
            <template v-for="item in workingItems" :key="item.path">
              <div v-if="calcAt(item.path)" class="card mb-4">
                <div class="card-header">{{ item.title }}</div>
                <div class="card-body">
                  <div v-if="calcAt(item.path).formula" class="mb-2">
                    <div class="card p-2">
                      <span class="text-muted m-0">Formula</span>
                      <span v-html="calcAt(item.path).formula"></span>
                    </div>
                  </div>
                  <div v-if="calcAt(item.path).limit" class="mb-2">
                    <div class="card p-2">
                      <span class="text-muted m-0">Limit</span>
                      <span v-html="calcAt(item.path).limit"></span>
                    </div>
                  </div>
                  <div v-if="calcAt(item.path).working" class="mb-2">
                    <div class="card p-2">
                      <span class="text-muted m-0">Working</span>
                      <span v-html="calcAt(item.path).working"></span>
                    </div>
                  </div>
                  <div class="mb-2">
                    <div class="card p-2">
                      <span class="text-muted m-0">Output</span>
                      {{ item.output(calcAt(item.path)) }}
                    </div>
                  </div>
                  <div v-if="item.note" class="mb-2">
                    <div class="card border-warning p-2">Note: {{ item.note }}</div>
                  </div>
                </div>
              </div>
            </template>
            <div class="card border-warning mb-3">
              <div class="card-body">
                <p class="card-text">
                  Note: Refer to the BSPED Paediatric DKA care pathway for how
                  to use these calculated values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </span>
      <div v-if="step.fail">
        <span class="text-danger ms-2" v-for="error in step.fail">
          {{ error.msg }}<br /> </span
        ><br />
        <!--retry-->
        <button
          type="button"
          @click="generate.start"
          class="btn btn-primary mb-4"
        >
          Retry
        </button>
      </div>
    </div>
    <div v-if="generateSteps.download.complete">
      <p v-if="pathwayRequest" class="mx-1">
        Check the care pathway below, then print it or save it as a PDF using
        the buttons on the right of the screen.
      </p>
    </div>
    <div v-if="data.retrospectiveEpisode">
      <!--retrospective audit-->
      <p>
        Now the DKA episode has been created you can move on to providing
        retrospective audit data. Please make a note of the audit ID for this
        episode.
      </p>
      <p class="display-6">Audit ID: {{ data.auditID }}</p>
      <button
        type="button"
        @click="router.push('/form-retrospective-start')"
        class="btn btn-primary mb-2"
      >
        Provide retrospective audit data
      </button>
    </div>
  </div>
  <!--print / regenerate / back: fixed to the right, so they stay in reach while scrolling the pathway-->
  <FloatingActions
    :actions="pageActions"
    :top="actionsTop"
    :expanded="labelsOut"
    label="Care pathway actions"
  />
  <!--the generated care pathway, shown for checking before printing-->
  <PathwayPrint
    v-if="pathwayRequest"
    ref="printer"
    :request="pathwayRequest"
    on-screen
  />
</template>

<style scoped>
.container {
  max-width: 750px;
}
.btn-outline-secondary {
  width: 150px;
}
.step-text {
  font-size: larger;
}
.retrospective-indicator {
  font-size: 1.5rem;
  font-weight: lighter;
}
.strikethrough {
  text-decoration: line-through;
}
</style>
