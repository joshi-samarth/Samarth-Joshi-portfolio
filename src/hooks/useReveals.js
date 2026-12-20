import { useLayoutEffect } from 'react'

// Only add the entrance class once an element is in view. The default is always readable.
export function useReveals(pathname) {
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !window.IntersectionObserver) return

    const running = new Set()
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) {
          if (running.has(target)) {
            target.classList.remove('entered')
            running.delete(target)
            observer.unobserve(target)
          }
          continue
        }
        if (running.has(target)) continue
        target.classList.add('entered')
        running.add(target)
      }
    }, { rootMargin: '0px 0px -4% 0px' })

    // Start the hero before the first paint to avoid flashing its finished state.
    const hero = document.querySelector('[data-reveal="hero"]')
    if (hero) {
      hero.classList.add('entered')
      running.add(hero)
    }
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    function stopAll() {
      observer.disconnect()
      running.forEach(target => {
        target.classList.remove('entered')
      })
      running.clear()
    }
    reduced.addEventListener('change', stopAll)
    return () => {
      reduced.removeEventListener('change', stopAll)
      stopAll()
    }
  }, [pathname])
}
