/**
 * @file router/index.js
 * Vue Router configuration for the DKA Calculator SPA.
 *
 * Standard episode flow (in order):
 *   /                          Start — config fetch, episode type selection
 *   /form-disclaimer           Form 1  — legal disclaimer agreement
 *   /form-protocol-purpose     Form 2  — episode type (new / existing patient)
 *   /form-patient-details      Form 3  — patient demographics
 *   /form-clinical-details     Form 4  — clinical measurements
 *   /form-audit-details        Form 5  — audit / governance fields
 *   /generate-protocol         Output  — care pathway built in the browser and printed
 *
 * Standalone tools:
 *   /sodium-osmo               Form 6  — sodium / osmolality calculator
 *   /privacy-policy            Privacy policy (fetches config independently)
 *   /overview-algorithm        One-page overview algorithm (view and print)
 *   /user-guide/:section       User guide, one section at a time
 *   /plus3SDtables             +3SD weight-for-age tables (care pathway appendix 2 QR code)
 *
 * Retrospective audit flow:
 *   /form-retrospective-start  Form 8/9 — lookup or create a retrospective record
 *   /form-retrospective-audit  Form 7   — retrospective clinical data entry
 *   /form-retrospective-complete        — submission confirmation
 *
 * The form index numbers above correspond to the indices used in
 * src/assets/data.js and checked by src/composables/useFormGuard.js to
 * prevent users from reaching a form before completing earlier ones.
 *
 * /audit redirects to /form-retrospective-start for backwards-compatibility
 * with links in earlier versions of the tool.
 */
import { createRouter, createWebHistory } from "vue-router";
import Start from "../views/Start.vue";
import { fetchConfig } from "../assets/fetchConfig";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "start",
      component: Start,
    },
    {
      path: "/form-disclaimer",
      name: "form-disclaimer",
      component: () => import("../views/FormDisclaimer.vue"),
    },
    {
      path: "/form-protocol-purpose",
      name: "form-protocol-purpose",
      component: () => import("../views/FormProtocolPurpose.vue"),
    },
    {
      path: "/form-patient-details",
      name: "form-patient-details",
      component: () => import("../views/FormPatientDetails.vue"),
    },
    {
      path: "/form-clinical-details",
      name: "form-clinical-details",
      component: () => import("../views/FormClinicalDetails.vue"),
    },
    {
      path: "/form-audit-details",
      name: "form-audit-details",
      component: () => import("../views/FormAuditDetails.vue"),
    },
    {
      path: "/generate-protocol",
      name: "generate-protocol",
      component: () => import("../views/GenerateProtocol.vue"),
    },
    {
      path: "/user-guide/:section?",
      name: "user-guide",
      component: () => import("../views/UserGuide.vue"),
    },
    {
      path: "/overview-algorithm",
      name: "overview-algorithm",
      component: () => import("../views/OverviewAlgorithm.vue"),
    },
    // Dev-only preview of the care pathway with synthetic fixtures.
    ...(import.meta.env.DEV
      ? [
          {
            path: "/pathway-preview",
            name: "pathway-preview",
            component: () => import("../pathway/dev/PathwayPreview.vue"),
          },
          {
            path: "/algorithm-preview",
            name: "algorithm-preview",
            component: () => import("../algorithm/AlgorithmPreview.vue"),
          },
        ]
      : []),
    {
      path: "/privacy-policy",
      name: "privacy-policy",
      component: () => import("../views/PrivacyPolicy.vue"),
      beforeEnter: async (to, from) => {
        await fetchConfig();
      },
    },
    {
      // Linked (with a QR code) from appendix 2 of the care pathway; the URL
      // is printed on paper copies, so keep it stable.
      path: "/plus3SDtables",
      name: "plus3SD-tables",
      component: () => import("../views/Plus3SDTables.vue"),
      beforeEnter: async () => {
        await fetchConfig();
      },
    },
    {
      path: "/form-retrospective-start",
      name: "form-retrospective-start",
      component: () => import("../views/FormRetrospectiveStart.vue"),
      alias: "/create-retrospective-episode",
    },
    {
      path: "/audit",
      redirect: "/form-retrospective-start",
    },
    {
      path: "/form-retrospective-audit",
      name: "form-retrospective-audit",
      component: () => import("../views/FormRetrospectiveAudit.vue"),
    },
    {
      path: "/form-retrospective-complete",
      name: "form-retrospective-complete",
      component: () => import("../views/FormRetrospectiveComplete.vue"),
    },
    {
      path: "/sodium-osmo",
      name: "sodium-osmo",
      component: () => import("../views/SodiumOsmo.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      name: "404",
      component: () => import("../views/404.vue"),
    },
  ],
});

export default router;
