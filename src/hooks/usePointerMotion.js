import { useEffect, useRef } from 'react'

// The original portfolio used pointer coordinates for tilt and spotlight.
// Keep the same normalized coordinates, but ease them using a damped spring.
export function usePointerMotion() {
  const ref = useRef(null)
  useEffect(() => {
    const element = ref.current
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let lastTime = 0
    const current = [0, 0]
    const velocity = [0, 0]
    const target = [0, 0]

    function animate(time) {
      const dt = Math.min((time - (lastTime || time - 16)) / 1000, .032)
      lastTime = time
      let settled = true
      for (let i = 0; i < 2; i++) {
        velocity[i] += ((target[i] - current[i]) * 260 - velocity[i] * 28) * dt
        current[i] += velocity[i] * dt
        if (Math.abs(current[i] - target[i]) + Math.abs(velocity[i]) > .002) settled = false
      }
      element.style.setProperty('--pointer-x', settled ? target[0] : current[0])
      element.style.setProperty('--pointer-y', settled ? target[1] : current[1])
      frame = settled ? 0 : requestAnimationFrame(animate)
      if (settled) {
        current[0] = target[0]
        current[1] = target[1]
        velocity.fill(0)
        lastTime = 0
      }
    }

    function start() {
      if (!frame) frame = requestAnimationFrame(animate)
    }
    function move(event) {
      if (!media.matches || event.pointerType !== 'mouse') return
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      target[0] = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1))
      target[1] = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1))
      start()
    }
    function reset() {
      target.fill(0)
      if (media.matches) start()
      else {
        cancelAnimationFrame(frame)
        frame = 0
        element.style.removeProperty('--pointer-x')
        element.style.removeProperty('--pointer-y')
        current.fill(0)
        velocity.fill(0)
        lastTime = 0
      }
    }
    element.addEventListener('pointermove', move, { passive: true })
    element.addEventListener('pointerleave', reset)
    media.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      media.removeEventListener('change', reset)
    }
  }, [])
  return ref
}
