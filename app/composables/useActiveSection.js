import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

export function useActiveSection(sectionIds) {
  const route = useRoute()
  const activeSection = ref(sectionIds[0] || 'hero')
  let rafId = null

  const updateActiveSection = () => {
    rafId = null
    if (typeof window === 'undefined' || route.path !== '/') return

    // Near top of page -> first section (hero)
    if (window.scrollY < 80) {
      activeSection.value = sectionIds[0] || 'hero'
      return
    }

    // Near bottom of page -> last section (contact)
    const docHeight = document.documentElement.scrollHeight
    if (window.innerHeight + window.scrollY >= docHeight - 24) {
      activeSection.value = sectionIds[sectionIds.length - 1]
      return
    }

    // Trigger line at ~32% from top of viewport (works reliably for both short and very tall sections)
    const triggerY = Math.max(140, window.innerHeight * 0.32)
    let current = sectionIds[0] || 'hero'

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      if (rect.top <= triggerY) {
        current = id
      }
    }

    activeSection.value = current
  }

  const onScroll = () => {
    if (rafId !== null) return
    rafId = window.requestAnimationFrame(updateActiveSection)
  }

  const setActiveSection = (id) => {
    if (sectionIds.includes(id)) {
      activeSection.value = id
    }
  }

  onMounted(() => {
    if (typeof window === 'undefined') return
    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  watch(
    () => [route.path, route.hash],
    async () => {
      if (route.path !== '/') return
      const hashId = route.hash ? route.hash.replace('#', '') : ''
      if (hashId && sectionIds.includes(hashId)) {
        activeSection.value = hashId
      }
      await nextTick()
      setTimeout(updateActiveSection, 150)
    }
  )

  onUnmounted(() => {
    if (typeof window !== 'undefined') {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  })

  return { activeSection, setActiveSection }
}
