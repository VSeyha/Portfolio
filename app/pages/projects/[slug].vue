<template>
  <div class="detail-page">
    <div v-if="project" class="site-container detail-container">
      <!-- Back Link -->
      <NuxtLink to="/#projects" class="back-link font-mono mb-8">
        <v-icon size="16">mdi-arrow-left</v-icon>
        <span>Back to Projects</span>
      </NuxtLink>

      <!-- Header Surface -->
      <header class="surface-panel pa-6 pa-sm-10 mb-8">
        <div class="d-flex flex-wrap align-center ga-3 mb-4">
          <span class="detail-icon">
            <v-icon :icon="project.icon || 'mdi-cube-outline'" size="22" />
          </span>
          <span class="font-mono text-caption text-accent text-uppercase">
            {{ project.category || 'Engineering Case Study' }}
          </span>
          <span class="text-theme-muted">·</span>
          <span class="font-mono text-caption text-theme-muted">{{ project.role }}</span>
        </div>

        <h1 class="detail-title font-display text-theme-primary mb-4">
          {{ project.title }}
        </h1>

        <p class="detail-lead text-theme-secondary mb-6">
          {{ project.description }}
        </p>

        <div class="d-flex flex-wrap ga-2">
          <span v-for="tag in project.tags" :key="tag" class="detail-tag font-mono">
            {{ tag }}
          </span>
        </div>
      </header>

      <!-- Markdown Writeup -->
      <article class="surface-panel pa-6 pa-sm-10 markdown-body">
        <ContentRenderer :value="project" />
      </article>
    </div>

    <div v-else class="site-container py-16 text-center">
      <p class="text-body-1 text-theme-muted mb-6">Project not found.</p>
      <NuxtLink to="/#projects" class="btn-editorial btn-editorial--outline">
        Return to Projects
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const normalizedPath = route.path.replace(/\/+$/, '')
const { data: project } = await useAsyncData(`project-${route.params.slug}`, () =>
  queryContent('projects').where({ _path: normalizedPath }).findOne()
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
.detail-page {
  padding-top: 108px;
  padding-bottom: 96px;
}

.detail-container {
  max-width: 920px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.back-link:hover {
  color: var(--accent-primary);
}

.detail-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: var(--accent-primary);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
}

.detail-title {
  font-size: clamp(1.85rem, 3.6vw, 2.75rem);
  font-weight: 700;
  line-height: 1.12;
}

.detail-lead {
  font-size: 1.05rem;
  line-height: 1.72;
  max-width: 680px;
}

.detail-tag {
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 0.74rem;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle);
}

.v-theme--light .detail-tag {
  background: rgba(15, 23, 42, 0.03);
}

.markdown-body :deep(h2) {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 2rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.markdown-body :deep(h2:first-child) {
  margin-top: 0;
}

.markdown-body :deep(p) {
  font-size: 0.98rem;
  line-height: 1.78;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.markdown-body :deep(ul) {
  padding-left: 1.25rem;
  margin-bottom: 1.25rem;
}

.markdown-body :deep(li) {
  margin-bottom: 0.65rem;
  line-height: 1.68;
  color: var(--text-secondary);
}

.markdown-body :deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}
</style>
