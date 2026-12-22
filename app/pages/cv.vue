<template>
  <div class="cv-page">
    <div v-if="general" class="site-container cv-container">
      <!-- Top Controls -->
      <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-6 d-print-none">
        <NuxtLink to="/" class="back-link font-mono">
          <v-icon size="16">mdi-arrow-left</v-icon>
          <span>Back to Portfolio</span>
        </NuxtLink>

        <button type="button" class="btn-editorial btn-editorial--primary" @click="printCv">
          <v-icon size="17">mdi-printer-outline</v-icon>
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <!-- CV Document -->
      <div class="surface-panel cv-sheet pa-6 pa-sm-10">
        <header class="pb-6 mb-6 border-b border-theme-subtle">
          <h1 class="text-h4 font-weight-bold font-display text-theme-primary mb-1">
            {{ general.name }}
          </h1>
          <div class="text-subtitle-1 text-accent font-weight-semibold mb-3">
            {{ general.title }}
          </div>
          <div class="d-flex flex-wrap ga-3 text-body-2 text-theme-muted font-mono">
            <span>{{ general.location }}</span>
            <span>·</span>
            <a :href="`mailto:${general.email}`" class="cv-link">{{ general.email }}</a>
            <span>·</span>
            <a :href="general.github" target="_blank" rel="noopener noreferrer" class="cv-link">GitHub</a>
            <span>·</span>
            <a :href="general.linkedin" target="_blank" rel="noopener noreferrer" class="cv-link">LinkedIn</a>
          </div>
        </header>

        <section class="mb-7">
          <h2 class="cv-heading font-mono">Professional Summary</h2>
          <p
            v-for="(paragraph, idx) in general.aboutParagraphs"
            :key="idx"
            class="text-body-2 text-theme-secondary mb-2 cv-body"
          >
            {{ paragraph }}
          </p>
        </section>

        <section class="mb-7">
          <h2 class="cv-heading font-mono">Work Experience</h2>
          <div v-for="exp in experience" :key="exp._path" class="mb-5">
            <div class="d-flex flex-column flex-sm-row justify-space-between align-start mb-1">
              <div>
                <h3 class="text-subtitle-1 font-weight-bold font-display text-theme-primary">{{ exp.role }}</h3>
                <div class="text-body-2 text-accent font-weight-medium">{{ exp.company }}</div>
              </div>
              <span class="font-mono text-caption text-theme-muted">{{ exp.period }}</span>
            </div>
            <div class="text-body-2 text-theme-secondary cv-list mt-2">
              <ContentRenderer :value="exp" />
            </div>
            <div v-if="exp.technologies?.length" class="text-caption text-theme-muted mt-2">
              <strong class="text-theme-primary">Technologies:</strong> {{ exp.technologies.join(', ') }}
            </div>
          </div>
        </section>

        <section class="mb-7">
          <h2 class="cv-heading font-mono">Technical Skills</h2>
          <div v-for="cat in general.skills" :key="cat.category" class="mb-2 text-body-2 text-theme-secondary">
            <strong class="text-theme-primary">{{ cat.category }}:</strong>
            {{
              cat.items
                .map((item) => (item.learning ? `${item.name} (Learning)` : item.name))
                .join(', ')
            }}
          </div>
        </section>

        <section class="mb-7">
          <h2 class="cv-heading font-mono">Featured Projects</h2>
          <div v-for="project in projects" :key="project._path" class="mb-4">
            <div class="d-flex flex-column flex-sm-row justify-space-between align-start">
              <h3 class="text-subtitle-2 font-weight-bold font-display text-theme-primary">{{ project.title }}</h3>
              <span class="font-mono text-caption text-theme-muted">{{ project.role }}</span>
            </div>
            <p class="text-body-2 text-theme-secondary mb-1 cv-body">{{ project.description }}</p>
            <div class="text-caption text-theme-muted">
              <strong class="text-theme-primary">Technologies:</strong> {{ project.tags.join(', ') }}
            </div>
          </div>
        </section>

        <section v-if="general.education">
          <h2 class="cv-heading font-mono">Education</h2>
          <div class="text-subtitle-2 font-weight-bold font-display text-theme-primary">{{ general.education.degree }}</div>
          <div class="text-body-2 text-theme-secondary">{{ general.education.institution }}</div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: general } = await useAsyncData('cv-general', () =>
  queryContent().where({ _path: '/general' }).findOne()
)
const { data: experience } = await useAsyncData('cv-experience', () =>
  queryContent('experience').sort({ order: 1 }).find()
)
const { data: projects } = await useAsyncData('cv-projects', () =>
  queryContent('projects').sort({ order: 1 }).find()
)

useHead({
  title: 'CV — Seyha Vet | Backend & Full Stack Developer'
})

const printCv = () => {
  if (typeof window !== 'undefined') {
    window.print()
  }
}
</script>

<style scoped>
.cv-page {
  padding-top: 108px;
  padding-bottom: 96px;
}

.cv-container {
  max-width: 900px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-decoration: none;
}

.back-link:hover {
  color: var(--accent-primary);
}

.cv-heading {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent-primary);
  margin-bottom: 0.8rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--border-subtle);
}

.cv-body {
  line-height: 1.65;
}

.cv-link {
  color: inherit;
  text-decoration: none;
}

.cv-link:hover {
  color: var(--accent-primary);
}

:deep(.cv-list ul) {
  padding-left: 18px;
  margin: 0;
}

:deep(.cv-list li) {
  margin-bottom: 4px;
  line-height: 1.55;
}

@media print {
  .cv-page {
    padding: 0 !important;
  }
  .cv-sheet {
    border: none !important;
    background: #ffffff !important;
    padding: 0 !important;
  }
}
</style>
