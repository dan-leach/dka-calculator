<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <p>
    If a DKA episode was managed without generating a care pathway on the
    calculator (for example with the blank care pathway because the calculator
    was unavailable), add it to the audit retrospectively. This records the
    episode for the audit only: <strong>no care pathway is generated</strong>
    and no calculations are done.
  </p>

  <h4>Steps</h4>
  <ol>
    <li>
      On the start page select <strong>Provide audit data for a DKA
      episode</strong>, and answer <strong>No</strong> to <em>Do you have an
      audit ID?</em> Confirm <em>Create retrospective episode?</em> with
      <strong>Yes</strong>. (Scanning the QR code on flow chart 8 of a
      <em>blank</em> care pathway takes you straight to this question.)
    </li>
    <li>
      Complete the same forms as for a new care pathway: disclaimer, protocol
      purpose, patient details, clinical details and audit details (see
      <RouterLink to="/user-guide/generating">Generating a care
      pathway</RouterLink>). Each form shows <em>Adding retrospective
      episode</em> in red. Enter the values recorded at the start of
      treatment.
    </li>
    <li>
      The protocol start date/time can be any time in the past (it must not be
      more than
      {{ config.validation.protocolStartDatetime.withinFutureHours }} hour(s)
      ahead). Enter it carefully: it is used to confirm the episode if you
      later add an NHS number.
    </li>
    <li>
      Select <strong>Generate protocol</strong>. The episode is recorded and
      an <strong>audit ID</strong> is shown. Make a note of it.
    </li>
    <li>
      Select <strong>Provide retrospective audit data</strong>. The audit ID is
      filled in for you: enter the date of birth and NHS number and continue
      as described in <RouterLink to="/user-guide/audit-data">Providing audit
      data</RouterLink>.
    </li>
  </ol>

  <div class="alert alert-info">
    Check first whether a care pathway was generated for the episode (look for
    an audit ID in the header of the care pathway in the notes). If one was,
    add audit data to that episode instead of creating a new one.
  </div>
</template>
