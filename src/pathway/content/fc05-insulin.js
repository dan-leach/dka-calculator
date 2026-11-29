/**
 * Flow chart 5 – Insulin — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart5"). Do not edit without
 * clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 5 - INSULIN",
  start: "From flow chart 4\nFLUIDS",
  earlyWarning: "Starting insulin early may increase the risk of cerebral oedema",
  wait: "Wait for 1-2 hours after starting IV fluid treatment before starting insulin",
  potassiumWarning:
    "If potassium <3.0mmol/L defer insulin until potassium >3.0mmol/L. If expected to cause significant delay discuss with intensivist regarding options including central access or oral potassium.",
  calc: { label: "Insulin hourly  =\nrate", perKg: "Units/kg\n/hour", times: "×", kg: "kg", equals: "=", unit: "Units\n/hour" },
  rateInfo:
    "Starting insulin rates of 0.05 and 0.1 Units/kg/hr are typically suggested. A rate of 0.05 Units/kg/hr should be used in most cases unless your local policy dictates otherwise, or in specific cases (such as in adolescents or severe DKA) as directed by a senior paediatrician or intensivist.",
  prepare: [
    "Use pre-filled syringes containing 50 Units of soluble insulin in 50mL 0.9% Sodium Chloride where available. If pre-filled syringes are not available, add 50 Units of soluble insulin (e.g. Actrapid) to 49.5mL 0.9% Sodium Chloride.",
    "",
    "Start at INSULIN HOURLY RATE as calculated above:",
  ],
  insulinStart: "Insulin start\ntime / date:",
  insulinStartPlaceholder: "hh:mm   dd/mm/yyyy",
  diabetesQuestion: "Pre-existing\ndiabetes?",
  pumpInfo: "Patients on insulin pumps (CSII) should have their pump stopped once IV insulin is started.",
  pumpStopped: "Pump\nstopped?",
  longActingInfo:
    "For patients already on long-acting insulin consider continuing at the usual dose and time throughout the DKA treatment, in addition to the IV insulin infusion, in order to shorten length of stay after recovery from DKA.",
  longActingContinued: "Long-acting\ninsulin\ncontinued?",
  newInfo:
    "If supported by your local guidelines, consider starting an appropriate dose of long acting background insulin alongside the intravenous infusion.",
  longActingStarted: "Long-acting\ninsulin\nstarted?",
  // FLAG: "MONTORING" is misspelt in the source (MONITORING).
  end: "Go to flow chart 6\nMONTORING &\nREVIEWS\nPage 8",
};
