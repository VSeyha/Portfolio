<template>
  <v-app-bar class="glass-header d-print-none" flat height="68">
    <v-container class="d-flex align-center justify-space-between py-0 px-4 px-md-8 max-width-container">
      <!-- Brand / Name -->
      <NuxtLink to="/" class="text-decoration-none d-flex align-center ga-2">
        <span class="brand-mark d-inline-flex align-center justify-center rounded-lg text-caption font-weight-bold">SV</span>
        <span class="text-subtitle-1 font-weight-bold text-theme-primary tracking-wide">Seyha Vet</span>
      </NuxtLink>

      <!-- Desktop Nav Menu -->
      <nav aria-label="Primary navigation" class="d-none d-md-flex align-center ga-6">
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          class="nav-link text-body-2"
        >
          {{ item.name }}
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="d-flex align-center ga-2">
        <v-btn
          to="/cv"
          variant="tonal"
          color="primary"
          size="small"
          rounded="lg"
          class="d-none d-sm-inline-flex text-capitalize font-weight-medium px-3"
        >
          <v-icon start size="16">mdi-file-document-outline</v-icon>
          CV
        </v-btn>

        <!-- Theme Switcher -->
        <v-btn
          icon
          variant="text"
          size="small"
          @click="$emit('toggle-theme')"
          :color="isDark ? 'amber-lighten-2' : 'indigo-darken-1'"
          aria-label="Toggle color theme"
        >
          <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </v-btn>

        <!-- Mobile Menu Toggle -->
        <v-btn
          icon
          variant="text"
          size="small"
          class="d-md-none text-theme-primary"
          @click="drawer = !drawer"
          aria-label="Open navigation menu"
        >
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </div>
    </v-container>
  </v-app-bar>

  <!-- Mobile Drawer -->
  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="right"
    class="glass-panel d-print-none"
    width="260"
  >
    <div class="d-flex align-center justify-space-between px-5 py-4 border-b border-theme-subtle">
      <span class="text-subtitle-1 font-weight-bold text-theme-primary">Navigation</span>
      <v-btn icon variant="text" size="small" @click="drawer = false" aria-label="Close navigation menu">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </div>

    <v-list class="py-3">
      <v-list-item
        v-for="item in navItems"
        :key="item.name"
        :href="item.href"
        @click="drawer = false"
        class="py-2 px-5"
      >
        <v-list-item-title class="font-weight-medium text-body-1 text-theme-primary">
          {{ item.name }}
        </v-list-item-title>
      </v-list-item>
      <v-divider class="my-2 opacity-10" />
      <v-list-item to="/cv" @click="drawer = false" class="py-2 px-5">
        <template #prepend>
          <v-icon size="small" color="primary" class="mr-3">mdi-file-document-outline</v-icon>
        </template>
        <v-list-item-title class="font-weight-medium text-body-1 text-primary">
          View / Download CV
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  isDark: {
    type: Boolean,
    default: true
  }
})

defineEmits(['toggle-theme'])

const drawer = ref(false)

const navItems = [
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Education', href: '/#education' },
  { name: 'Contact', href: '/#contact' }
]
</script>

<style scoped>
.max-width-container {
  max-width: 1160px !important;
  width: 100%;
}

.brand-mark {
  width: 30px;
  height: 30px;
  background: rgba(99, 102, 241, 0.16);
  color: #818cf8;
  border: 1px solid rgba(99, 102, 241, 0.3);
}

.v-theme--light .brand-mark {
  background: rgba(79, 70, 229, 0.1);
  color: #4f46e5;
  border: 1px solid rgba(79, 70, 229, 0.25);
}
</style>
