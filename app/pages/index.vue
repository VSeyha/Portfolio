<template>
  <div v-if="general" class="portfolio-page">
    <!-- HERO SECTION -->
    <section id="hero" class="hero-section">
      <div class="site-container hero-grid">
        <!-- Left Column: Bold Editorial Intro -->
        <div class="hero-copy">
          <!-- Profile Identity + Status Indicator -->
          <div class="hero-identity hero-enter hero-delay-1">
            <div v-if="general.avatar" class="hero-avatar-frame">
              <img
                :src="general.avatar"
                :alt="general.name"
                class="hero-avatar-img"
              />
            </div>
            <div class="status-pill">
              <span class="status-beacon" aria-hidden="true"></span>
              <span class="font-mono status-text">
                Backend Developer Officer · {{ general.company }}
              </span>
            </div>
          </div>

          <h1 class="hero-title font-display hero-enter hero-delay-2">
            Hello, I'm <span class="text-gradient-accent">{{ general.name }}.</span>
          </h1>

          <p class="hero-role font-mono hero-enter hero-delay-3">
            {{ general.title }}
          </p>

          <p class="hero-lead hero-enter hero-delay-4">
            I build scalable backend systems, modern web applications, and solutions that solve real business problems.
          </p>

          <!-- CTAs -->
          <div class="hero-actions hero-enter hero-delay-5">
            <a href="#projects" class="btn-editorial btn-editorial--primary">
              <span>View My Work</span>
              <v-icon size="17" class="btn-arrow">mdi-arrow-right</v-icon>
            </a>

            <a href="#contact" class="btn-editorial btn-editorial--outline">
              <span>Contact Me</span>
            </a>
          </div>

          <!-- Socials & Location -->
          <div class="hero-meta hero-enter hero-delay-5">
            <a
              :href="general.github"
              target="_blank"
              rel="noopener noreferrer"
              class="meta-link"
            >
              <v-icon size="18">mdi-github</v-icon>
              <span>GitHub</span>
            </a>

            <span class="meta-sep" aria-hidden="true">/</span>

            <a
              :href="general.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="meta-link"
            >
              <v-icon size="18">mdi-linkedin</v-icon>
              <span>LinkedIn</span>
            </a>

            <span class="meta-sep" aria-hidden="true">/</span>

            <NuxtLink to="/cv" class="meta-link">
              <v-icon size="17">mdi-file-document-outline</v-icon>
              <span>Resume</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Right Column: Interactive Developer Code/Terminal Panel -->
        <div class="hero-visual hero-enter hero-delay-3">
          <HeroTerminal />
        </div>
      </div>

      <!-- Subtle Scroll Cue -->
      <a href="#about" class="scroll-cue font-mono d-none d-md-inline-flex" aria-label="Scroll to About section">
        <span>Scroll</span>
        <v-icon size="14">mdi-arrow-down</v-icon>
      </a>
    </section>

    <div class="site-container"><div class="section-divider"></div></div>

    <!-- 01. ABOUT SECTION -->
    <AboutSection :general="general" />

    <div class="site-container"><div class="section-divider"></div></div>

    <!-- 02. EXPERIENCE SECTION -->
    <ExperienceSection :experience="experience || []" />

    <div class="site-container"><div class="section-divider"></div></div>

    <!-- 03. FEATURED PROJECTS SECTION -->
    <ProjectsSection :projects="projects || []" />

    <div class="site-container"><div class="section-divider"></div></div>

    <!-- 04. TECHNICAL SKILLS SECTION -->
    <SkillsSection :skills="general.skills || []" />

    <div class="site-container"><div class="section-divider"></div></div>

    <!-- 05. CONTACT SECTION -->
    <ContactSection :general="general" />
  </div>
</template>

<script setup>
const { data: general } = await useAsyncData('general', () =>
  queryContent().where({ _path: '/general' }).findOne()
)
const { data: projects } = await useAsyncData('projects', () =>
  queryContent('projects').sort({ order: 1 }).find()
)
const { data: experience } = await useAsyncData('experience', () =>
  queryContent('experience').sort({ order: 1 }).find()
)
</script>

<style scoped>
.portfolio-page {
  padding-top: 72px;
}

.hero-section {
  position: relative;
  min-height: calc(100vh - 72px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 56px 0 72px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
}

@media (min-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1.15fr 0.95fr;
    gap: 56px;
  }
}

.hero-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.hero-avatar-frame {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--border-accent);
  background: var(--bg-surface);
  flex-shrink: 0;
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.hero-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 54% 56%;
  transform: scale(2.15);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.status-beacon {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-emerald);
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.18);
}

.status-text {
  font-size: 0.74rem;
  color: var(--text-secondary);
}

.hero-title {
  font-size: clamp(2.65rem, 5.8vw, 4.4rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--text-primary);
  margin: 0 0 18px;
}

.hero-role {
  font-size: clamp(0.92rem, 1.35vw, 1.05rem);
  font-weight: 500;
  color: var(--accent-primary);
  letter-spacing: 0.02em;
  margin: 0 0 20px;
}

.hero-lead {
  font-size: clamp(1.05rem, 1.45vw, 1.18rem);
  line-height: 1.72;
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 0 34px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 34px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.meta-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.meta-link:hover {
  color: var(--accent-primary);
}

.meta-sep {
  color: var(--border-strong);
  font-size: 0.8rem;
}

.scroll-cue {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.scroll-cue:hover {
  color: var(--accent-primary);
  transform: translate(-50%, 3px);
}
</style>
