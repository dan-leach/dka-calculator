/**
 * Overview algorithm, Version 3 (2026 guideline) — CLINICAL CONTENT.
 * Based on "Overview Algorithm … Version 2 – 2024-07-22". Review IDs (e.g.
 * "ALG B6") refer to the overview algorithm review against the 2026
 * guideline (03/12/2026). Section C items (C1–C5) were declined for space.
 *
 * Markup as src/pathway/lib/richText.js: **bold**, _{sub}, ^{sup}, \n, { ul: [...] }.
 * Do not edit without clinical sign-off; record changes in ICP-CHANGELOG.md.
 */
export default {
  // ALG B1: new version and date; based on the 2026 guideline
  title:
    "Overview Algorithm for the Management of Children and Young People under the age of 18 years with Diabetic Ketoacidosis",
  version: "Version 3 – 09/12/2026 – based on the BSPED DKA guideline 2026", // date updated after the 09/12/2026 review

  history: [
    "Clinical History:",
    {
      ul: [
        "Polyuria/polydipsia",
        "Weight loss",
        "Abdominal pain",
        "Weakness",
        "Vomiting",
        "Confusion",
      ],
    },
  ],
  signs: [
    "Clinical Signs:",
    {
      ul: [
        "Dehydration",
        "Kussmaul breathing",
        "Ketotic smell",
        "Lethargy, drowsiness",
      ],
    },
  ],
  // ALG B2: ≥11 mmol/L; blood ketones ≥3 mmol/L or urine ketones 2+ or greater
  biochemistry: [
    "Biochemistry:",
    {
      ul: [
        "Hyperglycaemia (≥11mmol/L)",
        "Acidaemia (pH<7.3)",
        "Ketosis (blood ketones ≥3mmol/L or urine ketones 2+ or greater)",
      ],
    },
  ],

  confirm: "Confirm diagnosis\n**DIABETIC KETOACIDOSIS**\nCall senior staff",
  // ALG B3: bicarbonate added; missing bracket fixed
  // Ranges for pH and bicarbonate, as in guideline 5.2 and ICP flow chart 4
  // (09/12/2026). Shown as a table: as sentences the ranges no longer fit.
  severity: {
    columns: ["Severity", "pH", "and/or bicarb. (mmol/L)", "Dehydration"], // "bicarb." as on ICP flow chart 4
    rows: [
      ["Severe", "<7.1", "<5", "10%"],
      ["Moderate", "7.1 - 7.19", "5 - 9.9", "5%"],
      ["Mild", "7.2 - 7.29", "10 - 14.9", "5%"],
    ],
  },

  // ALG B4: brief rewording in line with ICP B11 (guideline 3.3)
  shockSigns: {
    ul: [
      "Low volume pulses, prolonged central capillary refill",
      "Low or falling blood pressure",
      "Reduced conscious level, raised lactate",
      "Tachycardia and prolonged peripheral capillary refill are common without shock",
    ],
  },
  shocked: "Is the\npatient\nshocked?",
  yes: "Yes",
  no: "No",

  // ALG B5, B6
  resuscitation: [
    "**Resuscitation**",
    "**Airway** +/- NG tube",
    "**Breathing** 100% O_{2}, then titrate to saturation targets",
    "**Circulation**",
    {
      ul: [
        "10mL/kg (max 500mL) isotonic crystalloid (balanced fluids preferred) over 15 min",
        "Repeat as needed",
        "By 40mL/kg consider inotropes and critical care",
      ],
    },
  ],

  // ALG B7: "Slow Bolus" -> "Initial fluids"; 1000 mL cap ("balanced fluids preferred" left out for space)
  initialFluids: [
    "**Initial fluids**",
    { ul: ["10mL/kg (max 1000mL) isotonic crystalloid over 30 min"] },
  ],

  // ALG B8 (isotonic crystalloid; potassium bracket unchanged, ALG A1), ALG B9 (0.05 only)
  ivTherapy: [
    "**Intravenous therapy**",
    {
      ul: [
        "Calculate fluid requirements: **dka-calculator.co.uk**",
        "Use isotonic crystalloid (e.g. 0.9% Sodium Chloride) with 40 mmol/L potassium\n(check serum K^{+} in normal range and urine output first)",
        "Start insulin at 0.05 Units/kg/hour 1-2 hours after starting fluids",
      ],
    },
  ],

  // ALG B11: glucose and ketones combined (half-hourly neuro obs not added, space)
  observations: [
    "**Observations**",
    {
      ul: [
        "Hourly blood glucose and ketones",
        "Hourly neuro obs and fluid balance",
        "Check electrolytes at 2 hours, then 4 hourly",
      ],
    },
  ],

  // ALG B12: no additions (space); typo "show" -> "shown" corrected
  oedemaSigns: [
    "Signs of cerebral oedema:",
    {
      ul: [
        "Headache, irritability",
        "Slowing HR",
        "Reduced GCS / coma",
        "Signs of raised ICP",
        "Others as shown on care pathway",
      ],
    },
  ],
  oedemaQuestion: "Features of\ncerebral\noedema?",
  acidosisQuestion: "Acidosis\nfailing to\nimprove?",

  // ALG B13 (doses), ALG A4 / B14 (fluids); B15 nothing added
  oedemaManagement: [
    "**Management of Cerebral Oedema**",
    {
      ul: [
        "Give hypertonic saline (2.7% or 3%) 3mL/kg over 10-15 minutes (preferred), **OR** mannitol 0.5-1g/kg",
        "Call senior staff",
        "Reduce maintenance to 50% and replace deficit over 72 hours",
        "Refer to care pathway for further actions",
      ],
    },
  ],

  // ALG B16: "consider restarting protocol" removed; insulin increase added; typo fixed
  acidosisManagement: [
    "**Management of Persisting Acidosis**",
    {
      ul: [
        "Re-evaluate fluid balance - may require further resus fluid",
        "Check insulin rate and running properly",
        "If ketones not falling, consider increasing insulin to 0.1 Units/kg/hour",
        "Consider sepsis and other differentials as per care pathway",
      ],
    },
  ],

  glucose14: "Blood\nglucose\n<14mmol/L",
  glucose5: {
    ul: [
      "Change fluids* to contain 5% glucose",
      "Continue monitoring as above",
    ],
  },
  glucose6: "Blood\nglucose\n<6mmol/L",
  // ALG B18: 3.9 mmol/L or below
  fallingGlucose: [
    "**Management of Falling Blood Glucose**",
    {
      ul: [
        "Change fluids* to contain 10% glucose",
        "Do not reduce insulin below 0.05 Units/kg/hour if ketones >1 mmol/L",
        "If glucose falls to 3.9mmol/L or below refer to care pathway for management of hypoglycaemia",
      ],
    },
  ],

  // ALG A2 ("or pH normal" removed), ALG A3 (SC insulin timing), ALG B19 (IV fluids)
  resolution: [
    "**Resolution of DKA**",
    {
      ul: [
        "Alert, tolerating fluids without nausea or vomiting, ketosis resolving (e.g. blood ketones <1mmol/L)",
        "Start rapid-acting S/C insulin **at least 30 min before** stopping IV insulin (pumps: restart at least 60 min before)",
        "Do not stop IV fluids while IV insulin is running",
      ],
    },
  ],

  // ALG B17: isotonic crystalloid ("and initial fluids" added, in line with ALG B7)
  fluidsNote:
    "* Fluids for DKA should be an isotonic crystalloid (e.g. 0.9% sodium chloride) with 40 mmol/L potassium (excluding boluses and initial fluids). This fluid should also contain glucose as indicated in the care pathway once the blood glucose falls.",

  // ALG B20: no change
  footer: [
    "This algorithm is a summary of the main care pathway and should not be considered as a complete guide to the management of paediatric DKA.",
    "",
    "Refer to the main care pathway at the earliest opportunity by visiting **dka-calculator.co.uk** or the BSPED guidelines page.",
  ],
};
