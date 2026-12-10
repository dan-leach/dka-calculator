/**
 * Flow chart 3 – Secondary review — CLINICAL CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart3"). Do not edit without
 * clinical sign-off.
 */
export default {
  section: "main",
  title: "FLOW CHART 3 – SECONDARY REVIEW",
  start: "From flow chart 2\nRESUSCITATION",
  sections: {
    history: {
      label: "History:",
      info: ["Consider features including:", { ul: ["Polyuria/polydipsia/wetting", "Weight loss", "Vomiting/abdominal pain", "Headache", "Recent infection"] }],
    },
    pastMedical: { label: "Past medical history:", info: "If pre-existing diabetes ask about previous DKA episodes." },
    drug: { label: "Drug history:", info: "If pre-existing diabetes include usual insulin regimen details, adherence.", allergies: "Allergies:" },
    familySocial: {
      label: "Family and social history:",
      info: "Ask about family history of diabetes, thyroid disease, coeliac disease and other auto-immune conditions.",
    },
    examination: {
      label: "Examination:",
      info: "Including general status, cardiovascular, abdomen, respiratory/ENT, neurology... Consider signs as shown on ASSESSMENT & DIAGNOSIS flow chart 1",
    },
  },
  sepsisWarning:
    "DKA may be precipitated by sepsis or intercurrent infection, and fever is not part of DKA. Infection may co-exist with DKA. Suspect sepsis if there is fever or hypothermia, hypotension, refractory acidosis or lactic acidosis. A high lactate should increase concern about possible infection or sepsis.",
  end: "Go to flow chart 4\nFLUIDS\nPage 6",
};
