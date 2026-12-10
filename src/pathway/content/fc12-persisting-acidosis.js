/**
 * Flow chart 12 – Persisting acidosis — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart1112", lower half).
 * Do not edit without clinical sign-off.
 */
export default {
  section: "complications",
  title: "FLOW CHART 12 – PERSISTING ACIDOSIS",
  start: "From\nMAIN PROTOCOL\nsection",
  notImproving: "Acidosis, ketones or clinical\nstatus not improving as expected",
  checkLines: "Check infusion lines, and the\ncalculation and dose of insulin",
  // ICP B61: guideline 11.4.2 / 9.3.3
  increaseInsulin: "If ketones are not falling within 6-8 hours, consider increasing the insulin rate to 0.1 Units/kg/hour", // ICP review 09/12/2026: "within 6-8 hours"
  anionGapInfo: {
    ul: [
      "Consideration should be given to calculating the anion gap",
      "The anion gap is typically 20-30mmol/L in a patient with ketoacidosis.\nAn anion gap >35mmol/L may suggest concomitant lactic acidosis due to sepsis or poor perfusion and should prompt a review of the overall clinical picture",
      "It is not required for routine monitoring but may be helpful if the clinical picture or biochemistry is not improving",
    ],
  },
  anionGap: {
    label: "Anion gap =",
    sodium: "Sodium",
    chloride: "Chloride",
    bicarbonate: "Bicarbonate",
    unit: "mmol/L",
    example: "e.g. 130 - (95 + 10) = 25mmol/L",
  },
  consider: [
    "**If acidosis is not correcting, consider the following:**",
    // ICP B60: fluid calculation error and hyperchloraemic acidosis added (guideline 11.4.1)
    {
      ul: [
        "Insufficient insulin to switch off ketones",
        "Inadequate resuscitation",
        "Fluid calculation error",
        "Sepsis",
        "Hyperchloraemic acidosis",
        "Salicylate or other prescription or recreational drugs",
      ],
    },
    "",
    "Once all these causes of acidosis have been excluded, and if ketones are falling gradually, then residual acidosis is likely to be due to hyperchloraemia. This can be left to resolve spontaneously, and does not require any treatment. Acidosis due to hyperchloraemia need not delay the transition to oral fluids and subcutaneous insulin. It needs differentiating from ongoing ketosis.",
  ],
  end: "Return to\nMAIN PROTOCOL\nsection",
};
