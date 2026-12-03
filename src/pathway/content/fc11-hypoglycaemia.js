/**
 * Flow chart 11 – Hypoglycaemia — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart1112", upper half).
 * Do not edit without clinical sign-off.
 */
export default {
  section: "complications",
  title: "FLOW CHART 11 – HYPOGLYCAEMIA",
  start: "From\nMAIN PROTOCOL\nsection",
  trigger: "Hypoglycaemia\n(Blood glucose 3.9mmol/L\nor below)", // ICP B58
  bolus: "Give a bolus of **3 mL/kg of 10% Glucose**", // ICP B59
  volume: "Volume:",
  volumeUnit: "mL",
  started: "Started:",
  // FLAG: the source placeholder here was "dd/mm/yy hh:mm"; every other chart
  // uses "hh:mm dd/mm/yyyy". Standardised to the UK four-digit-year format
  // used elsewhere (a placeholder only, not clinical wording).
  startedPlaceholder: "hh:mm dd/mm/yyyy",
  actions: {
    ul: [
      "Increase concentration of glucose in fluids to 10% if not already done",
      "Reduce insulin infusion rate to 0.05 Units/kg/hour if currently running at a faster rate",
      "If insulin infusion already running at 0.05 Units/kg/hour, consider temporarily reducing this for 1 hour",
    ],
  },
  end: "Return to\nMAIN PROTOCOL\nsection",
};
