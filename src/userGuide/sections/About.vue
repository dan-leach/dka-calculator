<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <p>
    The BSPED Paediatric DKA Calculator produces an individualised integrated
    care pathway (ICP) for managing diabetic ketoacidosis (DKA) in children and
    young people. It implements the
    <a :href="config.organisations.bsped.dkaGuidelines" target="_blank"
      >BSPED guideline for the management of children and young people under
      the age of 18 years with DKA (2026)</a
    >.
  </p>

  <h4>What it does</h4>
  <ul>
    <li>
      Calculates the weight-based fluid and drug values in the guideline from
      the details you enter: DKA severity, fluid deficit, maintenance and
      starting fluid rates, bolus and initial fluid volumes, insulin rate,
      glucose and HHS bolus volumes, hypertonic saline volume, mannitol dose
      and the restricted fluid rate after cerebral oedema treatment.
    </li>
    <li>
      Builds the care pathway with those values and the patient's details
      already filled in, ready to check, print and file in the patient's notes.
    </li>
    <li>
      Records anonymised data for the national DKA audit, and lets you add
      audit data later (see <RouterLink to="/user-guide/audit-data">Providing
      audit data</RouterLink>).
    </li>
  </ul>

  <h4>Who should use it</h4>
  <p>
    Healthcare professionals managing children and young people with DKA, or
    working under the supervision of clinicians experienced in paediatric DKA.
    It is not intended for use by patients or the public.
  </p>
  <p>
    The guideline applies to children and young people under 18. Young people
    aged 16 to 18 who are managed by adult teams may be managed with local
    adult guidelines instead, as the guideline describes.
  </p>

  <div class="alert alert-warning">
    <strong>The calculator supports clinical decisions; it does not replace
    them.</strong> Decisions about patient care remain the treating clinician's
    responsibility. Check every calculated value and the patient's details on
    the care pathway before using it, and use clinical judgement for each
    patient. If you are not experienced in managing children with DKA, ask for
    senior help.
  </div>

  <h4>Parts of the calculator</h4>
  <ul>
    <li>
      <strong>Care pathway generator</strong>: the main forms, from
      <em>Start</em> on the start page.
    </li>
    <li>
      <strong>Retrospective audit</strong>: <em>Provide audit data for a DKA
      episode</em> on the start page, or the QR code on the care pathway.
    </li>
    <li>
      <strong>Corrected sodium and effective osmolality calculator</strong>:
      on the start page.
    </li>
    <li>
      <strong>Overview algorithm</strong> and <strong>blank care pathway</strong>
      (backup for manual completion): linked from the start page.
    </li>
  </ul>

  <h4>Versions and device information</h4>
  <p>
    The versions of the calculator (client), its calculation service (API) and
    the care pathway (ICP) are shown under <em>View device label</em> at the
    bottom of every page, with links to their change logs. The care pathway
    also prints the versions used in the header of each page.
  </p>
  <p>
    The calculator is registered as a medical device in the UK (UKCA marked).
  </p>
  <div class="alert alert-danger" v-if="config.client.underDevelopment">
    You are using the <strong>development version</strong>. It is for testing
    forthcoming updates only: do not use it for real patients. Use
    <a href="https://dka-calculator.co.uk">dka-calculator.co.uk</a> instead.
  </div>
</template>
