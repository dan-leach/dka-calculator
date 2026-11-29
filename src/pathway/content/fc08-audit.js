/**
 * Flow chart 8 – Retrospective audit — CONTENT.
 * Transcribed verbatim from ICP v1.7 ("flowChart8"). Do not edit without
 * sign-off.
 *
 * FLAG: the preventable-factors list below is the printed list. The app's
 * audit form (src/assets/inputs/auditInputs.js) also offers "Lack of family
 * awareness of diabetes symptoms" under Missed/delayed diagnosis, which is not
 * printed here. "Concern insulin pump used incorrectly" and "Concern of
 * inadequate supervision by parent/carer" each appear under two headings.
 * "adherance" is misspelt in the source and in the app.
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
            "Other adherance issue",
          ],
        },
        { text: "Social factors", ul: ["Concern of inadequate supervision by parent/carer", "Language barrier", "Other social factor"] },
      ],
    },
  ],
  end: "End of DKA Pathway",
};
