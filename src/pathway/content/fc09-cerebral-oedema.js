/**
 * Flow chart 9 – Cerebral oedema — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart910", upper half). Doses
 * live in this file only. Do not edit without clinical sign-off.
 */
export default {
  section: "complications",
  title: "FLOW CHART 9 – CEREBRAL OEDEMA",
  start: "From\nMAIN PROTOCOL\nsection",
  earlySigns: ["Earlier signs of cerebral oedema:", { ul: ["headache", "agitation or irritability", "unexpected fall in heart rate", "increased blood pressure"] }],
  suspicion: "Suspicion of\ncerebral oedema",
  lateSigns: [
    "Later signs of cerebral oedema:",
    {
      ul: [
        "deterioration in level of consciousness",
        "abnormalities of breathing pattern, for example respiratory pauses and/or drop in SaO_{2}",
        "oculomotor palsies",
        "abnormal posturing",
        "pupillary inequality or dilatation",
      ],
    },
  ],
  choose: "Choose option\nmost readily\navailable",
  hypertonicSaline: { name: "**Hypertonic saline 2.7% or 3%**", dose: "**(2.5 - 5 mL/kg over 10-15 minutes)**" },
  mannitol: { name: "**Mannitol 20%**", dose: "**(0.5 - 1 g/kg over 10-15 minutes)**" },
  treatmentStarted: "Time / Date\ntreatment\nstarted:",
  timeDatePlaceholder: "hh:mm\ndd/mm/yyyy",
  mannitolInfo: {
    ul: [
      // FLAG: "dose may repeated" — a word appears to be missing ("may be repeated"). Transcribed as printed.
      "The effect of mannitol should be apparent within 15 minutes and typically lasts for 120 minutes. If no improvement within 30 minutes dose may repeated (or hypertonic saline may be preferred)",
      "If mannitol given initially and there is no response within 15-30 minutes then hypertonic saline may also be given as the effect of mannitol and hypertonic saline may be additive",
    ],
  },
  otherEventsInfo:
    "Be aware that other intracerebral events may occur (thrombosis, haemorrhage or infarction) and present similarly, however treatment of suspected cerebral oedema __should not be delayed__ pending imaging.",
  actions: {
    ul: [
      "Inform senior staff",
      { text: "Restrict fluids:", ul: ["½ maintenance rates", "Replace deficit over 72 hours, rather than 48 hours"] },
      "Seek specialist advice on further management, including which care setting would be best for the patient",
      "Do not intubate and ventilate until an experienced doctor is available",
      "Once the patient is stable, exclude other diagnoses by CT scan",
    ],
  },
  end: "Return to\nMAIN PROTOCOL\nsection",
};
