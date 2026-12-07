<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <h4>What stays on your device</h4>
  <p>
    The patient's name, date of birth, NHS or hospital number and postcode are
    used only on your device, to fill in the care pathway. They are not sent
    to or stored by the DKA Calculator. The care pathway is built and printed
    in your browser.
  </p>

  <h4>What is sent and stored</h4>
  <ul>
    <li>
      The clinical values, the results of the calculations, the audit details
      (region, centre, ethnic group, preventable factors) and the episode type.
    </li>
    <li>
      The patient's age, worked out from the date of birth.
    </li>
    <li>
      An anonymous patient identifier made from the NHS number and date of
      birth by one-way (cryptographic) hashing. It lets episodes for the same
      patient be linked for the audit; the NHS number and date of birth cannot
      be worked out from it.
    </li>
    <li>
      A deprivation (IMD) decile looked up from the postcode. The postcode
      itself is not stored.
    </li>
    <li>
      Technical details: the audit ID, software versions, the time the care
      pathway was generated, your browser type and your device's IP address.
    </li>
  </ul>
  <p>
    The clinical team at the treating centre can request the stored data to
    support local audit. The
    <RouterLink to="/privacy-policy">privacy policy</RouterLink> describes each
    item in full.
  </p>

  <h4>Using the calculator safely</h4>
  <ul>
    <li>
      Check the patient details and every calculated value on the care pathway
      before using it.
    </li>
    <li>
      Use the live site,
      <a href="https://dka-calculator.co.uk">dka-calculator.co.uk</a>, for
      real patients, never a development or test version.
    </li>
    <li>
      Keep the printed care pathway with the patient's notes: it contains
      patient-identifiable information.
    </li>
    <li>
      If the calculator is unavailable or you are unsure of a result, follow
      the full guideline and seek senior advice.
    </li>
  </ul>

  <h4>Reporting problems</h4>
  <div class="alert alert-warning">
    Please report any issue with the calculator or the care pathway, including
    errors, suspected incorrect calculations, and anything that has caused or
    could cause harm to a patient, to
    <a :href="'mailto:' + config.author.email">{{ config.author.email }}</a>.
    Do not include patient-identifiable details.
  </div>
</template>
