/**
 * SYNTHETIC test data for the care pathway preview and checks.
 *
 * No real patient data: names are "TEST PATIENT", NHS numbers are from the
 * 999 range reserved by NHS England for testing, and all clinical values are
 * invented. Request objects have the same shape as
 * GenerateProtocol.vue prepareWorkerData().
 *
 * Calculated values are arithmetically consistent with the inputs so that
 * visual checks are meaningful, but they are NOT a reference for the
 * server-side calculations (those are tested in dka-calculator-api).
 */
const config = {
  client: {
    url: "https://dka-calculator.co.uk",
    sodiumOsmoUrl: "https://dka-calculator.co.uk/sodium-osmo",
    version: "2.9",
    underDevelopment: false,
  },
  api: { version: "1.7", underDevelopment: false },
  icp: { version: "1.7", lastUpdated: "2025-12-21", isDraft: false },
  organisations: {
    bsped: { dkaGuidelines: "https://www.bsped.org.uk/clinical-resources/bsped-dka-guidelines/" },
    ispad: "https://www.ispad.org",
  },
  weightLimits: { max: 75 },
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

/** A: severe DKA, not shocked, new diabetes, 50 kg — mirrors the example PDF. */
export const fixtureA = {
  ...base,
  weight: "50.00",
  override: false,
  pH: "7.00",
  bicarbonate: "8.0",
  glucose: "30.0",
  ketones: "6.0",
  shockPresent: "false",
  preExistingDiabetes: "false",
  insulinDeliveryMethod: "",
  insulinRate: "0.05",
  calculations: {
    severity: { val: "severe" },
    bolusVolume: { val: 500, isCapped: false, mlsPerKg: 10 },
    deficit: {
      percentage: { val: 10 },
      volume: { val: 5000, isCapped: false },
      volumeLessBolus: { val: 4500, bolusToSubtract: 500 },
      rate: { val: 93.75 },
    },
    maintenance: { volume: { val: 2100, isCapped: false }, rate: { val: 87.5 } },
    startingFluidRate: { val: 181.25 },
    insulinRate: { val: 2.5, isCapped: false },
    glucoseBolusVolume: { val: 100, isCapped: false, mlsPerKg: 2 },
    hhsBolusVolume: { val: 1000, isCapped: false, mlsPerKg: 20 },
  },
};

/**
 * B: moderate DKA, shocked, known diabetes on pens, above the weight cap.
 * Exercises every cap asterisk/message, the N/A tick and the hospital number.
 */
export const fixtureB = {
  ...base,
  patientNHS: "",
  patientHospNum: "TEST-0001",
  patientSex: "female",
  auditID: "TEST02",
  weight: "82.00",
  override: true,
  pH: "7.15",
  bicarbonate: "",
  glucose: "24.5",
  ketones: "4.2",
  shockPresent: "true",
  preExistingDiabetes: "true",
  insulinDeliveryMethod: "pen",
  insulinRate: "0.1",
  calculations: {
    severity: { val: "moderate" },
    bolusVolume: { val: 750, isCapped: true, mlsPerKg: 10 },
    deficit: {
      percentage: { val: 5 },
      volume: { val: 3750, isCapped: true },
      volumeLessBolus: { val: 3750, bolusToSubtract: 0 },
      rate: { val: 78.125 },
    },
    maintenance: { volume: { val: 2600, isCapped: true }, rate: { val: 108.333 } },
    startingFluidRate: { val: 186.458 },
    insulinRate: { val: 7.5, isCapped: true },
    glucoseBolusVolume: { val: 150, isCapped: true, mlsPerKg: 2 },
    hhsBolusVolume: { val: 1500, isCapped: true, mlsPerKg: 20 },
  },
};

export const fixtures = { a: fixtureA, b: fixtureB };
