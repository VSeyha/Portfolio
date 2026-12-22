<template>
  <section id="about" class="editorial-section">
    <div class="site-container">
      <div class="about-grid">
        <!-- Left Column: Editorial Statement, Goal & Education -->
        <div class="about-lead" v-reveal>
          <div class="section-kicker">01 / About</div>
          <h2 class="section-title mb-6">
            Engineering reliable systems from database to interface.
          </h2>

          <figure class="profile-photo-card surface-panel mb-5">
            <div class="profile-photo-wrap">
              <img
                :src="general.avatar || '/myProfile.jpg'"
                :alt="`${general.name} — ${general.title}`"
                class="profile-photo-img"
                loading="lazy"
              />
            </div>
            <figcaption class="profile-photo-caption font-mono">
              <span>{{ general.name }}</span>
              <span class="text-theme-muted">{{ general.location }}</span>
            </figcaption>
          </figure>

          <div class="goal-block surface-panel pa-5 mb-5">
            <div class="font-mono text-caption text-accent mb-2">CAREER TRAJECTORY</div>
            <p class="text-body-2 text-theme-secondary mb-0 leading-relaxed">
              {{ general.careerGoal }}
            </p>
          </div>

          <div v-if="general.education" class="edu-block surface-panel pa-5">
            <div class="font-mono text-caption text-theme-muted mb-2">EDUCATION</div>
            <div class="text-subtitle-2 font-weight-bold text-theme-primary font-display">
              {{ general.education.degree }}
            </div>
            <div class="text-body-2 text-accent font-weight-medium mt-1">
              {{ general.education.institution }}
            </div>
            <div class="text-caption text-theme-muted mt-1">
              {{ general.education.location }}
            </div>
          </div>
        </div>

        <!-- Right Column: Narrative & Continuous Learning Priorities -->
        <div class="about-narrative">
          <div class="narrative-paragraphs" v-reveal="{ delay: 100 }">
            <p
              v-for="(paragraph, idx) in general.aboutParagraphs"
              :key="idx"
              class="editorial-paragraph"
              :class="{ 'editorial-paragraph--lead': idx === 0 }"
            >
              {{ paragraph }}
            </p>
          </div>

          <div class="priorities-wrapper mt-10 pt-8" v-reveal="{ delay: 180 }">
            <div class="d-flex align-center justify-space-between mb-5">
              <h3 class="text-subtitle-1 font-weight-bold text-theme-primary font-display mb-0">
                Current Focus &amp; Growth Priorities
              </h3>
              <span class="font-mono text-caption text-theme-muted">CONTINUOUS LEARNING</span>
            </div>

            <div class="priorities-grid">
              <div
                v-for="(priority, idx) in general.learningPriorities"
                :key="priority"
                class="priority-item"
              >
                <span class="font-mono priority-index">0{{ idx + 1 }}</span>
                <span class="text-body-2 text-theme-secondary">{{ priority }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  general: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
}

@media (min-width: 960px) {
  .about-grid {
    grid-template-columns: 5fr 7fr;
    gap: 64px;
    align-items: start;
  }

  .about-lead {
    position: sticky;
    top: 108px;
  }
}

.goal-block {
  border-left: 2px solid var(--accent-primary);
}

.profile-photo-card {
  margin: 0;
  overflow: hidden;
}

.profile-photo-wrap {
  aspect-ratio: 5 / 4;
  min-height: 320px;
  overflow: hidden;
  border-bottom: 1px solid var(--border-subtle);
}

.profile-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 53% 56%;
  transform: scale(1.2);
  display: block;
  transition: transform 0.6s var(--ease-out-expo);
}

.profile-photo-card:hover .profile-photo-img {
  transform: scale(1.25);
}

.profile-photo-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.leading-relaxed {
  line-height: 1.7;
}

.narrative-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.editorial-paragraph {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0;
}

.editorial-paragraph--lead {
  font-size: 1.15rem;
  line-height: 1.75;
  color: var(--text-primary);
  font-weight: 400;
}

.priorities-wrapper {
  border-top: 1px solid var(--border-subtle);
}

.priorities-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

@media (min-width: 600px) {
  .priorities-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
}

.priority-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: border-color 0.25s ease, transform 0.25s var(--ease-out-expo);
}

.priority-item:hover {
  border-color: var(--border-accent);
  transform: translateY(-2px);
}

.priority-index {
  font-size: 0.72rem;
  color: var(--accent-primary);
  margin-top: 2px;
  flex-shrink: 0;
}
</style>
