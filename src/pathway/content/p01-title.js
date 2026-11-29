/**
 * Title page — CLINICAL CONTENT.
 * Transcribed verbatim from BSPED Paediatric DKA ICP v1.7 (Lucidchart export
 * "titlePage") and the overlay text in docDef.js. Do not edit wording without
 * clinical sign-off; record the change in ICP-CHANGELOG.md.
 *
 * {placeholders} are filled from config at run time (see lib/fill.js).
 */
export default {
  section: "none",
  subtitle: "Integrated care pathway for the management of children and young people with",
  heading: "Diabetic Ketoacidosis",
  seniorHelp: "If you are not experienced in managing children in DKA, ask for senior help now.",
  protocolStartedAt: "DKA protocol started at:",
  safety: {
    heading: "IMPORTANT SAFETY NOTES:",
    paragraphs: [
      "These are general guidelines for management. Treatment may need modification to suit the individual patient and these guidelines do not remove the need for frequent detailed reassessments of the individual patient's requirements and specific treatment tailored to those requirements.",
      "",
      // FLAG: refers to the "BSPED DKA 2021 guideline" — confirm this is still
      // the current guideline year for ICP v1.7 (December 2025).
      "This integrated care pathway (ICP) is designed to be used by, or under the supervision of, clinicians experienced in the management of paediatric DKA. It should be used in conjunction with the full BSPED DKA 2021 guideline on which it is based which can be found at: {bspedGuidelines}",
      "",
      "This is part of the official patient care record and should be filed in the patient's notes. All professionals involved must document any intervention carried out. When filling out a flow chart, you must complete the box in the lower right corner of the chart with your signature, name, and the date and time. Any variation from the care plan must be documented.",
    ],
  },
  /** Wording from docDef.js (previously overlaid by pdfmake). */
  inputsCheckIntro:
    "This protocol was generated at {clientHost} and certain elements of the document, such as fluid calculations have been pre-filled. The following values were used and should be checked for accuracy before using this protocol. Please read the disclaimer at the end of this document before use.",
  footer: ["BSPED Paediatric DKA ICP – {icpMonthYear} – Version {icpVersion}", "Dan Leach on behalf of BSPED"],
};
