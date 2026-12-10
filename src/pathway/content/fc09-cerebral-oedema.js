/**
 * Flow chart 9 – Cerebral oedema — CLINICAL CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart910", upper half).
 * Doses live in this file only. Do not edit without clinical sign-off.
 */
export default {
  section: "complications",
  title: "FLOW CHART 9 – CEREBRAL OEDEMA",
  start: "From\nMAIN PROTOCOL\nsection",
  // ICP B49: guideline 11.1.3
  earlySigns: [
    "Earlier signs of cerebral oedema:",
    {
      ul: [
        "headache",
        "vomiting",
        "agitation, irritability or lethargy",
        "incontinence",
        "unexpected fall in heart rate (>20 bpm, not due to resuscitation or sleep)",
        "increased blood pressure",
        "concern about fluctuating or deteriorating conscious level",
      ],
    },
  ],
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
  // ICP B50: hypertonic saline preferred, 3 mL/kg; mannitol 0.5–1 g/kg (no strength stated) as the
  // alternative; do not delay to source either (guideline 11.1.5–11.1.7)
  // ICP review 09/12/2026: "preferred" / "alternative" moved onto the arrows to each option
  preferred: "Preferred",
  alternative: "Alternative",
  treat: "Treat immediately.\nDo not delay to source either\noption: give what is available",
  hypertonicSaline: {
    name: "**Hypertonic saline 2.7% or 3%**",
    dose: "**3 mL/kg over 10-15 minutes**",
    amount: "Volume:",
    unit: "mL",
  },
  mannitol: {
    name: "**Mannitol**",
    dose: "**0.5 - 1 g/kg over 10-15 minutes**",
    when: "If hypertonic saline is not immediately available, or if advised by critical care",
    amount: "Dose:",
    unit: "g",
    to: "to",
  },
  treatmentStarted: "Time / Date\ntreatment\nstarted:",
  timeDatePlaceholder: "hh:mm\ndd/mm/yyyy",
  // ICP B51: either agent may be repeated after 30 minutes; effects may be additive (guideline 11.1.13–11.1.14)
  mannitolInfo: {
    ul: [
      "The effect of hypertonic saline or mannitol should be apparent within 15 minutes and typically lasts for 120 minutes",
      "If there is no improvement within 30 minutes, a repeat dose of either may be given. The effects of mannitol and hypertonic saline may be additive",
    ],
  },
  otherEventsInfo:
    "Be aware that other intracerebral events may occur (thrombosis, haemorrhage or infarction) and present similarly, however treatment of suspected cerebral oedema __should not be delayed__ pending imaging.",
  actions: {
    ul: [
      "Inform senior staff",
      "Adopt neuroprotective measures", // ICP B53
      { text: "Restrict fluids:", ul: ["½ maintenance rates", "Replace deficit over 72 hours, rather than 48 hours"] },
      "Seek specialist advice on further management, including which care setting would be best for the patient",
      "Do not intubate and ventilate until an experienced doctor is available",
      // ICP B55: CT with contrast to exclude thrombosis; discuss with a radiologist first
      "Once the patient is stable, exclude other diagnoses by CT scan (with contrast to exclude thrombosis; discuss with a radiologist first)",
    ],
  },
  /**
   * Pre-filled restricted fluid rate (API calculations.cerebralOedemaFluidRate):
   * 50% maintenance + deficit over 72 hours, using the deficit (less initial
   * fluids) calculated at the start of treatment. Whether guideline 11.1.8
   * means that deficit or the deficit still to be replaced is not yet
   * confirmed, so `note` says how the value was calculated. The note is
   * printed on the pre-filled ICP only.
   */
  restrictedRate: {
    label: "Restricted fluid rate:",
    unit: "mL/hour",
    note: "½ maintenance + deficit over 72 hours, using the deficit calculated at the start of treatment",
  },
  end: "Return to\nMAIN PROTOCOL\nsection",
};
