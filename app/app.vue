<template>
  <v-app :theme="theme">
    <!-- Header Navigation -->
    <AppHeader @toggle-theme="toggleTheme" :is-dark="theme === 'dark'" />

    <!-- Main Container -->
    <v-main class="position-relative overflow-hidden min-h-screen">
      <!-- Subtle ambient background accents -->
      <div class="glow-blob glow-blob-1 d-print-none"></div>
      <div class="glow-blob glow-blob-2 d-print-none"></div>

      <!-- Page Content -->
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
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      theme.value = prefersDark ? 'dark' : 'light'
      vuetifyTheme.global.name.value = theme.value
    }
  }
})
</script>
