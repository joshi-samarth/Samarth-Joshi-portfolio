import { useLayoutEffect, useState } from 'react'

export function useDarkMode() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('darkMode', JSON.stringify(dark))
    } catch {
      // The current tab can still change themes when storage is unavailable.
    }
  }, [dark])
  return [dark, setDark]
}

export function useActiveSection(pathname) {
  const [active, setActive] = useState('')
  const [compact, setCompact] = useState(() => window.scrollY > 32)
  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')]
    let positions = []
    let bottom = 0
    function update() {
      const y = window.scrollY
      setCompact(y > 32)
      document.documentElement.toggleAttribute('data-scrolled', y > window.innerHeight * .6)
      const current = positions.find(item => item.top <= y + 110)
      setActive(y >= bottom && sections.length ? 'contact' : current?.id)
    }
    function measure() {
      positions = sections.map(section => ({ id: section.id, top: section.offsetTop })).reverse()
      bottom = document.documentElement.scrollHeight - window.innerHeight - 2
      update()
    }
    const observer = new ResizeObserver(measure)
    sections.forEach(section => observer.observe(section))
    observer.observe(document.body)
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [pathname])
  return { active, compact }
}

export function useNavIndicator(nav, current) {
  useLayoutEffect(() => {
    const element = nav.current
    const link = element.querySelector('[aria-current]')
    if (!link) return
    function position() {
      element.style.setProperty('--marker-x', link.offsetLeft + 'px')
      element.style.setProperty('--marker-width', link.offsetWidth + 'px')
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(element)
    observer.observe(link)
    return () => observer.disconnect()
  }, [nav, current])
}
