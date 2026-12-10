/**
 * Flow chart 7 – Ongoing management — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart7"). Glucose/ketone
 * thresholds and insulin rates live in this file only. Do not edit without
 * clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 7 – ONGOING MANAGEMENT",
  start: "From flow chart 6\nMONITORING &\nREVIEWS",
  // ICP B36: guideline 9.3.2–9.3.3; "start the whole protocol again" and "or greater" removed
  notImprovingInfo: [
    "If the blood glucose trend is still rising more than 2 hours after starting insulin, or the pH level is not improving after 4-6 hours, consult senior medical staff and re-evaluate (possible sepsis, insulin dosage errors, blocked or leaking lines, excessive urine loss, fluid calculation error or other conditions).",
    "",
    "If the blood ketone level is not falling within 6–8 hours then get senior help and advice and consider increasing the insulin infusion rate to 0.1 Units/kg/hour (see flow chart 12 PERSISTING ACIDOSIS).",
  ],
  glucose14: "Blood glucose\nfallen to\n<14mmol/L?",
  returnToMonitoring: "Return to flow chart 6\nMONITORING &\nREVIEWS\nPage 8",
  glucose5: {
    // ICP B37: "i.e." -> "e.g." (other isotonic crystalloids now acceptable)
    text: "**Change the fluid to contain 5% Glucose**\ne.g. 0.9% Sodium Chloride + 5% Glucose + 20mmol Potassium Chloride in 500mL",
    when: "Time / Date\nfluids changed\nto contain glucose:",
  },
  // ICP B38: guideline 10.1.3 ("if for any reason…"); rates above 0.1 no longer mentioned (B24).
  // ICP review 09/12/2026: "use 500mL…" -> "e.g. 500mL…"
  higherRateInfo:
    "If for any reason it is felt necessary to maintain the insulin infusion rate at 0.1 Units/kg/hour, change the fluid to contain 10% Glucose rather than 5% Glucose, in order to prevent hypoglycaemia (e.g. 500mL bags of 0.9% Sodium Chloride with 10% Glucose and 20mmol Potassium Chloride in 500mL).",
  preparingInfo: "For guidance on preparing glucose containing fluids refer to appendix 3, page 16.",
  continueInsulin:
    "**Continue the insulin infusion at 0.05 Units/kg/hour**\ni.e. reduce the rate from 0.1 Units/kg/hour if this rate was required prior to this point",
  doNotStopWarning:
    "**DO NOT** stop the insulin infusion while glucose is being infused, as insulin is required to switch off ketone production.",
  hypoglycaemiaWarning:
    // ICP B39
    "If at any time the blood glucose falls to 3.9mmol/L or below immediately follow flow chart 11 HYPOGLYCAEMIA Page 13",
  glucose6: "Blood glucose\nfallen to\n<6mmol/L?",
  glucose10: {
    // "e.g." as the 5% box (ICP B37)
    text: "**Change the fluid to contain 10% glucose**\ne.g. 0.9% Sodium Chloride + 10% Glucose + 20mmol Potassium Chloride in 500mL",
    when: "Time / Date fluids\nchanged to contain\n10% glucose:",
  },
  ketones1: "Blood ketones\nfallen to\n<1mmol/L?",
  switchToSc: {
    heading: "**Consider switching from intravenous to subcutaneous insulin**",
    timing: "Start **rapid-acting** subcutaneous insulin **at least** 30 minutes before stopping intravenous insulin.",
    // ICP B40: guideline 10.3.2 and 10.3.4
    ivFluids: "**Do not stop IV fluids while IV insulin is running.**",
    longActing: "Children going onto injections (MDI) should have had long-acting insulin before IV insulin is stopped.", // ICP review 09/12/2026
    scStarted: "Time / Date\nSC insulin\nstarted:",
    ivStopped: "Time / Date\nIV insulin\nstopped:",
    regimen:
      "Subcutaneous insulin should be started according to local protocols for the child with newly diagnosed diabetes, or the child should be started back onto their usual insulin regimen at an appropriate time (discuss with diabetes team and/or senior clinician).",
  },
  pumpInfo:
    // ICP B41 / A2: "at least 60 minutes"
    "For a child or young person with DKA who is using insulin pump therapy, restart the pump at least 60 minutes before stopping intravenous insulin. Change the insulin cartridge and infusion set, and insert the cannula into a new subcutaneous site. This guidance applies to hybrid closed loop or manual pumps.",
  ongoing: [
    "Ongoing education and management as per local guidelines.",
    "",
    "If blood glucose and ketones are not controlled following switch to SC insulin, consider re-starting DKA pathway.",
  ],
  ivToScInfo:
    "Do not change from IV insulin to SC insulin until ketosis is resolving (i.e. blood ketones below 1.0 mmol/L) and the patient is alert and tolerating oral fluids without nausea or vomiting.",
  end: "Go to flow chart 8\nRETROSPECTIVE\nAUDIT\nPage 10",
};
