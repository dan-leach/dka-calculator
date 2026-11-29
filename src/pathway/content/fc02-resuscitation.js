/**
 * Flow chart 2 – Resuscitation — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart2"). Bolus volumes are
 * calculated server-side; doses stated here are the printed guidance only.
 * Do not edit without clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 2 – RESUSCITATION",
  start: "From flow chart 1\nASSESSMENT &\nDIAGNOSIS",
  abc: [
    "**A:** Establish airway: Seek urgent anaesthetic review if unable to protect airway.\nIf child comatose: Insert NG tube on free drainage.",
    "",
    "**B:** Give O_{2} 100% via face mask with reservoir bag (only omit if child very well).",
    "",
    "**C:** Establish IV access (consider 2^{nd} cannula for later blood samples), take bloods (see box).\nCommence cardiac monitoring (peaked T waves may indicate hyperkalaemia).",
  ],
  weightInfo: ["For estimated weight:", { ul: ["Refer to appendix 2, page 15", "Ensure an accurate weight is obtained before starting maintenance fluids"] }],
  weight: { label: "Weight:", unit: "kg", type: "Actual / Estimated / Recent" },
  bloods: {
    recommended: ["Recommended bloods:", { ul: ["Blood ketones", "Blood gas", "HbA1_{c}", "FBC, U+Es, CRP", "Lab glucose"] }],
    newlyDiagnosed: ["For patients newly diagnosed:", { ul: ["TFTs", "TTG", "Additional bloods as per your local policy"] }],
  },
  shockedQuestion: "Is the patient shocked?",
  shockSigns: { ul: ["Tachycardia", "Prolonged central capillary refill", "Poor peripheral pulses", "Hypotension (late sign)"] },
  shockedWarning:
    "Shocked patients should be discussed with the most senior paediatrician or intensivist at the earliest opportunity.",
  shocked: {
    // FLAG: this chart uses "ml"; flow charts 4 and 13 use "mL". Transcribed as printed.
    bolus: "Shocked patients: 10 ml/kg bolus of 0.9% saline or plasmalyte over 15 minutes",
    reassess: "Reassess: if still shocked further boluses of 10ml/kg (up to total of 40ml/kg) may be given",
    escalate: "If still shocked consider inotropes and critical care escalation",
  },
  notShocked: {
    bolus: "All non-shocked children with mild, moderate or severe DKA should receive a 10ml/kg bolus of 0.9% saline over 30 minutes",
  },
  volume: "Volume:",
  volumeUnit: "ml",
  started: "Started:",
  perfusionInfo:
    "Whilst excessive fluid should be avoided because of the risk of cerebral oedema, it is important to ensure that the circulation is adequate and fluid should be given to support this. Cerebral perfusion is dependent on both perfusion pressure ~**and**~ intracranial pressure, and hypotension will exacerbate the risk of brain injury.",
  subtractInfo:
    "A bolus given on this arm is later subtracted from the calculated fluid deficit, whereas boluses for shocked patients are not. See page 6 for details.",
  bicarbonateWarning: "Do NOT give IV sodium bicarbonate to patients with DKA. See appendix 4, page 17, for more information.",
  ngWarning: "Consider placing NG tube to reduce the risk of aspiration in patients with reduced conscious level",
  cerebralOedema: [
    "**D:** Consider if cerebral oedema may be present",
    "Early manifestations: headache, agitation/irritability, unexpected fall in heart rate, rise in blood pressure\nAdditional manifestations: deterioration in conscious level, abnormal breathing pattern, oculomotor palsies, abnormal posturing, pupil inequalities or dilatation",
  ],
  oedemaQuestion: "Features of\ncerebral\noedema?",
  endNo: "Go to flow chart 3\nSECONDARY REVIEW\nPage 5",
  endYes: "Go to flow chart 9\nCEREBRAL OEDEMA\nPage 12",
};
