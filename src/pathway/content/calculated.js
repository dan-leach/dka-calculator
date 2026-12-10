/**
 * Wording printed next to CALCULATED values (pre-filled ICP only) — CLINICAL
 * CONTENT. New for ICP v2.0 (2026 guideline): replaces the v1.7 "capped to
 * … for 75kg" messages, which were built into docDef.js. Do not edit without
 * clinical sign-off; record changes in ICP-CHANGELOG.md.
 *
 * {placeholders} are filled by model/buildPathwayModel.js.
 */
export default {
  /** ICP B18 / guideline 4.3.4: actual weight, limited to +3SD for age. */
  weightCapped: "*Calculations use {weightUsed} kg, the +3SD weight for age (actual weight {weightActual} kg).",
  /**
   * Short form of weightCapped for narrow boxes (flow chart 9 hypertonic
   * saline, mannitol and restricted fluid rate; flow chart 13 HHS bolus).
   * New wording, confirmed by DL 09/12/2026.
   */
  weightCappedShort: "*Uses {weightUsed} kg (+3SD weight for age).",
  /** ICP B12 / guideline 3.4.2: maximum 500 mL per resuscitation bolus. */
  shockBolusCapped: "*Limited to the maximum of {cap} mL per bolus.",
  /** ICP B13 / guideline 3.5.1: initial fluids maximum 1000 mL. */
  initialFluidsCapped: "*Limited to the maximum of {cap} mL.",
  /** Title page "values used" box. */
  inputsCheck: {
    weight: "Weight: {weight} kg",
    weightCapped: "Weight: {weight} kg, calculations use {weightUsed} kg (+3SD for age)",
    pHBicarb: "pH: {pH}",
    bicarb: "Bicarbonate: {bicarbonate} mmol/L",
    shock: "Patient clinically shocked? {shock}",
    insulin: "Starting insulin infusion rate: {insulinPerKg} Units/kg/hour",
    diabetes: "Pre-existing diabetes? {diabetes}",
    sex: "Sex: {sex}",
  },
};
