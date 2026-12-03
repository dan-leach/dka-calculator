# 2026 guideline implementation log

Implements the decisions in:

- **ICP**: *BSPED DKA ICP v1.7 review against the 2026 guideline* (03/12/2026) → ICP **v2.0**
- **ALG**: *BSPED DKA overview algorithm review against the 2026 guideline* (03/12/2026) → algorithm **Version 3**

Reference: *Draft BSPED DKA Guideline 2026* (03/12/2026). Section numbers below refer to it.

Status key: **Done** – implemented as decided · **No change** – decision was "No change", "Not needed" or "Don't add" · **OPEN** – awaiting decision · **Check** – implemented with an interpretation that needs confirming.

Where to look:

- ICP wording: `src/pathway/content/` (each change is marked with its review ID in a comment).
- Algorithm wording: `src/algorithm/content.js`.
- Previews (dev only): `/pathway-preview?fixture=a|b|c`, `/pathway-preview?blank=1`, `/algorithm-preview`.

---

## ICP – A. Decisions

| # | Topic | Status | Where |
| -- | ----- | ------ | ----- |
| A1 | Hypokalaemia: stop or reduce insulin | **OPEN** | `fc10-hypokalaemia.js` `PENDING_HYPOKALAEMIA_INSULIN` (printed as a yellow, dashed "DECISION PENDING" box; the renderer refuses to build a pathway in a production bundle while it is present). Algorithm has no hypokalaemia branch (ALG C5 declined), so nothing to change there |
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
| B1 | 2021 → 2026 guideline; version 2.0 | Done | `p01-title.js`; version in `src/assets/fetchConfig.js` (`ICP_VERSIONS.html`) |
| B2 | Typos; appendix 4 page range | Done | `p02-intro.js` (appendix 4 now "Pages 16–18") |
| B3 | Ketones ≥ 3; urine ketones 2+ or greater | Done | `fc01-assessment.js` biochemistry list and DKA criteria |
| B4 | Glucose "≥ 11 mmol/L" only | Done – **Check** | `fc01-assessment.js` info box; also the "Hyperglycaemia (≥11mmol/L)" line in the biochemistry box, for consistency |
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
| B21 | Isotonic crystalloid; BG < 14 → glucose fluids | Done – **Check** | `fc04-fluids.js` `startFluids` / `startFluidsGlucose` (your agreed interpretation). "Once initial bolus is complete" now reads "Once initial fluids or boluses are complete", and the starting-rate qualifier "(after initial fluids)" |
| B22 | Balanced crystalloid wording | Done | `fc04-fluids.js` `plasmalyteInfo` |
| B23 | Early enteral potassium (on FC5) | Done | `fc05-insulin.js` `enteralPotassiumInfo` |
| B24 | 0.05 Units/kg/hour for all; +3SD weight | Done | `fc05-insulin.js` `rateInfo`; FC5 weight box shows the weight used |
| B25 | Defer insulin until K ≥ 3.0; central line | Done – **Check** | `fc05-insulin.js` (your agreed interpretation; oral potassium option removed) |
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
| B44 | "Alert the local diabetes team" on FC8 | Done – **Check** | `fc08-audit.js` `diabetesTeam`: placed on the main path just before "End of DKA Pathway" (guideline 10.4.3 applies to every episode, not just preventable ones) |
| B45 | Typos | Done | `fc08-audit.js` ("adherence"; blank ICP "episode"). The app's audit form still says "adherance" (`src/assets/inputs/auditInputs.js`) |
| B46 | Serial data sheet corrected sodium note | Done | `t01-serial-data.js` |
| B47 | Phosphate/calcium/magnesium columns | No change | – |
| B48 | "protocl" | Done | `t01-serial-data.js` |
| B49 | Early cerebral oedema signs | Done | `fc09-cerebral-oedema.js` |
| B50 | Hypertonic saline preferred 3 mL/kg; mannitol 0.5–1 g/kg; don't delay | Done | `fc09-cerebral-oedema.js`. The "Choose option most readily available" diamond is replaced by a box: "Treat immediately. Do not delay to source either option: give what is available". Calculated volume (mL) and mannitol dose range (g) are pre-filled |
| B51 | Repeat either agent; additive | Done | `fc09-cerebral-oedema.js` |
| B52 | ½ maintenance, 72 hours | No change | – |
| B53 | "Adopt neuroprotective measures" | Done | `fc09-cerebral-oedema.js` |
| B54 | Perfusion / PICU discussion | No change | – |
| B55 | CT with contrast; radiologist | Done | `fc09-cerebral-oedema.js` |
| B56 | Hypokalaemia insulin action | **OPEN** | see A1 |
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
| C9 | HHS wording; consultant paediatrician on duty | Done – **Check** | `appendices.js` "Other complications" ("ketosis in type 2 diabetes" also removed, to match guideline 11.7.3) |
| C10 | Hyperchloraemia, albumin, bicarbonate, oral fluids | No change | ("nausea of vomiting" typo corrected) |

Other corrections made at the same time (typos only): "MONTORING" (FC5), "may repeated" (FC9, wording replaced by B51), "hemodynamic" → "haemodynamic" (FC13), "ml" → "mL" (FC2, FC11).

---

## Overview algorithm (Version 3)

| # | Change | Status | Where (`src/algorithm/content.js`) |
| -- | ------ | ------ | ----- |
| A1 | Potassium bracket unchanged; fluid wording via B8 | Done | `ivTherapy` |
| A2 | Remove "or pH normal" | Done – **Check** | `resolution` (reworded to guideline 10.3.1: alert, tolerating fluids without nausea or vomiting, ketosis resolving) |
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
| B17 | Footnote isotonic crystalloid | Done – **Check** | `fluidsNote` ("Excluding boluses **and initial fluids**", in line with B7) |
| B18 | 3.9 mmol/L or below | Done | `fallingGlucose` |
| B19 | Don't stop IV fluids | Done | `resolution` |
| B20 | Footer | No change | – |
| C1–C5 | Optional additions | No change (declined) | – |

---

## Calculator (DKA Calculator) changes

The ICP v2.0 renderer is written for a **2026 calculation set** from the API. Until the API provides it, `/generate-protocol` in dev will stop with "The care pathway needs the 2026 guideline calculations…".

### Client changes already made

- `GenerateProtocol.vue` sends `guidelineVersion: "2026"` (HTML renderer) or `"2021"` (pdfmake). The current API ignores the field.
- `fetchConfig.js`: the ICP version follows the renderer (v2.0 draft for HTML, v1.7 for pdfmake).

### Client changes still to make (after the API change)

1. `FormOverrideConfirm.vue`: remove the +2SD upper check, the "use +2SD" button and the 75 kg cap list. Keep the −2SD lower check and override.
2. `clinicalInputs.js` `weight.limit`: drop the upper +2SD limit; show "Weight used for calculations: X kg (+3SD for age)" when the API limits the weight.
3. `FormDisclaimer.vue`: replace "+2SDS or 75kg (whichever is lower)" with the +3SD wording.
4. `clinicalInputs.js` shock info: "initial bolus" → "initial fluids".
5. `GenerateProtocol.vue` "show working" panel: change to the 2026 fields (shock bolus, initial fluids, weight used, hypertonic saline, mannitol; no 75 kg limits).
6. `insulinRate` input: already fixed at 0.05 in the UI; it can stop being sent once the API ignores it.
7. `Start.vue`: link to the new blank ICP PDF instead of `/DKA-ICP-v1.7.pdf`.
8. Go-live: set `pathwayRenderer` to `"html"` for production, and `ICP_VERSIONS.html.isDraft` to `false`, at the same time as the API's 2026 calculations go live.

### 2026 calculation set: API response contract

`POST /calculate` with `guidelineVersion: "2026"` returns `calculations`:

```js
{
  guidelineVersion: "2026",
  weight: { actual, used, limit, isCapped },            // used = min(actual, +3SD for age and sex)
  severity: { val, formula, working },                  // unchanged
  shockBolusVolume:    { val, mlsPerKg: 10, cap: 500,  isCapped, formula, working },
  initialFluidsVolume: { val, mlsPerKg: 10, cap: 1000, isCapped, formula, working },
  deficit: {
    percentage: { val, formula, working },             // unchanged
    volume: { val, formula, working },                  // no absolute cap
    volumeLessInitialFluids: { val, initialFluidsToSubtract, formula, working },  // 0 if shocked
    rate: { val, formula, working },
  },
  maintenance: { volume: { val, formula, working }, rate: { val, formula, working } },  // no absolute cap
  startingFluidRate: { val, formula, working },
  insulinRate: { val, unitsPerKgPerHour: 0.05, formula, working },                    // no cap
  glucoseBolusVolume:     { val, mlsPerKg: 3,  formula, working },                     // no cap
  hhsBolusVolume:         { val, mlsPerKg: 20, formula, working },                     // no cap
  hypertonicSalineVolume: { val, mlsPerKg: 3,  formula, working },
  mannitolDose: { min, max, gramsPerKg: [0.5, 1], formula, working },                 // grams
  errors: []
}
```

All weight-based values use `weight.used`. +3SD limit: the guideline 13.6 table row **at or below** the child's age (half-year rows), by sex; 18 years and over use the 18-year row.

Rounding on the ICP: volumes to whole mL, rates to 1 dp, insulin to 2 dp, mannitol to 1 dp (g), weight used to 2 dp.

---

## Flags for clinical review

1. **A1 / B56 (open):** hypokalaemia insulin action. Replace `PENDING_HYPOKALAEMIA_INSULIN` once decided.
2. **Rounding of new pre-filled values** (hypertonic saline to whole mL, mannitol to 1 decimal place in grams): please confirm.
3. **Items marked "Check" above:** implemented with an interpretation; please confirm the wording.
4. **B33:** medical reviews still define severe DKA by pH only, while nursing (B30) includes bicarbonate < 5. This follows the "Not needed" decision, but the two parts of flow chart 6 now differ.
