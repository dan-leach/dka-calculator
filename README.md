# BSPED Paediatric DKA Calculator

A clinical decision-support tool implementing the BSPED Paediatric DKA guideline (2026). Generates a patient-specific care pathway (ICP v2.0), printed or saved as PDF from the browser, and supports retrospective audit data entry.

Full clinical and user documentation: https://github.com/dan-leach/dka-calculator/wiki

---

## Tech stack

- **Vue 3** (Composition API) + **Vite 5**
- **Bootstrap 5** for layout and form controls
- Care pathway and overview algorithm built as HTML/CSS pages and printed from the browser (`src/pathway/`, `src/algorithm/`)
- **vue-router 4** for client-side routing
- **FontAwesome** for icons

---

## Local development

### Prerequisites

- Node.js ≥ 18
- npm

### Install dependencies

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

The app runs at `http://localhost:5000` (set in `vite.config.js`).

### API target and config fallback

The client calls the API directly for `/config` and every other route. The base URL is set in one place, `src/assets/fetchConfig.js`:

| Running as | API used |
|---|---|
| `npm run dev` (on your machine) | `http://localhost:3000/`, the local API. Start it first: see `dka-calculator-api/docs/LOCAL-DEV.md` |
| `npm run build` (deployed to Kualo) | `https://api.dka-calculator.co.uk/` |

To use a different API, set `VITE_API_URL`. See `.env.example`: put it in `.env.development.local` for the dev server, or set it for a single build. The dev-mode console banner shows which API is in use.

In development (`localhost` or a URL containing `dev.`), if the API is unreachable the app falls back to `public/localConfig.json`. Update that file to change validation limits, weight tables, or other config values locally without needing an API. Its `api.url` is ignored: calls always go to the target above.

### Version constants

Two version strings are maintained client-side in `src/assets/fetchConfig.js` (they are not served by the API):

| Constant | Meaning |
|---|---|
| `clientVersion` | SemVer version of this client application |
| `clientLastUpdated` | ISO date of the last client release |
| `icpVersion` | Version of the Integrated Care Pathway document embedded in the PDF |
| `icpLastUpdated` | ISO date of the last ICP update |
| `icpIsDraft` | Boolean — set `true` to show a DRAFT watermark on the ICP |

---

## Build

```bash
npm run build
```

Output goes to `dist/`. The build produces a fully static SPA — copy the contents of `dist/` to any static host or web root.

```bash
npm run preview   # locally preview the production build
```

---

## Project structure

```
src/
  assets/
    inputs/         # Input definitions and validators for each form section
    fetchConfig.js  # Remote config fetching with local fallback
    data.js         # Shared reactive state (all form inputs live here)
    api.js          # API calls (submit episode, retrospective lookup)
  components/
    FormField.vue   # Reusable labelled input wrapper
  composables/
    useFormGuard.js # Navigation guard — ensures earlier forms are valid
  router/
    index.js        # Route definitions and form-index mapping
  views/            # One Vue SPA view per route
  userGuide/        # User guide sections (shown at /user-guide; list in sections.js)
  pathway/          # Care pathway (ICP v2.0): see src/pathway/README.md
  algorithm/        # One-page overview algorithm (Version 3)
public/
  localConfig.json  # Dev fallback config (mirrors the live API response shape)
  DKA-ICP-v2.0.pdf  # Blank ICP (backup, linked from the start page): print from
                    # /pathway-preview?blank=1 at sign-off; not yet added
```

---

## Clinical note

This tool is intended for use by trained clinicians. It does not replace clinical judgement. All calculations must be verified against the current BSPED guidelines before use.
