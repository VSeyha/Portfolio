// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  srcDir: 'app',
  devtools: { enabled: true },
  modules: [
    '@nuxt/content',
    'vuetify-nuxt-module'
  ],
  css: [
    '~/assets/css/main.css'
  ],
  vuetify: {
    moduleOptions: {
      useIconCDNs: false,
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark',
        themes: {
          light: {
            colors: {
              background: '#f8fafc',
              surface: '#ffffff',
              primary: '#4f46e5',
              secondary: '#0ea5e9',
              accent: '#8b5cf6',
              error: '#ef4444',
              info: '#3b82f6',
              success: '#10b981',
              warning: '#f59e0b',
            }
          },
          dark: {
            colors: {
              background: '#0b0f19',
              surface: '#111827',
              primary: '#6366f1',
              secondary: '#06b6d4',
              accent: '#a78bfa',
              error: '#f87171',
              info: '#60a5fa',
              success: '#34d399',
              warning: '#fbbf24',
            }
          }
        }
      }
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'Seyha Vet — Backend & Full Stack Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portfolio of Seyha Vet, a Backend & Full Stack Developer specializing in Java, Spring Boot, Grails, Vue.js, Nuxt.js, and relational databases.'
        },
        { property: 'og:title', content: 'Seyha Vet — Backend & Full Stack Developer' },
        {
          property: 'og:description',
          content: 'Software developer specializing in backend development, enterprise web applications, RESTful APIs, and business management systems.'
        },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47/css/materialdesignicons.min.css' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap' }
      ]
    }
  }
})
