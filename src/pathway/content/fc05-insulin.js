/**
 * Flow chart 5 – Insulin — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart5"). Do not edit
 * without clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 5 - INSULIN",
  start: "From flow chart 4\nFLUIDS",
  earlyWarning: "Starting insulin early may increase the risk of cerebral oedema",
  // ICP B26: timed from the start of the first resuscitation bolus or initial fluids
  wait: "Wait for 1-2 hours after starting IV fluid treatment (timed from the start of the first resuscitation bolus or initial fluids) before starting insulin",
  // ICP B25: defer until ≥3.0; may need a central line (oral potassium now covered by the enteral potassium box, B23)
  potassiumWarning:
    "If potassium <3.0mmol/L defer insulin until potassium ≥3.0mmol/L. This may need a high concentration of potassium in IV fluids, requiring a central line.",
  // ICP B23: early enteral potassium (guideline 6.3.2), placed on flow chart 5
  enteralPotassiumInfo:
    // ICP review 09/12/2026: second sentence added
    "If potassium <4.0mmol/L and the child or young person can take enteral medication, start enteral potassium at 2mmol/kg/day in divided doses (adjust to tolerance and potassium levels). This is in addition to the standard potassium in the DKA IV fluids.",
  // ICP review 09/12/2026: fixed 0.05 Units/kg/hour printed as text, not an entry box
  calc: { label: "Insulin hourly  =\nrate", rate: "0.05", perKg: "Units/kg\n/hour", times: "×", kg: "kg", equals: "=", unit: "Units\n/hour" },
  // ICP B24: 0.05 Units/kg/hour for all; 0.1 only if ketosis fails to resolve; weight limited to +3SD
  rateInfo:
    "Start insulin at 0.05 Units/kg/hour in all cases. Use 0.1 Units/kg/hour only if ketosis fails to resolve (see flow chart 12); rates above 0.1 Units/kg/hour should not routinely be used. Use the weight limited to +3SD for age (flow chart 4).",
  prepare: [
    "Use pre-filled syringes containing 50 Units of soluble insulin in 50mL 0.9% Sodium Chloride where available. If pre-filled syringes are not available, add 50 Units of soluble insulin (e.g. Actrapid) to 49.5mL 0.9% Sodium Chloride.",
    "",
    "Start at INSULIN HOURLY RATE as calculated above:",
  ],
  // ICP B27: same cannula, Y-connector with one-way anti-siphon valve (guideline 7.1.8–7.1.9)
  sameCannula:
    "Run insulin through the same cannula as the IV fluids, using a Y-connector with a one-way anti-siphon valve.",
  insulinStart: "Insulin start\ntime / date:",
  insulinStartPlaceholder: "hh:mm   dd/mm/yyyy",
  diabetesQuestion: "Pre-existing\ndiabetes?",
  pumpInfo: "Patients on insulin pumps (CSII) should have their pump stopped once IV insulin is started.",
  pumpStopped: "Pump\nstopped?",
  // ICP B28: "consider continuing" -> "continue"
  longActingInfo:
    "For patients already on long-acting insulin continue at the usual dose and time throughout the DKA treatment, in addition to the IV insulin infusion, in order to shorten length of stay after recovery from DKA.",
  longActingContinued: "Long-acting\ninsulin\ncontinued?",
  // ICP B29: start long-acting insulin no later than the first evening; time/date field added
  newInfo:
    "Start an appropriate dose of long-acting insulin (as per local guidance) alongside the intravenous infusion, no later than the first evening after presentation, unless directed otherwise by a diabetes specialist.",
  longActingStartedWhen: "Time / Date:",
  longActingStarted: "Long-acting\ninsulin\nstarted?",
  end: "Go to flow chart 6\nMONITORING &\nREVIEWS\nPage 8", // typo corrected (was "MONTORING")
  /** Blank ICP only: hints and worked example (from the blank v1.7 PDF; rate updated, ICP B24). */
  blank: {
    weight: "Patient weight",
    example: "e.g. 22kg × 0.05 Units/kg/hour = 1.1 Units/hour",
  },
};
