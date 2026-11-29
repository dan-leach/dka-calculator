/**
 * Table 1 – Serial data sheet — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("table1"). The review times are
 * SERIAL_REVIEW_HOURS in model/buildPathwayModel.js.
 */
export default {
  section: "main",
  title: "TABLE 1 - SERIAL DATA SHEET",
  columns: [
    // FLAG: "protocl" is misspelt in the source (protocol).
    "Time since\nprotocl\nstart (hrs)",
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
    "After entering data values at each timeslot record any changes made on the following line. Record your clinical review and detailed plans in the patient notes. Remember to initial after completing each timeslot entry. Corrected sodium levels should typically rise as blood glucose levels fall during treatment. Corrected sodium levels may give an indication of the risk of cerebral oedema with a falling corrected sodium indicating an excess of free water and an increased risk of cerebral oedema. If corrected sodium levels fall during treatment, discuss with the consultant on call. See appendix 4, page 16.",
  calculatorLink: "**Or, use the corrected sodium / effective osmolality calculator\n{sodiumOsmoHost}**",
};
