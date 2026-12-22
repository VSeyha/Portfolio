<template>
  <header class="site-header d-print-none" :class="{ 'site-header--scrolled': isScrolled }">
    <!-- Scroll Progress Indicator -->
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-bar" :style="{ transform: `scaleX(${scrollProgress})` }"></div>
    </div>

    <div class="site-container header-inner">
      <!-- Brand -->
      <NuxtLink to="/#hero" class="brand-link">
        <span class="brand-monogram font-mono">SV</span>
        <span class="brand-name font-display">Seyha Vet</span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav aria-label="Primary navigation" class="desktop-nav d-none d-md-flex">
        <NuxtLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.href"
          class="nav-pill"
          :class="{ 'nav-pill--active': isNavItemActive(item.id) }"
          @click="setActiveSection(item.id)"
        >
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="header-actions">
        <NuxtLink
          to="/cv"
          class="cv-pill d-none d-sm-inline-flex"
          :class="{ 'cv-pill--active': isCvPage }"
        >
          <v-icon size="15">mdi-file-document-outline</v-icon>
          <span>CV</span>
        </NuxtLink>

        <button
          type="button"
          class="icon-btn"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="$emit('toggle-theme')"
        >
          <v-icon size="18">{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </button>

        <button
          type="button"
          class="icon-btn d-md-none"
          aria-label="Toggle navigation menu"
          @click="drawer = !drawer"
        >
          <v-icon size="20">{{ drawer ? 'mdi-close' : 'mdi-menu' }}</v-icon>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="right"
    width="280"
    class="mobile-drawer d-print-none"
  >
    <div class="mobile-drawer-header">
      <span class="font-mono text-caption text-accent">NAVIGATION</span>
      <button type="button" class="icon-btn" aria-label="Close navigation" @click="drawer = false">
        <v-icon size="18">mdi-close</v-icon>
      </button>
    </div>

    <div class="mobile-drawer-links">
      <NuxtLink
        v-for="(item, idx) in navItems"
        :key="item.id"
        :to="item.href"
        class="mobile-nav-link"
        :class="{ 'mobile-nav-link--active': isNavItemActive(item.id) }"
        @click="onMobileNavClick(item.id)"
      >
        <span class="font-mono text-caption text-theme-muted">0{{ idx + 1 }}</span>
        <span>{{ item.label }}</span>
      </NuxtLink>

      <div class="section-divider my-3"></div>

      <NuxtLink
        to="/cv"
        class="mobile-nav-link text-accent"
        :class="{ 'mobile-nav-link--active': isCvPage }"
        @click="drawer = false"
      >
        <v-icon size="16">mdi-file-document-outline</v-icon>
        <span>View / Download CV</span>
      </NuxtLink>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useActiveSection } from '~/composables/useActiveSection'

defineProps({
  isDark: {
    type: Boolean,
    default: true
  }
})

defineEmits(['toggle-theme'])

const route = useRoute()
const isHome = computed(() => route.path === '/')
const isProjectPage = computed(() => route.path.startsWith('/projects'))
const isCvPage = computed(() => route.path === '/cv')

const drawer = ref(false)
const isScrolled = ref(false)
const scrollProgress = ref(0)

const navItems = [
  { id: 'hero', label: 'Home', href: '/#hero' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'contact', label: 'Contact', href: '/#contact' }
]

const { activeSection, setActiveSection } = useActiveSection(navItems.map((i) => i.id))

const isNavItemActive = (id) => {
  if (isProjectPage.value) return id === 'projects'
  if (isHome.value) return activeSection.value === id
  return false
}

const onMobileNavClick = (id) => {
  setActiveSection(id)
  drawer.value = false
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 20
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
  }
})
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 72px;
  z-index: 1000;
  transition: background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  border-bottom: 1px solid transparent;
}

.scroll-progress-track {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  overflow: hidden;
  pointer-events: none;
}

.scroll-progress-bar {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), #818cf8);
  transition: transform 0.08s linear;
}

.site-header--scrolled {
  background: var(--bg-header);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-bottom-color: var(--border-subtle);
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text-primary);
}

.brand-monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-primary);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
  transition: transform 0.25s var(--ease-out-expo);
}

.brand-link:hover .brand-monogram {
  transform: scale(1.06);
}

.brand-name {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.desktop-nav {
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(12px);
}

.nav-pill {
  position: relative;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.nav-pill:hover {
  color: var(--text-primary);
}

.nav-pill--active {
  color: var(--text-primary);
  background: var(--accent-soft);
  box-shadow: inset 0 0 0 1px var(--border-accent);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cv-pill {
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.cv-pill:hover,
.cv-pill--active {
  border-color: var(--border-accent);
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.icon-btn:hover {
  border-color: var(--border-accent);
  color: var(--accent-primary);
}

.mobile-drawer {
  background: var(--bg-surface) !important;
  border-left: 1px solid var(--border-subtle) !important;
}

.mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--border-subtle);
}

.mobile-drawer-links {
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 4px;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link--active {
  background: var(--accent-soft);
  color: var(--text-primary);
}
</style>
