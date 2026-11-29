/**
 * Positioning helpers. Every chart element is placed on the A4 page with an
 * `at` array in millimetres, measured from the top-left corner of the page:
 *
 *   at: [x, y, width, height]
 *
 * Width and height are optional (omit for free-flowing text).
 */

/** Validates an `at` prop. Used as a Vue prop validator. */
export function isAt(at) {
  return (
    Array.isArray(at) &&
    at.length >= 2 &&
    at.length <= 4 &&
    at.every((n) => typeof n === "number" && Number.isFinite(n))
  );
}

/** Converts an `at` array into an absolute-positioning style object. */
export function atStyle(at) {
  const [x, y, w, h] = at;
  const style = { position: "absolute", left: `${x}mm`, top: `${y}mm` };
  if (w != null) style.width = `${w}mm`;
  if (h != null) style.height = `${h}mm`;
  return style;
}

/** Shared prop definition so every positioned component validates `at`. */
export const atProp = { type: Array, required: true, validator: isAt };

/** Font-size prop shared by text-bearing components. */
export const sizeProp = {
  type: String,
  default: "s",
  validator: (v) => ["xxs", "xs", "s", "m", "l", "xl", "xxl", "data", "calc"].includes(v),
};
