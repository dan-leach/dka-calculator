<script setup>
/**
 * User guide (/user-guide/:section). Shows one section at a time with a
 * contents list (sidebar on wider screens, a picker on phones) and
 * previous/next links. Sections are listed in src/userGuide/sections.js.
 */
import { computed, inject, watch } from "vue";
import { useRoute } from "vue-router";
import router from "../router";
import { sections } from "../userGuide/sections.js";

const config = inject("config");
const route = useRoute();

const index = computed(() => {
  const i = sections.findIndex((s) => s.slug === route.params.section);
  return i === -1 ? 0 : i;
});
const current = computed(() => sections[index.value]);
const previous = computed(() => sections[index.value - 1] || null);
const next = computed(() => sections[index.value + 1] || null);

const go = (slug) => router.push(`/user-guide/${slug}`);

// Unknown or missing section: show the first one at its proper address.
watch(
  () => route.params.section,
  (slug) => {
    if (route.name === "user-guide" && !sections.some((s) => s.slug === slug)) {
      router.replace(`/user-guide/${sections[0].slug}`);
    }
    window.scrollTo(0, 0);
  },
  { immediate: true }
);
</script>

<template>
  <div class="container my-4 user-guide">
    <h2 class="display-3">User guide</h2>
    <p class="text-muted mx-1">
      For DKA Calculator v{{ config.client.version }} and care pathway (ICP)
      v{{ config.icp.version }}, based on the BSPED DKA guideline 2026.
    </p>

    <div class="row">
      <!-- Contents: picker on phones, sidebar on wider screens -->
      <nav class="col-md-4 col-lg-3 mb-3" aria-label="User guide sections">
        <select
          class="form-select d-md-none"
          :value="current.slug"
          aria-label="Choose a section"
          @change="go($event.target.value)"
        >
          <option v-for="(s, i) in sections" :key="s.slug" :value="s.slug">
            {{ i + 1 }}. {{ s.title }}
          </option>
        </select>
        <div class="list-group d-none d-md-block sticky-md-top contents">
          <RouterLink
            v-for="(s, i) in sections"
            :key="s.slug"
            :to="`/user-guide/${s.slug}`"
            class="list-group-item list-group-item-action"
            :class="{ active: s.slug === current.slug }"
            :aria-current="s.slug === current.slug ? 'page' : undefined"
          >
            {{ i + 1 }}. {{ s.title }}
          </RouterLink>
        </div>
      </nav>

      <article class="col-md-8 col-lg-9 guide-body">
        <h3 class="section-title">{{ index + 1 }}. {{ current.title }}</h3>
        <component :is="current.component" />

        <div class="d-flex justify-content-between gap-2 mt-5 mb-3 section-nav">
          <RouterLink
            v-if="previous"
            :to="`/user-guide/${previous.slug}`"
            class="btn btn-outline-secondary"
          >
            ‹ {{ previous.title }}
          </RouterLink>
          <span v-else />
          <RouterLink
            v-if="next"
            :to="`/user-guide/${next.slug}`"
            class="btn btn-primary"
          >
            {{ next.title }} ›
          </RouterLink>
        </div>
        <p class="text-center">
          <RouterLink to="/">Back to the start page</RouterLink>
        </p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.user-guide {
  max-width: 1100px;
}
.contents {
  top: 1rem;
}
.section-title {
  margin-bottom: 1rem;
}
.guide-body :deep(h4) {
  font-size: 1.2rem;
  margin-top: 1.75rem;
}
.guide-body :deep(h5) {
  font-size: 1.05rem;
  margin-top: 1.25rem;
}
.guide-body :deep(ol > li),
.guide-body :deep(ul > li) {
  margin-bottom: 0.35rem;
}
.guide-body :deep(table) {
  font-size: 0.95rem;
}
.guide-body :deep(td:first-child),
.guide-body :deep(th:first-child) {
  min-width: 9.5rem;
}
.guide-body :deep(.alert) {
  padding: 0.75rem 1rem;
}
.section-nav .btn {
  max-width: 48%;
}
</style>
