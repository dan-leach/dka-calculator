/**
 * Flow chart 10 – Hypokalaemia — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart910", lower half).
 * Do not edit without clinical sign-off.
 *
 * OPEN ITEM (ICP A1 / B56): whether to temporarily STOP or REDUCE the insulin
 * infusion when potassium falls below 3.0 mmol/L is pending the co-chairs'
 * decision. The action box prints PENDING_HYPOKALAEMIA_INSULIN until then,
 * and model/buildPathwayModel.js refuses to build a pathway in a production
 * bundle while it is present.
 *
 * FLAG: unlike the other charts, flow chart 10 has no sign-off block in the
 * source. Reproduced as printed.
 */
/** Placeholder for the undecided insulin action (ICP A1 / B56). Replace with the agreed wording. */
export const PENDING_HYPOKALAEMIA_INSULIN =
  "[DECISION PENDING – insulin infusion in hypokalaemia: temporarily stop or reduce? (ICP A1/B56)]";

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
      { pending: PENDING_HYPOKALAEMIA_INSULIN }, // ICP A1 / B56: OPEN
      // ICP B57: guideline 11.2.1.ii
      "Start oral or NG potassium at 2mmol/kg/day in divided doses (if not already started), if tolerated",
      "Discuss urgently with PICU as a central line is needed for K^{+} solutions >40mmol/L",
    ],
  },
  end: "Return to\nMAIN PROTOCOL\nsection",
};
