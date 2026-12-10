<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <h4>Corrected sodium and effective osmolality calculator</h4>
  <p>
    From the start page, select <strong>Calculate</strong> next to <em>Calculate
    the corrected sodium and effective osmolality</em>. The care pathway's
    serial data sheet also has a QR code that opens it.
  </p>
  <ul>
    <li>
      Enter the measured sodium ({{ config.validation.sodium.min }} to
      {{ config.validation.sodium.max }} mmol/L) and glucose
      ({{ config.validation.glucose.min }} to
      {{ config.validation.glucose.max }} mmol/L).
    </li>
    <li>
      The corrected sodium (mmol/L) and effective osmolality (mOsm/kg) are
      shown with the formula and working.
    </li>
    <li>
      The sodium and glucose values and the results are stored anonymously for
      audit; no patient details are entered.
    </li>
  </ul>
  <p>
    In line with the 2026 guideline, use corrected sodium to help interpret
    fluid and sodium changes (including hypernatraemia) as part of the overall
    assessment of response to treatment. It is not a robust indicator of
    cerebral oedema risk, nor a trigger for urgent intervention.
  </p>

  <h4>Overview algorithm</h4>
  <p>
    A one-page summary of DKA management, linked from the start page, with a
    button to print it or save it as a PDF. It is a summary only: use the care
    pathway to manage the patient.
  </p>

  <h4>Blank care pathway</h4>
  <p>
    A printable care pathway without pre-filled details or calculations,
    linked from the start page, for use if the calculator is unavailable. All
    calculations must then be done by hand following the guideline (the +3SD
    weight tables are in the full guideline and on the
    <RouterLink to="/plus3SDtables">+3SD weight tables</RouterLink> page). Add the episode to the audit
    afterwards (see <RouterLink to="/user-guide/retrospective-episode">Adding
    an episode retrospectively</RouterLink>).
  </p>
</template>
