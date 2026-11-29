# HTML care pathway (`src/pathway/`)

Code-based replacement for the Lucidchart page images and the pdfmake overlay
in `src/assets/docDef.js`. The 17-page BSPED DKA integrated care pathway is
built from reusable Vue components, filled in the browser with the patient's
demographics and the calculations returned by the API, and printed (or saved
as PDF) with the browser's print dialogue.

Patient demographics never leave the browser. The document is built from the
same request object as the legacy PDF (`GenerateProtocol.vue`
`prepareWorkerData()`), after the API call has already returned.

## Status and switching renderer

`pathwayRenderer` in `src/assets/fetchConfig.js` selects the renderer:

| Value     | Output                                                      |
| --------- | ----------------------------------------------------------- |
| `html`    | this module: print dialogue / "Save as PDF"                 |
| `pdfmake` | legacy PDF download (`docDef.js`, `imageStore.js`, worker)  |

It is currently `html` in development and `pdfmake` in production. **Switch
production to `html` only after the pages have been clinically checked
against ICP v1.7** (see "Transcription flags" below). The legacy files can
be removed once the HTML renderer is live and signed off.

## Layout of the module

```
styles/tokens.css    every colour, font size and spacing value (one block)
styles/pathway.css   page/print rules and Bootstrap resets
components/          reusable chart parts (see below)
content/             CLINICAL CONTENT – one file per chart; wording only
pages/               LAYOUT – one file per printed page; positions only
pages/index.js       page order = printed page numbers
model/buildPathwayModel.js   request → formatted values (mirrors docDef.js)
PathwayDocument.vue  all pages, in order
PathwayPrint.vue     hidden print-only document + print()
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
   `http://localhost:5000/pathway-preview?fixture=a` (and `fixture=b`).
   The preview outlines any box whose text overflows in magenta and logs
   `PATHWAY OVERFLOW` in the console. Adjust the box size in `pages/` if so.
3. Use `&overlay=1` to compare against the original Lucidchart images and
   `&page=6` to show one page.
4. Record the change in `ICP-CHANGELOG.md` and get clinical sign-off. Git
   history on `content/` is the version history of the wording.

Fixtures (`dev/fixtures.js`) are synthetic: "TEST PATIENT", NHS numbers from
the 999 test range, invented values. Never add real patient data.

## Printing

- Every page prints edge to edge on A4 portrait (`@page { margin: 0 }`).
  Colours are forced with `print-color-adjust: exact`.
- The serial data sheet (page 11) is laid out landscape and rotated onto a
  portrait sheet, so all browsers print it the same way.
- Users should choose A4, scale 100%. Default "Save as PDF" file name:
  `DKA Protocol for <name>` (same as the legacy download).
- Verified with Chrome's print engine: 17 A4 pages. Check Edge, Firefox and
  Safari printing before go-live; Safari ignores `@page` size settings.

## Differences from the legacy PDF (intentional)

- Branch highlights (shocked, severity, pre-existing diabetes) are placed by
  the page layout; `config.indicatorCoordinates` from the API is no longer
  used by this renderer.
- QR codes use pdfmake's own encoder (same content and error correction)
  with a white quiet zone added to help scanning on grey panels.
- Hospital number, cap messages, rounding and serial times follow docDef.js
  exactly (`model/buildPathwayModel.js`).
- The title-page footer version/date comes from `config.icp`
  (`icpVersion`, `icpLastUpdated`) instead of being baked into an image.
- The audit QR URL builder is shared with docDef.js (`src/assets/auditQrUrl.js`).

## Transcription flags (for clinical review)

Wording was transcribed verbatim from the v1.7 exports. Nothing clinical
was changed. Items below are marked `FLAG:` in the content files.

| Where | Item |
| ----- | ---- |
| Title page | Refers to the "BSPED DKA 2021 guideline" — confirm still current for v1.7 (Dec 2025) |
| Page 2 | "appendicies" (×2) and "RETROSEPCTIVE" misspelt; appendix 4 is on pages 16–17 but indexed as page 16 |
| Flow chart 2 | Uses "ml"; charts 4 and 13 use "mL" |
| Flow chart 4 | docDef.js comment says moderate DKA = 7% dehydration; chart says 5% — the comment appears wrong |
| Flow chart 5 | "MONTORING" misspelt in the "Go to flow chart 6" node |
| Flow chart 8 | Printed preventable-factor list omits "Lack of family awareness of diabetes symptoms", which the app offers; two items appear under two headings; "adherance" misspelt (also in the app) |
| Table 1 | "protocl" misspelt in the first column heading |
| Flow chart 9 | "dose may repeated" — word missing ("may be repeated") |
| Flow chart 10 | No sign-off block (unlike every other chart) |
| Flow chart 11 | Placeholder was "dd/mm/yy hh:mm"; standardised to "hh:mm dd/mm/yyyy" (placeholder only) |
| Flow chart 13 | "hemodynamic" (US spelling); docDef.js comment says HHS bolus 10 mL/kg, chart says 20 mL/kg — the comment appears wrong |
| Appendix 1 | <2 years verbal score 2 reads "grunts" without "2 =" |
| Appendix 4 | "no nausea of vomiting" — probably "nausea or vomiting" |
