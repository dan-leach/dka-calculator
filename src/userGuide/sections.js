/**
 * User guide sections, in reading order. Each section is a component in
 * ./sections/; the guide page (src/views/UserGuide.vue) shows one section at
 * a time at /user-guide/<slug>, with navigation between them.
 *
 * Wording is user documentation for a registered medical device: keep it in
 * step with the app. Limits, versions and contact details are read from the
 * config at run time rather than written into the text.
 */
import About from "./sections/About.vue";
import BeforeYouStart from "./sections/BeforeYouStart.vue";
import Generating from "./sections/Generating.vue";
import Weight from "./sections/Weight.vue";
import CheckingPrinting from "./sections/CheckingPrinting.vue";
import UsingPathway from "./sections/UsingPathway.vue";
import AuditData from "./sections/AuditData.vue";
import RetrospectiveEpisode from "./sections/RetrospectiveEpisode.vue";
import OtherTools from "./sections/OtherTools.vue";
import Troubleshooting from "./sections/Troubleshooting.vue";
import DataSafety from "./sections/DataSafety.vue";

export const sections = [
  { slug: "about", title: "About the DKA Calculator", component: About },
  { slug: "before-you-start", title: "Before you start", component: BeforeYouStart },
  { slug: "generating", title: "Generating a care pathway", component: Generating },
  { slug: "weight", title: "Weight and weight limits", component: Weight },
  { slug: "checking-printing", title: "Checking and printing the care pathway", component: CheckingPrinting },
  { slug: "using-pathway", title: "Using the care pathway", component: UsingPathway },
  { slug: "audit-data", title: "Providing audit data", component: AuditData },
  { slug: "retrospective-episode", title: "Adding an episode retrospectively", component: RetrospectiveEpisode },
  { slug: "other-tools", title: "Other tools", component: OtherTools },
  { slug: "troubleshooting", title: "Problems and error messages", component: Troubleshooting },
  { slug: "data-safety", title: "Data, privacy and safety", component: DataSafety },
];
