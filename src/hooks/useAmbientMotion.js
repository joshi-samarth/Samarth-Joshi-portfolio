import { useEffect } from 'react'

// CSS animations pause when their containing section is off-screen or the tab is hidden.
export function useAmbientMotion(pathname) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-ambient]')
    if (!window.IntersectionObserver) {
      elements.forEach(element => element.setAttribute('data-in-view', ''))
      return
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
      }
    }, { rootMargin: '-82px 0px 0px 0px', threshold: .01 })
    elements.forEach(element => observer.observe(element))
    const update = () => document.documentElement.toggleAttribute('data-tab-hidden', document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [pathname])
}
