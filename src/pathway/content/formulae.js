/**
 * Formulae printed on the serial data sheet and in appendix 4 — CLINICAL
 * CONTENT. Transcribed from the equation images in ICP v1.7
 * (imageStore equation1–3). Do not edit without clinical sign-off.
 *
 * Token types (rendered by components/Formula.vue):
 *   "="  "+"  "×"  "−"        operators
 *   { v: "Na", sub: "corr" }  variable with optional subscript
 *   { n: "32" }               number
 *   { frac: [num, den] }      fraction (each side a token list)
 *   { paren: [tokens] }       bracketed group
 */
export default {
  correctedSodium: [
    { v: "Na", sub: "corr" },
    "=",
    { v: "Na", sub: "measured" },
    "+",
    { paren: [{ frac: [[{ v: "Glucose" }, "−", { n: "5.6" }], [{ n: "3.5" }]] }] },
  ],
  baseExcessChloride: [
    { v: "BE", sub: "due to chloride" },
    "=",
    { paren: [{ v: "Sodium" }, "−", { v: "Chloride" }] },
    "−",
    { n: "32" },
  ],
  baseExcessAlbumin: [
    { v: "BE", sub: "due to albumin" },
    "=",
    { n: "0.25" },
    "×",
    { paren: [{ n: "42" }, "−", { v: "Albumin" }] },
  ],
};
