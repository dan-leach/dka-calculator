/**
 * Appendices 1–4 and disclaimer (pages 15–17) — CLINICAL CONTENT.
 * Copied verbatim from the strings in docDef.js (these pages were already
 * text, not images). Do not edit without clinical sign-off.
 */
export default {
  section: "appendix",

  gcs: {
    heading: "APPENDIX 1 - GLASGOW COMA SCORE",
    motorEye: {
      headings: ["Best Motor Response", "Eye Opening"],
      rows: [
        ["1 = none", "1 = none"],
        ["2 = extensor response to pain", "2 = to pain"],
        ["3 = abnormal flexion to pain", "3 = to speech"],
        ["4 = withdraws from pain", "4 = spontaneous"],
        ["5 = localises pain", ""],
        ["6 = responds to commands", ""],
      ],
    },
    verbal: {
      heading: "Best Verbal Response (with modification for younger patients)",
      ageBands: [">5 years", "2-5 years", "<2 years"],
      rows: [
        ["1 = none", "1 = none", "1 = none"],
        // FLAG: the <2 years entry for score 2 reads "grunts" without "2 =" in the source.
        ["2 = incomprehensible sounds", "2 = grunts", "grunts"],
        ["3 = inappropriate words", "3 = cries or screams", "3 = inappropriate crying or unstimulated screaming"],
        ["4 = appropriate words but confused", "4 = monosyllables", "4 = cries only"],
        ["5 = fully orientated", "5 = words of any sort", "5 = appropriate non-verbal responses (coos, smiles, cries)"],
      ],
    },
  },

  weights: {
    heading: "APPENDIX 2 - ESTIMATED WEIGHT TABLE",
    guide: "Guide weight (kg)",
    columns: ["Age", "Male", "Female"],
    rows: [
      ["6 months", "8", "7"],
      ["12 months", "9.5", "9"],
      ["18 months", "11", "10"],
      ["2 years", "12", "12"],
      ["3 years", "14", "14"],
      ["4 years", "16", "16"],
      ["5 years", "18", "18"],
      ["6 years", "21", "20"],
      ["7 years", "23", "22"],
      ["8 years", "25", "25"],
      ["9 years", "28", "28"],
      ["10 years", "31", "32"],
      ["11 years", "35", "35"],
      ["12 years", "43", "43"],
      ["14 years", "50", "50"],
      ["Adult", "70", "70"],
    ],
    source: "Adapted from Advanced Paediatric Life Support, version 6, 2016",
  },

  ivFluids: {
    heading: "APPENDIX 3 - MAKING UP IV FLUIDS",
    intro:
      "The following fluids are generally available from Pharmacy. They may not be available on every ward. If you need to make it up, please do so as below, rather than waiting for pharmacy.",
    recipes: [
      {
        name: "0.9% Sodium Chloride with 5% Glucose and 20 mmol Potassium Chloride in 500mL",
        steps: [
          "Remove 50mL from a bag of Sodium Chloride 0.9% with 20mmol Potassium Chloride in 500mL",
          "Draw up 50mL of Glucose 50% using a syringe and add to the above bag to make the glucose concentration 5%",
          "Mix well before administration",
        ],
      },
      {
        name: "0.9% Sodium Chloride with 10% Glucose and 20 mmol Potassium Chloride in 500mL",
        steps: [
          "Remove 50mL from a bag of Sodium Chloride 0.9% with 5% Glucose and 20mmol Potassium Chloride in 500mL",
          "Draw up 50mL of Glucose 50% using a syringe and add to the above bag to make the glucose concentration 10%",
          "Mix well before administration",
        ],
      },
    ],
    plasmalyte:
      "Plasmalyte does not contain enough potassium to be used on its own; discuss with pharmacy/PICU before using as maintenance fluid to ensure adequate potassium replacement is provided.",
  },

  notes: {
    heading: "APPENDIX 4 - EXPLANATORY NOTES",
    sodium: {
      heading: "Sodium and Corrected Sodium (Na_{corr})",
      body: [
        "Hyponatraemia occurs in DKA as with hyperglycaemia the extracellular osmolality rises resulting in water movement from the intracellular space into extracellular space causing dilution of extracellular sodium and a low serum sodium. However, when glucose begins to fall through hydration and insulin, and the plasma glucose concentration is reduced, water leaves the extracellular space entering intracellular space raising the extracellular sodium concentration again and the serum sodium typically rises. Corrected sodium levels give an indication of the amount of free water in the circulation.",
        "Corrected sodium levels should typically rise as blood glucose levels fall during treatment. It has been suggested that corrected sodium levels give an indication of the risk of cerebral oedema with a falling corrected sodium indicating an excess of free water and an increased risk of cerebral oedema. If corrected sodium levels fall during treatment, discuss with the consultant on call.",
        "The formula for corrected sodium is:",
      ],
      after: [
        "You can also use the corrected sodium / effective osmolality calculator available at {sodiumOsmoHost}.",
        "For worked examples, refer to the full guideline ({bspedGuidelinesHost}).",
      ],
    },
    chloride: {
      heading: "Hyperchloraemic metabolic acidosis",
      body: [
        "Hyperchloraemic metabolic acidosis may occur following the administration of large amounts of chloride containing fluids given during the management of DKA. The preferential renal excretion of ketones instead of chloride can result in hyperchloraemia.  The acidifying effect of chloride can mask the resolution of ketoacidosis if base deficit alone is used to monitor progress as there may appear to be a continuing base deficit with a continued low bicarbonate due to the chloride component rather than due to ketosis. Direct monitoring of ketones and calculation of the component of the base deficit due to chloride will help differentiate whether persisting acidosis is due to ongoing ketosis that may need additional treatment (adjustment to insulin infusion or fluids) or due to hyperchloraemia. Acidosis due to hyperchloraemia will correct spontaneously and doesn’t need specific treatment. Acidosis due to hyperchloraemia need not delay the transition to oral fluids and subcutaneous insulin. It needs differentiating from ongoing ketosis.",
      ],
      formulaIntro: "The formula for calculating the component of the base excess due to chloride is:",
      after: ["For worked examples, refer to the full guideline ({bspedGuidelinesHost})."],
    },
    albumin: {
      heading: "Albumin",
      body: [
        "A low serum albumin can also contribute to a persisting acidosis which may be erroneously attributed to persisting ketosis. Some intensivists also recommend partitioning the component of apparent acidosis due to the reduced albumin to avoid it being inappropriately attributed to persisting ketosis.",
        "The formula for calculating the component of the base excess due to albumin is:",
      ],
    },
    sections: [
      {
        heading: "Bicarbonate",
        body: [
          "Do not give intravenous sodium bicarbonate to children and young people with DKA. Only consider bicarbonate if there is life threatening hyperkalaemia or in severe acidosis with impaired myocardial contractility. It is anticipated that this would only ever be done following discussion with an intensivist.",
        ],
      },
      {
        heading: "Risk of venous thrombosis",
        body: [
          "Be aware that there is a significant risk of femoral vein thrombosis in young and very sick children with DKA who have femoral lines inserted. Lines should be in situ as short a time as possible. Thromboembolic prophylaxis should be considered in young people >16 years (in line with NICE guidance), in young women taking the combined oral contraceptive pill and sick patients with femoral lines, following discussion with an intensivist.",
        ],
      },
      {
        heading: "Oral fluids",
        body: [
          // FLAG: "no nausea of vomiting" — probably "nausea or vomiting". Transcribed as printed.
          "Do not give oral fluids to a child or young person who is receiving intravenous fluids for DKA until ketosis is resolving and there is no nausea of vomiting.",
          "A nasogastric tube may be necessary in the case of gastric paresis.",
          "If oral fluids are given before the 48 hour rehydration period is completed, the IV infusion needs to be reduced to take account of the oral intake.",
        ],
      },
      {
        heading: "Fluid losses",
        body: [
          "Do not give additional intravenous fluid to replace urinary losses. Urinary catheterisation should be avoided but may be useful in the child with impaired consciousness.",
          "If a massive diuresis continues for several hours fluid input may need to be increased; this should be isotonic to the urine. If large volumes of gastric aspirate continue, these will need to be replaced with 0.45% saline with Potassium Chloride.",
        ],
      },
      {
        heading: "Other complications",
        body: [
          "Other associations with DKA require specific management:",
          "Continuing abdominal pain is common and may be due to liver swelling, gastritis, bladder retention, ileus. However, beware of appendicitis and ask for a surgical opinion once DKA is stable. A raised amylase is common in DKA.",
          "Other problems are pneumothorax ± pneumo-mediastinum, interstitial pulmonary oedema, unusual infections (e.g. TB, fungal infections), hyperosmolar hyperglycaemic non–ketotic coma, ketosis in type 2 diabetes.",
          "Discuss these with the consultant on-call. ",
        ],
      },
    ],
  },

  disclaimer: {
    heading: "Disclaimer",
    body: "Important: Decisions about patient care remains the treating clinician's responsibility. By using this care pathway you confirm that you accept in full the terms of the disclaimer found at {clientHost}. If you do not agree to the terms, you must not use this care pathway.",
  },
  end: "END OF INTEGRATED CARE PATHWAY",
};
