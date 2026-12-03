/**
 * Introductory notes — CLINICAL CONTENT.
 * ICP v2.0. Based on ICP v1.7 ("introductoryNotes"). Do not edit wording
 * without clinical sign-off.
 */
export default {
  section: "none",
  heading: "INTRODUCTORY NOTES",
  intro:
    "This ICP is designed to be worked through and completed to aid with management decisions and to record important events. You should start with flow chart 1 - ASSESSMENT & DIAGNOSIS - on page 3, and proceed as shown in the guidance below. Remember to refer to the additional guidance in the appendices if you are not already familiar with it.",
  structured: "The flow charts are structured in a systematic way as follows:",
  legend: {
    start: { example: "From flow chart 1\nASSESSMENT &\nDIAGNOSIS", text: "Indicates the start of a flow chart, showing how it was reached." },
    entry: { label: "Glucose", unit: "mmol/L", text: "The blank space indicates an entry to be completed by the clinician." },
    tick: { label: "Yes", text: "Indicates a tick box option." },
    decision: { example: "Is\nthe patient\nshocked?", text: "Indicates a decision point. Follow the appropriate arrow to continue." },
    callouts: { alert: "Alert", info: "Information", text: "Shows additional critical or useful guidance." },
    end: { example: "Go to flow chart 2\nRESUSCITATION\nPage 4", text: "Indicates the end of a flow chart sequence, showing which flow chart to use next." },
  },
  sectionsIntro: "The ICP is divided into sections which are identified by coloured borders at the side of each page.",
  sections: [
    {
      section: "main",
      heading: "MAIN PROTOCOL SECTION",
      entries: [
        ["Page 3 –", "Flow Chart 1 – ASSESSMENT & DIAGNOSIS"],
        ["Page 4 –", "Flow Chart 2 – RESUSCITATION"],
        ["Page 5 –", "Flow Chart 3 – SECONDARY REVIEW"],
        ["Page 6 –", "Flow Chart 4 – FLUIDS"],
        ["Page 7 –", "Flow Chart 5 – INSULIN"],
        ["Page 8 –", "Flow Chart 6 – MONITORING & REVIEWS"],
        ["Page 9 –", "Flow Chart 7 – ONGOING MANAGEMENT"],
        ["Page 10 –", "Flow Chart 8 – RETROSPECTIVE AUDIT"], // ICP B2: typo
        ["Page 11 –", "Table 1 – SERIAL DATA SHEET"],
      ],
    },
    {
      section: "complications",
      heading: "COMPLICATIONS SECTION",
      entries: [
        ["Page 12 –", "Flow Chart 9 – CEREBRAL OEDEMA"],
        ["Page 12 –", "Flow Chart 10 – HYPOKALAEMIA"],
        ["Page 13 –", "Flow Chart 11 – HYPOGLYCAEMIA"],
        ["Page 13 –", "Flow Chart 12 – PERSISTING ACIDOSIS"],
        ["Page 14 –", "Flow Chart 13 – HYPEROSMOLAR HYPERGLYCAEMIC STATE"],
      ],
    },
    {
      section: "appendix",
      heading: "APPENDICES SECTION", // ICP B2: typo; appendix 4 page range
      entries: [
        ["Page 15 –", "Appendix 1 – GLASGOW COMA SCALE"], // ICP C1
        ["Page 15 –", "Appendix 2 – ESTIMATED WEIGHT TABLE"],
        ["Page 16 –", "Appendix 3 – MAKING UP IV FLUIDS"],
        ["Pages 16–18 –", "Appendix 4 – EXPLANATORY NOTES"],
      ],
    },
  ],
};
