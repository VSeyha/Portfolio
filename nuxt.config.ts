// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  srcDir: 'app',
  dir: {
    public: '../public'
  },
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
              background: '#fafafa',
              surface: '#ffffff',
              primary: '#0284c7',
              secondary: '#2563eb',
              accent: '#0ea5e9',
              error: '#dc2626',
              info: '#0284c7',
              success: '#059669',
              warning: '#d97706',
            }
          },
          dark: {
            colors: {
              background: '#07080c',
              surface: '#0d1017',
              primary: '#38bdf8',
              secondary: '#3b82f6',
              accent: '#22d3ee',
              error: '#f87171',
              info: '#38bdf8',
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
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47/css/materialdesignicons.min.css' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap' }
      ]
    }
  }
})
