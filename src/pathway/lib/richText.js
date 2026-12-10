/**
 * Minimal, safe rich-text renderer for clinical content strings.
 *
 * Content files contain plain strings with a tiny inline markup so that
 * wording stays readable and diff-able in version control. Nothing is ever
 * passed through v-html, so content cannot inject markup or scripts.
 *
 * Inline markup:
 *   **bold**        __underline__        ~italic~
 *   _{sub}  e.g. SpO_{2}, Na_{corr}       ^{sup}  e.g. 98^{th}, K^{+}
 *   \n              line break
 *
 * Block structure (the `content` value of <RichText>):
 *   "string"                      one paragraph
 *   ["para", "para"]              several paragraphs
 *   { ul: ["item", "item"] }      bulleted list (disc)
 *   { ul: [{ text: "item", ul: ["sub-item"] }] }   nested list (circle)
 *   ""                            an empty line (spacer)
 *   { pending: "text" }           an undecided clinical item: printed in a
 *                                 highlighted, dashed box (also allowed as a
 *                                 list item). Never ship one to production.
 */
import { h } from "vue";
import { linkify } from "./links.js";

const TOKENS = /(\*\*|__|~|_\{|\^\{|\}|\n)/;
const TOGGLES = { "**": "strong", __: "u", "~": "em" };

/**
 * Plain text as strings and <a> VNodes: web addresses, "page N" and
 * "flow chart N" become links (see lib/links.js). `opts.links === false`
 * leaves the text unlinked; `opts.idPrefix` enables page links.
 */
function textWithLinks(text, opts) {
  if (opts.links === false) return [text];
  return linkify(text, opts.idPrefix, opts.lastPage).map((part) =>
    typeof part === "string"
      ? part
      : h(
          "a",
          {
            class: "pw-link",
            href: part.href,
            ...(part.external ? { target: "_blank", rel: "noopener" } : {}),
          },
          part.text,
        ),
  );
}

/** Parses one string of inline markup into an array of VNodes / strings. */
export function renderInline(str, opts = {}) {
  if (str == null) return [];
  const root = { children: [] };
  const stack = [root];
  for (const part of String(str).split(TOKENS)) {
    if (!part) continue;
    const top = stack[stack.length - 1];
    if (part === "\n") {
      top.children.push(h("br"));
    } else if (TOGGLES[part]) {
      if (top.marker === part) {
        stack.pop();
        stack[stack.length - 1].children.push(h(top.tag, top.children));
      } else {
        stack.push({ marker: part, tag: TOGGLES[part], children: [] });
      }
    } else if (part === "_{" || part === "^{") {
      stack.push({ marker: "}", tag: part === "_{" ? "sub" : "sup", children: [] });
    } else if (part === "}" && top.marker === "}") {
      stack.pop();
      stack[stack.length - 1].children.push(h(top.tag, top.children));
    } else {
      top.children.push(...textWithLinks(part, opts));
    }
  }
  if (stack.length > 1) {
    // Fail loudly: an unclosed marker would silently mis-render clinical text.
    throw new Error(`Unclosed markup "${stack[stack.length - 1].marker}" in: ${str}`);
  }
  return root.children;
}

function renderList(items, opts) {
  return h(
    "ul",
    items.map((item) =>
      typeof item === "string"
        ? h("li", renderInline(item, opts))
        : item.pending
          ? h("li", { class: "pw-pending" }, renderInline(item.pending, opts))
          : h("li", [...renderInline(item.text, opts), item.ul ? renderList(item.ul, opts) : null]),
    ),
  );
}

/** Renders a block (string, list object or array of blocks) to VNodes. */
export function renderBlocks(content, opts = {}) {
  if (content == null) return [];
  if (Array.isArray(content)) return content.flatMap((b) => renderBlocks(b, opts));
  if (typeof content === "string") {
    return [h("p", content === "" ? [h("br")] : renderInline(content, opts))];
  }
  if (content.ul) return [renderList(content.ul, opts)];
  if (content.pending) return [h("p", { class: "pw-pending" }, renderInline(content.pending, opts))];
  throw new Error(`Unrecognised content block: ${JSON.stringify(content)}`);
}
