<template>
  <div v-if="general" class="max-width-container mx-auto px-4 px-md-8">
    <!-- 1. HERO SECTION -->
    <section id="hero" class="hero-section d-flex align-center">
      <v-row align="center" class="py-10 py-md-16">
        <v-col cols="12" md="7" class="text-left">
          <div class="d-inline-flex align-center ga-2 mb-4 px-3 py-1 rounded-pill role-badge">
            <span class="status-dot"></span>
            <span class="text-caption font-weight-semibold text-theme-primary">{{ general.title }}</span>
          </div>

          <h1 class="text-h3 text-sm-h2 font-weight-bold mb-4 text-theme-primary hero-title">
            Hi, I'm <span class="text-gradient-primary">{{ general.name }}</span>
          </h1>

          <p class="text-h6 text-theme-secondary font-weight-regular mb-4 hero-headline">
            {{ general.headline }}
          </p>

          <p class="text-body-1 text-theme-muted mb-8 max-width-text hero-summary">
            {{ general.heroSummary }}
          </p>

          <!-- Primary CTAs -->
          <div class="d-flex flex-wrap align-center ga-3 mb-7">
            <v-btn
              :to="general.cvUrl || '/cv'"
              color="primary"
              size="large"
              rounded="lg"
              elevation="0"
              class="text-capitalize font-weight-medium px-6"
            >
              <v-icon start size="18">mdi-download-outline</v-icon>
              Download CV
            </v-btn>

            <v-btn
              href="#contact"
              variant="outlined"
              size="large"
              rounded="lg"
              color="primary"
              class="text-capitalize font-weight-medium px-6"
            >
              <v-icon start size="18">mdi-email-outline</v-icon>
              Contact Me
            </v-btn>
          </div>

          <!-- Social Links -->
          <div class="d-flex flex-wrap align-center ga-4">
            <a
              :href="general.github"
              target="_blank"
              rel="noopener noreferrer"
              class="social-inline-link d-inline-flex align-center ga-2 text-body-2 font-weight-medium"
            >
              <v-icon size="20">mdi-github</v-icon>
              <span>GitHub</span>
            </a>
            <span class="text-theme-muted opacity-40">•</span>
            <a
              :href="general.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="social-inline-link d-inline-flex align-center ga-2 text-body-2 font-weight-medium"
            >
              <v-icon size="20">mdi-linkedin</v-icon>
              <span>LinkedIn</span>
            </a>
            <span class="text-theme-muted opacity-40">•</span>
            <span class="d-inline-flex align-center ga-1 text-body-2 text-theme-muted">
              <v-icon size="16">mdi-map-marker-outline</v-icon>
              {{ general.location }}
            </span>
          </div>
        </v-col>

        <!-- Engineering Profile Snapshot Card -->
        <v-col cols="12" md="5" class="mt-8 mt-md-0">
          <v-card class="glass-panel rounded-xl pa-6" elevation="0">
            <div class="d-flex align-center justify-space-between pb-4 mb-4 border-b border-theme-subtle">
              <div class="d-flex align-center ga-3">
                <v-avatar color="primary" variant="tonal" size="44" rounded="lg">
                  <v-icon color="primary">mdi-code-braces</v-icon>
                </v-avatar>
                <div>
                  <div class="text-subtitle-1 font-weight-bold text-theme-primary">{{ general.name }}</div>
                  <div class="text-caption text-theme-muted">{{ general.company }}</div>
                </div>
              </div>
              <v-chip size="x-small" color="success" variant="tonal" class="font-weight-semibold">
                Active
              </v-chip>
            </div>

            <div class="d-flex flex-column ga-4">
              <div class="snapshot-row">
                <div class="text-caption text-theme-muted mb-1">Current Role</div>
                <div class="text-body-2 font-weight-semibold text-theme-primary">
                  Backend Developer Officer
                </div>
              </div>

              <div class="snapshot-row">
                <div class="text-caption text-theme-muted mb-2">Core Backend</div>
                <div class="d-flex flex-wrap ga-2">
                  <v-chip size="x-small" variant="tonal" color="primary" class="font-weight-medium">Java</v-chip>
                  <v-chip size="x-small" variant="tonal" color="primary" class="font-weight-medium">Spring Boot</v-chip>
                  <v-chip size="x-small" variant="tonal" color="primary" class="font-weight-medium">Grails</v-chip>
                  <v-chip size="x-small" variant="tonal" color="primary" class="font-weight-medium">REST APIs</v-chip>
                </div>
              </div>

              <div class="snapshot-row">
                <div class="text-caption text-theme-muted mb-2">Frontend &amp; Databases</div>
                <div class="d-flex flex-wrap ga-2">
                  <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-medium">Vue.js</v-chip>
                  <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-medium">Nuxt.js</v-chip>
                  <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-medium">PostgreSQL</v-chip>
                  <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-medium">SQL Server</v-chip>
                  <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-medium">MySQL</v-chip>
                </div>
              </div>

              <div class="snapshot-row pt-3 border-t border-theme-subtle">
                <div class="text-caption text-theme-muted mb-1">Focus Area</div>
                <div class="text-body-2 text-theme-secondary">
                  Enterprise web applications, RESTful APIs, relational database design, and full-stack integration.
                </div>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-divider class="opacity-10" />

    <!-- 2. ABOUT ME & CAREER GOALS -->
    <section id="about" class="portfolio-section">
      <div class="mb-10">
        <div class="section-eyebrow mb-2">About Me</div>
        <h2 class="text-h4 font-weight-bold text-theme-primary">Professional Background &amp; Goals</h2>
      </div>

      <v-row class="ga-6 ga-md-0">
        <!-- Bio -->
        <v-col cols="12" md="7" class="pr-md-6">
          <v-card class="glass-panel rounded-xl pa-6 pa-sm-8 h-100" elevation="0">
            <h3 class="text-h6 font-weight-bold text-theme-primary mb-4">Overview</h3>
            <div class="d-flex flex-column ga-4">
              <p
                v-for="(paragraph, idx) in general.aboutParagraphs"
                :key="idx"
                class="text-body-1 text-theme-secondary about-paragraph mb-0"
              >
                {{ paragraph }}
              </p>
            </div>
          </v-card>
        </v-col>

        <!-- Career Goal & Learning Priorities -->
        <v-col cols="12" md="5">
          <v-card class="glass-panel rounded-xl pa-6 pa-sm-8 h-100 d-flex flex-column" elevation="0">
            <div class="d-flex align-center ga-2 mb-3">
              <v-icon color="primary" size="22">mdi-target</v-icon>
              <h3 class="text-h6 font-weight-bold text-theme-primary">Career Goal</h3>
            </div>
            <p class="text-body-2 text-theme-secondary mb-6 pa-4 rounded-lg goal-callout">
              {{ general.careerGoal }}
            </p>

            <h4 class="text-subtitle-2 font-weight-bold text-theme-primary mb-3">
              Current Learning &amp; Development Priorities
            </h4>
            <ul class="priorities-list pl-0 ma-0">
              <li
                v-for="item in general.learningPriorities"
                :key="item"
                class="d-flex align-start ga-2 mb-2 text-body-2 text-theme-secondary"
              >
                <v-icon size="16" color="secondary" class="mt-1 flex-shrink-0">mdi-check-circle-outline</v-icon>
                <span>{{ item }}</span>
              </li>
            </ul>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-divider class="opacity-10" />

    <!-- 3. WORK EXPERIENCE -->
    <section id="experience" class="portfolio-section">
      <div class="mb-10">
        <div class="section-eyebrow mb-2">Experience</div>
        <h2 class="text-h4 font-weight-bold text-theme-primary mb-2">Work History</h2>
        <p class="text-body-1 text-theme-muted max-width-text mb-0">
          Hands-on experience building and maintaining production backend services, APIs, and full-stack web applications.
        </p>
      </div>

      <div v-if="experience && experience.length" class="max-width-timeline">
        <v-timeline side="end" align="start" density="compact" line-color="primary" class="custom-timeline">
          <v-timeline-item
            v-for="exp in experience"
            :key="exp._path"
            dot-color="primary"
            size="small"
            class="mb-6"
          >
            <template #icon>
              <v-icon :icon="exp.icon || 'mdi-briefcase-outline'" size="16" color="white" />
            </template>

            <v-card class="glass-panel timeline-card rounded-xl pa-5 pa-sm-6" elevation="0">
              <div class="d-flex flex-column flex-sm-row justify-space-between align-start ga-2 mb-4">
                <div>
                  <h3 class="text-h6 font-weight-bold text-theme-primary">{{ exp.role }}</h3>
                  <div class="text-subtitle-2 text-primary font-weight-semibold mt-1">
                    {{ exp.company }}
                  </div>
                </div>
                <div class="d-flex flex-column align-start align-sm-end ga-1">
                  <v-chip size="small" color="primary" variant="tonal" class="font-weight-semibold">
                    {{ exp.period }}
                  </v-chip>
                  <div v-if="exp.location" class="d-flex align-center text-caption text-theme-muted ga-1">
                    <v-icon size="14">mdi-map-marker-outline</v-icon>
                    <span>{{ exp.location }}</span>
                  </div>
                </div>
              </div>

              <div class="text-body-2 text-theme-secondary timeline-desc">
                <ContentRenderer :value="exp" />
              </div>

              <div
                v-if="exp.technologies && exp.technologies.length"
                class="d-flex flex-wrap ga-2 mt-5 pt-4 border-t border-theme-subtle"
              >
                <v-chip
                  v-for="tech in exp.technologies"
                  :key="tech"
                  size="x-small"
                  variant="outlined"
                  color="secondary"
                  class="font-weight-medium"
                >
                  {{ tech }}
                </v-chip>
              </div>
            </v-card>
          </v-timeline-item>
        </v-timeline>
      </div>
    </section>

    <v-divider class="opacity-10" />

    <!-- 4. TECHNICAL SKILLS -->
    <section id="skills" class="portfolio-section">
      <div class="d-flex flex-column flex-md-row justify-space-between align-start align-md-end mb-10 ga-4">
        <div>
          <div class="section-eyebrow mb-2">Technical Skills</div>
          <h2 class="text-h4 font-weight-bold text-theme-primary mb-2">Tools &amp; Technologies</h2>
          <p class="text-body-1 text-theme-muted max-width-text mb-0">
            Categorized by domain, distinguishing production experience from technologies I am actively learning.
          </p>
        </div>

        <!-- Legend -->
        <div class="d-flex flex-wrap align-center ga-3">
          <span class="skill-item-pill text-caption py-1 px-3">
            <v-icon size="14" color="primary">mdi-check-circle-outline</v-icon>
            Professional Experience
          </span>
          <span class="skill-item-pill skill-item-pill--learning text-caption py-1 px-3">
            <v-icon size="14" color="secondary">mdi-school-outline</v-icon>
            Currently Learning
          </span>
        </div>
      </div>

      <v-row>
        <v-col
          v-for="cat in general.skills"
          :key="cat.category"
          cols="12"
          :md="cat.items.length >= 6 ? 6 : 4"
          class="d-flex"
        >
          <v-card class="glass-panel rounded-xl pa-6 w-100 d-flex flex-column" elevation="0">
            <div class="d-flex align-center ga-3 mb-4 pb-3 border-b border-theme-subtle">
              <v-avatar color="primary" variant="tonal" size="36" rounded="lg">
                <v-icon :icon="cat.icon || 'mdi-code-tags'" size="20" color="primary" />
              </v-avatar>
              <h3 class="text-subtitle-1 font-weight-bold text-theme-primary">
                {{ cat.category }}
              </h3>
            </div>

            <div class="d-flex flex-wrap ga-2">
              <div
                v-for="skill in cat.items"
                :key="skill.name"
                class="skill-item-pill"
                :class="{ 'skill-item-pill--learning': skill.learning }"
              >
                <v-icon
                  :icon="skill.icon || 'mdi-code-tags'"
                  size="16"
                  :color="skill.learning ? 'secondary' : 'primary'"
                />
                <span>{{ skill.name }}</span>
                <v-chip
                  v-if="skill.learning"
                  size="x-small"
                  color="secondary"
                  variant="tonal"
                  class="ml-1 font-weight-semibold learning-tag"
                >
                  Learning
                </v-chip>
              </div>
            </div>

            <p v-if="cat.note" class="text-caption text-theme-muted mt-4 mb-0">
              <v-icon size="14" class="mr-1">mdi-information-outline</v-icon>
              {{ cat.note }}
            </p>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-divider class="opacity-10" />

    <!-- 5. FEATURED PROJECTS -->
    <section id="projects" class="portfolio-section">
      <div class="mb-10">
        <div class="section-eyebrow mb-2">Projects</div>
        <h2 class="text-h4 font-weight-bold text-theme-primary mb-2">Featured Projects</h2>
        <p class="text-body-1 text-theme-muted max-width-text mb-0">
          Production systems and business applications I have contributed to across HR, telemetry, insurance, education, and retail domains.
        </p>
      </div>

      <v-row v-if="projects && projects.length">
        <v-col
          v-for="(project, index) in projects"
          :key="project._path"
          cols="12"
          :md="index === 0 ? 12 : 6"
          class="d-flex"
        >
          <v-card class="glass-panel glass-panel--interactive w-100 d-flex flex-column rounded-xl pa-6" elevation="0">
            <!-- Header Row -->
            <div class="d-flex flex-wrap align-start justify-space-between ga-3 mb-4">
              <div class="d-flex align-center ga-3">
                <v-avatar color="primary" variant="tonal" size="44" rounded="lg">
                  <v-icon :icon="project.icon || 'mdi-folder-outline'" color="primary" size="22" />
                </v-avatar>
                <div>
                  <div class="text-caption text-theme-muted font-weight-medium">
                    {{ project.category || 'Software Project' }}
                  </div>
                  <h3 class="text-h6 font-weight-bold text-theme-primary">
                    {{ project.title }}
                  </h3>
                </div>
              </div>
              <v-chip size="small" color="primary" variant="tonal" class="font-weight-medium">
                {{ project.role }}
              </v-chip>
            </div>

            <!-- Description -->
            <p class="text-body-2 text-theme-secondary mb-4 project-desc">
              {{ project.description }}
            </p>

            <!-- Highlights -->
            <div v-if="project.highlights && project.highlights.length" class="mb-5">
              <div class="text-caption font-weight-semibold text-theme-muted mb-2 text-uppercase tracking-wide">
                {{ index === 0 ? 'Key Modules & Features' : 'Key Contributions' }}
              </div>
              <v-row dense>
                <v-col
                  v-for="point in project.highlights"
                  :key="point"
                  cols="12"
                  :sm="index === 0 ? 6 : 12"
                  class="py-1"
                >
                  <div class="d-flex align-start ga-2 text-body-2 text-theme-secondary">
                    <v-icon size="15" color="primary" class="mt-1 flex-shrink-0">mdi-chevron-right</v-icon>
                    <span>{{ point }}</span>
                  </div>
                </v-col>
              </v-row>
            </div>

            <!-- Footer: Technologies + Details Link -->
            <div class="mt-auto pt-4 border-t border-theme-subtle d-flex flex-wrap align-center justify-space-between ga-3">
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="tag in project.tags"
                  :key="tag"
                  size="x-small"
                  variant="outlined"
                  color="secondary"
                  class="font-weight-medium"
                >
                  {{ tag }}
                </v-chip>
              </div>

              <v-btn
                :to="project._path"
                variant="text"
                color="primary"
                size="small"
                rounded="lg"
                class="text-capitalize font-weight-semibold px-2"
              >
                Project Details
                <v-icon end size="16">mdi-arrow-right</v-icon>
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-divider class="opacity-10" />

    <!-- 6. EDUCATION -->
    <section id="education" class="portfolio-section">
      <div class="mb-8">
        <div class="section-eyebrow mb-2">Education</div>
        <h2 class="text-h4 font-weight-bold text-theme-primary">Academic Background</h2>
      </div>

      <v-card v-if="general.education" class="glass-panel rounded-xl pa-6 pa-sm-8 max-width-timeline" elevation="0">
        <div class="d-flex flex-column flex-sm-row align-start align-sm-center ga-4">
          <v-avatar color="primary" variant="tonal" size="56" rounded="xl">
            <v-icon color="primary" size="28">mdi-school-outline</v-icon>
          </v-avatar>
          <div class="flex-grow-1">
            <h3 class="text-h6 font-weight-bold text-theme-primary mb-1">
              {{ general.education.degree }}
            </h3>
            <div class="text-body-1 text-primary font-weight-medium">
              {{ general.education.institution }}
            </div>
            <div class="d-flex align-center ga-1 text-caption text-theme-muted mt-1">
              <v-icon size="14">mdi-map-marker-outline</v-icon>
              <span>{{ general.education.location }}</span>
            </div>
          </div>
        </div>
      </v-card>
    </section>

    <v-divider class="opacity-10" />

    <!-- 7. CONTACT -->
    <section id="contact" class="portfolio-section pb-16">
      <div class="mb-10">
        <div class="section-eyebrow mb-2">Contact</div>
        <h2 class="text-h4 font-weight-bold text-theme-primary mb-2">Get In Touch</h2>
        <p class="text-body-1 text-theme-muted max-width-text mb-0">
          Interested in working together or discussing backend and full-stack opportunities? Feel free to reach out.
        </p>
      </div>

      <v-row class="ga-6 ga-md-0">
        <!-- Contact Details -->
        <v-col cols="12" md="5" class="d-flex flex-column pr-md-6 ga-4">
          <!-- Email Card (Click to Copy) -->
          <div
            role="button"
            tabindex="0"
            @click="copyEmail"
            @keydown.enter="copyEmail"
            class="d-flex align-center ga-4 pa-4 rounded-xl glass-panel glass-panel--interactive contact-info-card"
            title="Click to copy email address"
          >
            <v-avatar color="primary" variant="tonal" rounded="lg">
              <v-icon color="primary">mdi-email-outline</v-icon>
            </v-avatar>
            <div class="flex-grow-1 min-width-0">
              <div class="text-caption text-theme-muted">Email</div>
              <div class="text-body-2 font-weight-semibold text-theme-primary text-truncate">
                {{ general.email }}
              </div>
            </div>
            <v-icon size="small" class="text-theme-muted">
              {{ copiedEmail ? 'mdi-check' : 'mdi-content-copy' }}
            </v-icon>
          </div>

          <!-- GitHub Card -->
          <a
            :href="general.github"
            target="_blank"
            rel="noopener noreferrer"
            class="d-flex align-center ga-4 pa-4 rounded-xl glass-panel glass-panel--interactive contact-info-card"
          >
            <v-avatar color="secondary" variant="tonal" rounded="lg">
              <v-icon color="secondary">mdi-github</v-icon>
            </v-avatar>
            <div class="flex-grow-1">
              <div class="text-caption text-theme-muted">GitHub</div>
              <div class="text-body-2 font-weight-semibold text-theme-primary">View GitHub Profile</div>
            </div>
            <v-icon size="small" class="text-theme-muted">mdi-open-in-new</v-icon>
          </a>

          <!-- LinkedIn Card -->
          <a
            :href="general.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="d-flex align-center ga-4 pa-4 rounded-xl glass-panel glass-panel--interactive contact-info-card"
          >
            <v-avatar color="primary" variant="tonal" rounded="lg">
              <v-icon color="primary">mdi-linkedin</v-icon>
            </v-avatar>
            <div class="flex-grow-1">
              <div class="text-caption text-theme-muted">LinkedIn</div>
              <div class="text-body-2 font-weight-semibold text-theme-primary">Connect on LinkedIn</div>
            </div>
            <v-icon size="small" class="text-theme-muted">mdi-open-in-new</v-icon>
          </a>

          <!-- Location Card -->
          <div class="d-flex align-center ga-4 pa-4 rounded-xl glass-panel">
            <v-avatar color="secondary" variant="tonal" rounded="lg">
              <v-icon color="secondary">mdi-map-marker-outline</v-icon>
            </v-avatar>
            <div>
              <div class="text-caption text-theme-muted">Location</div>
              <div class="text-body-2 font-weight-semibold text-theme-primary">{{ general.location }}</div>
            </div>
          </div>
        </v-col>

        <!-- Contact Form -->
        <v-col cols="12" md="7">
          <v-card class="glass-panel rounded-xl pa-6 pa-sm-8" elevation="0">
            <div class="mb-6">
              <div class="d-flex justify-space-between align-center mb-2">
                <span class="text-caption text-theme-muted font-weight-medium">Message Progress</span>
                <span class="text-caption text-primary font-weight-bold">{{ Math.round(formCompleteness) }}%</span>
              </div>
              <div class="completeness-container">
                <div class="form-completeness-bar" :style="{ width: `${formCompleteness}%` }"></div>
              </div>
            </div>

            <v-form ref="contactFormRef" @submit.prevent="submitForm" v-model="isFormValid">
              <v-row>
                <v-col cols="12" sm="6" class="py-1">
                  <v-text-field
                    v-model="form.name"
                    label="Name"
                    variant="outlined"
                    bg-color="transparent"
                    prepend-inner-icon="mdi-account-outline"
                    :rules="[v => !!v || 'Name is required']"
                    density="comfortable"
                    rounded="lg"
                  />
                </v-col>
                <v-col cols="12" sm="6" class="py-1">
                  <v-text-field
                    v-model="form.email"
                    label="Email"
                    type="email"
                    variant="outlined"
                    bg-color="transparent"
                    prepend-inner-icon="mdi-email-outline"
                    :rules="[
                      v => !!v || 'Email is required',
                      v => /.+@.+\..+/.test(v) || 'Email must be valid'
                    ]"
                    density="comfortable"
                    rounded="lg"
                  />
                </v-col>
                <v-col cols="12" class="py-1">
                  <v-text-field
                    v-model="form.subject"
                    label="Subject"
                    variant="outlined"
                    bg-color="transparent"
                    prepend-inner-icon="mdi-information-outline"
                    :rules="[v => !!v || 'Subject is required']"
                    density="comfortable"
                    rounded="lg"
                  />
                </v-col>
                <v-col cols="12" class="py-1">
                  <v-textarea
                    v-model="form.message"
                    label="Message"
                    variant="outlined"
                    bg-color="transparent"
                    prepend-inner-icon="mdi-message-text-outline"
                    :rules="[v => !!v || 'Message is required']"
                    rows="4"
                    density="comfortable"
                    rounded="lg"
                  />
                </v-col>
                <v-col cols="12" class="pt-3 pb-0">
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    rounded="lg"
                    block
                    elevation="0"
                    :loading="formSubmitting"
                    :disabled="!isFormValid"
                    class="text-capitalize font-weight-medium"
                  >
                    Send Message
                    <v-icon end class="ml-2" size="18">mdi-send</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- Snackbars -->
    <v-snackbar v-model="showSuccess" color="success" timeout="4000" rounded="lg">
      Message sent! Thank you for reaching out — I'll get back to you soon.
    </v-snackbar>
    <v-snackbar v-model="copiedEmail" color="primary" timeout="2200" rounded="lg">
      Email address copied to clipboard.
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const { data: general } = await useAsyncData('general', () =>
  queryContent().where({ _path: '/general' }).findOne()
)
const { data: projects } = await useAsyncData('projects', () =>
  queryContent('projects').sort({ order: 1 }).find()
)
const { data: experience } = await useAsyncData('experience', () =>
  queryContent('experience').sort({ order: 1 }).find()
)

const contactFormRef = ref(null)
const isFormValid = ref(false)
const formSubmitting = ref(false)
const showSuccess = ref(false)
const copiedEmail = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const formCompleteness = computed(() => {
  let filled = 0
  if (form.name.trim()) filled++
  if (form.email.trim() && /.+@.+\..+/.test(form.email)) filled++
  if (form.subject.trim()) filled++
  if (form.message.trim()) filled++
  return (filled / 4) * 100
})

const copyEmail = async () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard && general.value?.email) {
    try {
      await navigator.clipboard.writeText(general.value.email)
      copiedEmail.value = true
    } catch (err) {
      console.error('Failed to copy email:', err)
    }
  }
}

const submitForm = async () => {
  if (!isFormValid.value) return

  formSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 800))
  formSubmitting.value = false
  showSuccess.value = true

  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  contactFormRef.value?.resetValidation()
}
</script>

<style scoped>
.max-width-container {
  max-width: 1160px !important;
  width: 100%;
}

.max-width-text {
  max-width: 600px;
}

.max-width-timeline {
  max-width: 880px;
}

.hero-section {
  min-height: 70vh;
}

.hero-title {
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.hero-headline {
  line-height: 1.5;
}

.hero-summary,
.about-paragraph,
.project-desc {
  line-height: 1.7;
}

.role-badge {
  background: rgba(99, 102, 241, 0.12);
  border: 1px solid rgba(99, 102, 241, 0.28);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #10b981;
}

.social-inline-link {
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.social-inline-link:hover {
  color: var(--accent-indigo);
}

.goal-callout {
  background: rgba(99, 102, 241, 0.08);
  border-left: 3px solid var(--accent-indigo);
  line-height: 1.6;
}

.priorities-list {
  list-style: none;
}

.learning-tag {
  height: 18px !important;
  font-size: 0.65rem !important;
}

.min-width-0 {
  min-width: 0;
}

:deep(.timeline-desc ul) {
  padding-left: 20px;
  margin: 0;
}

:deep(.timeline-desc li) {
  margin-bottom: 6px;
  line-height: 1.6;
}

:deep(.timeline-desc li:last-child) {
  margin-bottom: 0;
}
</style>
