/**
 * Substitutes {name} placeholders in content strings (deeply, through arrays
 * and list objects). Used for values that come from config at run time, such
 * as URLs, so that content files never hard-code them.
 *
 * `_{…}` and `^{…}` (sub/superscript markup) are left untouched. A missing
 * variable throws rather than printing a blank into a clinical document.
 */
const PLACEHOLDER = /(?<![_^])\{(\w+)\}/g;

export function fill(content, vars) {
  if (typeof content === "string") {
    return content.replace(PLACEHOLDER, (_, key) => {
      if (!(key in vars) || vars[key] == null) throw new Error(`No value for {${key}} in pathway content`);
      return String(vars[key]);
    });
  }
  if (Array.isArray(content)) return content.map((c) => fill(c, vars));
  if (content && typeof content === "object") {
    return Object.fromEntries(Object.entries(content).map(([k, v]) => [k, fill(v, vars)]));
  }
  return content;
}
