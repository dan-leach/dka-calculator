/**
 * SYNTHETIC test data for the care pathway preview and checks.
 *
 * No real patient data: names are "TEST PATIENT", NHS numbers are from the
 * 999 range reserved by NHS England for testing, and all clinical values are
 * invented. Request objects have the same shape as
 * GenerateProtocol.vue prepareWorkerData(); `calculations` follows the API's
 * 2026 calculation set (docs/2026-guideline-implementation.md).
 *
 * Calculated values were worked by hand from the inputs (2026 rules: weight
 * limited to +3SD for age, guideline 13.6; shock bolus 10 mL/kg max 500 mL;
 * initial fluids 10 mL/kg max 1000 mL; insulin 0.05 Units/kg/hour; glucose
 * bolus 3 mL/kg; hypertonic saline 3 mL/kg; mannitol 0.5–1 g/kg; after
 * cerebral oedema 50% maintenance + deficit over 72 hours). They are
 * NOT a reference for the server-side calculations, which are tested in
 * dka-calculator-api.
 */
const config = {
  client: {
    url: "https://dka-calculator.co.uk",
    sodiumOsmoUrl: "https://dka-calculator.co.uk/sodium-osmo",
    version: "3.0",
    underDevelopment: false,
  },
  api: { version: "2.0", underDevelopment: false },
  icp: { version: "2.0", lastUpdated: "2026-12-03", isDraft: true },
  organisations: {
    bsped: { dkaGuidelines: "https://www.bsped.org.uk/clinical-resources/bsped-dka-guidelines/" },
    ispad: "https://www.ispad.org",
  },
};

const base = {
  patientName: "TEST PATIENT",
  patientDOB: "2012-03-04",
  patientNHS: "9990000000",
  patientHospNum: "",
  patientPostcode: "",
  patientSex: "male",
  region: "Test region",
  centre: "Test centre",
  ethnicGroup: "",
  ethnicSubgroup: "",
  preventableFactors: [],
  protocolStartDatetime: "2026-11-29T09:48",
  patientStart: "2026-11-29T09:48",
  auditID: "TEST01",
  config,
};

/** A: severe DKA, not shocked, new diabetes, 50 kg boy aged 14.7 (+3SD 95.05 kg: not limited). */
export const fixtureA = {
  ...base,
  weight: "50.00",
  pH: "7.00",
  bicarbonate: "8.0",
  glucose: "30.0",
  ketones: "6.0",
  shockPresent: "false",
  preExistingDiabetes: "false",
  insulinDeliveryMethod: "",
  calculations: {
    guidelineVersion: "2026",
    weight: { actual: 50, used: 50, limit: "95.05kg (+3SD weight for male patient aged 14.5 to under 15 years)", isCapped: false },
    severity: { val: "severe" },
    shockBolusVolume: { val: 500, mlsPerKg: 10, cap: 500, isCapped: false },
    initialFluidsVolume: { val: 500, mlsPerKg: 10, cap: 1000, isCapped: false },
    deficit: {
      percentage: { val: 10 },
      volume: { val: 5000 },
      volumeLessInitialFluids: { val: 4500, initialFluidsToSubtract: 500 },
      rate: { val: 93.75 },
    },
    maintenance: { volume: { val: 2100 }, rate: { val: 87.5 } },
    startingFluidRate: { val: 181.25 },
    insulinRate: { val: 2.5, unitsPerKgPerHour: 0.05 },
    glucoseBolusVolume: { val: 150, mlsPerKg: 3 },
    hhsBolusVolume: { val: 1000, mlsPerKg: 20 },
    hypertonicSalineVolume: { val: 150, mlsPerKg: 3 },
    mannitolDose: { min: 25, max: 50, gramsPerKg: [0.5, 1] },
    cerebralOedemaFluidRate: { val: 106.25, maintenancePercentage: 50, deficitReplacementDuration: 72, deficitRate: 62.5, maintenanceRate: 43.75 },
  },
};

/**
 * B: moderate DKA, shocked, known diabetes on pens, 95 kg girl aged 14.7:
 * weight limited to +3SD (85.94 kg) and the shock bolus to 500 mL.
 * Also exercises the N/A tick and the hospital number.
 */
export const fixtureB = {
  ...base,
  patientNHS: "",
  patientHospNum: "TEST-0001",
  patientSex: "female",
  auditID: "TEST02",
  weight: "95.00",
  pH: "7.15",
  bicarbonate: "",
  glucose: "24.5",
  ketones: "4.2",
  shockPresent: "true",
  preExistingDiabetes: "true",
  insulinDeliveryMethod: "pen",
  calculations: {
    guidelineVersion: "2026",
    weight: { actual: 95, used: 85.94, limit: "85.94kg (+3SD weight for female patient aged 14.5 to under 15 years)", isCapped: true },
    severity: { val: "moderate" },
    shockBolusVolume: { val: 500, mlsPerKg: 10, cap: 500, isCapped: true },
    initialFluidsVolume: { val: 859.4, mlsPerKg: 10, cap: 1000, isCapped: false },
    deficit: {
      percentage: { val: 5 },
      volume: { val: 4297 },
      volumeLessInitialFluids: { val: 4297, initialFluidsToSubtract: 0 },
      rate: { val: 89.5208 },
    },
    maintenance: { volume: { val: 2818.8 }, rate: { val: 117.45 } },
    startingFluidRate: { val: 206.9708 },
    insulinRate: { val: 4.297, unitsPerKgPerHour: 0.05 },
    glucoseBolusVolume: { val: 257.82, mlsPerKg: 3 },
    hhsBolusVolume: { val: 1718.8, mlsPerKg: 20 },
    hypertonicSalineVolume: { val: 257.82, mlsPerKg: 3 },
    mannitolDose: { min: 42.97, max: 85.94, gramsPerKg: [0.5, 1] },
    cerebralOedemaFluidRate: { val: 118.405, maintenancePercentage: 50, deficitReplacementDuration: 72, deficitRate: 59.68, maintenanceRate: 58.725 },
  },
};

/**
 * C: guideline 13.2 example 3 – severe DKA, not shocked, new diabetes, 140 kg
 * boy aged 17.2: weight limited to +3SD (105.71 kg) and initial fluids to 1000 mL.
 */
export const fixtureC = {
  ...base,
  patientDOB: "2009-09-01",
  auditID: "TEST03",
  weight: "140.00",
  pH: "7.05",
  bicarbonate: "4.0",
  glucose: "28.0",
  ketones: "5.5",
  shockPresent: "false",
  preExistingDiabetes: "false",
  insulinDeliveryMethod: "",
  calculations: {
    guidelineVersion: "2026",
    weight: { actual: 140, used: 105.71, limit: "105.71kg (+3SD weight for male patient aged 17 to under 17.5 years)", isCapped: true },
    severity: { val: "severe" },
    shockBolusVolume: { val: 500, mlsPerKg: 10, cap: 500, isCapped: true },
    initialFluidsVolume: { val: 1000, mlsPerKg: 10, cap: 1000, isCapped: true },
    deficit: {
      percentage: { val: 10 },
      volume: { val: 10571 },
      volumeLessInitialFluids: { val: 9571, initialFluidsToSubtract: 1000 },
      rate: { val: 199.3958 },
    },
    maintenance: { volume: { val: 3214.2 }, rate: { val: 133.925 } },
    startingFluidRate: { val: 333.3208 },
    insulinRate: { val: 5.2855, unitsPerKgPerHour: 0.05 },
    glucoseBolusVolume: { val: 317.13, mlsPerKg: 3 },
    hhsBolusVolume: { val: 2114.2, mlsPerKg: 20 },
    hypertonicSalineVolume: { val: 317.13, mlsPerKg: 3 },
    mannitolDose: { min: 52.855, max: 105.71, gramsPerKg: [0.5, 1] },
    cerebralOedemaFluidRate: { val: 199.89, maintenancePercentage: 50, deficitReplacementDuration: 72, deficitRate: 132.93, maintenanceRate: 66.9625 },
  },
};

/** Config for the blank ICP preview (blank=1). */
export const blankConfig = config;

/**
 * D (layout check only): as B, but with the weight limited to +3SD while the
 * shock bolus and initial fluids stay under their maximums, so FC2 shows the
 * +3SD weight message in both arms. Only the FC2 volumes are recalculated;
 * the other values are B's.
 */
export const fixtureD = {
  ...fixtureB,
  auditID: "TEST04",
  weight: "30.00",
  calculations: {
    ...fixtureB.calculations,
    weight: { actual: 30, used: 20.95, limit: "20.95kg (+3SD weight for female patient aged 3 to under 3.5 years)", isCapped: true },
    shockBolusVolume: { val: 209.5, mlsPerKg: 10, cap: 500, isCapped: false },
    initialFluidsVolume: { val: 209.5, mlsPerKg: 10, cap: 1000, isCapped: false },
  },
};

export const fixtures = { a: fixtureA, b: fixtureB, c: fixtureC, d: fixtureD };
