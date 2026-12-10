/**
 * Builds the view model for the HTML care pathway (ICP v2.0, 2026 guideline).
 *
 * Two kinds of document share the same pages:
 *   buildPathwayModel(req)        pre-filled for one patient. `req` is the
 *                                 object GenerateProtocol.vue's
 *                                 prepareWorkerData() produces.
 *   buildBlankPathwayModel(config) the blank ICP for manual completion
 *                                 (published on the BSPED website). No patient
 *                                 data and no calculated values.
 *
 * Calculated values come from the API's 2026 calculation set
 * (`calculations.guidelineVersion === "2026"`; response contract in
 * docs/2026-guideline-implementation.md).
 *
 * This runs entirely in the browser. Patient demographics are never sent to
 * the server; the calculated values arrive from the API without them.
 */
import { buildAuditQrUrl } from "@/assets/auditQrUrl.js";
import calculated from "../content/calculated.js";
import { fill } from "../lib/fill.js";

const DEFAULT_CLIENT_URL = "https://dka-calculator.co.uk";
const DEFAULT_ISPAD_URL = "https://www.ispad.org";

/** The calculation set this renderer is written for. */
export const GUIDELINE_VERSION = "2026";

/** Fixed DKA serial review times, in hours after protocol start (BSPED). */
export const SERIAL_REVIEW_HOURS = [0, 2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42];

const pad = (n) => String(n).padStart(2, "0");
/** UK date dd/mm/yyyy (local time). */
export const ukDate = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
/** 24-hour time hh:mm (local time). */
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
const noCap = { capped: false, message: "" };

/** Every clinical content file, for the pending-item check below. */
const contentModules = import.meta.glob("../content/*.js", { eager: true });

/**
 * Safety net: an undecided clinical item ({ pending } in a content file, see
 * lib/richText.js) must never be printed for clinical use. Allowed in
 * development builds only.
 */
function assertNoPendingContent() {
  if (!import.meta.env.PROD) return;
  for (const [file, mod] of Object.entries(contentModules)) {
    if (JSON.stringify(mod.default ?? {}).includes('"pending"')) {
      throw new Error(`The care pathway contains an undecided clinical item (${file}) and cannot be printed.`);
    }
  }
}

/** Links, document labels and {placeholder} values common to both kinds of document. */
function documentParts(config) {
  const clientUrl = config.client?.url || DEFAULT_CLIENT_URL;
  const links = {
    client: clientUrl,
    clientHost: stripScheme(clientUrl),
    bspedGuidelines: config.organisations.bsped.dkaGuidelines,
    ispad: config.organisations.ispad || DEFAULT_ISPAD_URL,
    sodiumOsmo: config.client?.sodiumOsmoUrl || `${clientUrl}/sodium-osmo`,
    plus3SD: `${clientUrl}/plus3SDtables`,
  };
  const icpMonthYear = config.icp.lastUpdated ? monthYear(config.icp.lastUpdated) : "";
  return {
    links,
    icp: { version: config.icp.version, monthYear: icpMonthYear, isDraft: !!config.icp.isDraft },
    /** Values substituted into {placeholders} in content files (lib/fill.js). */
    vars: {
      clientHost: links.clientHost,
      bspedGuidelines: links.bspedGuidelines,
      bspedGuidelinesHost: stripScheme(links.bspedGuidelines),
      sodiumOsmoHost: stripScheme(links.sodiumOsmo),
      plus3SDHost: stripScheme(links.plus3SD),
      ispad: links.ispad,
      icpVersion: config.icp.version,
      icpMonthYear,
    },
  };
}

/**
 * Pre-filled care pathway for one patient.
 * @param {Object} req - see GenerateProtocol.vue prepareWorkerData()
 * @param {Date} [now] - generation time (injectable for tests)
 */
export function buildPathwayModel(req, now = new Date()) {
  const { calculations: calc, config } = req;
  if (!calc || !config) throw new Error("Calculations and config are required to build the care pathway.");
  if (calc.guidelineVersion !== GUIDELINE_VERSION) {
    throw new Error(
      `The care pathway needs the ${GUIDELINE_VERSION} guideline calculations, but the API returned ` +
        `${calc.guidelineVersion ? `the ${calc.guidelineVersion} set` : "an older calculation format"}. The API needs updating.`,
    );
  }

  assertNoPendingContent();
  const severity = calc.severity.val;
  if (!["severe", "moderate", "mild"].includes(severity)) {
    throw new Error("Unable to select DKA severity");
  }

  const { links, icp, vars } = documentParts(config);
  const start = new Date(req.protocolStartDatetime);
  const weightUsed = fixed(calc.weight.used, 2);
  const weightActual = fixed(calc.weight.actual, 2);
  const insulinPerKg = String(calc.insulinRate.unitsPerKgPerHour);

  const cap = (isCapped, template, extra = {}) =>
    isCapped ? { capped: true, message: fill(template, { weightUsed, weightActual, ...extra }) } : noCap;

  const ic = calculated.inputsCheck;
  const check = (t, v) => fill(t, v);

  return {
    blank: false,
    watermark:
      config.client?.underDevelopment || config.api?.underDevelopment
        ? "DKA Calculator Development Version - Not for clinical use"
        : "",

    versionLabel: `${links.clientHost} (v${config.client.version}/${config.api.version}/${config.icp.version})`,
    icp,
    links,
    vars,

    patient: {
      name: req.patientName,
      dob: formatDob(req.patientDOB),
      idLine: req.patientNHS ? `NHS number: ${req.patientNHS}` : `Hospital number: ${req.patientHospNum}`,
    },
    audit: { id: req.auditID, qrUrl: buildAuditQrUrl(req, links.client) },
    protocolStart: { time: ukTime(start), date: ukDate(start) },
    generated: `${ukTime(now)} ${ukDate(now)}`,

    /** Lines of the "values used" check box on the title page. */
    inputsCheck: {
      weight: calc.weight.isCapped
        ? check(ic.weightCapped, { weight: req.weight, weightUsed })
        : check(ic.weight, { weight: req.weight }),
      pHBicarb: [
        check(ic.pHBicarb, { pH: req.pH }),
        req.bicarbonate ? check(ic.bicarb, { bicarbonate: req.bicarbonate }) : "",
      ].join(" "),
      shock: check(ic.shock, { shock: req.shockPresent }),
      insulin: check(ic.insulin, { insulinPerKg }),
      diabetes: check(ic.diabetes, { diabetes: req.preExistingDiabetes }),
      sex: check(ic.sex, { sex: req.patientSex }),
    },

    /** Values recorded at diagnosis, printed as entered (flow chart 1). */
    initial: { glucose: req.glucose, pH: req.pH, ketones: req.ketones, bicarbonate: req.bicarbonate },

    /** Which branch applies on each chart (drives the green highlight frames). */
    branch: {
      shocked: isTrue(req.shockPresent),
      severity,
      preExistingDiabetes: isTrue(req.preExistingDiabetes),
      pumpStoppedNA: !(req.preExistingDiabetes === "false" || req.insulinDeliveryMethod === "pump"),
    },

    /** Pre-filled calculated values (volumes to whole mL, rates to 1 dp, insulin to 2 dp). */
    values: {
      /** As entered (flow chart 2 records the measured weight). */
      weight: req.weight,
      /** Actual weight limited to +3SD for age: used in every calculation. */
      weightUsed,
      shockBolus: fixed(calc.shockBolusVolume.val),
      initialFluids: fixed(calc.initialFluidsVolume.val),
      deficitPercent: String(calc.deficit.percentage.val),
      deficitVolume: fixed(calc.deficit.volume.val),
      initialFluidsToSubtract: fixed(calc.deficit.volumeLessInitialFluids.initialFluidsToSubtract),
      deficitLessInitialFluids: fixed(calc.deficit.volumeLessInitialFluids.val),
      deficitRate: fixed(calc.deficit.rate.val, 1),
      maintenanceVolume: fixed(calc.maintenance.volume.val),
      maintenanceRate: fixed(calc.maintenance.rate.val, 1),
      startingFluidRate: fixed(calc.startingFluidRate.val, 1),
      insulinPerKg,
      insulinRate: fixed(calc.insulinRate.val, 2),
      glucoseBolus: fixed(calc.glucoseBolusVolume.val),
      hhsBolus: fixed(calc.hhsBolusVolume.val),
      hypertonicSaline: fixed(calc.hypertonicSalineVolume.val),
      mannitolMin: fixed(calc.mannitolDose.min, 1),
      mannitolMax: fixed(calc.mannitolDose.max, 1),
      /** After cerebral oedema treatment: 50% maintenance + deficit over 72 hours. */
      cerebralOedemaRate: fixed(calc.cerebralOedemaFluidRate.val, 1),
    },

    /** Limits applied to calculated values: red asterisk + message. */
    caps: {
      weight: cap(calc.weight.isCapped, calculated.weightCapped),
      weightShort: cap(calc.weight.isCapped, calculated.weightCappedShort),
      shockBolus: cap(calc.shockBolusVolume.isCapped, calculated.shockBolusCapped, { cap: calc.shockBolusVolume.cap }),
      initialFluids: cap(calc.initialFluidsVolume.isCapped, calculated.initialFluidsCapped, {
        cap: calc.initialFluidsVolume.cap,
      }),
    },

    /** Serial data sheet timestamps (local time; setHours handles BST changes). */
    serial: SERIAL_REVIEW_HOURS.map((h) => {
      const d = new Date(req.protocolStartDatetime);
      d.setHours(d.getHours() + h);
      return { hours: h, time: ukTime(d), date: ukDate(d) };
    }),
  };
}

/**
 * Blank care pathway for manual completion: same pages, with empty entry
 * boxes (showing hints and worked examples), no branch highlights, and a
 * generic audit QR code.
 * @param {Object} config - application config (fetchConfig.js)
 */
export function buildBlankPathwayModel(config) {
  assertNoPendingContent();
  const { links, icp, vars } = documentParts(config);
  const values = Object.fromEntries(
    [
      "weight", "weightUsed", "shockBolus", "initialFluids", "deficitPercent", "deficitVolume",
      "initialFluidsToSubtract", "deficitLessInitialFluids", "deficitRate", "maintenanceVolume",
      "maintenanceRate", "startingFluidRate", "insulinPerKg", "insulinRate", "glucoseBolus", "hhsBolus",
      "hypertonicSaline", "mannitolMin", "mannitolMax", "cerebralOedemaRate",
    ].map((k) => [k, null]),
  );
  return {
    blank: true,
    watermark: config.client?.underDevelopment ? "DKA Calculator Development Version - Not for clinical use" : "",
    versionLabel: "",
    icp,
    links,
    vars,
    patient: { name: "", dob: "", idLine: "Hospital / NHS number:" },
    /** Generic link: creates a retrospective episode (no audit ID yet). */
    audit: { id: "", qrUrl: `${links.client}/create-retrospective-episode` },
    protocolStart: { time: "", date: "" },
    generated: "",
    inputsCheck: null,
    initial: { glucose: null, pH: null, ketones: null, bicarbonate: null },
    branch: { shocked: null, severity: null, preExistingDiabetes: null, pumpStoppedNA: false },
    values,
    caps: { weight: noCap, weightShort: noCap, shockBolus: noCap, initialFluids: noCap },
    serial: SERIAL_REVIEW_HOURS.map((h) => ({ hours: h, time: "", date: "" })),
  };
}
