<template>
  <v-app :theme="theme">
    <!-- Atmospheric Background -->
    <div class="ambient-canvas d-print-none" aria-hidden="true">
      <div class="ambient-grid"></div>
      <div class="ambient-orb ambient-orb--primary"></div>
      <div class="ambient-orb ambient-orb--secondary"></div>
    </div>

    <!-- Sticky Navigation -->
    <AppHeader :is-dark="theme === 'dark'" @toggle-theme="toggleTheme" />

    <!-- Main Content -->
    <v-main class="position-relative" style="z-index: 1;">
      <NuxtPage />
    </v-main>

    <!-- Footer -->
    <AppFooter />
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTheme } from 'vuetify'

const vuetifyTheme = useTheme()
const theme = ref('dark')

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  vuetifyTheme.global.name.value = theme.value
  if (typeof window !== 'undefined') {
    localStorage.setItem('portfolio-theme', theme.value)
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('portfolio-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') {
      theme.value = savedTheme
      vuetifyTheme.global.name.value = savedTheme
    } else {
      // Dark theme is the primary experience
      theme.value = 'dark'
      vuetifyTheme.global.name.value = 'dark'
    }
  }
})
</script>
