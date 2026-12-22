<template>
  <div v-if="general" class="cv-container mx-auto px-4 px-md-8 py-10">
    <!-- Top Actions (Hidden when printing) -->
    <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-6 d-print-none">
      <v-btn to="/" variant="text" class="text-capitalize pl-0 text-theme-muted">
        <v-icon start>mdi-arrow-left</v-icon>
        Back to Portfolio
      </v-btn>
      <v-btn
        color="primary"
        rounded="lg"
        elevation="0"
        class="text-capitalize font-weight-medium px-5"
        @click="printCv"
      >
        <v-icon start size="18">mdi-printer-outline</v-icon>
        Print / Save as PDF
      </v-btn>
    </div>

    <!-- Printable CV Document -->
    <v-card class="glass-panel cv-sheet rounded-xl pa-6 pa-sm-10" elevation="0">
      <!-- Header -->
      <header class="pb-6 mb-6 border-b border-theme-subtle">
        <h1 class="text-h4 font-weight-bold text-theme-primary mb-1">{{ general.name }}</h1>
        <div class="text-subtitle-1 text-primary font-weight-semibold mb-3">{{ general.title }}</div>
        <div class="d-flex flex-wrap ga-4 text-body-2 text-theme-muted">
          <span>{{ general.location }}</span>
          <span>•</span>
          <a :href="`mailto:${general.email}`" class="cv-link">{{ general.email }}</a>
          <span>•</span>
          <a :href="general.github" target="_blank" rel="noopener noreferrer" class="cv-link">GitHub</a>
          <span>•</span>
          <a :href="general.linkedin" target="_blank" rel="noopener noreferrer" class="cv-link">LinkedIn</a>
        </div>
      </header>

      <!-- Summary -->
      <section class="mb-7">
        <h2 class="cv-section-title">Professional Summary</h2>
        <p
          v-for="(paragraph, idx) in general.aboutParagraphs"
          :key="idx"
          class="text-body-2 text-theme-secondary mb-2 cv-body"
        >
          {{ paragraph }}
        </p>
      </section>

      <!-- Experience -->
      <section class="mb-7">
        <h2 class="cv-section-title">Work Experience</h2>
        <div v-for="exp in experience" :key="exp._path" class="mb-5">
          <div class="d-flex flex-column flex-sm-row justify-space-between align-start mb-1">
            <div>
              <h3 class="text-subtitle-1 font-weight-bold text-theme-primary">{{ exp.role }}</h3>
              <div class="text-body-2 text-primary font-weight-medium">{{ exp.company }}</div>
            </div>
            <div class="text-caption font-weight-semibold text-theme-muted">{{ exp.period }}</div>
          </div>
          <div class="text-body-2 text-theme-secondary cv-list mt-2">
            <ContentRenderer :value="exp" />
          </div>
          <div v-if="exp.technologies?.length" class="text-caption text-theme-muted mt-2">
            <strong>Technologies:</strong> {{ exp.technologies.join(', ') }}
          </div>
        </div>
      </section>

      <!-- Technical Skills -->
      <section class="mb-7">
        <h2 class="cv-section-title">Technical Skills</h2>
        <div v-for="cat in general.skills" :key="cat.category" class="mb-2 text-body-2 text-theme-secondary">
          <strong class="text-theme-primary">{{ cat.category }}:</strong>
          {{
            cat.items
              .map(item => (item.learning ? `${item.name} (Learning)` : item.name))
              .join(', ')
          }}
        </div>
      </section>

      <!-- Featured Projects -->
      <section class="mb-7">
        <h2 class="cv-section-title">Featured Projects</h2>
        <div v-for="project in projects" :key="project._path" class="mb-4">
          <div class="d-flex flex-column flex-sm-row justify-space-between align-start">
            <h3 class="text-subtitle-2 font-weight-bold text-theme-primary">{{ project.title }}</h3>
            <span class="text-caption text-theme-muted">{{ project.role }}</span>
          </div>
          <p class="text-body-2 text-theme-secondary mb-1 cv-body">{{ project.description }}</p>
          <div class="text-caption text-theme-muted">
            <strong>Technologies:</strong> {{ project.tags.join(', ') }}
          </div>
        </div>
      </section>

      <!-- Education -->
      <section v-if="general.education">
        <h2 class="cv-section-title">Education</h2>
        <div class="text-subtitle-2 font-weight-bold text-theme-primary">{{ general.education.degree }}</div>
        <div class="text-body-2 text-theme-secondary">{{ general.education.institution }}</div>
      </section>
    </v-card>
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
.cv-container {
  max-width: 900px;
  width: 100%;
}

.cv-section-title {
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-indigo);
  margin-bottom: 0.75rem;
  padding-bottom: 0.35rem;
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
  text-decoration: underline;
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
  .cv-container {
    max-width: 100%;
    padding: 0 !important;
  }
  .cv-sheet {
    border: none !important;
    box-shadow: none !important;
    background: #ffffff !important;
    padding: 0 !important;
  }
}
</style>
