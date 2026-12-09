/**
 * Flow chart 2 – Resuscitation — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart2"). Bolus volumes
 * are calculated server-side; doses stated here are the printed guidance only.
 * Do not edit without clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 2 – RESUSCITATION",
  start: "From flow chart 1\nASSESSMENT &\nDIAGNOSIS",
  abc: [
    "**A:** Establish airway: Seek urgent anaesthetic review if unable to protect airway.\nIf child comatose: Insert NG tube on free drainage.",
    "",
    // ICP B8: 100% oxygen initially, then titrate
    "**B:** Initially give O_{2} 100% via face mask with reservoir bag, then titrate to appropriate saturation targets once stable.",
    "",
    "**C:** Establish IV access (consider 2^{nd} cannula for later blood samples), take bloods (see box).\nCommence cardiac monitoring (peaked T waves may indicate hyperkalaemia).",
  ],
  weightInfo: ["For estimated weight:", { ul: ["Refer to appendix 2, page 15", "Ensure an accurate weight is obtained before starting maintenance fluids"] }],
  weight: { label: "Weight:", unit: "kg", type: "Actual / Estimated / Recent" },
  bloods: {
    // ICP B9: phosphate and calcium added; new diagnosis: islet antibodies and TPO added
    recommended: ["Recommended bloods:", { ul: ["Blood ketones", "Blood gas", "HbA1_{c}", "FBC, U+Es, CRP", "Phosphate, calcium", "Lab glucose"] }],
    newlyDiagnosed: ["For patients newly diagnosed:", { ul: ["TFTs, TPO", "TTG", "Islet antibodies", "Additional bloods as per your local policy"] }],
  },
  shockedQuestion: "Is the patient shocked?",
  // ICP B11: reworded to match guideline 3.3 (kept short; oliguria point not included)
  shockSigns: [
    "More reliable signs of shock in DKA:",
    {
      ul: [
        "Low volume pulses, prolonged **central** capillary refill", // ICP review 09/12/2026: bold
        "Low or falling blood pressure",
        "Reduced conscious level, significantly raised lactate",
      ],
    },
    "Tachycardia, prolonged **peripheral** capillary refill and mottling are common in DKA without shock.", // ICP review 09/12/2026: bold
  ],
  // ICP B7: new alert on flow chart 2 (guideline 3.1)
  criticalCareWarning: [
    "**Seek urgent critical care review if:**",
    {
      ul: [
        "reduced or fluctuating level of consciousness and unable to protect airway",
        "the child or young person appears critically unwell",
        "you are unsure if the patient is shocked or not",
        "not improving despite initial management",
      ],
    },
  ],
  shockedWarning:
    "Shocked patients should be discussed with the most senior paediatrician or intensivist at the earliest opportunity.",
  shocked: {
    // ICP B12: isotonic crystalloid (balanced fluids preferred), maximum 500 mL per bolus
    bolus: "Shocked patients: 10 mL/kg bolus (maximum 500 mL) of isotonic crystalloid (balanced fluids preferred) over 15 minutes",
    reassess: "Reassess: if still shocked further boluses of 10 mL/kg (maximum 500 mL each, up to a total of 40 mL/kg) may be given",
    escalate: "If still shocked consider inotropes and critical care escalation",
    // ICP review 09/12/2026: shown only when the shock bolus is limited to 500 mL (guideline 3.4.4).
    // Supersedes ICP B12 "Don't add the over-50 kg note".
    capNote:
      "**4 boluses of 500 mL are less than 40 mL/kg for this patient: additional boluses may be needed to reach 40 mL/kg.**",
  },
  notShocked: {
    // ICP B13: "initial fluids" (not "bolus"), maximum 1000 mL, isotonic crystalloid
    bolus: "All non-shocked children with mild, moderate or severe DKA should receive initial fluids of 10 mL/kg (maximum 1000 mL) of isotonic crystalloid (balanced fluids preferred) over 30 minutes",
  },
  volume: "Volume:",
  volumeUnit: "mL",
  started: "Started:",
  perfusionInfo:
    // ICP B15: "because of the risk of cerebral oedema" removed
    "Whilst excessive fluid should be avoided, it is important to ensure that the circulation is adequate and fluid should be given to support this. Cerebral perfusion is dependent on both perfusion pressure ~**and**~ intracranial pressure, and hypotension will exacerbate the risk of brain injury.",
  subtractInfo:
    // ICP B14: "bolus" -> "initial fluids"
    "Initial fluids given on this arm are later subtracted from the calculated fluid deficit, whereas boluses for shocked patients are not. See page 6 for details.",
  bicarbonateWarning: "Do NOT give IV sodium bicarbonate to patients with DKA. See appendix 4, page 17, for more information.",
  ngWarning: "Consider placing NG tube to reduce the risk of aspiration in patients with reduced conscious level",
  cerebralOedema: [
    "**D:** Consider if cerebral oedema may be present",
    // ICP B16: early signs extended to match guideline 11.1.3
    "Early manifestations: headache, vomiting, agitation/irritability, lethargy, incontinence, unexpected fall in heart rate (>20 bpm, not due to resuscitation or sleep), rise in blood pressure, concern about fluctuating or deteriorating conscious level\nAdditional manifestations: deterioration in conscious level, abnormal breathing pattern, oculomotor palsies, abnormal posturing, pupil inequalities or dilatation",
  ],
  oedemaQuestion: "Features of\ncerebral\noedema?",
  endNo: "Go to flow chart 3\nSECONDARY REVIEW\nPage 5",
  endYes: "Go to flow chart 9\nCEREBRAL OEDEMA\nPage 12",
};
