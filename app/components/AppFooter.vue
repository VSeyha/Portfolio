<template>
  <v-footer class="py-8 glass-panel border-t border-theme-subtle mt-auto d-print-none">
    <v-container class="d-flex flex-column flex-sm-row align-center justify-space-between ga-4 max-width-container px-4 px-md-8">
      <div class="text-body-2 text-theme-muted text-center text-sm-left">
        &copy; {{ new Date().getFullYear() }} {{ general?.name || 'Seyha Vet' }}. Built with Nuxt &amp; Vuetify.
      </div>
      <div class="d-flex align-center ga-2">
        <v-btn
          v-if="general?.email"
          icon
          :href="`mailto:${general.email}`"
          variant="text"
          size="small"
          class="text-theme-muted"
          aria-label="Email Seyha Vet"
        >
          <v-icon>mdi-email-outline</v-icon>
        </v-btn>
        <v-btn
          icon
          :href="general?.github || 'https://github.com'"
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          size="small"
          class="text-theme-muted"
          aria-label="GitHub profile"
        >
          <v-icon>mdi-github</v-icon>
        </v-btn>
        <v-btn
          icon
          :href="general?.linkedin || 'https://linkedin.com'"
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          size="small"
          class="text-theme-muted"
          aria-label="LinkedIn profile"
        >
          <v-icon>mdi-linkedin</v-icon>
        </v-btn>
      </div>
    </v-container>
  </v-footer>
</template>

<script setup>
const { data: general } = await useAsyncData('general-footer', () =>
  queryContent().where({ _path: '/general' }).findOne()
)
</script>

<style scoped>
.max-width-container {
  max-width: 1160px !important;
  width: 100%;
}
</style>
