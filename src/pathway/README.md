# HTML care pathway (`src/pathway/`)

Code-based replacement for the Lucidchart page images and the pdfmake overlay
in `src/assets/docDef.js`. The 18-page BSPED DKA integrated care pathway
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
same request object as the legacy PDF (`GenerateProtocol.vue`
`prepareWorkerData()`), after the API call has already returned.

## Status and switching renderer

`pathwayRenderer` in `src/assets/fetchConfig.js` selects the renderer:

| Value     | Output                                                      |
| --------- | ----------------------------------------------------------- |
| `html`    | this module: print dialogue / "Save as PDF"                 |
| `pdfmake` | legacy PDF download (`docDef.js`, `imageStore.js`, worker)  |

It is currently `html` in development and `pdfmake` in production. The two
renderers need different calculation sets from the API: `html` (ICP v2.0)
needs the **2026** set and `pdfmake` (ICP v1.7) the **2021** set; the client
sends `guidelineVersion` accordingly. **Switch production to `html` only
after ICP v2.0 has been clinically signed off and the API's 2026 calculations
are live**, and only once the open item (flow chart 10, hypokalaemia) is
decided: the model refuses to build in a production bundle while a
`{ pending }` item remains. The legacy files can be removed afterwards.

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
   `http://localhost:5000/pathway-preview?fixture=a` (and `fixture=b`,
   `fixture=c`, and `blank=1` for the blank ICP).
   The preview outlines any box whose text overflows in magenta and logs
   `PATHWAY OVERFLOW` in the console. Adjust the box size in `pages/` if so.
3. Use `&overlay=1` to compare against the original Lucidchart images and
   `&page=6` to show one page (the overlays are the v1.7 pages, so v2.0
   wording changes will differ). The algorithm preview is
   `/algorithm-preview` (`&draft=1` adds a watermark).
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
- Verified with Chrome's print engine: 18 A4 pages. Check Edge, Firefox and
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

## Flags (for clinical review)

The v1.7 transcription flags were resolved in v2.0 (typos corrected; the
moderate-DKA 5% and HHS 20 mL/kg values confirmed against the API config).
Remaining:

| Where | Item |
| ----- | ---- |
| Flow chart 8 | Printed preventable-factor list omits "Lack of family awareness of diabetes symptoms", which the app offers; two items appear under two headings; "adherance" is still misspelt in the app |
| Flow chart 10 | **Open decision** (ICP A1/B56): stop or reduce insulin in hypokalaemia; printed as a highlighted placeholder. Also: no sign-off block (as in v1.7) |

See also "Flags for clinical review" in `docs/2026-guideline-implementation.md`.
