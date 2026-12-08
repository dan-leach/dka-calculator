/**
 * Links inside the care pathway (followed on screen and kept as clickable
 * links when printed to PDF).
 *
 * - Internal: every page has the id `${idPrefix}-page-${n}` (PathwayPage.vue).
 *   The prefix differs between the on-screen and print copies of the same
 *   document, so their ids never clash.
 * - External: web addresses in the text open in a new tab.
 */

/**
 * Printed page of each flow chart, for "flow chart N" references. Keep in
 * step with pages/index.js (the page order) and the page references in the
 * content files.
 */
export const FLOW_CHART_PAGES = {
  1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10,
  9: 12, 10: 12, 11: 13, 12: 13, 13: 14,
};

/**
 * Page that "Return to MAIN PROTOCOL section" (end of each complication flow
 * chart) links to: flow chart 6, monitoring and reviews.
 */
export const MAIN_PROTOCOL_RETURN_PAGE = FLOW_CHART_PAGES[6];

/** First page of each appendix, for "appendix N" references. */
export const APPENDIX_PAGES = { 1: 15, 2: 15, 3: 16, 4: 16 };
/** First page of the appendices section. */
export const APPENDICES_PAGE = 15;

/** href of page n in the document with this id prefix (null without one). */
export function pageHref(idPrefix, n) {
  return idPrefix && n ? `#${idPrefix}-page-${n}` : null;
}

/** First "Page N" (or "Pages N–M") in a string, as a number, or null. */
export function firstPageNumber(text) {
  const m = /\bPages?\s+(\d+)/i.exec(String(text ?? ""));
  return m ? Number(m[1]) : null;
}

/** Page of the first "flow chart N" in a string, or null. */
export function firstFlowChartPage(text) {
  const m = /\bflow chart\s+(\d{1,2})\b/i.exec(String(text ?? ""));
  return m ? FLOW_CHART_PAGES[m[1]] ?? null : null;
}

/** Full URL for a web address written with or without its scheme. */
export const toUrl = (address) => (/^https?:\/\//i.test(address) ? address : `https://${address}`);

/**
 * Splits plain text into strings and link descriptors:
 *   { href, text, external }
 * Recognises email addresses (mailto:), web addresses (with or without
 * https://), "page N" / "pages N–M", "flow chart N", "appendix N", "the
 * appendices" and "the disclaimer at the end of this document". Links within
 * the document are made only when `idPrefix` is given (i.e. inside a pathway
 * document); `lastPage` is the document's last page (the disclaimer).
 */
const PATTERN = new RegExp(
  [
    // email address (mailto:)
    String.raw`(?<email>(?<![\w.+-])[\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+)`,
    // https://… (not ending in punctuation)
    String.raw`(?<url>https?:\/\/[^\s<>()]*[^\s<>().,;:])`,
    // bare host such as dka-calculator.co.uk or www.bsped.org.uk/… (not in an email address)
    String.raw`(?<host>(?<![@\w.\/-])(?:www\.)?(?:[a-z0-9-]+\.)+(?:co\.uk|org\.uk|org|com)(?:\/[^\s<>()]*[^\s<>().,;:])?)`,
    // page 9, Page 12, pages 16–18
    String.raw`(?<page>\b[Pp]ages?\s+(?<pageNo>\d+)(?:\s*[–-]\s*\d+)?)`,
    // flow chart 7 (lower case only: chart titles are in capitals)
    String.raw`(?<chart>\b[Ff]low chart\s+(?<chartNo>\d{1,2})\b)`,
    // appendix 4, or "appendix 4, page 17" as one link to that page
    // (lower case only: appendix headings are in capitals)
    String.raw`(?<appendix>\b[Aa]ppendix\s+(?<appendixNo>[1-4])(?:,?\s+page\s+(?<appendixPage>\d+))?\b)`,
    // "the appendices"
    String.raw`(?<appendices>\bthe appendices\b)`,
    // "the disclaimer at the end of this document" (title page)
    String.raw`(?<disclaimer>\bthe disclaimer at the end of this document\b)`,
  ].join("|"),
  "g",
);

export function linkify(text, idPrefix, lastPage) {
  const out = [];
  let last = 0;
  for (const m of String(text).matchAll(PATTERN)) {
    const g = m.groups;
    let link = null;
    if (g.email) {
      link = { href: `mailto:${m[0]}`, text: m[0] };
    } else if (g.url || g.host) {
      link = { href: toUrl(m[0]), text: m[0], external: true };
    } else if (g.page && idPrefix) {
      link = { href: pageHref(idPrefix, Number(g.pageNo)), text: m[0] };
    } else if (g.chart && idPrefix && FLOW_CHART_PAGES[g.chartNo]) {
      link = { href: pageHref(idPrefix, FLOW_CHART_PAGES[g.chartNo]), text: m[0] };
    } else if (g.appendix && idPrefix) {
      const page = g.appendixPage ? Number(g.appendixPage) : APPENDIX_PAGES[g.appendixNo];
      link = { href: pageHref(idPrefix, page), text: m[0] };
    } else if (g.appendices && idPrefix) {
      link = { href: pageHref(idPrefix, APPENDICES_PAGE), text: m[0] };
    } else if (g.disclaimer && idPrefix && lastPage) {
      link = { href: pageHref(idPrefix, lastPage), text: m[0] };
    }
    if (!link) continue;
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(link);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
