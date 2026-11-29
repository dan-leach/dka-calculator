/**
 * Flow chart 6 – Monitoring & reviews — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart6"). Monitoring frequencies
 * and thresholds live in this file only. Do not edit without clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 6 – MONITORING & REVIEWS",
  startFromInsulin: "From flow chart 5\nINSULIN",
  startFromOngoing: "From flow chart 7\nONGOING\nMANAGEMENT",
  nursing: [
    "**Consider where the child or young person should be nursed:**",
    "Patients with DKA should be cared for with one-to-one nursing if:",
    { ul: ["they are younger than 2 years or", "they have severe DKA (blood pH below 7.1)"] },
    "If one-to-one nursing cannot be provided on HDU/general paediatric ward, consider transfer to PICU.",
  ],
  picuInfo: [
    "N.B. Where PICU or HDU do not exist within the admitting hospital, transfer to another hospital may not be appropriate (unless ventilatory support becomes necessary).",
    "",
    "However, ALL children with DKA are high-dependency patients and require a high level of nursing care.",
  ],
  observations: [
    "**Nursing Observations** - ensure full instructions are given to nurse responsible including:",
    {
      ul: [
        "Strict fluid balance including oral fluids and urine output, using fluid balance charts (urinary catheterisation may be necessary in young/sick children)",
        "Hourly capillary blood glucose measurements",
        "Capillary blood ketone levels every 1-2 hours",
        "Hourly BP and basic observations",
        "Hourly level of consciousness initially, using the modified Glasgow Coma Score",
        "In children < 2 years of age and in those with a pH <7.1 (at increased risk of cerebral oedema): Half-hourly neurological observations including the modified Glasgow Coma Score and heart rate",
        {
          text: "Report immediately to medical staff:",
          ul: [
            "symptoms of headache, or slowing of heart rate, or any change in either conscious level or behaviour",
            "any changes in the ECG trace, especially signs of hypokalaemia, including ST-segment depression and prominent U-waves",
          ],
        },
        "Twice daily weight; can be helpful in assessing fluid balance",
      ],
    },
  ],
  medical: [
    "**Medical Reviews**",
    {
      ul: [
        {
          text: "At 2 hours after starting treatment and then at least every 4 hours carry out and record the results of the following blood tests on the SERIAL DATA SHEET (page 11):",
          ul: ["Glucose (Laboratory measurement)", "Blood gas (for pH and pCO_{2})", "Plasma U+Es - ensure samples are sent urgently to the lab", "Blood ketones"],
        },
        {
          text: "A doctor (or equivalent practitioner) should carry out a face-to-face review at the beginning of treatment, at 2 hours after starting treatment, and then at least every 4 hours and more frequently if:",
          ul: ["child is aged under 2 years", "has severe DKA (pH<7.1)", "there are any other reasons for special concern"],
        },
        {
          text: "At each face-to-face review, provide an update on progress to the child or young person and their family and carers (as appropriate), and assess the following:",
          ul: [
            "Clinical status, including vital signs and neurological status",
            "Results of blood investigations",
            "ECG trace (especially signs of hypokalaemia, including S-T segment depression and prominent U-waves)",
            "Cumulative fluid balance record",
          ],
        },
        "Ensure that each review is documented in the patient's medical notes, including the components described above.",
        {
          text: "Consider adjusting the total fluid rate using corrected sodium (Na_{corr}) (see also appendix 4, page 16) taking into account the circulation and patient's general condition and state of hydration:",
          ul: [
            "If the rise in Na_{corr} is >5mmol/L in 4-8 hrs it suggests too much fluid loss or insufficient replacement. Consider increasing the fluid rate",
            "If there is a fall in Na_{corr} by more than 5mmol/L in 4-8 hrs it suggests too much fluid gain or too rapid replacement. Consider reducing the fluid rate",
          ],
        },
      ],
    },
  ],
  review:
    "At each review confirm monitoring is compliant with the requirements above. Give specific consideration to the issues below. Address these in order of clinical priority.",
  checks: [
    { question: "Features of\ncerebral\noedema?", end: "Go to flow chart 9\nCEREBRAL OEDEMA\nPage 12" },
    { question: "Hypokalaemia?", end: "Go to flow chart 10\nHYPOKALAEMIA\nPage 12" },
    { question: "Hypoglycaemia?", end: "Go to flow chart 11\nHYPOGLYCAEMIA\nPage 13" },
    { question: "Acidosis\nfailing to\nimprove?", end: "Go to flow chart 12\nPERSISTING ACIDOSIS\nPage 13" },
  ],
  end: "Go to flow chart 7\nONGOING\nMANAGEMENT\nPage 9",
};
