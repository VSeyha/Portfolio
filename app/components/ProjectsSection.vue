<template>
  <section id="projects" class="editorial-section">
    <div class="site-container">
      <div class="section-header mb-14" v-reveal>
        <div class="section-kicker">03 / Featured Projects</div>
        <h2 class="section-title mb-3">Selected Engineering Work</h2>
        <p class="text-body-1 text-theme-muted max-w-620 mb-0">
          Real-world enterprise systems and business applications across human resources, fisheries telemetry, insurance, education, and retail.
        </p>
      </div>

      <div class="projects-stack">
        <article
          v-for="(project, index) in projects"
          :key="project._path"
          class="project-showcase surface-panel surface-panel--interactive"
          :class="{ 'project-showcase--reverse': index % 2 === 1 }"
          v-reveal="{ delay: (index % 2) * 90 }"
        >
          <!-- Abstract Architectural Visual Panel -->
          <NuxtLink :to="project._path" class="project-visual" :aria-label="`Inspect ${project.title}`">
            <div class="visual-grid-bg" aria-hidden="true"></div>
            <div class="visual-inner">
              <div class="visual-topbar font-mono">
                <span class="visual-index">0{{ index + 1 }}</span>
                <span class="visual-category">{{ project.category || 'System Architecture' }}</span>
              </div>

              <!-- Bespoke Abstract Domain Schematic -->
              <div class="schematic-stage">
                <!-- 01 HRMS: Multi-module workflow graph -->
                <svg v-if="project._path.includes('hrms')" viewBox="0 0 320 180" class="schematic-svg" fill="none">
                  <rect x="115" y="66" width="90" height="48" rx="10" class="svg-node-primary" />
                  <text x="160" y="94" text-anchor="middle" class="svg-label-strong">HRMS API</text>
                  <line x1="70" y1="38" x2="115" y2="78" class="svg-line" />
                  <line x1="70" y1="142" x2="115" y2="102" class="svg-line" />
                  <line x1="250" y1="38" x2="205" y2="78" class="svg-line" />
                  <line x1="250" y1="142" x2="205" y2="102" class="svg-line" />
                  <rect x="18" y="20" width="76" height="32" rx="7" class="svg-node" />
                  <text x="56" y="40" text-anchor="middle" class="svg-label">Employees</text>
                  <rect x="18" y="128" width="76" height="32" rx="7" class="svg-node" />
                  <text x="56" y="148" text-anchor="middle" class="svg-label">Attendance</text>
                  <rect x="226" y="20" width="76" height="32" rx="7" class="svg-node" />
                  <text x="264" y="40" text-anchor="middle" class="svg-label">Leave Flow</text>
                  <rect x="226" y="128" width="76" height="32" rx="7" class="svg-node" />
                  <text x="264" y="148" text-anchor="middle" class="svg-label">Rosters</text>
                </svg>

                <!-- 02 Vessel Monitoring: GPS Satellite Telemetry Radar -->
                <svg v-else-if="project._path.includes('vessel')" viewBox="0 0 320 180" class="schematic-svg" fill="none">
                  <circle cx="160" cy="90" r="68" class="svg-ring" />
                  <circle cx="160" cy="90" r="44" class="svg-ring" />
                  <circle cx="160" cy="90" r="20" class="svg-ring-accent" />
                  <line x1="80" y1="90" x2="240" y2="90" class="svg-axis" />
                  <line x1="160" y1="16" x2="160" y2="164" class="svg-axis" />
                  <path d="M108 118 Q 145 78, 198 62" class="svg-route" />
                  <circle cx="108" cy="118" r="4" class="svg-dot" />
                  <circle cx="152" cy="86" r="4" class="svg-dot" />
                  <circle cx="198" cy="62" r="5" class="svg-dot-accent" />
                  <text x="210" y="58" class="svg-label-strong">GPS TX</text>
                </svg>

                <!-- 03 Insurance: Layered Policy Pipeline -->
                <svg v-else-if="project._path.includes('insurance')" viewBox="0 0 320 180" class="schematic-svg" fill="none">
                  <rect x="30" y="34" width="260" height="32" rx="8" class="svg-node" />
                  <rect x="30" y="74" width="260" height="32" rx="8" class="svg-node-primary" />
                  <rect x="30" y="114" width="260" height="32" rx="8" class="svg-node" />
                  <text x="52" y="54" class="svg-label">01  REST API Gateway</text>
                  <text x="52" y="94" class="svg-label-strong">02  Insurance Business Rules</text>
                  <text x="52" y="134" class="svg-label">03  MySQL Relational Store</text>
                </svg>

                <!-- 04 Examination: Assessment Module Grid -->
                <svg v-else-if="project._path.includes('examination')" viewBox="0 0 320 180" class="schematic-svg" fill="none">
                  <rect x="44" y="28" width="104" height="54" rx="9" class="svg-node-primary" />
                  <rect x="172" y="28" width="104" height="54" rx="9" class="svg-node" />
                  <rect x="44" y="98" width="104" height="54" rx="9" class="svg-node" />
                  <rect x="172" y="98" width="104" height="54" rx="9" class="svg-node" />
                  <text x="96" y="59" text-anchor="middle" class="svg-label-strong">Exam Engine</text>
                  <text x="224" y="59" text-anchor="middle" class="svg-label">Scheduling</text>
                  <text x="96" y="129" text-anchor="middle" class="svg-label">Records</text>
                  <text x="224" y="129" text-anchor="middle" class="svg-label">Reporting</text>
                </svg>

                <!-- 05 E-commerce & POS: Dual Channel Architecture -->
                <svg v-else viewBox="0 0 320 180" class="schematic-svg" fill="none">
                  <rect x="24" y="32" width="96" height="44" rx="8" class="svg-node" />
                  <rect x="24" y="104" width="96" height="44" rx="8" class="svg-node" />
                  <rect x="184" y="64" width="112" height="52" rx="10" class="svg-node-primary" />
                  <line x1="120" y1="54" x2="184" y2="82" class="svg-line" />
                  <line x1="120" y1="126" x2="184" y2="98" class="svg-line" />
                  <text x="72" y="58" text-anchor="middle" class="svg-label">Online Store</text>
                  <text x="72" y="130" text-anchor="middle" class="svg-label">POS Terminal</text>
                  <text x="240" y="94" text-anchor="middle" class="svg-label-strong">Core API</text>
                </svg>
              </div>

              <div class="visual-footer font-mono">
                <span class="d-inline-flex align-center ga-1">
                  <v-icon :icon="project.icon || 'mdi-cube-outline'" size="14" color="primary" />
                  <span>{{ project.tags.slice(0, 3).join(' · ') }}</span>
                </span>
                <v-icon size="16" class="visual-arrow">mdi-arrow-top-right</v-icon>
              </div>
            </div>
          </NuxtLink>

          <!-- Editorial Details Panel -->
          <div class="project-content">
            <div class="d-flex flex-wrap align-center ga-3 mb-3">
              <span class="font-mono project-num">0{{ index + 1 }}</span>
              <span class="role-chip font-mono">{{ project.role }}</span>
            </div>

            <h3 class="project-title font-display text-theme-primary mb-3">
              <NuxtLink :to="project._path" class="project-title-link">
                {{ project.title }}
              </NuxtLink>
            </h3>

            <p class="project-desc text-theme-secondary mb-5">
              {{ project.description }}
            </p>

            <!-- Highlights -->
            <ul v-if="project.highlights && project.highlights.length" class="project-highlights mb-6">
              <li v-for="point in project.highlights" :key="point">
                {{ point }}
              </li>
            </ul>

            <!-- Tags & CTA -->
            <div class="project-footer mt-auto">
              <div class="project-tags mb-5">
                <span v-for="tag in project.tags" :key="tag" class="project-tag font-mono">
                  {{ tag }}
                </span>
              </div>

              <NuxtLink :to="project._path" class="case-study-link">
                <span>View Project Details</span>
                <v-icon size="16" class="link-arrow">mdi-arrow-right</v-icon>
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  projects: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.max-w-620 {
  max-width: 620px;
}

.projects-stack {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.project-showcase {
  display: grid;
  grid-template-columns: 1fr;
  overflow: hidden;
}

@media (min-width: 960px) {
  .project-showcase {
    grid-template-columns: 11fr 13fr;
  }

  .project-showcase--reverse {
    grid-template-columns: 13fr 11fr;
  }

  .project-showcase--reverse .project-visual {
    order: 2;
    border-right: none;
    border-left: 1px solid var(--border-subtle);
  }
}

.project-visual {
  position: relative;
  display: flex;
  min-height: 280px;
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.05) 0%, rgba(13, 16, 23, 0.3) 100%);
  border-bottom: 1px solid var(--border-subtle);
  text-decoration: none;
  overflow: hidden;
}

.v-theme--light .project-visual {
  background: linear-gradient(145deg, rgba(2, 132, 199, 0.05) 0%, rgba(241, 245, 249, 0.7) 100%);
}

@media (min-width: 960px) {
  .project-visual {
    border-bottom: none;
    border-right: 1px solid var(--border-subtle);
  }
}

.visual-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 28px 28px;
}

.visual-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.visual-topbar,
.visual-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--text-muted);
}

.visual-index {
  color: var(--accent-primary);
  font-weight: 600;
}

.schematic-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
  transition: transform 0.45s var(--ease-out-expo);
}

.project-showcase:hover .schematic-stage {
  transform: scale(1.04);
}

.project-showcase:hover .visual-arrow {
  transform: translate(2px, -2px);
  color: var(--accent-primary);
}

.visual-arrow {
  transition: transform 0.25s var(--ease-out-expo), color 0.25s ease;
}

.schematic-svg {
  width: 100%;
  max-width: 320px;
  height: auto;
}

.svg-node {
  fill: var(--bg-surface);
  stroke: var(--border-strong);
  stroke-width: 1.2;
}

.project-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 30%,
    rgba(56, 189, 248, 0.08) 50%,
    transparent 70%
  );
  transform: translateX(-100%);
  transition: transform 0.85s var(--ease-out-expo);
  pointer-events: none;
}

.project-showcase:hover .project-visual::after {
  transform: translateX(100%);
}

.svg-node-primary {
  fill: var(--accent-soft);
  stroke: var(--accent-primary);
  stroke-width: 1.4;
  transition: filter 0.35s ease;
}

.project-showcase:hover .svg-node-primary {
  filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.35));
}

.svg-line {
  stroke: var(--border-strong);
  stroke-width: 1.2;
  stroke-dasharray: 4 3;
  transition: stroke 0.3s ease;
}

.project-showcase:hover .svg-line {
  stroke: var(--accent-primary);
  animation: dash-flow 1.4s linear infinite;
}

.svg-ring {
  stroke: var(--border-subtle);
  stroke-width: 1.2;
}

.svg-ring-accent {
  stroke: var(--border-accent);
  stroke-width: 1.4;
}

.svg-axis {
  stroke: var(--border-subtle);
  stroke-width: 1;
  stroke-dasharray: 3 4;
}

.svg-route {
  stroke: var(--accent-primary);
  stroke-width: 1.8;
  stroke-dasharray: 5 4;
}

.project-showcase:hover .svg-route {
  animation: dash-flow 1.2s linear infinite;
}

@keyframes dash-flow {
  from { stroke-dashoffset: 18; }
  to { stroke-dashoffset: 0; }
}

.svg-dot {
  fill: var(--text-muted);
}

.svg-dot-accent {
  fill: var(--accent-primary);
}

.svg-label {
  font-family: var(--font-mono);
  font-size: 9.5px;
  fill: var(--text-secondary);
}

.svg-label-strong {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  fill: var(--accent-primary);
}

.project-content {
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
}

@media (min-width: 600px) {
  .project-content {
    padding: 36px 36px;
  }
}

.project-num {
  font-size: 0.78rem;
  color: var(--accent-primary);
  font-weight: 600;
}

.role-chip {
  font-size: 0.72rem;
  color: var(--text-muted);
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
}

.project-title {
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  font-weight: 700;
  line-height: 1.2;
}

.project-title-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.project-title-link:hover {
  color: var(--accent-primary);
}

.project-desc {
  font-size: 0.96rem;
  line-height: 1.7;
}

.project-highlights {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 7px;
}

@media (min-width: 600px) {
  .project-highlights {
    grid-template-columns: 1fr 1fr;
    column-gap: 16px;
  }
}

.project-highlights li {
  position: relative;
  padding-left: 15px;
  font-size: 0.855rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.project-highlights li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-primary);
}

.project-footer {
  padding-top: 20px;
  border-top: 1px solid var(--border-subtle);
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-tag {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.73rem;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle);
}

.v-theme--light .project-tag {
  background: rgba(15, 23, 42, 0.03);
}

.case-study-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-primary);
  text-decoration: none;
}

.case-study-link .link-arrow {
  transition: transform 0.25s var(--ease-out-expo);
}

.case-study-link:hover .link-arrow {
  transform: translateX(4px);
}
</style>
