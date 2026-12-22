export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(el, binding) {
      if (typeof window === 'undefined') return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      const delay = typeof binding.value === 'number'
        ? binding.value
        : (binding.value?.delay ?? 0)

      el.classList.add('reveal-pending')
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add('reveal-visible')
              observer.unobserve(el)
            }
          }
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -48px 0px'
        }
      )

      observer.observe(el)
      el.__revealObserver = observer
    },
    unmounted(el) {
      if (el.__revealObserver) {
        el.__revealObserver.disconnect()
      }
    }
  })
})
