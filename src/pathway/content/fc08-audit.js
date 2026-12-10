/**
 * Flow chart 8 – Retrospective audit — CONTENT.
 * ICP v2.0 (2026 guideline). Based on ICP v1.7 ("flowChart8") and the blank
 * v1.7 PDF. Do not edit without sign-off.
 *
 * FLAG: the preventable-factors list below is the printed list. The app's
 * audit form (src/assets/inputs/auditInputs.js) also offers "Lack of family
 * awareness of diabetes symptoms" under Missed/delayed diagnosis, which is not
 * printed here. "Concern insulin pump used incorrectly" and "Concern of
 * inadequate supervision by parent/carer" each appear under two headings.
 * "adherance" is still misspelt in the app (corrected here, ICP B45).
 */
export default {
  section: "main",
  title: "FLOW CHART 8 – RETROSPECTIVE AUDIT",
  start: "From flow chart 7\nONGOING\nMANAGEMENT",
  prompt: "Please provide audit data for this DKA episode:",
  online: "Go to {clientHost} and select\n**'Provide audit data for a DKA episode'.**",
  or: "Or",
  scan: "**Scan the QR code below.**",
  auditId: "Audit ID",
  identifiers: "You will also need to provide the NHS number and date of birth for your patient.",
  prefill: "Scanning the QR code will prefill some data speeding up your submission.",
  tick: "Tick when audit complete",
  question: "Were there any preventable factors which may have contributed to this episode of DKA?",
  actions: "Consider if any patient level or\nsystem level actions are required.",
  // ICP B44 (and B43): guideline 10.4.3 – applies to every episode, so placed on the main path
  diabetesTeam: "Alert the local diabetes team to this episode of DKA",
  factorsInfo: [
    "The following preventable/modifiable factors can be selected on the DKA Calculator:",
    "",
    {
      ul: [
        {
          text: "Missed/delayed diagnosis",
          ul: [
            "Lack of or delayed access to primary care appointment",
            "Missed or delayed diagnosis in primary care",
            "Suboptimal or incorrect investigation/referral by primary care",
            "Missed or delayed diagnosis in secondary/tertiary care",
            "Suboptimal or incorrect management by secondary/tertiary care",
            "Other diagnosis issue",
          ],
        },
        {
          text: "Diabetes technology issue",
          ul: ["Concern of insulin pump malfunction", "Concern insulin pump used incorrectly", "Concern of glucose sensor malfunction", "Other technology issue"],
        },
        {
          text: "Lack of adherence",
          ul: [
            "Concern insulin pump used incorrectly",
            "Concern of inadequate supervision by parent/carer",
            "Concern of lack of adherence to usual insulin therapy by child/young person",
            "Suboptimal monitoring of glucose or ketones",
            "Sick day rules not followed optimally",
            "Other adherence issue", // ICP B45: typo
          ],
        },
        { text: "Social factors", ul: ["Concern of inadequate supervision by parent/carer", "Language barrier", "Other social factor"] },
      ],
    },
  ],
  end: "End of DKA Pathway",
  /** Blank ICP only (wording from the blank v1.7 PDF; ICP B45: "epsiode" corrected). */
  blank: {
    noAuditId: "When asked **'Do you have an Audit ID?'**\nselect **'No'** to create a retrospective episode.",
  },
};
