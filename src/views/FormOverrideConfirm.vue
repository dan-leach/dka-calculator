<script setup>
/**
 * Confirmation page shown when the clinician has overridden the low weight
 * limit (weight more than 2 standard deviations below the mean for age).
 *
 * There is no upper weight override under the 2026 guideline: a weight above
 * +3SD for age is accepted and the calculations use the +3SD weight.
 */
import { data } from "../assets/data.js";
import router from "../router";
import { useFormGuard } from "../composables/useFormGuard.js";

/**
 * Function to handle the 'Continue' button click event
 * Sets the weight limit override confirmation and navigates to the audit details form.
 */
const continueClick = () => {
  data.value.inputs.weight.limit.overrideConfirm = true;
  router.push("/form-audit-details");
};

useFormGuard(
  [
    { formIndex: 1, redirect: "/form-disclaimer" },
    { formIndex: 3, redirect: "/form-patient-details" },
    { formIndex: 4, redirect: "/form-clinical-details" },
  ],
  () => {
    window.scrollTo(0, 0);
  }
);
</script>

<template>
  <form id="form-disclaimer" class="container my-4 needs-validation">
    <h2 class="display-3 text-danger">
      You are overriding the weight safety range
    </h2>
    <p>
      The weight you have entered ({{ data.inputs.weight.val }}kg) is more than
      2 standard deviations below the mean for age (lower limit
      {{ data.inputs.weight.limit.lower().toFixed(2) }}kg).
    </p>
    <p>
      Calculations will be based on {{ data.inputs.weight.val }}kg. Proceed only
      if you are sure this weight is correct.
    </p>

    <div class="nav-btn-row">
      <!--back-->
      <button
        type="button"
        @click="router.push('/form-clinical-details')"
        class="btn btn-lg btn-secondary"
      >
        Go back and review
      </button>
      <!--proceed-->
      <button type="button" @click="continueClick" class="btn btn-lg btn-danger">
        Proceed with weight of {{ data.inputs.weight.val }}kg
      </button>
    </div>
  </form>
</template>

<style scoped>
.container {
  max-width: 950px;
}
</style>
