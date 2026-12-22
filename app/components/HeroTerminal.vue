<template>
  <div class="dev-panel surface-panel surface-panel--glass">
    <!-- Window Chrome -->
    <div class="dev-panel-header">
      <div class="window-dots" aria-hidden="true">
        <span class="dot dot--red"></span>
        <span class="dot dot--amber"></span>
        <span class="dot dot--green"></span>
      </div>

      <div class="panel-tabs" role="tablist" aria-label="Developer profile views">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          class="panel-tab font-mono"
          :class="{ 'panel-tab--active': activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <v-icon size="13">{{ tab.icon }}</v-icon>
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <!-- Tab Panels with Smooth Transition -->
    <Transition name="tab-fade" mode="out-in">
      <!-- Tab 1: Java Profile -->
      <div v-if="activeTab === 'java'" key="java" class="dev-panel-body font-mono" role="tabpanel">
        <pre class="code-block"><code><span class="tok-kw">@Service</span>
<span class="tok-kw">public class</span> <span class="tok-type">SeyhaVet</span> {

  <span class="tok-kw">private final</span> <span class="tok-type">String</span> role = <span class="tok-str">"Backend Developer Officer"</span>;
  <span class="tok-kw">private final</span> <span class="tok-type">String</span> company = <span class="tok-str">"Vattanac Brewery"</span>;
  <span class="tok-kw">private final</span> <span class="tok-type">String</span> location = <span class="tok-str">"Phnom Penh, Cambodia"</span>;

  <span class="tok-kw">public</span> <span class="tok-type">List&lt;String&gt;</span> <span class="tok-fn">coreStack</span>() {
    <span class="tok-kw">return</span> <span class="tok-type">List</span>.of(
      <span class="tok-str">"Java"</span>, <span class="tok-str">"Spring Boot"</span>, <span class="tok-str">"Grails"</span>,
      <span class="tok-str">"Vue.js"</span>, <span class="tok-str">"Nuxt.js"</span>, <span class="tok-str">"PostgreSQL"</span>
    );
  }

  <span class="tok-kw">public</span> <span class="tok-type">String</span> <span class="tok-fn">focus</span>() {
    <span class="tok-kw">return</span> <span class="tok-str">"Scalable APIs &amp; Enterprise Systems"</span>;
  }
}</code></pre>
      </div>

      <!-- Tab 2: Stack Config -->
      <div v-else-if="activeTab === 'stack'" key="stack" class="dev-panel-body font-mono" role="tabpanel">
        <pre class="code-block"><code><span class="tok-comment"># Production &amp; Learning Environment</span>
<span class="tok-key">engineer</span>: <span class="tok-str">Seyha Vet</span>
<span class="tok-key">backend</span>:
  - <span class="tok-str">Java / Spring Boot</span>
  - <span class="tok-str">Grails / Groovy</span>
  - <span class="tok-str">RESTful APIs / Spring Data JPA</span>
<span class="tok-key">frontend</span>:
  - <span class="tok-str">Vue.js / Nuxt.js / Vuetify</span>
<span class="tok-key">databases</span>:
  - <span class="tok-str">PostgreSQL / Microsoft SQL Server</span>
  - <span class="tok-str">MySQL / MongoDB</span>
<span class="tok-key">learning</span>:
  - <span class="tok-accent">Flutter &amp; Dart</span>
  - <span class="tok-accent">Docker &amp; DevOps</span></code></pre>
      </div>

      <!-- Tab 3: Interactive Terminal -->
      <div v-else key="terminal" class="dev-panel-body font-mono" role="tabpanel">
        <Transition name="tab-fade" mode="out-in">
          <div :key="activeCmd" class="terminal-output">
            <div class="term-line">
              <span class="tok-accent">$</span>
              <span class="text-theme-primary">{{ currentCommand.cmd }}</span>
              <span class="term-cursor" aria-hidden="true"></span>
            </div>
            <div
              v-for="(line, idx) in currentCommand.output"
              :key="idx"
              class="term-result"
            >
              {{ line }}
            </div>
          </div>
        </Transition>

        <div class="terminal-actions">
          <span class="text-caption text-theme-muted mr-1">Run:</span>
          <button
            v-for="item in commands"
            :key="item.id"
            type="button"
            class="cmd-chip font-mono"
            :class="{ 'cmd-chip--active': activeCmd === item.id }"
            @click="activeCmd = item.id"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
    </Transition>

    <!-- Status Bar -->
    <div class="dev-panel-footer font-mono">
      <span class="d-inline-flex align-center ga-2">
        <span class="live-pulse"></span>
        <span>main · production-ready</span>
      </span>
      <span>UTF-8</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('java')
const activeCmd = ref('whoami')

const tabs = [
  { id: 'java', label: 'SeyhaVet.java', icon: 'mdi-language-java' },
  { id: 'stack', label: 'stack.yml', icon: 'mdi-file-code-outline' },
  { id: 'terminal', label: 'terminal', icon: 'mdi-console' }
]

const commands = [
  {
    id: 'whoami',
    label: 'whoami',
    cmd: 'whoami --verbose',
    output: [
      'Name:     Seyha Vet',
      'Role:     Backend Developer Officer @ Vattanac Brewery',
      'Track:    Backend Developer | Full Stack Developer',
      'Location: Phnom Penh, Cambodia',
      'Degree:   B.Sc. Computer Science (RUPP)'
    ]
  },
  {
    id: 'experience',
    label: 'experience',
    cmd: 'git log --career --oneline',
    output: [
      '2024–Now  Backend Developer Officer — Vattanac Brewery',
      '          Java, Spring Boot, Nuxt.js, Vue.js, PostgreSQL, SQL Server',
      '2022–2024 Junior Backend Developer — Ecoinsoft Solution Co., Ltd.',
      '          Grails, Groovy, Java, MySQL, MongoDB'
    ]
  },
  {
    id: 'projects',
    label: 'projects',
    cmd: 'ls ./featured-systems',
    output: [
      '01  Human Resource Management System (HRMS)',
      '02  Vessel Monitoring System (GPS Satellite)',
      '03  Insurance Management System',
      '04  Examination Management System',
      '05  E-commerce & POS System'
    ]
  },
  {
    id: 'goals',
    label: 'goals',
    cmd: 'cat ./career-goal.txt',
    output: [
      'Target: Senior Full Stack Developer',
      'Focus:  Backend Architecture, Database Optimization,',
      '        Nuxt.js/Vue.js, Flutter, and DevOps practices.'
    ]
  }
]

const currentCommand = computed(() =>
  commands.find((c) => c.id === activeCmd.value) || commands[0]
)
</script>

<style scoped>
.dev-panel {
  overflow: hidden;
  box-shadow: 0 28px 60px -24px rgba(0, 0, 0, 0.65);
}

.v-theme--light .dev-panel {
  box-shadow: 0 24px 48px -24px rgba(15, 23, 42, 0.16);
}

.dev-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.02);
  overflow-x: auto;
}

.window-dots {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  opacity: 0.8;
}

.dot--red { background: #ef4444; }
.dot--amber { background: #f59e0b; }
.dot--green { background: #10b981; }

.panel-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.panel-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.74rem;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.panel-tab:hover {
  color: var(--text-primary);
}

.panel-tab--active {
  color: var(--accent-primary);
  background: var(--accent-soft);
  border-color: var(--border-accent);
}

.dev-panel-body {
  padding: 20px;
  min-height: 292px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.code-block {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.72;
  overflow-x: auto;
  color: var(--text-secondary);
}

.tok-kw { color: #38bdf8; }
.tok-type { color: #93c5fd; }
.tok-fn { color: #34d399; }
.tok-str { color: #a5f3fc; }
.tok-key { color: #38bdf8; }
.tok-comment { color: var(--text-muted); }
.tok-accent { color: var(--accent-emerald); }

.v-theme--light .tok-kw,
.v-theme--light .tok-key { color: #0284c7; }
.v-theme--light .tok-type { color: #2563eb; }
.v-theme--light .tok-fn { color: #059669; }
.v-theme--light .tok-str { color: #0f766e; }

.terminal-output {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.8rem;
  line-height: 1.65;
}

.term-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.term-result {
  color: var(--text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}

.terminal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
}

.cmd-chip {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.72rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cmd-chip:hover,
.cmd-chip--active {
  border-color: var(--border-accent);
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.dev-panel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 16px;
  font-size: 0.7rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.015);
}

.live-pulse {
  position: relative;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-emerald);
}

.live-pulse::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--accent-emerald);
  animation: beacon-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.term-cursor {
  display: inline-block;
  width: 7px;
  height: 14px;
  background: var(--accent-primary);
  border-radius: 1px;
  animation: cursor-blink 1.05s step-end infinite;
}

.tab-fade-enter-active,
.tab-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s var(--ease-out-expo);
}

.tab-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.tab-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
