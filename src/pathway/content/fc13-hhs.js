/**
 * Flow chart 13 – Hyperosmolar hyperglycaemic state — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart13"). Do not edit without
 * clinical sign-off.
 *
 * FLAG: docDef.js comments describe the HHS bolus as 10 mL/kg; this chart
 * says 20 mL/kg and the example output (1000 mL for 50 kg) matches 20 mL/kg.
 * The comment appears to be wrong — please confirm against the API.
 */
export default {
  section: "complications",
  title: "FLOW CHART 13 - HYPEROSMOLAR\nHYPERGLYCAEMIC STATE",
  start: "From\nMAIN PROTOCOL\nsection",
  featuresInfo: [
    "Features which can differentiate HHS from other hyperglycaemic states such as DKA are:",
    {
      ul: [
        "Hypovolaemia",
        "Marked hyperglycaemia (33.3mmol/L or more)",
        "No significant hyperketonaemia (<3mmol/L) or acidosis (pH>7.3, bicarbonate >15mmol/L)",
        "Osmolality usually 320mosmol/kg or more",
        "Often altered consciousness",
      ],
    },
  ],
  suspicion: "Suspicion of\nHyperosmolar\nHyperglycaemic\nState (HHS)",
  seniorWarning:
    "Discuss with the responsible senior paediatrician – these children can be very difficult to manage, often requiring intensive care.",
  fluidTherapy: {
    heading: "**Fluid therapy**",
    goal: "The goal of initial fluid therapy is to expand the intra and extravascular volume and restore normal renal perfusion.\nThe rate of fluid replacement should be **__more rapid__** than is recommended for DKA.",
  },
  initialBolus: "Give an initial bolus of 20 mL/kg of 0.9% Saline",
  additionalBoluses: "Additional fluid boluses should be given, if necessary, to restore peripheral perfusion.",
  volume: "Volume:",
  volumeUnit: "mL",
  started: "Started:",
  sodiumInfo: {
    ul: [
      "The goal is to promote a gradual decline in serum sodium concentration and osmolality",
      // FLAG: "hemodynamic" is US spelling (British: haemodynamic). Transcribed as printed.
      "As isotonic fluids are more effective in maintaining circulatory volume, isotonic saline should be restarted if perfusion and hemodynamic status appear inadequate as serum osmolality declines",
      "Serum sodium concentrations should be measured frequently and the sodium concentration in fluids adjusted to promote a gradual decline in corrected serum sodium concentration",
      "Mortality has been associated with failure of the corrected serum sodium concentration to decline with treatment, which may be an indication for haemodialysis",
      "Although there are no data to indicate an optimal rate of decline in serum sodium, 0.5mmol/L per hour has been recommended for hypernatraemic dehydration",
    ],
  },
  thereafter:
    "Thereafter, 0.45–0.75% Saline with potassium should be administered to replace the deficit over 24–48 hours. Assume a fluid deficit of approximately 12–15% of body weight.",
  rate: "Rate:",
  rateUnit: "mL/hour",
  further: [
    "**Further management considerations:**",
    {
      ul: [
        "If there is a continued rapid fall in serum glucose (>5mmol/L per hour) after the first few hours, consider adding 2.5 or 5% Glucose to the rehydration fluid. Failure of the expected decrease of plasma glucose concentration should prompt reassessment and evaluation of renal function",
        "Unlike treatment of DKA, replacement of urinary losses is recommended. The typical urine sodium concentration during an osmotic diuresis approximates 0.45% Saline; however, when there is concern about the adequacy of circulatory volume, urinary losses may be replaced with a fluid containing a higher sodium concentration",
        {
          text: "**Insulin therapy**",
          ul: [
            "Blood glucose levels will fall with fluid alone and insulin is NOT required early in treatment",
            "Insulin administration should be initiated when serum glucose concentration is no longer declining at a rate of at least 3mmol/L per hour with fluid administration alone",
          ],
        },
        {
          text: "**Potassium**",
          ul: [
            "Patients with HHS also have extreme potassium deficits; a rapid insulin-induced shift of potassium to the intracellular space can trigger an arrhythmia. Therefore potassium MUST be included in all fluids",
          ],
        },
        "For further information see ISPAD Guidelines:     {ispad}",
      ],
    },
  ],
  end: "Return to\nMAIN PROTOCOL\nsection",
};
