<script setup>
/*
 * Start.vue
 * Landing page shown when the app first loads (route: /).
 * Displays a brief description of the tool, links to the BSPED guidelines, and
 * navigation buttons to begin a new episode or to access the retrospective
 * audit entry flow. A development-mode warning card is shown at the top when
 * either the client or API is in development mode.
 */
import { inject, ref, onMounted } from "vue";
import router from "../router";
import { fillTestPatient } from "../assets/devAutofill.js";
const config = inject("config");

// Development only: auto-fill every form with the fictitious "Joe Bloggs"
// test patient, then open the last form so it can be reviewed and generated.
const autofillErrors = ref([]);
const autofill = (overrides = {}) => {
  autofillErrors.value = fillTestPatient(overrides);
  if (autofillErrors.value.length) {
    console.error("Test patient auto-fill failed validation:", autofillErrors.value);
    return;
  }
  router.push("/form-audit-details");
};
// /?autofill=1 does the same on load (development only) — handy as a bookmark.
// Optional synthetic test case, e.g.
//   /?autofill=1&age=14.7&sex=female&weight=95&pH=7.15&shock=true
// (also bicarb=…). See devAutofill.js.
onMounted(async () => {
  await router.isReady(); // a push during the initial navigation would be cancelled
  const q = router.currentRoute.value.query;
  if (!config.value.client.underDevelopment || q.autofill !== "1") return;
  const num = (v) => (v === undefined ? undefined : Number(v));
  autofill({
    age: num(q.age),
    sex: q.sex,
    weight: num(q.weight),
    pH: num(q.pH),
    bicarbonate: num(q.bicarb),
    shock: q.shock === "true",
  });
});
</script>

<template>
  <div class="container my-4 needs-validation">
    <div
      class="card border-danger mb-3"
      v-if="config.client.underDevelopment || config.api.underDevelopment"
    >
      <div class="card-body">
        <h5 class="card-title">Development version</h5>
        <p class="card-text">
          This development version is for demonstration/testing forthcoming
          updates.
          <br />Do NOT use for real clinical cases. Use
          <a href="https://dka-calculator.co.uk">dka-calculator.co.uk</a> for
          real patients.
        </p>
        <template v-if="config.client.underDevelopment">
          <button type="button" class="btn btn-outline-danger btn-sm" @click="autofill()">
            Auto-fill test patient (Joe Bloggs)
          </button>
          <small class="text-muted ms-2">
            Fills every form with fictitious data (test episode) and opens the
            final form.
          </small>
          <ul v-if="autofillErrors.length" class="text-danger small mt-2 mb-0">
            <li v-for="e in autofillErrors" :key="e">{{ e }}</li>
          </ul>
        </template>
      </div>
    </div>

    <h2 class="display-3">Welcome</h2>
    <p class="mx-1">
      The BSPED Paediatric DKA Calculator allows clinicians to generate an
      individualised care pathway for managing paediatric diabetic ketoacidosis
      based on the
      <a :href="config.organisations.bsped.dkaGuidelines" target="_blank"
        >BSPED 2026 Guidelines</a
      >. Calculations in the care pathway are pre-filled based on the values
      you provide for your patient.
    </p>
    <p class="mx-1">
      <font-awesome-icon :icon="['fas', 'book-open']" class="me-1" />
      New to the calculator, or need a reminder? Read the
      <router-link to="/user-guide">user guide</router-link> on generating a
      care pathway and providing audit data.
    </p>
    <p class="mx-1">
      If you encounter problems using this tool, a backup version of the care
      pathway (without pre-filled calculations) can be downloaded
      <a href="/DKA-ICP-v2.0.pdf" target="_blank">here</a>. The one-page
      overview algorithm can be viewed
      <router-link to="/overview-algorithm">here</router-link>.
    </p>
    <div class="card border-warning mb-3">
      <div class="card-body">
        <h5 class="card-title">What's new in the 2026 update?</h5>
        <p class="card-text">
          The calculator and care pathway now follow the BSPED 2026 DKA
          guideline.
          <a href="#" data-bs-toggle="collapse" data-bs-target="#changes"
            >Read more about these changes...</a
          >
        </p>
        <div class="collapse my-2" id="changes">
          <p class="mb-1">Changes to the guidance:</p>
          <ul>
            <li>
              Weight: the actual weight is used, up to a maximum of +3SD above
              the mean weight for age (replacing the 75kg or 97th centile
              limit). This applies to all weight-based calculations, and the
              calculator applies it automatically.
            </li>
            <li>
              Resuscitation boluses for shocked patients are limited to 500mL
              each. The "slow bolus" for patients who are not shocked is now
              called "initial fluids" and is limited to 1000mL.
            </li>
            <li>
              Fluids: any isotonic crystalloid may be used, with balanced
              crystalloids preferred where available.
            </li>
            <li>
              Diagnosis of shock: tachycardia and prolonged peripheral capillary
              refill are common in DKA without shock; more reliable signs are
              listed in the care pathway.
            </li>
            <li>
              Insulin starts at 0.05 Units/kg/hour in all cases; 0.1
              Units/kg/hour is reserved for ketosis that fails to resolve.
              Insulin and IV fluids should run through the same cannula.
            </li>
            <li>
              Long-acting insulin is continued in children already taking it,
              and started no later than the first evening in new diagnoses.
            </li>
            <li>
              Enteral potassium is started if potassium is below 4.0mmol/L.
            </li>
            <li>
              Severe hypophosphataemia (below 0.3mmol/L) is treated even
              without symptoms. Phosphate, calcium and magnesium are checked
              every 12 hours if treatment continues beyond 12 hours.
            </li>
            <li>
              Half-hourly neurological observations, where needed, continue for
              the first 12 hours (or up to 24 hours if concerns persist).
            </li>
            <li>
              Corrected sodium is kept as a tool for interpreting fluid and
              sodium physiology but no longer drives management.
            </li>
            <li>
              Cerebral oedema: hypertonic saline (3mL/kg) is the preferred
              treatment, with mannitol as an alternative, and neuroprotective
              measures are added.
            </li>
            <li>
              Hypoglycaemia: the glucose bolus is increased to 3mL/kg of 10%
              glucose.
            </li>
            <li>
              Switching to subcutaneous insulin and the advice on preventing
              thrombosis have been clarified.
            </li>
          </ul>
          <p class="mb-1">Changes to the calculator and care pathway:</p>
          <ul>
            <li>
              The care pathway (version 2.0) has been redesigned and is printed,
              or saved as a PDF, directly from your browser.
            </li>
            <li>
              It now pre-fills the hypertonic saline volume and mannitol dose
              for cerebral oedema, and shows the weight used when the +3SD
              limit applies.
            </li>
            <li>
              The insulin starting rate is no longer asked for, as it is the
              same for all patients.
            </li>
            <li>
              There is no longer a weight limit to override. If the weight is
              more than 2 standard deviations below or above the mean for age,
              you are asked to double check it, and can continue with it if it
              is correct.
            </li>
            <li>
              The overview algorithm (version 3) can be viewed from this page.
            </li>
          </ul>
          You can
          <a :href="config.client.repo.changelog" target="_blank"
            >read the full changelog here</a
          >.
        </div>
      </div>
    </div>
    <p class="nx-1">
      We're always trying to improve the DKA Calculator. If you have suggestions
      or queries, please contact
      <a :href="'mailto:' + config.author.email">{{ config.author.email }}</a
      >.
    </p>
    <div class="d-grid gap-2 mb-4">
      <button
        type="button"
        @click="$router.push('/form-disclaimer')"
        class="btn btn-lg btn-primary btn-block"
      >
        Start
      </button>
    </div>

    <div class="card border-info mb-3">
      <div class="card-body">
        <div class="d-flex align-items-center">
          <p class="flex-grow-1 m-0">Provide audit data for a DKA episode</p>
          <button
            type="button"
            class="btn btn-secondary my-2"
            @click="$router.push('/form-retrospective-start')"
          >
            Update
          </button>
        </div>
      </div>
    </div>

    <div class="card border-info mb-3">
      <div class="card-body">
        <div class="d-flex align-items-center">
          <p class="flex-grow-1 m-0">
            Calculate the corrected sodium and effective osmolality using a
            measured sodium and glucose for your patient
          </p>
          <button
            type="button"
            class="btn btn-secondary my-2"
            @click="$router.push('/sodium-osmo')"
          >
            Calculate
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 750px;
}
.btn-secondary {
  min-width: 100px;
  height: 40px;
}
.btn-lg {
  font-size: 30px;
}
</style>
