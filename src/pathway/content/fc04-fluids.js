/**
 * Flow chart 4 – Fluids — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart4"). Severity thresholds and
 * dehydration percentages shown here are the printed guidance; the values
 * actually used are calculated server-side (dka-calculator-api). Keep both in
 * step. Do not edit without clinical sign-off.
 *
 * Moderate DKA = 5% dehydration (API config severity.moderate.deficitPercentage).
 */
export default {
  section: "main",
  title: "FLOW CHART 4 - FLUIDS",
  start: "From flow chart 3\nSECONDARY\nREVIEW",
  // ICP B18: actual weight up to +3SD for age, for all weight-based calculations; fluid overload monitoring
  weightWarning:
    "Use the actual weight, up to a **maximum of +3SD above the mean weight for age**,\nfor fluid, insulin and all other weight-based calculations (+3SD tables: see appendix 2, page 15).\nMonitor closely for fluid overload, especially in significantly overweight or obese children.",
  severityQuestion: "Decide DKA\nseverity",
  severity: {
    // ICP review 09/12/2026: bicarbonate shown as a range, like pH; spaced
    // ranges and bicarbonate units (DL, 09/12/2026)
    severe: "pH <7.1 and/or bicarb. <5mmol/L\nSEVERE DKA",
    moderate: "pH 7.1 - 7.19 and/or bicarb. 5 - 9.9mmol/L\nMODERATE DKA",
    mild: "pH 7.2 - 7.29 and/or bicarb. 10 - 14.9mmol/L\nMILD DKA",
  },
  dehydration: { severe: "Assume 10%\ndehydration", moderateMild: "Assume 5%\ndehydration" },
  // ICP B19: guideline 5.2.2
  severityNote: "If pH and bicarbonate give different severities, use the more severe.",
  calculations: "Fluid calculations",
  deficit: { label: "Fluid deficit  =", kg: "kg  ×", times10: "× 10 =", unit: "mL" },
  // ICP B20: "bolus" -> "initial fluids (maximum 1000 mL)"
  subtractWarning:
    "Subtract ONLY the initial fluids (10mL/kg, maximum 1000mL) given over 30 minutes to non-shocked patients.\nDO NOT subtract rapid resuscitation boluses given to shocked patients.",
  lessBolus: { label: "Fluid deficit =", sublabel: "(less initial fluids)", minus: "mL  -", equals: "mL  =", unit: "mL" },
  deficitRate: { label: "Deficit replacement =\nrate", divide: "mL  ÷  48 hours  =", unit: "mL/hour" },
  hollidaySegarInfo: "Use Holliday-Segar formula: i.e. 100mL/kg for first 10kg;\n50mL/kg for next 10kg; 20mL/kg thereafter.",
  replacementNote: "Note: deficit is replaced over 48 hours, maintenance\nrate is calculated over 24 hours.",
  maintenance: { label: "Maintenance =\nrate", divide: "mL  ÷  24 hours  =", unit: "mL/hour" },
  startingRate: { label: "STARTING FLUID =", label2: "RATE", qualifier: "(after initial fluids)", plus: "mL/\nhour", unit: "mL/\nhour", plusSign: "+", equalsSign: "=" },
  // ICP B21/B22: balanced crystalloid wording (guideline 5.7.2) in this info box
  plasmalyteInfo: [
    "Balanced crystalloids (e.g. Plasmalyte 148, Hartmann's) may be preferable if the team is familiar with them and has prompt access, as they reduce the risk of hyperchloraemic acidosis. Potassium must be added.",
    "",
    "If potassium is above normal range add potassium to fluids only after the patient has passed urine **or** after the Potassium has fallen to within the normal range.",
  ],
  // ICP B21: isotonic crystalloid; BG already <14 mmol/L -> glucose-containing fluids (guideline 5.7.3)
  startFluids:
    "Once initial fluids or boluses are complete:\nStart an isotonic crystalloid (e.g. 0.9% Sodium Chloride) + 20mmol Potassium Chloride in 500mL at STARTING FLUID RATE as above",
  startFluidsGlucose: "If blood glucose is already <14mmol/L, add glucose (see flow chart 7, page 9)",
  fluidStart: "Fluid start\ntime / date",
  end: "Go to flow chart 5\nINSULIN\nPage 7",
  /** Blank ICP only: hints in the empty boxes and worked examples (from the blank v1.7 PDF). */
  blank: {
    weight: "Patient weight",
    percent: "% Dehydration",
    deficit: "Fluid deficit",
    initialFluids: "Initial fluids\nvolume",
    deficitLess: "Fluid deficit\n(less initial fluids)",
    dailyMaintenance: "Daily fluid\nrequirement",
    maintenanceRate: "Maintenance\nrate",
    deficitRate: "Deficit\nreplacement rate",
    examples: {
      deficit: "e.g. 24kg × 5% × 10 = 1200mL",
      lessBolus: "e.g. 1200mL − 240mL = 960mL",
      deficitRate: "e.g. 960mL ÷ 48 hours = 20.0mL/hour",
      maintenance: "e.g. (for 24kg) (1000mL + 500mL + 80mL) ÷ 24 hours = 65.8mL/hour",
      startingRate: "e.g. 65.8mL/hour + 20.0mL/hour = 85.8mL/hour",
    },
  },
};
