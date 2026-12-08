# HTML care pathway (`src/pathway/`)

Replaces the ICP v1.7 Lucidchart page images and pdfmake PDF (removed). The 18-page BSPED DKA integrated care pathway
(**ICP v2.0, 2026 guideline**) is built from reusable Vue components, filled
in the browser with the patient's demographics and the calculations returned
by the API, and printed (or saved as PDF) with the browser's print dialogue.
The same pages also make the **blank ICP** for manual completion
(`buildBlankPathwayModel`).

The one-page **overview algorithm** (Version 3) reuses these components; it
lives in `src/algorithm/`.

What changed from v1.7, item by item: `docs/2026-guideline-implementation.md`
and `ICP-CHANGELOG.md`.

Patient demographics never leave the browser. The document is built from the
request assembled by `GenerateProtocol.vue` `buildPathwayRequest()`, after the
API call has already returned.

## Status

ICP v2.0 is a **draft** until clinical sign-off (`icpIsDraft` in
`src/assets/fetchConfig.js`). It needs the API's **2026 calculation set**
(`calculations.guidelineVersion === "2026"`); with an older API,
`buildPathwayModel` stops with a clear message. If an undecided clinical
item is ever marked `{ pending }` in a content file, the model refuses to
build in a production bundle.

## Layout of the module

```
styles/tokens.css    every colour, font size and spacing value (one block)
styles/pathway.css   page/print rules and Bootstrap resets
components/          reusable chart parts (see below)
content/             CLINICAL CONTENT – one file per chart; wording only
pages/               LAYOUT – one file per printed page; positions only
pages/index.js       page order = printed page numbers
model/buildPathwayModel.js   request → formatted values; buildBlankPathwayModel for the blank ICP
PathwayDocument.vue  all pages, in order
PathwayPrint.vue     on-screen copy (on-screen) + print-only copy + print()
dev/                 preview route and synthetic fixtures (dev builds only)
```

### Components

| Component       | Use                                                         |
| --------------- | ----------------------------------------------------------- |
| `PathwayPage`   | A4 page; `section` (main/complications/appendix/none) sets the coloured border; running header; `wires` slot for connectors |
| `StartNode`     | green pentagon ("START HERE", "From flow chart …")         |
| `EndNode`       | green pill ("Go to…", "Return to…"); `alert` = red + warning |
| `Decision`      | amber diamond                                               |
| `ProcessBox`    | grey process box; variants `option`, `panel`, `sheet`, `alert`, `pill`, `plain` |
| `Callout`       | `kind="info"` (blue, "i") or `"warning"` (red, triangle) with optional `tail` |
| `Field`         | entry box (placeholder or value); `calc`/`key` outlined value boxes; `capped` adds the red asterisk |
| `Checkbox`      | tick box (`checked` pre-ticks it)                           |
| `SignOff`       | "Chart completed by / GMC number / Signature / Time / Date" |
| `PathLabel`     | "Yes"/"No" tag on a wire                                     |
| `PathHighlight` | green frame round the branch that applies to this patient   |
| `Wire`          | connector polyline with arrowhead (inside the `wires` slot) |
| `TextBlock`, `RichText`, `Formula`, `QrCode`, `AppendixBody` | text, maths, QR |

All positions are millimetres from the top-left of the page:
`:at="[x, y, width, height]"`.

## Editing clinical wording

1. Edit the chart's file in `content/` only. Inline markup:
   `**bold**`, `__underline__`, `~italic~`, `_{sub}`, `^{sup}`, `\n`.
   Lists: `{ ul: ["item", { text: "item", ul: ["sub-item"] }] }`.
   `{name}` placeholders are filled from config (e.g. `{clientHost}`).
2. Run `npm run dev` and open
   `http://localhost:5000/pathway-preview?fixture=a` (and `fixture=b`,
   `fixture=c`, and `blank=1` for the blank ICP).
   The preview outlines any box whose text overflows in magenta and logs
   `PATHWAY OVERFLOW` in the console. Adjust the box size in `pages/` if so.
3. Use `&page=6` to show one page. The algorithm preview is
   `/algorithm-preview` (`&draft=1` adds a watermark).
4. Record the change in `ICP-CHANGELOG.md` and get clinical sign-off. Git
   history on `content/` is the version history of the wording.

Fixtures (`dev/fixtures.js`) are synthetic: "TEST PATIENT", NHS numbers from
the 999 test range, invented values. Never add real patient data.

## Links

Links work on screen and are kept as clickable links in a saved PDF
(`lib/links.js`). They look like the surrounding text, so the printout is
unchanged.

- Contents page rows and "Go to …" / "Return to …" nodes link to the page
  they name. "Return to MAIN PROTOCOL section" (complications) links to
  flow chart 6 (`MAIN_PROTOCOL_RETURN_PAGE`). "From flow chart N …" start
  nodes link back to that flow chart.
- In text, "page N", "pages N–M", "flow chart N", "appendix N" ("appendix
  N, page M" as one link to page M), "the appendices" and "the disclaimer at
  the end of this document" link within the document, and web and email
  addresses link out (`mailto:` for email). This is automatic for text
  rendered by `RichText`; content files need no markup.
- A `Callout` with `link-page` is a link as a whole (e.g. the "See also"
  boxes and the HHS box on flow chart 1, which links to flow chart 13).
- QR codes link to the address they encode.
- Each page has the anchor `<idPrefix>-page-<n>`; the on-screen and print
  copies use different prefixes (`screen`, `print`). If the page order
  changes, update `FLOW_CHART_PAGES` in `lib/links.js`.

## Printing

- After generation, `GenerateProtocol.vue` shows the pathway on the page
  (`<PathwayPrint on-screen>`) so the clinician can look through it. The
  print dialogue opens only from the "Print / save care pathway as PDF"
  buttons (above and below the pathway). Printing uses a separate
  print-only copy built from the same model, so the printout matches the
  screen; reprinting makes no new calculation or audit record.

- Every page prints edge to edge on A4 portrait (`@page { margin: 0 }`).
  Colours are forced with `print-color-adjust: exact`.
- The serial data sheet (page 11) is laid out landscape and rotated onto a
  portrait sheet, so all browsers print it the same way.
- Users should choose A4, scale 100%. Default "Save as PDF" file name:
  `DKA care pathway – <name> – <protocol start yyyy-mm-dd>`. It is the page
  title, set by `PathwayPrint.vue` as soon as the pathway is shown (so it
  also applies to Ctrl+P) and restored when the pathway is closed.
- Blank ICP PDF for the start page and the BSPED website: open
  `/pathway-preview?blank=1` and save as PDF (A4, scale 100%, no headers or
  footers) to `public/DKA-ICP-v2.0.pdf`.
- Verified with Chrome's print engine: 18 A4 pages. Check Edge, Firefox and
  Safari printing before go-live; Safari ignores `@page` size settings.

## Carried over from ICP v1.7

- Branch highlights (shocked, severity, pre-existing diabetes) are placed by
  the page layout (`PathHighlight`).
- QR codes use the encoder the v1.7 PDF used (`lib/qrEnc.js`, vendored from
  pdfmake), with a white quiet zone added to help scanning on grey panels.
  The audit QR URL format is unchanged (`src/assets/auditQrUrl.js`).
- Running header, title-page check box, date formats and serial review times
  are as v1.7.
- The title-page footer version/date comes from `config.icp`
  (`icpVersion`, `icpLastUpdated`).

## Flags (for clinical review)

The v1.7 transcription flags were resolved in v2.0 (typos corrected; the
moderate-DKA 5% and HHS 20 mL/kg values confirmed against the API config).
Remaining:

| Where | Item |
| ----- | ---- |
| Flow chart 8 | Printed preventable-factor list omits "Lack of family awareness of diabetes symptoms", which the app offers; two items appear under two headings; "adherance" is still misspelt in the app |
| Flow chart 10 | No sign-off block (as in v1.7) |

See also "Flags for clinical review" in `docs/2026-guideline-implementation.md`.
