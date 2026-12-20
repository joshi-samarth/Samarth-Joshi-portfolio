import { useLayoutEffect } from 'react'

// Remains stable across case study visits within the same document.
const counted = new Set()

function countScore(node) {
  const final = node.textContent
  if (counted.has(final)) return
  counted.add(final)
  const value = parseFloat(final)
  let frame
  const start = performance.now()
  function tick(time) {
    const t = Math.min(1, Math.max(0, (time - start) / 850))
    if (t === 1) {
      node.textContent = final
      return
    }
    node.textContent = final.replace(/[\d.]+/, (value * (1 - (1 - t) ** 3)).toFixed(2))
    frame = requestAnimationFrame(tick)
  }
  tick(start)
  return () => {
    cancelAnimationFrame(frame)
    node.textContent = final
  }
}

// Only add the entrance class once an element is in view. The default is always readable.
export function useReveals(pathname) {
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !window.IntersectionObserver) return

    const running = new Map()
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) {
          if (running.has(target)) {
            running.get(target)?.()
            target.classList.remove('entered')
            running.delete(target)
            observer.unobserve(target)
          }
          continue
        }
        if (running.has(target)) continue
        target.classList.add('entered')
        const stop = target.hasAttribute('data-score') ? countScore(target) : undefined
        running.set(target, stop)
      }
    }, { rootMargin: '0px 0px -4% 0px' })

    // Start the hero before the first paint to avoid flashing its finished state.
    const hero = document.querySelector('[data-reveal="hero"]')
    if (hero) {
      hero.classList.add('entered')
      running.set(hero, undefined)
    }
    document.querySelectorAll('[data-reveal], [data-score]').forEach(el => observer.observe(el))
    function stopAll() {
      observer.disconnect()
      running.forEach((stop, target) => {
        stop?.()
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
