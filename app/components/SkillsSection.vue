<template>
  <section id="skills" class="editorial-section">
    <div class="site-container">
      <div class="skills-top mb-12" v-reveal>
        <div>
          <div class="section-kicker">04 / Technical Skills</div>
          <h2 class="section-title mb-3">Stack &amp; Capabilities</h2>
          <p class="text-body-1 text-theme-muted max-w-580 mb-0">
            Grouped by engineering layer, clearly separating daily production tools from technologies I am actively learning.
          </p>
        </div>

        <!-- Interactive Filter Tabs -->
        <div class="filter-bar" role="group" aria-label="Filter skills by experience level">
          <button
            v-for="opt in filters"
            :key="opt.id"
            type="button"
            class="filter-btn font-mono"
            :class="{ 'filter-btn--active': activeFilter === opt.id }"
            @click="activeFilter = opt.id"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- Categorized Skills Bento Grid -->
      <TransitionGroup name="skill-grid" tag="div" class="skills-grid">
        <div
          v-for="(cat, index) in filteredCategories"
          :key="cat.category"
          class="skill-group surface-panel pa-6"
          :class="{ 'skill-group--wide': cat.items.length >= 6 && activeFilter === 'all' }"
          v-reveal="{ delay: (index % 3) * 80 }"
        >
          <div class="group-header mb-5 pb-4">
            <div class="d-flex align-center ga-3">
              <span class="group-icon">
                <v-icon :icon="cat.icon || 'mdi-code-tags'" size="18" />
              </span>
              <h3 class="text-subtitle-1 font-weight-bold text-theme-primary font-display mb-0">
                {{ cat.category }}
              </h3>
            </div>
            <span class="font-mono text-caption text-theme-muted">
              {{ cat.items.length }} {{ cat.items.length === 1 ? 'skill' : 'skills' }}
            </span>
          </div>

          <div class="badge-cloud">
            <div
              v-for="skill in cat.items"
              :key="skill.name"
              class="tech-badge"
              :class="{ 'tech-badge--learning': skill.learning }"
            >
              <v-icon
                :icon="skill.icon || 'mdi-code-tags'"
                size="16"
                class="badge-icon"
              />
              <span>{{ skill.name }}</span>
              <span v-if="skill.learning" class="learning-pill font-mono">Learning</span>
            </div>
          </div>

          <p v-if="cat.note" class="group-note text-caption text-theme-muted mt-5 mb-0">
            <v-icon size="14" class="mr-1">mdi-information-outline</v-icon>
            {{ cat.note }}
          </p>
        </div>
      </TransitionGroup>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  skills: {
    type: Array,
    default: () => []
  }
})

const activeFilter = ref('all')

const filters = [
  { id: 'all', label: 'All' },
  { id: 'production', label: 'Production' },
  { id: 'learning', label: 'Learning' }
]

const filteredCategories = computed(() => {
  if (activeFilter.value === 'all') return props.skills

  const wantLearning = activeFilter.value === 'learning'
  return props.skills
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => Boolean(item.learning) === wantLearning)
    }))
    .filter((cat) => cat.items.length > 0)
})
</script>

<style scoped>
.max-w-580 {
  max-width: 580px;
}

.skills-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.filter-bar {
  display: inline-flex;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  gap: 4px;
}

.filter-btn {
  padding: 7px 14px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.76rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  color: var(--text-primary);
}

.filter-btn--active {
  background: var(--accent-soft);
  color: var(--accent-primary);
  box-shadow: inset 0 0 0 1px var(--border-accent);
}

.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .skills-grid {
    grid-template-columns: repeat(6, 1fr);
  }

  .skill-group {
    grid-column: span 3;
  }

  .skill-group:nth-child(4),
  .skill-group:nth-child(5) {
    grid-column: span 3;
  }
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-subtle);
}

.group-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  color: var(--accent-primary);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
}

.badge-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tech-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 9px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--border-subtle);
  transition: transform 0.22s var(--ease-out-expo), border-color 0.22s ease, background-color 0.22s ease;
}

.v-theme--light .tech-badge {
  background: rgba(15, 23, 42, 0.025);
}

.tech-badge:hover {
  transform: translateY(-2px);
  border-color: var(--border-accent);
  background: var(--accent-soft);
}

.badge-icon {
  color: var(--accent-primary);
  transition: transform 0.25s var(--ease-out-expo);
}

.tech-badge:hover .badge-icon {
  transform: scale(1.18);
}

.skill-grid-move,
.skill-grid-enter-active,
.skill-grid-leave-active {
  transition: all 0.35s var(--ease-out-expo);
}

.skill-grid-enter-from,
.skill-grid-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.97);
}

.tech-badge--learning {
  border-style: dashed;
  border-color: rgba(52, 211, 153, 0.42);
  background: rgba(52, 211, 153, 0.05);
}

.tech-badge--learning .badge-icon {
  color: var(--accent-emerald);
}

.learning-pill {
  font-size: 0.65rem;
  padding: 2px 6px;
  border-radius: 4px;
  color: var(--accent-emerald);
  background: rgba(52, 211, 153, 0.14);
}

.group-note {
  line-height: 1.5;
}
</style>
