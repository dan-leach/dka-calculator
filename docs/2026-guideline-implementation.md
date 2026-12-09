# 2026 guideline implementation log

Implements the decisions in:

- **ICP**: *BSPED DKA ICP v1.7 review against the 2026 guideline* (03/12/2026) → ICP **v2.0**
- **ALG**: *BSPED DKA overview algorithm review against the 2026 guideline* (03/12/2026) → algorithm **Version 3**

Reference: *Draft BSPED DKA Guideline 2026* (03/12/2026, updated 06/12/2026). Section numbers below refer to it. The latest copies of the guideline and review documents are in `dka-calculator-api/docs/`.

Status key: **Done** – implemented as decided · **No change** – decision was "No change", "Not needed" or "Don't add" · **OPEN** – awaiting decision · **Check** – implemented with an interpretation that needs confirming.

Where to look:

- ICP wording: `src/pathway/content/` (each change is marked with its review ID in a comment).
- Algorithm wording: `src/algorithm/content.js`.
- Previews (dev only): `/pathway-preview?fixture=a|b|c`, `/pathway-preview?blank=1`, `/algorithm-preview`.

---

## ICP – A. Decisions

| # | Topic | Status | Where |
| -- | ----- | ------ | ----- |
| A1 | Hypokalaemia: stop or reduce insulin | Done (decided 06/12/2026) | `fc10-hypokalaemia.js`: "Consider temporarily reducing the insulin rate, or stopping the insulin infusion if the potassium is falling rapidly" (matches guideline 11.2.1(i), updated 06/12/2026). Algorithm has no hypokalaemia branch (ALG C5 declined), so nothing to change there |
| A2 | Pump restart "at least 60 minutes" | Done | see B41 |
| A3 | 2-hour review | No change (ICP already has it) | – |
| A4 | HHS > 33 mmol/L | Done | see B5, B62 |
| A5 | HHS chart content | No change | – |
| A6 | APLS 7th edition weights | Done | see C2 |
| A7 | 0.9% saline glucose fluids | No change | – |
| A8 | Half-hourly neuro obs trigger | No change | – |

## ICP – B. Page-by-page

| # | Change | Status | Where |
| -- | ------ | ------ | ----- |
| B1 | 2021 → 2026 guideline; version 2.0 | Done | `p01-title.js`; version in `src/assets/fetchConfig.js` (`icpVersion`) |
| B2 | Typos; appendix 4 page range | Done | `p02-intro.js` (appendix 4 now "Pages 16–18") |
| B3 | Ketones ≥ 3; urine ketones 2+ or greater | Done | `fc01-assessment.js` biochemistry list and DKA criteria |
| B4 | Glucose "≥ 11 mmol/L" only | Done (confirmed 06/12/2026) | `fc01-assessment.js` info box; also the "Hyperglycaemia (≥11mmol/L)" line in the biochemistry box, for consistency |
| B5 | HHS > 33 mmol/L | Done | `fc01-assessment.js` |
| B6 | "responsible paediatrician" | No change | – |
| B7 | Critical care review alert on FC2 | Done | `fc02-resuscitation.js` `criticalCareWarning` |
| B8 | 100% O₂ then titrate | Done | `fc02-resuscitation.js` (`(only omit if child very well)` removed) |
| B9 | Phosphate, calcium; islet antibodies, TPO | Done | `fc02-resuscitation.js` |
| B10 | Weight info box | No change | – |
| B11 | Shock signs (short) | Done | `fc02-resuscitation.js` `shockSigns` (five markers on three lines to fit; oliguria not included) |
| B12 | Shock bolus: isotonic crystalloid (balanced preferred), max 500 mL | Done | `fc02-resuscitation.js`; repeat boluses also say "maximum 500 mL each" (guideline 3.4.3) |
| B13 | Initial fluids 10 mL/kg, max 1000 mL | Done | `fc02-resuscitation.js` |
| B14 | "bolus" → "initial fluids" | Done | `fc02-resuscitation.js` |
| B15 | Remove "because of the risk of cerebral oedema" | Done | `fc02-resuscitation.js` |
| B16 | Early cerebral oedema signs | Done | `fc02-resuscitation.js` |
| B17 | SGLT2 prompt | No change | – |
| B18 | Weight +3SD for all calculations; fluid overload | Done | `fc04-fluids.js` `weightWarning` (points to appendix 2 for the tables, see C2) |
| B19 | Use the more severe | Done | `fc04-fluids.js` `severityNote` (blue box beside the severity boxes) |
| B20 | "initial fluids (maximum 1000 mL)" | Done | `fc04-fluids.js` |
| B21 | Isotonic crystalloid; BG < 14 → glucose fluids | Done (confirmed 06/12/2026) | `fc04-fluids.js` `startFluids` / `startFluidsGlucose` (your agreed interpretation). "Once initial bolus is complete" now reads "Once initial fluids or boluses are complete", and the starting-rate qualifier "(after initial fluids)" |
| B22 | Balanced crystalloid wording | Done | `fc04-fluids.js` `plasmalyteInfo` |
| B23 | Early enteral potassium (on FC5) | Done | `fc05-insulin.js` `enteralPotassiumInfo` |
| B24 | 0.05 Units/kg/hour for all; +3SD weight | Done | `fc05-insulin.js` `rateInfo`; FC5 weight box shows the weight used |
| B25 | Defer insulin until K ≥ 3.0; central line | Done (wording confirmed 09/12/2026) | `fc05-insulin.js` (your agreed interpretation; oral potassium option removed) |
| B26 | Timing from first bolus / initial fluids | Done | `fc05-insulin.js` |
| B27 | Same cannula, anti-siphon valve | Done | `fc05-insulin.js` `sameCannula` |
| B28 | "Continue" long-acting insulin | Done | `fc05-insulin.js` |
| B29 | Start long-acting insulin by first evening; time/date field | Done | `fc05-insulin.js`; time/date box added |
| B30 | One-to-one nursing, ideally paediatric HDU; severe per 5.2 | Done | `fc06-monitoring.js` |
| B31 | Hourly ketones | Done | `fc06-monitoring.js` |
| B32 | Half-hourly neuro obs end point | Done | `fc06-monitoring.js` |
| B33 | Medical reviews – severe DKA | No change | (medical reviews still say "severe DKA (pH<7.1)"; nursing, B30, now includes bicarbonate < 5) |
| B34 | Remove corrected sodium fluid adjustment | Done | `fc06-monitoring.js` |
| B35 | 12-hourly phosphate, calcium, magnesium | Done | `fc06-monitoring.js` |
| B36 | Re-evaluation wording; no restart; 0.1 not "or greater" | Done | `fc07-ongoing.js` |
| B37 | "i.e." → "e.g." | Done | `fc07-ongoing.js` (also applied to the 10% glucose box, for consistency) |
| B38 | "If for any reason…" | Done | `fc07-ongoing.js` |
| B39 | 3.9 mmol/L or below | Done | `fc07-ongoing.js` |
| B40 | Don't stop IV fluids; MDI long-acting before stopping IV | Done | `fc07-ongoing.js` `switchToSc` |
| B41 | Pump "at least 60 minutes" | Done | `fc07-ongoing.js` |
| B42 | "consider re-starting DKA pathway" | No change | – |
| B43 | Diabetes team prompt | See B44 | – |
| B44 | "Alert the local diabetes team" on FC8 | Done (confirmed 06/12/2026) | `fc08-audit.js` `diabetesTeam`: placed on the main path just before "End of DKA Pathway" (guideline 10.4.3 applies to every episode, not just preventable ones) |
| B45 | Typos | Done | `fc08-audit.js` ("adherence"; blank ICP "episode"). The app's audit form still says "adherance" (`src/assets/inputs/auditInputs.js`) |
| B46 | Serial data sheet corrected sodium note | Done | `t01-serial-data.js` |
| B47 | Phosphate/calcium/magnesium columns | No change | – |
| B48 | "protocl" | Done | `t01-serial-data.js` |
| B49 | Early cerebral oedema signs | Done | `fc09-cerebral-oedema.js` |
| B50 | Hypertonic saline preferred 3 mL/kg; mannitol 0.5–1 g/kg; don't delay | Done | `fc09-cerebral-oedema.js`. The "Choose option most readily available" diamond is replaced by a box: "Treat immediately. Do not delay to source either option: give what is available". Calculated volume (mL) and mannitol dose range (g) are pre-filled |
| B51 | Repeat either agent; additive | Done | `fc09-cerebral-oedema.js` |
| B52 | ½ maintenance, 72 hours | No change to the wording | A pre-filled "Restricted fluid rate" was added beneath it (API `cerebralOedemaFluidRate`, 06/12/2026; see flags) |
| B53 | "Adopt neuroprotective measures" | Done | `fc09-cerebral-oedema.js` |
| B54 | Perfusion / PICU discussion | No change | – |
| B55 | CT with contrast; radiologist | Done | `fc09-cerebral-oedema.js` |
| B56 | Hypokalaemia insulin action | Done | see A1 |
| B57 | Oral/NG potassium 2 mmol/kg/day | Done | `fc10-hypokalaemia.js` |
| B58 | 3.9 mmol/L or below | Done | `fc11-hypoglycaemia.js` |
| B59 | 3 mL/kg of 10% glucose | Done | `fc11-hypoglycaemia.js` |
| B60 | Fluid calculation error; hyperchloraemic acidosis | Done | `fc12-persisting-acidosis.js` |
| B61 | Consider increasing insulin to 0.1 | Done | `fc12-persisting-acidosis.js` `increaseInsulin` (box beside "Check infusion lines…") |
| B62 | HHS > 33 mmol/L | Done | `fc13-hhs.js` |

## ICP – C. Appendices

| # | Change | Status | Where |
| -- | ------ | ------ | ----- |
| C1 | Paediatric GCS (Adelaide/APLS) | Done | `appendices.js` `gcs`; heading and index now "GLASGOW COMA SCALE" |
| C2 | APLS 7th edition weights; pointer to +3SD tables | Done | `appendices.js` `weights` (single column; source line; +3SD note with the BSPED guidelines URL) |
| C3 | Making up IV fluids | No change | – |
| C4 | Corrected sodium rewrite; no effective osmolality; no worked-examples link | Done | `appendices.js` `notes.sodium` (calculator link kept, as agreed) |
| C5 | Hypernatraemia | Done | `appendices.js` `notes.hypernatraemia` |
| C6 | Phosphate (with oral dosing table) | Done | `appendices.js` `notes.sections` "Phosphate" |
| C7 | Thrombosis | Done | `appendices.js` "Risk of venous thrombosis" |
| C8 | KCl 40 mmol/L for gastric losses | Done | `appendices.js` "Fluid losses" |
| C9 | HHS wording; consultant paediatrician on duty | Done (confirmed 06/12/2026) | `appendices.js` "Other complications" ("ketosis in type 2 diabetes" also removed, to match guideline 11.7.3) |
| C10 | Hyperchloraemia, albumin, bicarbonate, oral fluids | No change | ("nausea of vomiting" typo corrected) |

## ICP – E. Review meeting (09/12/2026)

Review of the v2.0 draft by Dan Leach, Neil Wright, James Law and Paddy Robinson; decisions recorded in section E of the ICP review document. Each change is marked "ICP review 09/12/2026" in the content files.

| # | Change | Status | Where |
| -- | ------ | ------ | ----- |
| E1 | FC2: "central" and "peripheral" in bold (signs of shock) | Done | `fc02-resuscitation.js` `shockSigns` |
| E2 | FC2: bold note when the shock bolus is limited to 500 mL (4 × 500 mL < 40 mL/kg; more boluses may be needed). Replaces B12 "Don't add the over-50 kg note" | Done | `fc02-resuscitation.js` `shocked.capNote`; `P04Resuscitation.vue` (box grows only when limited) |
| E3 | FC4: bicarbonate ranges for moderate (5-9.9) and mild (10-14.9). Follow-up (DL, 09/12/2026): ranges spaced ("7.1 - 7.19") and bicarbonate units (mmol/L) added | Done | `fc04-fluids.js` `severity`; severity boxes widened in `P06Fluids.vue` |
| E4 | FC5: fixed 0.05 Units/kg/hour as text, no entry box | Done | `fc05-insulin.js` `calc.rate`; `P07Insulin.vue` |
| E5 | FC5: enteral potassium is in addition to the potassium in the IV fluids | Done | `fc05-insulin.js` `enteralPotassiumInfo` |
| E6 | FC7: "use 500mL…" → "e.g. 500mL…" | Done | `fc07-ongoing.js` `higherRateInfo` |
| E7 | FC7: "Children going onto injections (MDI) should have had long-acting insulin before IV insulin is stopped" | Done | `fc07-ongoing.js` `switchToSc.longActing` |
| E8 | FC9: "Preferred" / "Alternative" on the arrows | Done | `fc09-cerebral-oedema.js`; `P12CerebralOedemaHypokalaemia.vue` |
| E9 | FC12: "within 6-8 hours" | Done | `fc12-persisting-acidosis.js` `increaseInsulin` |
| E10 | Appendix 2: link and QR code to `/plus3SDtables`; new page showing the +3SD tables from `config.weightLimits3SD` | Done | `appendices.js` `weights.plus3SDOnline`; `P15AppendixGcsWeight.vue`; `src/views/Plus3SDTables.vue`; route in `src/router/index.js`. Follow-up (DL, 09/12/2026): appendix retitled "WEIGHT TABLES" (also on the contents page), headings "Estimated weight by age" and "+3SD weight tables", source line under the estimated weight table |

| E11 | Appendix 4, phosphate dosing table: 3-4 divided doses for all age groups (previously 1-2 under 1 month; 2-4 for 1 month and over). Guideline table updated to match (DL, 09/12/2026) | Done | `appendices.js` "Phosphate" `table` |

Checked: the 74 values on `/plus3SDtables` (from the local API config) match guideline 13.6 tables 1 and 2. Ages are shown as "1 year" where the guideline has "1 years".

Other corrections made at the same time (typos only): "MONTORING" (FC5), "may repeated" (FC9, wording replaced by B51), "hemodynamic" → "haemodynamic" (FC13), "ml" → "mL" (FC2, FC11).

---

## Overview algorithm (Version 3)

| # | Change | Status | Where (`src/algorithm/content.js`) |
| -- | ------ | ------ | ----- |
| A1 | Potassium bracket unchanged; fluid wording via B8 | Done | `ivTherapy` |
| A2 | Remove "or pH normal" | Done (confirmed 06/12/2026) | `resolution` (reworded to guideline 10.3.1: alert, tolerating fluids without nausea or vomiting, ketosis resolving) |
| A3 | SC insulin timing | Done | `resolution` |
| A4 | "Reduce maintenance to 50% and replace deficit over 72 hours" | Done | `oedemaManagement` |
| A5 | No C items | No change | – |
| B1 | Version 3, date, based on 2026 guideline | Done | `version` ("Version 3 – 03/12/2026 – based on the BSPED DKA guideline 2026": update the date at publication) |
| B2 | ≥ 11; ketones ≥ 3 or urine 2+ | Done | `biochemistry` |
| B3 | Severity with bicarbonate; bracket | Done | `severity` |
| B4 | Shock signs | Done | `shockSigns` |
| B5 | O₂ then titrate | Done | `resuscitation` |
| B6 | 10 mL/kg max 500 mL isotonic crystalloid; inotropes and critical care | Done | `resuscitation` |
| B7 | "Initial fluids", max 1000 mL | Done | `initialFluids` |
| B8 | Isotonic crystalloid | Done | `ivTherapy` |
| B9 | Insulin 0.05 | Done | `ivTherapy` |
| B10 | Weight cap line | No change | – |
| B11 | "Hourly blood glucose and ketones" | Done | `observations` |
| B12 | CO signs additions | No change | ("show" → "shown" typo corrected) |
| B13 | Hypertonic saline 3 mL/kg or mannitol 0.5–1 g/kg | Done | `oedemaManagement` |
| B14 | See A4 | Done | – |
| B15 | Neuroprotective line | No change | – |
| B16 | Remove restart; add insulin increase; typo | Done | `acidosisManagement` |
| B17 | Footnote isotonic crystalloid | Done (agreed 09/12/2026) | `fluidsNote` ("Excluding boluses **and initial fluids**", in line with B7) |
| B18 | 3.9 mmol/L or below | Done | `fallingGlucose` |
| B19 | Don't stop IV fluids | Done | `resolution` |
| B20 | Footer | No change | – |
| C1–C5 | Optional additions | No change (declined) | – |

---

## Calculator (DKA Calculator) changes

The client supports the 2026 guideline only. The ICP v1.7 pdfmake renderer (`docDef.js`, `imageStore.js`, `webWorker.js`, `pdfFonts.js`), the pdfmake dependency and the v1.7 blank PDF have been removed. The QR encoder was vendored (`src/pathway/lib/qrEnc.js`, identical output).

### Client changes made

- **Weight** (`clinicalInputs.js`, `FormClinicalDetails.vue`):
  - the +2SD upper check and "use +2SD" option are removed
  - no weight check blocks the form and there is no override (changed 08/12/2026): if the weight is more than 2SD below or above the mean for age (`config.weightLimits[sex].lower` / `.upper`, by month of age), an amber message under the weight asks the user to double check it and to continue with it if it is correct
  - when the weight is above +3SD for age, the form says "Calculations will use X kg, the +3SD weight for age". This uses `config.weightLimits3SD`, takes the row at or below the child's age, and is for display only; the API's value is authoritative.
- **`FormOverrideConfirm.vue`** and its route removed (08/12/2026); `weightLimitOverride` is no longer sent, and the care pathway title page no longer shows "weight safety limit override?".
- **`FormDisclaimer.vue`:** weight paragraph rewritten for +3SD (see flags).
- **Insulin rate:** the 0.05/0.1 question is removed from the form and is no longer sent (0.05 Units/kg/hour is applied by the API).
- **`GenerateProtocol.vue`:**
  - prints the HTML pathway only
  - the payload no longer sends `insulinRate`, `use2SD` or `guidelineVersion`
  - "Show working" lists the 2026 calculations.
- **`fetchConfig.js`:** a single ICP version (2.0, draft); no renderer switch.
- **`Start.vue`:** "BSPED 2026 Guidelines"; the backup link points to `/DKA-ICP-v2.0.pdf`; a link to the overview algorithm (`/overview-algorithm`, all builds, "DRAFT" watermark while the ICP is a draft); "What's new" rewritten for 2026.
- **Client version** 3.0 (06/12/2026).
- **Blank ICP audit QR code** points to `/create-retrospective-episode`.
- **Shock-status help text:** "initial fluids" instead of "initial bolus".
- **Show working** includes "Fluid rate after cerebral oedema treatment" (1 dp mL/hour).
- **Dev only:** the test-patient auto-fill takes a synthetic case in the URL, e.g. `/?autofill=1&age=14.7&sex=female&weight=95&pH=7.15&bicarb=12&shock=true` (also `override=1`).

### Still to do

1. **At sign-off:**
   - set `icpIsDraft` to `false`
   - save the blank ICP from `/pathway-preview?blank=1` to `public/DKA-ICP-v2.0.pdf`
   - check printing in Edge, Firefox and Safari.
2. **Start page "What's new" card:** drafted for 2026 from guideline 13.1; wording confirmed 09/12/2026.

`public/localConfig.json` (dev fallback) was regenerated from the local API's `/config` on 06/12/2026. Regenerate it whenever the API config changes. The weight maximum (`validation.weight.max`) stays at **150 kg**: the +3SD limit already caps the weight used, and the maximum is there to catch typing errors.

### 2026 calculation set: API response contract

The API applies the 2026 rules only. `POST /calculate` returns `calculations`:

```js
{
  guidelineVersion: "2026",
  weight: { actual, used, limit, isCapped, formula, working },  // used = min(actual, +3SD for age and sex); limit is an HTML string, e.g. "105.71kg (+3SD weight for male patient aged 17 to under 17.5 years)"
  severity: { val, formula, working },
  shockBolusVolume:    { val, mlsPerKg: 10, cap: 500,  isCapped, formula, limit, working },
  initialFluidsVolume: { val, mlsPerKg: 10, cap: 1000, isCapped, formula, limit, working },
  deficit: {
    percentage: { val, formula, working },
    volume: { val, formula, working },                  // no absolute cap
    volumeLessInitialFluids: { val, initialFluidsToSubtract, formula, working },  // 0 if shocked
    rate: { val, formula, working },
  },
  maintenance: { volume: { val, formula, working }, rate: { val, formula, working } },  // no absolute cap
  startingFluidRate: { val, formula, working },
  insulinRate: { val, unitsPerKgPerHour: 0.05, formula, working },
  glucoseBolusVolume:     { val, mlsPerKg: 3,  formula, working },
  hhsBolusVolume:         { val, mlsPerKg: 20, formula, working },
  hypertonicSalineVolume: { val, mlsPerKg: 3,  formula, working },
  mannitolDose: { min, max, gramsPerKg: [0.5, 1], formula, working },  // grams
  cerebralOedemaFluidRate: {               // mL/hour, after hypertonic saline or mannitol (guideline 11.1.8)
    val, maintenancePercentage: 50, deficitReplacementDuration: 72,
    deficitRate,                           // deficit.volumeLessInitialFluids.val / 72
    maintenanceRate,                       // 50% of maintenance.rate.val
    formula, working,
  },
  errors: []
}
```

All weight-based values use `weight.used`. +3SD limit: the guideline 13.6 table row **at or below** the child's **unrounded** age (half-year rows), by sex; 18 years and over use the 18-year row. `GET /config` serves the tables as `weightLimits3SD`. Only the shock bolus and initial fluids have `limit`/`isCapped`; all numbers are unrounded. For retrospective episodes `calculations` is the string "not done for retrospective episodes".

`POST /calculate` requires `weight` as a JSON number (a string is rejected with a 400). It no longer rejects weights below −2SD for age, and `weightLimitOverride` is no longer sent (API change requested 08/12/2026; `GET /config` to serve the +2SD table `weightLimits.*.upper` again). `insulinRate`, `use2SD` and `guidelineVersion` are ignored if sent.

`GET /config` 2026 keys: `guidelineVersion`, `weightLimits3SD`, `mlsPerKg` (`shockBolus`, `initialFluids`, `glucoseBolus`, `hhsBolus`, `hypertonicSaline`), `maxVolumes` (`shockBolus`, `initialFluids`), `insulin.unitsPerKgPerHour`, `mannitol.gramsPerKg`, `cerebralOedemaFluids` (`maintenancePercentage`, `deficitReplacementDuration`). Removed: `caps`, `indicatorCoordinates`, `weightLimits.*.upper`, `weightLimits.max`, `validation.insulinRate`, `validation.patientAgeMonths`, and the old `mlsPerKg` keys.

Rounding on the ICP: volumes to whole mL, rates to 1 dp (including the cerebral oedema fluid rate), insulin to 2 dp, mannitol to 1 dp (g), weight used to 2 dp.

---

## Flags for clinical review

None outstanding (09/12/2026). Resolved:

1. **A1 / B56:** decided 06/12/2026; ICP matches guideline 11.2.1(i).
2. **B33:** medical reviews still define severe DKA by pH only, while nursing (B30) includes bicarbonate < 5. This follows the "Not needed" decision; accepted for now (06/12/2026).
3. **Algorithm B17** (footnote "Excluding boluses and initial fluids"): agreed 09/12/2026.
4. **ICP B25** (potassium < 3.0 alert wording): confirmed 09/12/2026.
5. **Cerebral oedema fluid rate** (flow chart 9): decided 09/12/2026 (DL). Guideline 11.1.8 means: the maintenance rate calculated in the usual way, halved; plus the deficit calculated in the usual way (less initial fluids where given), replaced over 72 hours instead of 48; the two rates added together. This is what the API calculates (`calculateCerebralOedemaFluidRate`) and the pre-filled ICP shows ("Restricted fluid rate: [X] mL/hour"; the blank ICP shows an empty box). Not on the algorithm (no patient-specific values there).
6. **Disclaimer** (`FormDisclaimer.vue`): weight paragraph (+3SD limit, ±2SD advice to double check the weight) confirmed 09/12/2026.
7. **Short +3SD weight message** ("*Uses X kg (+3SD weight for age).", `calculated.js` `weightCappedShort`) and the FC2 500 mL note: wording confirmed 09/12/2026.

Before submission: printing to be checked in Edge, Firefox and Safari (Chrome checked). Dates updated to 09/12/2026 (ICP last updated, algorithm version label).

Confirmed 06/12/2026: rounding of the new pre-filled values; ICP B4, B21, B44, C9; algorithm A2.
