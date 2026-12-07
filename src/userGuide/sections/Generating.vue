<script setup>
import { computed, inject } from "vue";
const config = inject("config");
const v = computed(() => config.value.validation);
const sev = computed(() => config.value.severity.mild);
/** "min to max" for a validation range, coping with a missing bound. */
const range = (r, unit = "") =>
  r.max != null ? `${r.min} to ${r.max}${unit}` : `at least ${r.min}${unit}`;
</script>

<template>
  <p>
    Select <strong>Start</strong> on the start page and work through the forms
    in order. Each form checks what you enter before you can continue; any
    problem is shown in red under the field. Select the
    <font-awesome-icon :icon="['fas', 'circle-info']" /> icon next to a field
    to see how that information is used. <strong>Back</strong> on each form
    returns to the previous one without losing what you have entered.
  </p>

  <h4>1. Legal disclaimer</h4>
  <p>
    Read the disclaimer, then select <strong>Agree and continue</strong>. You
    must accept it to use the calculator.
  </p>

  <h4>2. Protocol purpose</h4>
  <p>
    Choose <strong>For a real patient</strong>, or <strong>For testing or
    training purposes</strong> if you are not treating a real patient. Test
    episodes are flagged so they are left out of audit reports. Choosing an
    option takes you straight to the next form.
  </p>

  <h4>3. Patient details</h4>
  <table class="table table-sm">
    <thead><tr><th>Field</th><th>What to enter</th></tr></thead>
    <tbody>
      <tr>
        <td>Full name</td>
        <td>5 to 80 characters. Printed on the care pathway only.</td>
      </tr>
      <tr>
        <td>Date of birth</td>
        <td>
          Cannot be in the future. The patient's age is worked out from it and
          is used for the weight checks. The guideline covers children and
          young people under 18; the calculator accepts patients up to
          {{ v.patientAge.max.toFixed(0) }} years old so that it can be used
          for the occasional 18-year-old cared for on a paediatric ward.
        </td>
      </tr>
      <tr><td>Patient sex</td><td>Male or female. Used for the weight limits.</td></tr>
      <tr>
        <td>NHS number</td>
        <td>
          Exactly 10 digits. If the patient does not have one, switch on
          <em>I don't have an NHS number for my patient</em> and enter a
          hospital number (4 to 20 characters) instead. Please use the NHS
          number where possible: it lets audit data from different episodes
          for the same patient be linked anonymously.
        </td>
      </tr>
      <tr>
        <td>Postcode</td>
        <td>
          A valid UK postcode. If you do not have it, switch on <em>I don't
          have a postcode for my patient</em>. The postcode is only used to look
          up a deprivation (IMD) decile for the audit.
        </td>
      </tr>
    </tbody>
  </table>

  <h4>4. Clinical details</h4>
  <table class="table table-sm">
    <thead><tr><th>Field</th><th>What to enter</th></tr></thead>
    <tbody>
      <tr>
        <td>Protocol start date/time</td>
        <td>
          When DKA treatment started. It is set to the current time when the
          form opens; change it if treatment started earlier. It must be
          within the past {{ v.protocolStartDatetime.withinPastHours }} hours
          and no more than {{ v.protocolStartDatetime.withinFutureHours }}
          hour(s) ahead. It sets the review times on the serial data sheet.
        </td>
      </tr>
      <tr>
        <td>pH</td>
        <td>
          {{ range(v.pH) }}. To meet the diagnostic criteria for DKA, pH must
          be below {{ sev.pHRange.upper }}, or bicarbonate must be below
          {{ sev.bicarbonateBelow }} mmol/L. Used with bicarbonate to grade
          severity.
        </td>
      </tr>
      <tr>
        <td>Bicarbonate <small>(optional)</small></td>
        <td>
          {{ range(v.bicarbonate, " mmol/L") }}. If pH and bicarbonate give
          different severities, the more severe is used.
        </td>
      </tr>
      <tr>
        <td>Glucose <small>(optional)</small></td>
        <td>{{ range(v.glucose, " mmol/L") }}. Printed on the care pathway.</td>
      </tr>
      <tr>
        <td>Ketones <small>(optional)</small></td>
        <td>
          Blood ketones, {{ range(v.ketones, " mmol/L") }}. Printed on the care
          pathway.
        </td>
      </tr>
      <tr>
        <td>Weight</td>
        <td>
          In kg, {{ range(v.weight, " kg") }}. Use the actual measured weight
          where possible. See
          <RouterLink to="/user-guide/weight">Weight and weight
          limits</RouterLink> for the +3SD limit and the low-weight check.
        </td>
      </tr>
      <tr>
        <td>Is the patient clinically shocked?</td>
        <td>
          Assess shock as described in the guideline and on flow chart 2 of
          the care pathway. This decides whether the care pathway shows shock
          boluses or initial fluids, and whether those fluids are subtracted
          from the deficit (initial fluids are; shock boluses are not).
        </td>
      </tr>
      <tr>
        <td>Pre-existing diabetes</td>
        <td>
          Whether the patient was known to have diabetes before this episode.
          If yes, also choose the insulin delivery method: pen injections or
          pump. This sets the insulin management shown on flow chart 5 and the
          preventable factors you can choose.
        </td>
      </tr>
    </tbody>
  </table>
  <p>
    Severity is not entered: the calculator grades it from pH and bicarbonate.
    The insulin rate is not entered either: the guideline sets a starting
    rate of 0.05 Units/kg/hour for all patients.
  </p>
  <p>
    If you entered a weight more than 2 standard deviations below the mean for
    age and chose to override the limit, a confirmation page opens next. Check
    the weight, then confirm or go back.
  </p>

  <h4>5. Audit details</h4>
  <table class="table table-sm">
    <thead><tr><th>Field</th><th>What to enter</th></tr></thead>
    <tbody>
      <tr>
        <td>Region and treating centre</td>
        <td>
          Choose the region, then the hospital. If your hospital is missing or
          wrongly named, choose <em>Other</em> and use the <em>Let us know</em>
          link under the list to tell us.
        </td>
      </tr>
      <tr>
        <td>Ethnic group and subgroup</td>
        <td>From the Office for National Statistics categories.</td>
      </tr>
      <tr>
        <td>Preventable factors</td>
        <td>
          Were there any preventable factors which may have contributed to this
          episode? Choose <em>Yes</em>, <em>No</em> or <em>Not yet known</em>.
          If <em>Yes</em>, choose a category and then <strong>all</strong>
          factors that apply: you do not need to be certain that a factor
          caused the episode; select it if addressing it might possibly have
          avoided the episode. The categories offered depend on whether the
          patient had pre-existing diabetes. Choose <em>Not yet known</em> if
          you cannot answer yet; you can add this later (see
          <RouterLink to="/user-guide/audit-data">Providing audit
          data</RouterLink>).
        </td>
      </tr>
    </tbody>
  </table>
  <p>Then select <strong>Generate protocol</strong>.</p>

  <h4>6. Generating</h4>
  <p>The page shows each step as it completes:</p>
  <ol>
    <li><em>Transmitting data to DKA Calculator</em>: the anonymised details are sent.</li>
    <li><em>Calculating protocol variables</em>: the calculations are done.</li>
    <li><em>Logging audit data</em>: the episode is recorded and given an audit ID.</li>
    <li><em>Generating individualised care pathway</em>: the care pathway is built in your browser.</li>
    <li><em>Displaying care pathway</em>: the care pathway appears below the steps.</li>
  </ol>
  <p>
    If a step fails, the error is shown with a <strong>Retry</strong> button
    (see <RouterLink to="/user-guide/troubleshooting">Problems and error
    messages</RouterLink>). Next, check and print the care pathway: see
    <RouterLink to="/user-guide/checking-printing">Checking and printing the
    care pathway</RouterLink>.
  </p>
</template>
