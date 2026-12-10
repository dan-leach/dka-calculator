/**
 * Page order of the printed care pathway. The position in this list is the
 * printed page number, which must match the page references in the clinical
 * content (e.g. "Go to flow chart 2 … Page 4") and the index on page 2.
 */
import P01Title from "./P01Title.vue";
import P02Intro from "./P02Intro.vue";
import P03Assessment from "./P03Assessment.vue";
import P04Resuscitation from "./P04Resuscitation.vue";
import P05SecondaryReview from "./P05SecondaryReview.vue";
import P06Fluids from "./P06Fluids.vue";
import P07Insulin from "./P07Insulin.vue";
import P08Monitoring from "./P08Monitoring.vue";
import P09Ongoing from "./P09Ongoing.vue";
import P10Audit from "./P10Audit.vue";
import P11SerialData from "./P11SerialData.vue";
import P12CerebralOedemaHypokalaemia from "./P12CerebralOedemaHypokalaemia.vue";
import P13HypoglycaemiaAcidosis from "./P13HypoglycaemiaAcidosis.vue";
import P14Hhs from "./P14Hhs.vue";
import P15AppendixGcsWeight from "./P15AppendixGcsWeight.vue";
import P16AppendixFluidsNotes from "./P16AppendixFluidsNotes.vue";
import P17AppendixNotesContinued from "./P17AppendixNotesContinued.vue";
import P18AppendixNotesEnd from "./P18AppendixNotesEnd.vue";

export const pages = [
  P01Title, // title page
  P02Intro, // introductory notes
  P03Assessment, // flow chart 1
  P04Resuscitation, // flow chart 2
  P05SecondaryReview, // flow chart 3
  P06Fluids, // flow chart 4
  P07Insulin, // flow chart 5
  P08Monitoring, // flow chart 6
  P09Ongoing, // flow chart 7
  P10Audit, // flow chart 8
  P11SerialData, // table 1 (landscape)
  P12CerebralOedemaHypokalaemia, // flow charts 9 & 10
  P13HypoglycaemiaAcidosis, // flow charts 11 & 12
  P14Hhs, // flow chart 13
  P15AppendixGcsWeight, // appendices 1 & 2
  P16AppendixFluidsNotes, // appendices 3 & 4
  P17AppendixNotesContinued, // appendix 4 (cont.)
  P18AppendixNotesEnd, // appendix 4 (cont.) & disclaimer
];
