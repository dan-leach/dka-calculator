/**
 * Flow chart 1 – Assessment & diagnosis — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart1"). Diagnostic
 * thresholds live in this file only. Do not edit without clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 1 – ASSESSMENT & DIAGNOSIS",
  start: "START\nHERE",
  features: {
    history: { heading: "Clinical History:", ul: ["Polyuria/polydipsia", "Weight loss", "Abdominal pain", "Weakness", "Vomiting", "Confusion"] },
    signs: { heading: "Clinical Signs:", ul: ["Dehydration", "Kussmaul breathing (deep, sighing)", "Ketotic smell", "Lethargy, drowsiness"] },
    biochemistry: {
      heading: "Biochemistry:",
      // ICP B3 (ketones, urine ketones); ICP B4 (glucose ≥11, for consistency with the info box)
      ul: ["Hyperglycaemia (≥11mmol/L)", "Acidaemia (pH<7.3)", "Ketosis (blood ketones ≥3mmol/L or urine ketones 2+ or greater)"],
    },
  },
  suspect: "Suspect DKA",
  seniorSupport: "Ask for senior support",
  check: "Check:\nBlood Glucose\nBlood Ketones\nBlood Gas",
  record: {
    heading: "Record initial values:",
    glucose: "Glucose",
    pH: "pH",
    ketones: "Ketones",
    bicarbonate: "Bicarb.",
    unit: "mmol/L",
  },
  outcomes: {
    newDiabetes: {
      criteria: "Raised blood glucose,\npH >7.3 AND bicarbonate >15mmol/L",
      result: "Consider new diabetes\nnot in DKA\nUse local guidelines",
    },
    hhs: {
      // ICP B5 / A4: HHS threshold >33 mmol/L
      criteria: "Very high blood glucose (>33mmol/L),\nNo significant ketosis (<3mmol/L) OR\nacidosis (pH>7.3, bicarb. >15mmol/L)",
      result: "Go to flow chart 13\nHYPEROSMOLAR\nHYPERGLYCAEMIC\nSTATE\nPage 14",
      info: "These values should prompt consideration of HHS. Only manage as HHS following discussion with the senior responsible paediatrician.",
    },
    dka: {
      // ICP B3: blood ketones ≥3 mmol/L
      criteria: "pH <7.3 or bicarbonate <15mmol/L\nAND\nBlood ketones ≥3mmol/L",
      result: "Diagnose DKA",
    },
  },
  // ICP B4: "≥11 mmol/L" only (euglycaemic DKA / SGLT2 inhibitors not added)
  normoglycaemiaInfo:
    "Blood glucose levels are generally high (≥11mmol/L) but children and young people with known diabetes may develop DKA with normal blood glucose levels.",
  assessment: {
    heading: "Perform rapid emergency assessment",
    subheading: "Record your initial assessment here and use this to guide your management on the following page",
    airway: { label: "__A__irway", question: "Maintaining\nown\nairway?" },
    breathing: { label: "__B__reathing", rr: "RR", rrUnit: "/min", spo2: "SpO_{2}", spo2Unit: "%", question: "Acidotic\npattern?" },
    circulation: {
      label: "__C__irculation",
      hr: "HR",
      hrUnit: "/min",
      crt: "CRT",
      crtUnit: "secs",
      bp: "BP",
      bpSeparator: "/",
      question: "Clinically\nshocked?",
      seeAlso: "See also page 4",
    },
    disability: { label: "__D__isability", gcs: "GCS", gcsUnit: "/15", m: "M:", mUnit: "/6", v: "V:", vUnit: "/5", e: "E:", eUnit: "/4", seeAlso: "See also appendix 1 page 15" },
    furtherDetails: "Further details:",
  },
  oralInfo:
    "Children who are alert, not clinically dehydrated, not nauseated or vomiting, do not always require IV fluids, even if their ketone levels are high. They usually tolerate oral rehydration and subcutaneous insulin but do require monitoring regularly to ensure that they are improving and their ketone levels are falling. This decision should be made in consultation with the responsible paediatrician.",
  end: "Go to flow chart 2\nRESUSCITATION\nPage 4",
};
