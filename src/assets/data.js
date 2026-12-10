import { data } from "./inputs/dataRef.js";
import { disclaimerInputs } from "./inputs/disclaimerInputs.js";
import { patientInputs } from "./inputs/patientInputs.js";
import { clinicalInputs } from "./inputs/clinicalInputs.js";
import { auditInputs } from "./inputs/auditInputs.js";
import { retrospectiveInputs } from "./inputs/retrospectiveInputs.js";
import { sodiumInputs } from "./inputs/sodiumInputs.js";

/**
 * Central data store for the DKA Calculator.
 * Assembled here from domain-specific input files, then re-exported.
 *
 * All views continue to import { data } from "../assets/data.js" unchanged.
 *
 * Form index reference:
 *   1 — Disclaimer
 *   2 — Protocol purpose
 *   3 — Patient details
 *   4 — Clinical details
 *   5 — Audit details
 *   6 — Sodium / osmolality calculator
 *   7 — Retrospective audit update
 *   8 — Check retrospective status
 *   9 — Add retrospective patient hash
 */
data.value = {
  /**
   * Form-level helpers. Does not hold any reactive state itself — it only
   * exposes utility methods that operate over `data.value.inputs`.
   */
  form: {
    /**
     * Checks whether every required input for the given form index is valid.
     *
     * Iterates over all entries in `data.value.inputs` and, for each input
     * whose `form` array includes `formIndex`, calls `input.isValid()`.
     * An input is treated as optional (and therefore skipped when blank) if
     * its `optionalForForms` array includes `formIndex`.
     *
     * Form index reference:
     *   1 — Disclaimer          (disclaimerInputs)
     *   2 — Protocol purpose    (no dedicated inputs; navigation gate only)
     *   3 — Patient details     (patientInputs)
     *   4 — Clinical details    (clinicalInputs)
     *   5 — Audit details       (auditInputs)
     *   6 — Sodium / osmolality (sodiumInputs)
     *   7 — Retrospective audit update   (retrospectiveInputs)
     *   8 — Check retrospective status   (retrospectiveInputs)
     *   9 — Add retrospective patient hash (retrospectiveInputs)
     *
     * @param {number} formIndex - The 1-based index of the form to validate.
     * @returns {boolean} True when every required input for that form passes
     *   its own `isValid()` check; false as soon as any required input fails.
     */
    isValid(formIndex) {
      let isValid = true;
      for (let i in data.value.inputs) {
        let input = data.value.inputs[i];
        let isOptional = false;
        if (input.optionalForForms) {
          if (input.optionalForForms.includes(formIndex)) isOptional = true;
        }
        if (input.form && input.form.includes(formIndex)) {
          if (!input.isValid(isOptional)) isValid = false;
        }
      }
      return isValid;
    },
  },

  /**
   * Flat map of every user-facing input field keyed by input name.
   * Built by spreading the domain-specific input modules defined in
   * `src/assets/inputs/`. Each value is an input descriptor object that
   * carries the current value, validation state, and metadata (e.g. which
   * form(s) it belongs to, whether it is optional for certain forms).
   * This object is the single source of truth for all form field data.
   */
  inputs: {
    ...disclaimerInputs,
    ...patientInputs,
    ...clinicalInputs,
    ...auditInputs,
    ...retrospectiveInputs,
    ...sodiumInputs,
  },

  /**
   * Derived clinical calculations produced by the calculations engine
   * (`src/assets/calculations.js`). Populated once the user advances past
   * the clinical-details form (form 4) and cleared/reset whenever the
   * patient inputs change significantly. Individual keys mirror the names
   * used in the results views (e.g. fluid volumes, insulin rates, sodium
   * correction values). Empty object `{}` until calculations are run.
   */
  calculations: {},

  /**
   * Unique identifier for the current audit submission, assigned by the
   * back-end when an audit record is first created (form 5). Used in
   * subsequent API calls (retrospective update, hash lookup) to reference
   * the same episode. Reset to an empty string `""` when the calculator is
   * reset or a new patient session starts.
   */
  auditID: "",

  /**
   * Flag that indicates whether the current session is in retrospective-
   * audit mode (forms 7–9). Set to `true` when the clinician selects the
   * retrospective path; remains `false` for standard prospective use.
   * Controls which navigation branches and form sections are rendered.
   */
  retrospectiveEpisode: false,
};

export { data };
