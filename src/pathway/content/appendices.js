/**
 * Appendices 1–4 and disclaimer — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on the ICP v1.7 appendix text (docDef.js).
 * Review IDs (e.g. "ICP C6") refer to the ICP v1.7 review against the 2026
 * guideline. Do not edit without clinical sign-off.
 *
 * {placeholders} are filled from config at run time (see lib/fill.js).
 */
export default {
  section: "appendix",

  /** ICP C1: paediatric GCS (Adelaide/APLS variant), guideline 13.3. */
  gcs: {
    heading: "APPENDIX 1 - GLASGOW COMA SCALE",
    ageBands: ["> 5 years", "< 5 years"],
    /** Rows with one description apply to both age bands. */
    groups: [
      {
        heading: "Eye opening",
        rows: [
          ["E4", "Spontaneous"],
          ["E3", "To voice"],
          ["E2", "To pain"],
          ["E1", "None"],
        ],
      },
      {
        heading: "Verbal",
        rows: [
          ["V5", "Orientated (in person or place or address)", "Alert, babbles, coos, words or sentences to usual ability (normal)"],
          ["V4", "Confused", "Less than usual ability, irritable cry"],
          ["V3", "Inappropriate words", "Cries to pain"],
          ["V2", "Incomprehensible sounds", "Moans to pain"],
          ["V1", "No response to pain"],
        ],
      },
      {
        heading: "Motor",
        rows: [
          ["M6", "Obeys commands", "Normal spontaneous movements"],
          ["M5", "Localises to supraorbital pain (> 9 months of age) or withdraws to touch"],
          ["M4", "Withdraws from nailbed pain"],
          ["M3", "Flexion to supraorbital pain (Decorticate)"],
          ["M2", "Extension to supraorbital pain (Decerebrate)"],
          ["M1", "No response to supraorbital pain (Flaccid)"],
        ],
      },
    ],
    notes: [
      "Pain should be made by pressing hard on the supra-orbital notch (beneath medial end of eyebrow) with your thumb, except for M4, which is tested by pressing hard on the flat nail surface with the barrel of a pencil.",
      "Score the best response if unclear or asymmetrical. If in doubt repeat after 5 minutes and ask for help. Score as usual in the presence of sedative drugs.",
      "Plot over time on an appropriate chart e.g. Child's Neurological Assessment Chart.",
    ],
    source:
      "Based on the Paediatric Glasgow Coma Scale (Adelaide/APLS variant), utilising the open clinical framework authorised by the University of Glasgow: https://www.glasgowcomascale.org/permissions/",
  },

  /** ICP C2 / A6: APLS 7th edition guide weights (single column); +3SD tables referenced, not reproduced. */
  weights: {
    heading: "APPENDIX 2 - WEIGHT TABLES", // DL, 09/12/2026 (was "ESTIMATED WEIGHT TABLE")
    estimatedHeading: "Estimated weight by age",
    plus3SDHeading: "+3SD weight tables",
    columns: ["Age", "Guide weight (kg)"],
    rows: [
      ["Birth", "3.5"],
      ["1 month", "4"],
      ["3 months", "5"],
      ["6 months", "8"],
      ["12 months", "10"],
      ["2 years", "12"],
      ["3 years", "14"],
      ["4 years", "16"],
      ["5 years", "18"],
      ["6 years", "20"],
      ["7 years", "23"],
      ["8 years", "24"],
      ["9 years", "28"],
      ["10 years", "30"],
      ["11 years", "35"],
      ["12 years", "40"],
      ["14 years", "50"],
      ["Adult", "70"],
    ],
    source: "Adapted from Advanced Paediatric Life Support, 7th edition",
    plus3SD:
      "The +3SD above the mean weight for age tables, used to limit the weight for calculations (flow chart 4), are in the full BSPED DKA guideline: {bspedGuidelines}",
    // ICP review 09/12/2026: link and QR code to the +3SD tables page of the calculator
    plus3SDOnline: "They can also be viewed by scanning the QR code or at:\n{plus3SDHost}",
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
        // ICP C4: guideline 9.4 – an interpretation tool, not a predictor of cerebral oedema or a trigger
        "Corrected sodium levels should typically rise as blood glucose levels fall during treatment. Corrected sodium is useful for interpreting fluid and sodium physiology, including hypernatraemia, and should be monitored as part of the overall assessment of response to treatment. It is not a robust indicator of cerebral oedema risk or a trigger for urgent intervention.",
        "The formula for corrected sodium is:",
      ],
      // ICP C4: link to worked examples removed; calculator link kept (the tool's name)
      after: ["You can also use the corrected sodium / effective osmolality calculator available at {sodiumOsmoHost}."],
    },
    // ICP C5: guideline 11.5
    hypernatraemia: {
      heading: "Hypernatraemia",
      body: [
        "High sodium levels during treatment of DKA are usually due to haemoconcentration from initial dehydration, or occasionally to high sodium loads from intravenous fluids. There is usually no need for specific treatment.",
        "If the corrected sodium is >165mmol/L and rising, after ensuring adequate rehydration and no ongoing losses, discuss with your local critical care team.",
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
      // ICP C6: guideline 8.2
      {
        heading: "Phosphate",
        body: [
          "Phosphate is lost during DKA due to the osmotic diuresis and serum phosphate is often low in the recovery phase of severe DKA. Phosphate will typically normalise spontaneously without treatment.",
          "Severe hypophosphataemia (<0.3mmol/L) can cause metabolic encephalopathy, seizures, reduced myocardial contractility, arrhythmias, haemolytic anaemia, myopathy, rhabdomyolysis, respiratory compromise, dysphagia and ileus.",
          "Symptomatic or severe hypophosphataemia (<0.3mmol/L) should be corrected enterally if possible, or intravenously if unable to tolerate enterally, or if advised by a critical care specialist.",
          "Oral phosphate replacement: effervescent tablets containing sodium acid phosphate anhydrous. A 1.936g tablet contains phosphate 16.1mmol, sodium 20.4mmol and potassium 3.1mmol. Dissolving this in 16mL of water gives a phosphate concentration of 1mmol/mL.",
        ],
        table: {
          columns: ["Age", "Initial dose (then adjust according to serum levels)"],
          // ICP review 09/12/2026: 3-4 divided doses for all ages (guideline
          // table updated to match, 09/12/2026)
          rows: [
            ["Under 1 month", "1 mmol/kg/day in 3-4 divided doses"],
            ["1 month to <5 years", "2-3 mmol/kg/day in 3-4 divided doses (maximum 48 mmol/day)"],
            ["5 years and over", "2-3 mmol/kg/day in 3-4 divided doses (maximum 97 mmol/day)"],
          ],
        },
        after: [
          "Intravenous phosphate correction: discuss with local PICU / retrieval services.",
          "Cautions: phosphate correction (particularly intravenous) can cause hypocalcaemia or hypomagnesaemia – monitor serum calcium, phosphate, urea & electrolytes, and magnesium. Most phosphate preparations contain potassium, which should be considered in hyperkalaemia. Ongoing monitoring of phosphate levels is required, more frequently if the patient has an acute kidney injury.",
        ],
      },
      // ICP C7: guideline 8.3
      {
        heading: "Risk of venous thrombosis",
        body: [
          "Children with DKA are at increased risk of thrombosis, particularly catheter-associated femoral vein thrombosis. Risk factors include very young age, severe DKA, hyperosmolarity, femoral central venous catheter placement and prolonged immobilisation.",
          "Prevention: ensure early fluid resuscitation and careful clinical monitoring. Avoid femoral venous access unless it is essential; if a femoral line is required, remove it as soon as it is no longer clinically necessary. If central venous access is required, consider an alternative site, such as the internal jugular vein. Encourage mobilisation as soon as it is safe to do so.",
          "Routine pharmacological thromboprophylaxis is not recommended for children under 16 years of age. Patients aged 16 years and over should be assessed in line with NICE NG89.",
        ],
      },
      {
        heading: "Oral fluids",
        body: [
          // typo corrected: "nausea of vomiting" -> "nausea or vomiting"
          "Do not give oral fluids to a child or young person who is receiving intravenous fluids for DKA until ketosis is resolving and there is no nausea or vomiting.",
          "A nasogastric tube may be necessary in the case of gastric paresis.",
          "If oral fluids are given before the 48 hour rehydration period is completed, the IV infusion needs to be reduced to take account of the oral intake.",
        ],
      },
      {
        heading: "Fluid losses",
        body: [
          "Do not give additional intravenous fluid to replace urinary losses. Urinary catheterisation should be avoided but may be useful in the child with impaired consciousness.",
          // ICP C8: KCl concentration added
          "If a massive diuresis continues for several hours fluid input may need to be increased; this should be isotonic to the urine. If large volumes of gastric aspirate continue, these will need to be replaced with 0.45% saline with Potassium Chloride 40mmol/L.",
        ],
      },
      {
        heading: "Other complications",
        body: [
          "Other associations with DKA require specific management:",
          "Continuing abdominal pain is common and may be due to liver swelling, gastritis, bladder retention, ileus. However, beware of appendicitis and ask for a surgical opinion once DKA is stable. A raised amylase is common in DKA.",
          // ICP C9: "hyperosmolar hyperglycaemic state (HHS)" (guideline 11.7.3); consultant paediatrician on duty
          "Other problems are pneumothorax ± pneumo-mediastinum, interstitial pulmonary oedema, unusual infections (e.g. TB, fungal infections) and hyperosmolar hyperglycaemic state (HHS).",
          "Discuss these with the consultant paediatrician on duty.",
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
