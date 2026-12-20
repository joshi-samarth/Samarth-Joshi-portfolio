import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiArrowUpRight, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { navLinks, personalInfo } from '../data/data'
import { useDarkMode, useActiveSection } from '../hooks/useCustomHooks'

export default function Header() {
  const [dark, setDark] = useDarkMode()
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const location = useLocation()
  const active = useActiveSection(location.pathname)
  const current = location.pathname.startsWith('/projects/') ? 'projects' : active
  useEffect(() => setOpen(false), [location])
  return <header onKeyDown={e => {
    if (open && e.key === 'Escape') {
      setOpen(false)
      menu.current.focus()
    }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="wrap bar">
      <Link to="/" className="logo" aria-label="Samarth Joshi home">SJ<span>.</span></Link>
      <div className="tools">
        <button className="icon" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <FiSun /> : <FiMoon />}
        </button>
        <a className="button resume" href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">Resume <FiArrowUpRight className="arrow" /></a>
        <button className="icon menu" aria-expanded={open} aria-controls="navigation" aria-label="Menu" ref={menu}
          onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
        {navLinks.map(([id, name]) => <Link key={id} to={'/#' + id} aria-current={id === current ? 'location' : undefined}>{name}</Link>)}
      </nav>
    </div>
  </header>
}
