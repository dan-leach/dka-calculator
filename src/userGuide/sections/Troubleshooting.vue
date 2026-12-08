<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <div class="alert alert-info">
    Never delay treatment because of a problem with the calculator. Use the
    blank care pathway (linked from the start page) and the full guideline, and
    add the episode to the audit afterwards.
  </div>

  <h4>Messages on the forms</h4>
  <table class="table table-sm">
    <thead><tr><th>Message</th><th>What to do</th></tr></thead>
    <tbody>
      <tr>
        <td>"To meet the diagnostic criteria for DKA, pH must be below … or bicarbonate must be below …"</td>
        <td>
          Check the pH and bicarbonate. If they are correct, the patient does
          not meet the biochemical criteria for DKA: see flow chart 1 of the
          care pathway and the guideline (for example, new diabetes without
          DKA, or hyperosmolar hyperglycaemic state).
        </td>
      </tr>
      <tr>
        <td>"Protocol start must be within the past … hours of the current date/time"</td>
        <td>
          Care pathways can only be generated for episodes that started
          recently. For an older episode, add it to the audit retrospectively.
        </td>
      </tr>
      <tr>
        <td>"This weight is more than 2 standard deviations below (or above) the mean for age …"</td>
        <td>
          Advice, not an error. Double check the weight and the date of birth;
          if the weight is correct, continue with it. See
          <RouterLink to="/user-guide/weight">Weight and weight limits</RouterLink>.
        </td>
      </tr>
      <tr>
        <td>"Patient age cannot be greater than … years"</td>
        <td>Check the date of birth.</td>
      </tr>
      <tr>
        <td>"… must be provided" or a value outside the allowed range</td>
        <td>
          Complete or correct the field. The allowed ranges are listed in
          <RouterLink to="/user-guide/generating">Generating a care
          pathway</RouterLink>.
        </td>
      </tr>
    </tbody>
  </table>

  <h4>Messages while generating</h4>
  <table class="table table-sm">
    <thead><tr><th>Message</th><th>What to do</th></tr></thead>
    <tbody>
      <tr>
        <td>"API error: The request timed out." or another "API error"</td>
        <td>
          The calculation service could not be reached. Check your internet
          connection and select <strong>Retry</strong>.
        </td>
      </tr>
      <tr>
        <td>"The care pathway needs the 2026 guideline calculations … The API needs updating."</td>
        <td>
          The calculation service is out of step with this version of the
          calculator. Use the blank care pathway and contact us.
        </td>
      </tr>
      <tr>
        <td>"Sorry, something went wrong..." when the site opens</td>
        <td>
          The calculator could not load its settings. Select
          <strong>Retry</strong>. If it keeps happening, use the blank care
          pathway and contact us with the error message shown.
        </td>
      </tr>
    </tbody>
  </table>

  <h4>Other problems</h4>
  <table class="table table-sm">
    <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
    <tbody>
      <tr>
        <td>The forms are empty again, or you are sent back to the first form</td>
        <td>
          The page was reloaded or reopened, which clears the details entered.
          Start again from the start page.
        </td>
      </tr>
      <tr>
        <td>The printout is too small, cut off or missing colours</td>
        <td>
          Print on A4 at 100% scale with background graphics turned on (see
          <RouterLink to="/user-guide/checking-printing">Checking and printing
          the care pathway</RouterLink>).
        </td>
      </tr>
      <tr>
        <td>Your hospital is not in the list of treating centres</td>
        <td>Choose <em>Other</em> and use the <em>Let us know</em> link under the list.</td>
      </tr>
      <tr>
        <td>Adding audit data: the patient has no NHS number</td>
        <td>
          Audit data can only be added when the NHS number is available, so
          that duplicate episodes can be identified. Without it, audit data
          cannot be added for that episode.
        </td>
      </tr>
      <tr>
        <td>
          Adding audit data: "Episode not found", "Patient details do not
          match" or "Audit data already submitted"
        </td>
        <td>
          See <RouterLink to="/user-guide/audit-data">Providing audit
          data</RouterLink>.
        </td>
      </tr>
    </tbody>
  </table>

  <p>
    For anything else, contact
    <a :href="'mailto:' + config.author.email">{{ config.author.email }}</a>.
    Do not include patient-identifiable details in emails.
  </p>
</template>
