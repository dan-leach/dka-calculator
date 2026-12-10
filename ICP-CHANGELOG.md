# ICP and overview algorithm changelog

Clinical content changes to the BSPED Paediatric DKA integrated care pathway (ICP) and the overview algorithm. Item-by-item detail, with the review ID for each change, is in [docs/2026-guideline-implementation.md](docs/2026-guideline-implementation.md).

## ICP v2.0 (draft, 09/12/2026) – 2026 guideline

**Status: draft, awaiting clinical sign-off.**

Built as HTML from this repository (`src/pathway/`) instead of the Lucidchart images. It is now 18 pages (appendix 4 runs over pages 16–18), and there is a pre-filled version (from the DKA Calculator) and a blank version for manual completion. In the PDF, the contents page, "Go to" nodes, page and flow chart references, web and email addresses, and QR codes are clickable links. The blank version's header has no audit ID or protocol start.

Changes from v1.7, in line with the 2026 guideline:

- **Diagnosis:** blood ketones ≥ 3 mmol/L; urine ketones 2+ or greater; glucose ≥ 11 mmol/L; HHS threshold > 33 mmol/L.
- **Resuscitation:** new alert for when to seek urgent critical care review. Oxygen at 100% initially, then titrated. Updated signs of shock. Shock boluses are 10 mL/kg of isotonic crystalloid (balanced fluids preferred), maximum 500 mL each. Non-shocked children get "initial fluids" of 10 mL/kg (maximum 1000 mL), which are subtracted from the deficit. Phosphate and calcium added to the bloods, and islet antibodies and TPO for new diagnoses. More early signs of cerebral oedema.
- **Fluids:**
  - weight is the actual weight up to +3SD for age, for all weight-based calculations, with a caution about fluid overload
- **Title page (pre-filled ICP):** the "values used" box shows the weight without "weight safety limit override?", as the calculator no longer has a weight-limit override (08/12/2026).
  - where pH and bicarbonate disagree, the more severe category is used
  - isotonic crystalloid wording, with balanced crystalloid guidance
  - glucose-containing fluids if blood glucose is already below 14 mmol/L.
- **Insulin:**
  - 0.05 Units/kg/hour for all; 0.1 only if ketosis fails to resolve
  - timing measured from the first bolus or initial fluids
  - insulin to run through the same cannula, with an anti-siphon valve
  - defer insulin until potassium is ≥ 3.0 mmol/L
  - early enteral potassium if potassium is < 4.0 mmol/L
  - long-acting insulin continued, or started no later than the first evening.
- **Monitoring:**
  - hourly ketones
  - half-hourly neuro observations continue for 12 hours (up to 24 if concerns persist)
  - 12-hourly phosphate, calcium and magnesium
  - one-to-one nursing ideally on a paediatric HDU
  - the corrected-sodium fluid-rate adjustment is removed.
- **Ongoing management:**
  - re-evaluation wording updated, and "start the whole protocol again" removed
  - hypoglycaemia threshold now 3.9 mmol/L or below
  - IV fluids must not stop while IV insulin is running
  - long-acting insulin is given before IV insulin stops
  - pumps restart at least 60 minutes before IV insulin stops
  - the local diabetes team is alerted to every episode.
- **Complications:**
  - cerebral oedema: hypertonic saline (2.7% or 3%) 3 mL/kg preferred, with mannitol 0.5–1 g/kg as the alternative; either may be repeated; neuroprotective measures; CT with contrast
  - hypokalaemia: consider temporarily reducing the insulin rate, or stopping the infusion if potassium is falling rapidly; oral or NG potassium
  - hypoglycaemia: 3 mL/kg of 10% glucose
  - persisting acidosis: more causes listed, and consider increasing insulin to 0.1 Units/kg/hour.
- **Appendices:**
  - paediatric GCS (Adelaide/APLS)
  - APLS 7th edition guide weights, with a pointer to the +3SD tables in the guideline
  - corrected sodium as an interpretation tool only
  - new sections on hypernatraemia and phosphate
  - updated thrombosis advice
  - potassium concentration for gastric losses.
- Typos corrected.

### Changes from the ICP review meeting (09/12/2026)

Agreed at a review of the v2.0 draft by Dan Leach, Neil Wright, James Law and Paddy Robinson. Recorded in section E of the ICP review document.

- **Flow chart 2:** "central" and "peripheral" in bold in the signs of shock box. When the shock bolus is limited to 500 mL, a bold note under "If still shocked…" says that 4 boluses of 500 mL are less than 40 mL/kg for the patient and that more boluses may be needed to reach 40 mL/kg.
- **Flow chart 4:** bicarbonate ranges shown for moderate (5 - 9.9mmol/L) and mild (10 - 14.9mmol/L) DKA, as for pH; ranges spaced and bicarbonate units added (DL, 09/12/2026).
- **Flow chart 5:** the insulin rate of 0.05 Units/kg/hour is printed, not an entry box. The enteral potassium box says this is in addition to the standard potassium in the DKA IV fluids.
- **Flow chart 7:** "use 500mL bags…" now "e.g. 500mL bags…"; "Children going onto injections (MDI) should have had long-acting insulin before IV insulin is stopped."
- **Flow chart 9:** "Preferred" and "Alternative" are labels on the arrows to hypertonic saline and mannitol.
- **Flow chart 12:** "If ketones are not falling within 6-8 hours…".
- **Limit messages (pre-filled pathway):** on flow chart 2 the initial fluids "*Limited to the maximum of 1000 mL." message now sits under the volumes, like the shock bolus message. Where the weight is limited to +3SD, the existing "*Calculations use … kg, the +3SD weight for age…" message (with an asterisk) is also shown on the maintenance volume (flow chart 4) and on each flow chart 2 arm whose volume is not already held at its maximum. It is also shown, with asterisks, on every other weight-based value: the glucose bolus (flow chart 11), and in a short form ("*Uses X kg (+3SD weight for age).") on hypertonic saline, mannitol and the restricted fluid rate (flow chart 9) and the HHS bolus (flow chart 13) (09/12/2026).
- **Appendix 4 (phosphate):** oral phosphate in 3-4 divided doses for all age groups (previously 1-2 under 1 month and 2-4 otherwise); the guideline's table has been updated to match.
- **Appendix 2:** retitled "WEIGHT TABLES", with headings "Estimated weight by age" and "+3SD weight tables" (DL, 09/12/2026); link and QR code to the +3SD weight tables on the DKA Calculator website (dka-calculator.co.uk/plus3SDtables), drawn from the same values the calculator uses.

## Overview algorithm Version 3 (draft, 09/12/2026) – 2026 guideline

Built as HTML from this repository (`src/algorithm/`). Still one page.

- **Diagnosis:** glucose ≥ 11 mmol/L; ketones ≥ 3 mmol/L or urine ketones 2+ or greater; severity by pH and/or bicarbonate, now shown as a small table with ranges for both (moderate: pH 7.1 - 7.19, bicarbonate 5 - 9.9 mmol/L; mild: pH 7.2 - 7.29, bicarbonate 10 - 14.9 mmol/L), matching guideline 5.2 and ICP flow chart 4 (09/12/2026).
- **Resuscitation:** signs of shock updated; oxygen titrated after the initial 100%; boluses 10 mL/kg isotonic crystalloid (maximum 500 mL).
- **Initial fluids** (previously "Slow Bolus"): 10 mL/kg, maximum 1000 mL.
- **Intravenous therapy and observations:** isotonic crystalloid; insulin 0.05 Units/kg/hour; hourly glucose and ketones.
- **Cerebral oedema:** hypertonic saline 3 mL/kg or mannitol 0.5–1 g/kg; maintenance reduced to 50% with the deficit replaced over 72 hours.
- **Persisting acidosis:** "consider restarting protocol" removed; consider increasing insulin to 0.1 Units/kg/hour.
- **Hypoglycaemia:** threshold 3.9 mmol/L or below.
- **Resolution:** wording matches the guideline; rapid-acting SC insulin at least 30 minutes before stopping IV insulin (pumps at least 60 minutes); do not stop IV fluids while IV insulin is running.
- **Layout (09/12/2026):** arrowheads restored on the connectors; "Yes" and "No" moved clear of the signs of shock pointer; boxes resized to fit their text.

## ICP v1.7 (December 2025)

Lucidchart/PDF version based on the 2021 guideline, generated with pdfmake. Removed from this branch (v3-development), which supports the 2026 guideline only; it stays live on the production site until v2.0 is deployed.
