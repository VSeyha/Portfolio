<template>
  <footer class="site-footer d-print-none">
    <div class="site-container footer-inner">
      <div class="footer-left">
        <span class="font-display font-weight-bold text-theme-primary">{{ general?.name || 'Seyha Vet' }}</span>
        <span class="text-theme-muted">·</span>
        <span class="text-body-2 text-theme-muted">
          &copy; {{ new Date().getFullYear() }} All rights reserved.
        </span>
      </div>

      <div class="footer-right">
        <a
          v-if="general?.email"
          :href="`mailto:${general.email}`"
          class="footer-link"
          aria-label="Email"
        >
          <v-icon size="18">mdi-email-outline</v-icon>
        </a>
        <a
          :href="general?.github || 'https://github.com'"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link"
          aria-label="GitHub"
        >
          <v-icon size="18">mdi-github</v-icon>
        </a>
        <a
          :href="general?.linkedin || 'https://linkedin.com'"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link"
          aria-label="LinkedIn"
        >
          <v-icon size="18">mdi-linkedin</v-icon>
        </a>
        <a href="/#hero" class="footer-top-link font-mono" aria-label="Back to top">
          <span>Top</span>
          <v-icon size="14">mdi-arrow-up</v-icon>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { data: general } = await useAsyncData('general-footer', () =>
  queryContent().where({ _path: '/general' }).findOne()
)
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-canvas);
  padding: 28px 0;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  text-decoration: none;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.footer-link:hover {
  color: var(--accent-primary);
  border-color: var(--border-accent);
  background: var(--accent-soft);
}

.footer-top-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  text-decoration: none;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.footer-top-link:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}
</style>
