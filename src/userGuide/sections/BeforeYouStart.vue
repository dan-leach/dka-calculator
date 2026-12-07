<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <p>
    Generating a care pathway takes a few minutes. Have the following ready
    before you start.
  </p>

  <h4>Information you will need</h4>
  <table class="table table-sm">
    <thead>
      <tr><th>Form</th><th>Information</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Patient details</td>
        <td>
          Full name, date of birth, sex, NHS number (or a hospital number if
          there is no NHS number) and home postcode (optional, but please
          provide it if you can).
        </td>
      </tr>
      <tr>
        <td>Clinical details</td>
        <td>
          Time the DKA protocol started; pH; bicarbonate, glucose and ketones if
          available; weight; whether the patient is clinically shocked; whether
          the patient was already known to have diabetes and, if so, whether
          they use pen injections or an insulin pump.
        </td>
      </tr>
      <tr>
        <td>Audit details</td>
        <td>
          Region and treating centre, the patient's ethnic group and subgroup,
          and whether any preventable factors contributed to the episode
          (<em>Not yet known</em> is an option).
        </td>
      </tr>
    </tbody>
  </table>

  <h4>Equipment</h4>
  <ul>
    <li>
      A computer, tablet or phone with an up-to-date web browser (Chrome,
      Edge, Firefox or Safari).
    </li>
    <li>
      A printer that prints A4, or the browser's <em>Save as PDF</em> option if
      your trust uses electronic notes.
    </li>
  </ul>

  <h4>Things to know</h4>
  <ul>
    <li>
      The details you enter are kept only in the open browser tab until you
      finish. <strong>Reloading or closing the page clears them</strong>, so
      generate and print the care pathway in one sitting.
    </li>
    <li>
      Patient-identifiable details (name, date of birth, NHS or hospital
      number, postcode) stay on your device. They are not sent to or stored by
      the DKA Calculator. See
      <RouterLink to="/user-guide/data-safety">Data, privacy and safety</RouterLink>.
    </li>
    <li>
      Choose <em>For testing or training purposes</em> when you are not
      treating a real patient, so the episode is flagged as a test and left
      out of audit reports.
    </li>
  </ul>

  <div class="alert alert-info">
    <strong>If the calculator is unavailable</strong>, do not delay treatment.
    Use the blank care pathway (linked from the start page) and complete the
    calculations by hand, following the full guideline. You can add the
    episode to the audit later (see
    <RouterLink to="/user-guide/retrospective-episode">Adding an episode
    retrospectively</RouterLink>).
  </div>
</template>
