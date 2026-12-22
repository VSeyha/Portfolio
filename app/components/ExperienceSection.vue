<template>
  <section id="experience" class="editorial-section">
    <div class="site-container">
      <div class="section-header mb-12" v-reveal>
        <div class="section-kicker">02 / Experience</div>
        <h2 class="section-title mb-3">Professional Timeline</h2>
        <p class="text-body-1 text-theme-muted max-w-600 mb-0">
          Building production enterprise services, RESTful APIs, and full-stack business applications.
        </p>
      </div>

      <div class="timeline-wrapper">
        <div class="timeline-rail" aria-hidden="true"></div>

        <article
          v-for="(exp, index) in experience"
          :key="exp._path"
          class="timeline-entry"
          v-reveal="{ delay: index * 120 }"
        >
          <!-- Timeline Node -->
          <div class="timeline-node" :class="{ 'timeline-node--current': index === 0 }" aria-hidden="true">
            <span class="timeline-node-dot"></span>
          </div>

          <!-- Left Meta Column (Desktop) -->
          <div class="timeline-meta">
            <div class="font-mono period-badge" :class="{ 'period-badge--current': index === 0 }">
              {{ exp.period }}
            </div>
            <div class="text-caption text-theme-muted mt-2 d-flex align-center ga-1">
              <v-icon size="13">mdi-map-marker-outline</v-icon>
              <span>{{ exp.location }}</span>
            </div>
          </div>

          <!-- Right Content Surface -->
          <div class="timeline-body surface-panel surface-panel--interactive pa-6 pa-sm-8">
            <div class="d-flex flex-wrap align-start justify-space-between gap-3 mb-5">
              <div>
                <h3 class="role-title font-display text-theme-primary">
                  {{ exp.role }}
                </h3>
                <div class="company-name text-accent font-weight-medium mt-1">
                  {{ exp.company }}
                </div>
              </div>

              <span v-if="index === 0" class="current-pill font-mono">
                <span class="current-dot"></span>
                Current Role
              </span>
            </div>

            <!-- Responsibilities -->
            <div class="exp-content">
              <ContentRenderer :value="exp" />
            </div>

            <!-- Technologies -->
            <div
              v-if="exp.technologies && exp.technologies.length"
              class="tech-row mt-6 pt-5"
            >
              <span
                v-for="tech in exp.technologies"
                :key="tech"
                class="tech-tag font-mono"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  experience: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.max-w-600 {
  max-width: 600px;
}

.timeline-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.timeline-rail {
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: 9px;
  width: 1px;
  background: linear-gradient(
    180deg,
    var(--accent-primary) 0%,
    var(--border-subtle) 55%,
    transparent 100%
  );
}

.timeline-entry {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  padding-left: 34px;
}

@media (min-width: 900px) {
  .timeline-rail {
    left: 218px;
  }

  .timeline-entry {
    grid-template-columns: 196px 1fr;
    gap: 54px;
    padding-left: 0;
  }
}

.timeline-node {
  position: absolute;
  top: 8px;
  left: 0;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: var(--bg-canvas);
  border: 1px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

@media (min-width: 900px) {
  .timeline-node {
    left: 209px;
    top: 10px;
  }
}

.timeline-node--current {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 5px var(--accent-soft);
}

.timeline-node--current::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 1px solid var(--accent-primary);
  animation: beacon-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.timeline-node-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--text-muted);
}

.timeline-node--current .timeline-node-dot {
  background: var(--accent-primary);
}

.timeline-meta {
  padding-top: 4px;
}

.period-badge {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.period-badge--current {
  color: var(--accent-primary);
}

.role-title {
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.25;
  margin: 0;
}

.company-name {
  font-size: 0.95rem;
}

.current-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.72rem;
  color: var(--accent-emerald);
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.25);
}

.current-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-emerald);
}

.exp-content :deep(ul) {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.exp-content :deep(li) {
  position: relative;
  padding-left: 18px;
  font-size: 0.935rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.exp-content :deep(li)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 1px;
  background: var(--accent-primary);
}

.tech-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  border-top: 1px solid var(--border-subtle);
}

.tech-tag {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.74rem;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.2s ease, color 0.2s ease;
}

.v-theme--light .tech-tag {
  background: rgba(15, 23, 42, 0.03);
}

.tech-tag:hover {
  border-color: var(--border-accent);
  color: var(--accent-primary);
}
</style>
