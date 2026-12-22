<template>
  <div v-if="project" class="max-width-container mx-auto px-4 px-md-8 py-10 py-md-14">
    <!-- Back Navigation -->
    <v-btn to="/#projects" variant="text" class="text-capitalize pl-0 mb-6 text-theme-muted">
      <v-icon start>mdi-arrow-left</v-icon>
      Back to Projects
    </v-btn>

    <!-- Project Header Card -->
    <v-card class="glass-panel rounded-xl pa-6 pa-sm-8 mb-10" elevation="0">
      <div class="d-flex flex-wrap align-center ga-3 mb-4">
        <v-avatar color="primary" variant="tonal" size="48" rounded="lg">
          <v-icon :icon="project.icon || 'mdi-folder-outline'" color="primary" size="24" />
        </v-avatar>
        <div>
          <div class="text-caption font-weight-semibold text-theme-muted text-uppercase tracking-wide">
            {{ project.category || 'Project' }}
          </div>
          <v-chip size="small" color="primary" variant="tonal" class="mt-1 font-weight-medium">
            {{ project.role }}
          </v-chip>
        </div>
      </div>

      <h1 class="text-h4 text-sm-h3 font-weight-bold text-theme-primary mb-4">
        {{ project.title }}
      </h1>

      <p class="text-body-1 text-theme-secondary mb-6 project-lead">
        {{ project.description }}
      </p>

      <div class="d-flex flex-wrap ga-2">
        <v-chip
          v-for="tag in project.tags"
          :key="tag"
          size="small"
          variant="outlined"
          color="secondary"
          class="font-weight-medium"
        >
          {{ tag }}
        </v-chip>
      </div>
    </v-card>

    <!-- Project Markdown Writeup -->
    <v-card class="glass-panel rounded-xl pa-6 pa-sm-8" elevation="0">
      <article class="markdown-body">
        <ContentRenderer :value="project" />
      </article>
    </v-card>
  </div>

  <!-- Loading / Not Found Fallback -->
  <div v-else class="min-vh-75 d-flex flex-column align-center justify-center ga-4 px-4">
    <p class="text-body-1 text-theme-muted">Project not found.</p>
    <v-btn to="/#projects" color="primary" rounded="lg" variant="tonal" class="text-capitalize">
      Return to Projects
    </v-btn>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const { data: project } = await useAsyncData(`project-${route.params.slug}`, () =>
  queryContent('projects').where({ _path: route.path }).findOne()
)

useHead(() => ({
  title: project.value ? `${project.value.title} — Seyha Vet` : 'Project — Seyha Vet',
  meta: [
    {
      name: 'description',
      content: project.value?.description || 'Featured software engineering project by Seyha Vet.'
    }
  ]
}))
</script>

<style scoped>
.max-width-container {
  max-width: 920px !important;
  width: 100%;
}

.min-vh-75 {
  min-height: 70vh;
}

.project-lead {
  line-height: 1.7;
  max-width: 720px;
}

.markdown-body :deep(h2) {
  font-size: 1.375rem;
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-subtle);
  padding-bottom: 0.5rem;
}

.markdown-body :deep(h2:first-child) {
  margin-top: 0;
}

.markdown-body :deep(h3) {
  font-size: 1.125rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
}

.markdown-body :deep(p) {
  font-size: 0.975rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}

.markdown-body :deep(li) {
  margin-bottom: 0.6rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.markdown-body :deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}
</style>
