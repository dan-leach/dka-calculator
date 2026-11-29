/**
 * Flow chart 4 – Fluids — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart4"). Severity thresholds and
 * dehydration percentages shown here are the printed guidance; the values
 * actually used are calculated server-side (dka-calculator-api). Keep both in
 * step. Do not edit without clinical sign-off.
 *
 * FLAG: docDef.js comments state "Moderate 7%" dehydration; this chart (and
 * the example output) assume 5% for moderate and mild. The comment appears to
 * be wrong — please confirm against the API.
 */
export default {
  section: "main",
  title: "FLOW CHART 4 - FLUIDS",
  start: "From flow chart 3\nSECONDARY\nREVIEW",
  weightWarning:
    "To avoid excessive amounts of fluid in overweight and obese children it is recommended that consideration be given to using a\n**maximum weight of 75kg or 98^{th} centile weight for age**\n(whichever is lower) when calculating both deficit and maintenance requirements.\nPlease refer to the full BSPED guidelines for further information.",
  severityQuestion: "Decide DKA\nseverity",
  severity: {
    severe: "pH <7.1 and/or bicarb. <5\nSEVERE DKA",
    moderate: "pH 7.1-7.19 and/or bicarb. <10\nMODERATE DKA",
    mild: "pH 7.2-7.29 and/or bicarb. <15\nMILD DKA",
  },
  dehydration: { severe: "Assume 10%\ndehydration", moderateMild: "Assume 5%\ndehydration" },
  calculations: "Fluid calculations",
  deficit: { label: "Fluid deficit  =", kg: "kg  ×", times10: "× 10 =", unit: "mL" },
  subtractWarning:
    "Subtract ONLY the 10mL/kg bolus given over 30 minutes to non-shocked patients.\nDO NOT subtract rapid resuscitation boluses given to shocked patients.",
  lessBolus: { label: "Fluid deficit =", sublabel: "(less bolus volume)", minus: "mL  -", equals: "mL  =", unit: "mL" },
  deficitRate: { label: "Deficit replacement =\nrate", divide: "mL  ÷  48 hours  =", unit: "mL/hour" },
  hollidaySegarInfo: "Use Holliday-Segar formula: i.e. 100mL/kg for first 10kg;\n50mL/kg for next 10kg; 20mL/kg thereafter.",
  replacementNote: "Note: deficit is replaced over 48 hours, maintenance\nrate is calculated over 24 hours.",
  maintenance: { label: "Maintenance =\nrate", divide: "mL  ÷  24 hours  =", unit: "mL/hour" },
  startingRate: { label: "STARTING FLUID =", label2: "RATE", qualifier: "(after bolus complete)", plus: "mL/\nhour", unit: "mL/\nhour", plusSign: "+", equalsSign: "=" },
  plasmalyteInfo: [
    "Plasmalyte 148 can be used as an alternative to 0.9% Sodium Chloride but must have added potassium.",
    "",
    "If potassium is above normal range add potassium to fluids only after the patient has passed urine **or** after the Potassium has fallen to within the normal range.",
  ],
  startFluids: "Once initial bolus is complete:\nStart 0.9% Sodium Chloride + 20mmol Potassium Chloride in 500mL at\nSTARTING FLUID RATE as above",
  fluidStart: "Fluid start\ntime / date",
  end: "Go to flow chart 5\nINSULIN\nPage 7",
};
