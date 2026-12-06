/**
 * @file devAutofill.js
 * DEVELOPMENT ONLY: fills every form with a fictitious test patient
 * ("Joe Bloggs") so a care pathway can be generated quickly when testing.
 *
 * Only offered when the client is in development mode (localhost or a "dev."
 * URL; see fetchConfig.js). The episode is marked as a "test" episode, so the
 * audit record created in the development database is flagged as such.
 *
 * No real patient data: the name is the conventional placeholder, the NHS
 * number is from the 999 range reserved by NHS England for testing, and the
 * clinical values mirror the example care pathway (severe DKA, 50 kg, not
 * shocked, new diabetes).
 *
 * Values are set and then each input's own isValid() is run, in form order,
 * so derived state (patient age, centre and ethnic subgroup options, number
 * formatting) is built exactly as if the forms had been completed by hand.
 */
import { data } from "./data.js";
import { config } from "./fetchConfig.js";

/**
 * Date `years` (may be fractional, e.g. 14.7) before today as yyyy-mm-dd, so
 * the test patient never ages out. Uses the same average year length as
 * ageInYears() (validators.js).
 */
function yearsAgo(years) {
  const d = new Date(Date.now() - years * 365.25 * 24 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Fills all inputs for a new (non-retrospective) test episode.
 * @param {Object} [overrides] - synthetic test cases (all optional):
 *   { age (years, may be fractional), sex ("male"|"female"), weight (kg),
 *     pH, bicarbonate, shock (boolean), override (low weight override) }
 * @returns {string[]} labels and errors of any input that failed validation
 *   (empty when every form is complete and valid).
 */
export function fillTestPatient(overrides = {}) {
  const o = overrides;
  const i = data.value.inputs;
  data.value.retrospectiveEpisode = false;

  // Form 1 – disclaimer, form 2 – purpose
  i.legalAgreement.val = true;
  i.episodeType.val = "test";

  // Form 3 – patient details (fictitious)
  i.patientName.val = "Joe Bloggs";
  i.patientDOB.val = yearsAgo(o.age ?? 14);
  i.patientSex.val = o.sex ?? "male";
  i.patientNHS.optOut.val = false;
  i.patientNHS.val = "9990000000";
  i.patientHospNum.val = "";
  // Opt out rather than invent a postcode (it would be sent for IMD lookup).
  i.patientPostcode.val = "";
  i.patientPostcode.optOut.val = true;

  // Form 4 – clinical details (as the example care pathway)
  i.protocolStartDatetime.todayString.build();
  i.protocolStartDatetime.val = i.protocolStartDatetime.todayString.val;
  i.protocolStartDatetime.minDate.build();
  i.protocolStartDatetime.minDateString.build();
  i.protocolStartDatetime.maxDate.build();
  i.protocolStartDatetime.maxDateString.build();
  i.pH.val = o.pH ?? 7.0;
  i.bicarbonate.val = o.bicarbonate ?? 8;
  i.glucose.val = 30;
  i.ketones.val = 6;
  i.weight.val = o.weight ?? 50;
  i.weight.limit.override = !!o.override;
  i.weight.limit.overrideConfirm = !!o.override;
  i.shockPresent.val = o.shock ? "true" : "false";
  i.preExistingDiabetes.val = "false";
  i.insulinDeliveryMethod.val = "";

  // Form 5 – audit details: first region/centre and ethnic group/subgroup
  const region = config.value.regions?.[0];
  i.region.val = region?.name ?? "Other";
  i.region.isValid(); // builds the centre options
  i.centre.val = i.centre.options?.[0] ?? "Other";
  const ethnicGroup = config.value.ethnicGroups?.[0];
  i.ethnicGroup.val = ethnicGroup?.name ?? "";
  i.ethnicGroup.isValid(); // builds the subgroup options
  i.ethnicSubgroup.val = i.ethnicSubgroup.options?.[0] ?? "Unknown";
  i.preventableFactors.options.change("Not yet known");

  // Validate forms 1–5 in order, as the form pages would.
  const problems = [];
  for (const formIndex of [1, 2, 3, 4, 5]) {
    for (const key in i) {
      const input = i[key];
      if (!input.form?.includes(formIndex)) continue;
      const optional = input.optionalForForms?.includes(formIndex);
      if (!input.isValid(optional)) problems.push(`${input.label || key}: ${input.errors || "invalid"}`);
    }
  }
  return problems;
}
