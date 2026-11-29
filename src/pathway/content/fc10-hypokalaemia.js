/**
 * Flow chart 10 – Hypokalaemia — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart910", lower half).
 * Do not edit without clinical sign-off.
 *
 * FLAG: unlike the other charts, flow chart 10 has no sign-off block in the
 * source. Reproduced as printed.
 */
export default {
  section: "complications",
  title: "FLOW CHART 10 – HYPOKALAEMIA",
  start: "From\nMAIN PROTOCOL\nsection",
  info: {
    ul: [
      "Following resuscitation, commence potassium immediately in rehydration fluid unless anuria is suspected or there are peaked T waves on ECG",
      "If initial K^{+} level > upper limit of normal range, especially if biochemical evidence of renal impairment, temporarily omit KCl but re-check frequently (e.g. after 1-2 hours) and add KCl to IV fluids once the patient has passed urine or as soon as K^{+} level fallen to within upper limit of normal range",
      "There is always massive depletion of total body K^{+}, although initial plasma levels may be low, normal, or even high. Levels in the blood __will fall__ once insulin is commenced, therefore ensure that **every** 500mL bag of fluid contains **20mmol** potassium chloride (**40mmol/L**)",
    ],
  },
  trigger: "Hypokalaemia\n(K^{+} <3mmol/L)",
  actions: {
    ul: [
      "Use a cardiac monitor and observe frequently for T wave changes",
      "Consider temporarily reducing insulin infusion rate",
      "Discuss urgently with PICU as a central line is needed for K^{+} solutions >40mmol/L",
    ],
  },
  end: "Return to\nMAIN PROTOCOL\nsection",
};
