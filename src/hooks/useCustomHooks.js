import { useEffect, useState } from 'react'

export function useDarkMode() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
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
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')]
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter(section => section.getBoundingClientRect().top <= 120).pop()
      setActive(atEnd ? 'contact' : current?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])
  return active
}
