import { useEffect, useState } from 'react';
import { navLinks } from '../data/data';

export function useDarkMode() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('darkMode', JSON.stringify(dark));
    } catch {
      // The toggle also works when the browser blocks storage.
    }
  }, [dark]);
  return [dark, setDark];
}

export function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = navLinks.map(([id]) => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= 125);
      setActive(atEnd ? 'contact' : visible.at(-1)?.id);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
}
