/**
 * Flow chart 7 – Ongoing management — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart7"). Glucose/ketone
 * thresholds and insulin rates live in this file only. Do not edit without
 * clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 7 – ONGOING MANAGEMENT",
  start: "From flow chart 6\nMONITORING &\nREVIEWS",
  notImprovingInfo: [
    "If the blood glucose rises out of control, or the pH level is not improving after 4-6 hours consult senior medical staff and re-evaluate (possible sepsis, insulin dosage errors, blocked or leaking lines, excessive urine loss, fluid calculation error or other conditions), and consider starting the whole protocol again.",
    "",
    "If the blood ketone level is not falling within 6–8 hours then get senior help and advice and consider increasing the insulin infusion rate to 0.1 Units/kg/hour or greater.",
  ],
  glucose14: "Blood glucose\nfallen to\n<14mmol/L?",
  returnToMonitoring: "Return to flow chart 6\nMONITORING &\nREVIEWS\nPage 8",
  glucose5: {
    text: "**Change the fluid to contain 5% Glucose**\ni.e. 0.9% Sodium Chloride + 5% Glucose + 20mmol Potassium Chloride in 500mL",
    when: "Time / Date\nfluids changed\nto contain glucose:",
  },
  higherRateInfo:
    "If local policy is to maintain 0.1 Units/kg/hour insulin infusion rate or if a higher insulin infusion rate is thought necessary then change the fluid to contain 10% Glucose rather than 5% Glucose, in order to prevent hypoglycaemia when the higher rate is continued (use 500mL bags of 0.9% Sodium Chloride with 10% Glucose and 20mmol Potassium Chloride in 500mL).",
  preparingInfo: "For guidance on preparing glucose containing fluids refer to appendix 3, page 16.",
  continueInsulin:
    "**Continue the insulin infusion at 0.05 Units/kg/hour**\ni.e. reduce the rate from 0.1 Units/kg/hour if this rate was required prior to this point",
  doNotStopWarning:
    "**DO NOT** stop the insulin infusion while glucose is being infused, as insulin is required to switch off ketone production.",
  hypoglycaemiaWarning:
    "If at any time the blood glucose falls below 4mmol/L immediately follow flow chart 11 HYPOGLYCAEMIA Page 13",
  glucose6: "Blood glucose\nfallen to\n<6mmol/L?",
  glucose10: {
    text: "**Change the fluid to contain 10% glucose**\ni.e. 0.9% Sodium Chloride + 10% Glucose + 20mmol Potassium Chloride in 500mL",
    when: "Time / Date fluids\nchanged to contain\n10% glucose:",
  },
  ketones1: "Blood ketones\nfallen to\n<1mmol/L?",
  switchToSc: {
    heading: "**Consider switching from intravenous to subcutaneous insulin**",
    timing: "Start **rapid-acting** subcutaneous insulin **at least** 30 minutes before stopping intravenous insulin.",
    scStarted: "Time / Date\nSC insulin\nstarted:",
    ivStopped: "Time / Date\nIV insulin\nstopped:",
    regimen:
      "Subcutaneous insulin should be started according to local protocols for the child with newly diagnosed diabetes, or the child should be started back onto their usual insulin regimen at an appropriate time (discuss with diabetes team and/or senior clinician).",
  },
  pumpInfo:
    "For a child or young person with DKA who is using insulin pump therapy, restart the pump at 30 to 60 minutes before stopping intravenous insulin. Change the insulin cartridge and infusion set, and insert the cannula into a new subcutaneous site. This guidance applies to hybrid closed loop or manual pumps.",
  ongoing: [
    "Ongoing education and management as per local guidelines.",
    "",
    "If blood glucose and ketones are not controlled following switch to SC insulin, consider re-starting DKA pathway.",
  ],
  ivToScInfo:
    "Do not change from IV insulin to SC insulin until ketosis is resolving (i.e. blood ketones below 1.0 mmol/L) and the patient is alert and tolerating oral fluids without nausea or vomiting.",
  end: "Go to flow chart 8\nRETROSPECTIVE\nAUDIT\nPage 10",
};
