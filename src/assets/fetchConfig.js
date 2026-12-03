/**
 * @file fetchConfig.js
 * Fetches the application configuration from the remote API and exposes it as
 * a reactive Vue ref consumed throughout the app via import.
 *
 * API target (see apiUrl below): /config and every POST route (api.js) go
 * directly to one base URL:
 *   - Vite dev server (`npm run dev`): http://localhost:3000/ (the local API,
 *       see dka-calculator-api/docs/LOCAL-DEV.md)
 *   - Builds (`npm run build`, deployed to Kualo): https://api.dka-calculator.co.uk/
 *   - Either can be overridden with VITE_API_URL (see .env.example).
 *
 * Development (localhost or a URL containing "dev."): if the API is
 * unreachable the app falls back to public/localConfig.json so development can
 * continue offline. Production: no fallback; a failure surfaces an error.
 *
 * Version constants below (clientVersion, icpVersion, etc.) are maintained
 * here rather than in the API so that client and ICP releases can be tracked
 * independently of the back-end deployment cycle.
 */
import { ref } from "vue";
let config = ref({});

const windowLocation = window.location.href;
const clientUnderDevelopment =
  windowLocation.includes("localhost") || windowLocation.includes("dev.");

// Set client version here.
const clientVersion = "2.9";
const clientLastUpdated = "2026-01-20";

/**
 * Which renderer builds the care pathway:
 *   "html"    – ICP v2.0 (2026 guideline): HTML/CSS pages printed from the
 *               browser (src/pathway/); needs the API's 2026 calculation set
 *   "pdfmake" – ICP v1.7 (2021 guideline): legacy pdfmake PDF built on the
 *               Lucidchart background images; uses the 2021 calculation set
 * The HTML renderer is enabled in development only until ICP v2.0 has been
 * clinically signed off and the API's 2026 calculations are live. Then set
 * this to "html" for production as well (see docs/2026-guideline-implementation.md).
 */
const pathwayRenderer = clientUnderDevelopment ? "html" : "pdfmake";

// Set ICP version here (one entry per renderer).
const ICP_VERSIONS = {
  html: { version: "2.0", lastUpdated: "2026-12-03", isDraft: true },
  pdfmake: { version: "1.7", lastUpdated: "2025-12-21", isDraft: false },
};
const icpVersion = ICP_VERSIONS[pathwayRenderer].version;
const icpLastUpdated = ICP_VERSIONS[pathwayRenderer].lastUpdated;
const icpIsDraft = ICP_VERSIONS[pathwayRenderer].isDraft;

/**
 * Base URL of the API, used for /config and every POST route (see api.js).
 * The single place the client decides which API it talks to:
 *   - Vite dev server: the local API, so development never writes to the hosted databases
 *   - builds: the production API
 * Set VITE_API_URL to override either (e.g. in .env.development.local, or in
 * the environment when running `npm run build`). A trailing slash is added if
 * missing, because routes are appended without a leading slash.
 */
const DEFAULT_API_URL = import.meta.env.DEV
  ? "http://localhost:3000/"
  : "https://api.dka-calculator.co.uk/";
const apiUrl = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(
  /\/?$/,
  "/"
);

const url = apiUrl + "config";

/**
 * Points API calls (see api.js) at apiUrl, replacing the api.url supplied by
 * /config or by the fallback config, so the client always uses one target.
 */
function applyApiUrl() {
  config.value.api.url = apiUrl;
}

const timeoutDuration = 15000;

/**
 * Fetches and stores the application configuration.
 *
 * Merges the API response with the client-side version constants above and
 * assigns the result to the shared `config` ref. In development, falls back
 * to public/localConfig.json when the API is unavailable.
 *
 * @returns {Promise<Object>} The resolved configuration object.
 * @throws {Array<{msg: string}>} Array of error message objects on failure.
 */
async function fetchConfig() {
  if (clientUnderDevelopment)
    console.log(`***CLIENT DEV MODE ACTIVE*** API: ${apiUrl}`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutDuration);

  try {
    const response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const jsonResponse = await response.json();
    config.value = jsonResponse;
    applyApiUrl();

    config.value.client.version = clientVersion;
    config.value.client.lastUpdated = clientLastUpdated;
    config.value.client.underDevelopment = clientUnderDevelopment;
    config.value.icp = {
      version: icpVersion,
      lastUpdated: icpLastUpdated,
      isDraft: icpIsDraft,
    };

    return jsonResponse;
  } catch (error) {
    clearTimeout(timeoutId);

    if (clientUnderDevelopment) {
      console.warn("API unavailable, loading local fallback config...", error);
      try {
        const fallbackResponse = await fetch("/localConfig.json");
        const fallbackConfig = await fallbackResponse.json();
        config.value = fallbackConfig;
        applyApiUrl();
        config.value.client.version = clientVersion;
        config.value.client.lastUpdated = clientLastUpdated;
        config.value.client.underDevelopment = clientUnderDevelopment;
        config.value.icp = {
          version: icpVersion,
          lastUpdated: icpLastUpdated,
          isDraft: icpIsDraft,
        };
        return config.value;
      } catch (fallbackError) {
        console.error("Failed to load fallback config:", fallbackError);
        throw [{ msg: "API error: Failed to load configuration." }];
      }
    }

    if (error.name === "AbortError") {
      const errorStr = "API error: The request timed out.";
      console.error(errorStr);
      throw [{ msg: errorStr }];
    } else if (error.errors) {
      console.error("API errors: ", error.errors);
      throw error.errors;
    } else {
      console.log("API error: ", error);
      throw [{ msg: "API error: " + error.toString() }];
    }
  }
}

export { config, fetchConfig, pathwayRenderer };
