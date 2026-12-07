<script setup>
import { inject } from "vue";
const config = inject("config");
</script>

<template>
  <p>
    All fluid and drug calculations depend on weight, so it is important to
    get it right.
  </p>

  <h4>Which weight to enter</h4>
  <ul>
    <li>
      Enter the patient's <strong>actual measured weight</strong>, not an
      estimate of their weight after rehydration or an ideal body weight.
    </li>
    <li>
      If the patient cannot be weighed at first, use a recent clinic weight or
      an estimated weight (the care pathway's appendix 2 has a table of guide
      weights by age). Get an actual weight before ongoing fluids and the
      insulin infusion are started, and generate a new care pathway if it
      differs.
    </li>
    <li>
      The calculator accepts weights from {{ config.validation.weight.min }} to
      {{ config.validation.weight.max }} kg. The upper figure is there to catch
      typing errors.
    </li>
  </ul>

  <h4>The +3SD upper limit</h4>
  <p>
    In line with the 2026 guideline, calculations use the actual weight up to a
    maximum of <strong>+3 standard deviations (+3SD) above the mean weight for
    the patient's age and sex</strong>. The limit applies to every
    weight-based value: fluids, insulin, boluses, glucose, hypertonic saline
    and mannitol.
  </p>
  <ul>
    <li>
      The limit comes from the guideline's +3SD weight-for-age tables, using
      the row for the patient's age (rounded down to the nearest half year).
    </li>
    <li>
      A heavier weight is accepted; you do not need to override anything. The
      clinical details form shows "Calculations will use <em>X</em> kg, the
      +3SD weight for age" under the weight.
    </li>
    <li>
      On the care pathway, the weight used is marked with a red asterisk and a
      note giving both the weight used and the actual weight. The title page
      also lists both. The actual weight is printed on flow chart 2.
    </li>
    <li>
      Monitor closely for fluid overload, especially in significantly
      overweight or obese children.
    </li>
  </ul>

  <h4>The low-weight check (−2SD)</h4>
  <p>
    If the weight is more than 2 standard deviations below the mean for age,
    the form shows an error giving the lower limit. This usually means the
    weight or date of birth has been mistyped: check both first.
  </p>
  <p>
    If you are sure the weight is correct, switch on <strong>Override weight
    limit</strong> under the weight. A confirmation page then opens after the
    clinical details form; select <strong>Proceed</strong> to continue with
    that weight, or go back to change it. Whether the limit was overridden is
    recorded for the audit, and the title page of the care pathway shows it.
  </p>
</template>
