/**
 * Builds the view model for the HTML care pathway.
 *
 * Input is exactly the object GenerateProtocol.vue's prepareWorkerData()
 * produces for the legacy pdfmake renderer, so both renderers are fed
 * identically. Every formatting rule here mirrors docDef.js (rounding, date
 * format, cap messages, serial review offsets) so the pre-filled values on the
 * new pages are the same as on the old ones. If you change a rule here,
 * change it in docDef.js too while both renderers exist.
 *
 * This runs entirely in the browser. Patient demographics are never sent to
 * the server; the calculated values arrive from the API without them.
 */
import { buildAuditQrUrl } from "@/assets/auditQrUrl.js";

const DEFAULT_CLIENT_URL = "https://dka-calculator.co.uk";
const DEFAULT_ISPAD_URL = "https://www.ispad.org";

/** Fixed DKA serial review times, in hours after protocol start (BSPED). */
export const SERIAL_REVIEW_HOURS = [0, 2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42];

const pad = (n) => String(n).padStart(2, "0");
/** UK date dd/mm/yyyy (local time, as docDef.js). */
export const ukDate = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
/** 24-hour time hh:mm (local time, as docDef.js). */
export const ukTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/**
 * Date of birth as dd/mm/yyyy. An ISO date-only string ("2012-03-04") is
 * formatted from its parts, so it cannot shift a day in time zones west of
 * UTC (new Date("yyyy-mm-dd") is parsed as UTC midnight).
 */
export function formatDob(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str ?? ""));
  if (m) return `${m[3]}/${m[2]}/${m[1]}`;
  return ukDate(new Date(str));
}

const isTrue = (v) => v === true || v === "true";
const fixed = (n, dp = 0) => {
  if (typeof n !== "number" || !Number.isFinite(n)) {
    throw new Error(`Expected a calculated number, received ${JSON.stringify(n)}`);
  }
  return n.toFixed(dp);
};
const stripScheme = (url) => url.replace("https://", "");
const monthYear = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

/**
 * @param {Object} req - see GenerateProtocol.vue prepareWorkerData()
 * @param {Date} [now] - generation time (injectable for tests)
 */
export function buildPathwayModel(req, now = new Date()) {
  const { calculations: calc, config } = req;
  if (!calc || !config) throw new Error("Calculations and config are required to build the care pathway.");

  const clientUrl = config.client?.url || DEFAULT_CLIENT_URL;
  const links = {
    client: clientUrl,
    clientHost: stripScheme(clientUrl),
    bspedGuidelines: config.organisations.bsped.dkaGuidelines,
    ispad: config.organisations.ispad || DEFAULT_ISPAD_URL,
    sodiumOsmo: config.client?.sodiumOsmoUrl || `${clientUrl}/sodium-osmo`,
  };

  const severity = calc.severity.val;
  if (!["severe", "moderate", "mild"].includes(severity)) {
    throw new Error("Unable to select DKA severity");
  }

  const start = new Date(req.protocolStartDatetime);
  const weightMax = config.weightLimits.max;

  const cap = (isCapped, message) => ({ capped: !!isCapped, message: isCapped ? `*${message}` : "" });

  return {
    watermark:
      config.client?.underDevelopment || config.api?.underDevelopment
        ? "DKA Calculator Development Version - Not for clinical use"
        : "",

    versionLabel: `${links.clientHost} (v${config.client.version}/${config.api.version}/${config.icp.version})`,
    icp: {
      version: config.icp.version,
      monthYear: config.icp.lastUpdated ? monthYear(config.icp.lastUpdated) : "",
    },
    links,
    /** Values substituted into {placeholders} in content files (lib/fill.js). */
    vars: {
      clientHost: links.clientHost,
      bspedGuidelines: links.bspedGuidelines,
      bspedGuidelinesHost: stripScheme(links.bspedGuidelines),
      sodiumOsmoHost: stripScheme(links.sodiumOsmo),
      ispad: links.ispad,
      icpVersion: config.icp.version,
      icpMonthYear: config.icp.lastUpdated ? monthYear(config.icp.lastUpdated) : "",
    },

    patient: {
      name: req.patientName,
      dob: formatDob(req.patientDOB),
      idLine: req.patientNHS ? `NHS number: ${req.patientNHS}` : `Hospital number: ${req.patientHospNum}`,
    },
    audit: { id: req.auditID, qrUrl: buildAuditQrUrl(req, clientUrl) },
    protocolStart: { time: ukTime(start), date: ukDate(start) },
    generated: `${ukTime(now)} ${ukDate(now)}`,

    /** Lines of the "values used" check box on the title page (verbatim from docDef.js). */
    inputsCheck: {
      weight: `Weight: ${req.weight}kg (Weight safety limit override? ${req.override})`,
      pHBicarb: `pH: ${req.pH} ${req.bicarbonate ? `Bicarbonate: ${req.bicarbonate} mmol/L` : ""}`,
      shock: `Patient clinically shocked? ${req.shockPresent}`,
      insulin: `Starting insulin infusion rate: ${req.insulinRate} Units/kg/hour`,
      diabetes: `Pre-existing diabetes? ${req.preExistingDiabetes}`,
      sex: `Sex: ${req.patientSex}`,
    },

    /** Values recorded at diagnosis, printed as entered (flow chart 1). */
    initial: { glucose: req.glucose, pH: req.pH, ketones: req.ketones, bicarbonate: req.bicarbonate },

    /** Which branch applies on each chart (drives the green highlight frames). */
    branch: {
      shocked: isTrue(req.shockPresent),
      severity,
      preExistingDiabetes: isTrue(req.preExistingDiabetes),
      // Tick "Pump stopped? N/A" for patients with diabetes who do not use a pump.
      pumpStoppedNA: !(req.preExistingDiabetes === "false" || req.insulinDeliveryMethod === "pump"),
    },

    /** Pre-filled calculated values, rounded exactly as docDef.js. */
    values: {
      weight: req.weight,
      bolus: fixed(calc.bolusVolume.val),
      deficitPercent: String(calc.deficit.percentage.val),
      deficitVolume: fixed(calc.deficit.volume.val),
      bolusToSubtract: fixed(calc.deficit.volumeLessBolus.bolusToSubtract),
      deficitLessBolus: fixed(calc.deficit.volumeLessBolus.val),
      deficitRate: fixed(calc.deficit.rate.val, 1),
      maintenanceVolume: fixed(calc.maintenance.volume.val),
      maintenanceRate: fixed(calc.maintenance.rate.val, 1),
      startingFluidRate: fixed(calc.startingFluidRate.val, 1),
      insulinPerKg: String(parseFloat(req.insulinRate)),
      insulinRate: fixed(calc.insulinRate.val, 2),
      glucoseBolus: fixed(calc.glucoseBolusVolume.val),
      hhsBolus: fixed(calc.hhsBolusVolume.val),
    },

    /** Weight-cap alerts: red asterisk + message (wording verbatim from docDef.js). */
    caps: {
      bolus: cap(calc.bolusVolume.isCapped, `Bolus capped to ${calc.bolusVolume.mlsPerKg}mL/kg for ${weightMax}kg.`),
      deficit: cap(
        calc.deficit.volume.isCapped,
        `Deficit capped to volume for ${weightMax}kg with ${calc.deficit.percentage.val}% dehydration.`,
      ),
      maintenance: cap(calc.maintenance.volume.isCapped, `Maintenance capped to volume for ${weightMax}kg.`),
      insulin: cap(
        calc.insulinRate.isCapped,
        `Insulin rate capped to ${req.insulinRate} Units/kg/hour for ${weightMax}kg.`,
      ),
      glucoseBolus: cap(
        calc.glucoseBolusVolume.isCapped,
        `Glucose bolus capped to ${calc.glucoseBolusVolume.mlsPerKg}mL/kg for ${weightMax}kg.`,
      ),
      hhsBolus: cap(
        calc.hhsBolusVolume.isCapped,
        `HHS bolus capped to ${calc.hhsBolusVolume.mlsPerKg}mL/kg for ${weightMax}kg.`,
      ),
    },

    /** Serial data sheet timestamps (local time; setHours handles BST changes as docDef.js). */
    serial: SERIAL_REVIEW_HOURS.map((h) => {
      const d = new Date(req.protocolStartDatetime);
      d.setHours(d.getHours() + h);
      return { hours: h, time: ukTime(d), date: ukDate(d) };
    }),
  };
}
