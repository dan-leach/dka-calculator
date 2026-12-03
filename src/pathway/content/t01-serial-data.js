/**
 * Table 1 – Serial data sheet — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("table1"). The review times are
 * SERIAL_REVIEW_HOURS in model/buildPathwayModel.js.
 */
export default {
  section: "main",
  title: "TABLE 1 - SERIAL DATA SHEET",
  columns: [
    "Time since\nprotocol\nstart (hrs)", // ICP B48: typo
    "Date/time\n(hh:mm\ndd/mm/yyyy)",
    "Blood\nglucose\n(mmol/L)",
    "Blood\nketones\n(mmol/L)",
    "pH",
    "Base\nExcess",
    "Bicarbonate\n(mmol/L)",
    "Sodium\n(mmol/L)",
    "Corrected\nsodium\n(mmol/L)",
    "Potassium\n(mmol/L)",
    "Urea\n(mmol/L)",
    "Fluid\nbalance\n(±mL)",
    "Initial",
  ],
  changes: "Changes:",
  weight: "Weight:",
  /** Review rows (hours after start) whose "Changes" line also records weight. */
  weightAtHours: [14, 26, 38],
  footnote:
    // ICP B46: corrected sodium is not a robust indicator of cerebral oedema risk or a trigger for intervention (guideline 9.4)
    "After entering data values at each timeslot record any changes made on the following line. Record your clinical review and detailed plans in the patient notes. Remember to initial after completing each timeslot entry. Corrected sodium levels should typically rise as blood glucose levels fall during treatment. Monitor corrected sodium as part of the overall assessment of response to treatment; it is not a robust indicator of cerebral oedema risk or a trigger for urgent intervention. See appendix 4, page 16.",
  calculatorLink: "**Or, use the corrected sodium / effective osmolality calculator\n{sodiumOsmoHost}**",
};
