import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import { navLinks, personalInfo } from '../data/data';
import { useActiveSection, useDarkMode } from '../hooks/useCustomHooks';

export default function Header() {
  const [dark, setDark] = useDarkMode();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      } else if (!header.current.contains(event.target)) {
        setOpen(false);
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <header className="masthead" ref={header}>
      <div className="wrap topbar">
        <a className="monogram" aria-label="Samarth Joshi, home" href="#main" onClick={() => setOpen(false)}>SJ<span>.</span></a>
        <div className="controls">
          <button type="button" className="icon" onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a className="button small" href={personalInfo.resumeUrl} target="_blank" rel="noreferrer">
            Resume <FiArrowUpRight />
          </a>
          <button type="button" className="icon menu-toggle" aria-expanded={open}
            aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)} ref={toggle}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={open ? 'expanded' : ''}>
          {navLinks.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
