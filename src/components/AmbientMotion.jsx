import { useLayoutEffect, useRef } from 'react'
import BrandIcon from './BrandIcon'
import { skillsData } from '../data/data'

const roles = ['Software Developer', 'Backend Engineer', 'Full-Stack Developer', 'Cloud & Serverless Builder']
export function RotatingRole() {
  return <span className="rotating-role">
    <span className="sr-only">{roles.join(', ')}</span>
    <span className="role-static" aria-hidden="true">{roles[0]}</span>
    <span className="role-track" aria-hidden="true">
      {[...roles, roles[0]].map((role, i) => <span className="role-item" key={i}>{role}</span>)}
    </span>
  </span>
}

export function TechnologyMarquee() {
  const items = [...new Set(skillsData.filter(([group]) => group !== 'CS fundamentals').flatMap(([, names]) => names))]
  const track = useRef(null)
  useLayoutEffect(() => {
    const element = track.current
    const row = element.firstElementChild
    // Move roughly one physical pixel per CSS animation step for crisp scrolling text.
    const measure = () => {
      const pixels = Math.max(1, Math.round(row.getBoundingClientRect().width * window.devicePixelRatio))
      element.style.setProperty('--marquee-steps', pixels)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(row)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const row = duplicate => <ul className="marquee-row" aria-hidden={duplicate || undefined}>
    {items.map(name => <li key={name}><BrandIcon name={name} />{name}</li>)}
  </ul>

  return <div className="wrap technology-marquee" data-ambient>
    <div className="marquee-window" role="region" aria-label="Technology stack">
      <div className="marquee-track" ref={track}>{row(false)}{row(true)}</div>
    </div>
  </div>
}
