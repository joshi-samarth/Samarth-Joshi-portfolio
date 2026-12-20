import { useLayoutEffect } from 'react'
import { BrowserRouter, Link, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectArchive from './components/ProjectArchive'
import CaseStudy from './components/CaseStudy'
import InternshipTimeline from './components/InternshipTimeline'
import Skills from './components/Skills'
import About from './components/About'
import EducationTimeline from './components/EducationTimeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { articles } from './data/data'
import { ExternalLink } from './components/Links'
import { useReveals } from './hooks/useReveals'
import { useAmbientMotion } from './hooks/useAmbientMotion'
import { TechnologyMarquee } from './components/AmbientMotion'
import { FiArrowUp } from 'react-icons/fi'

function Home() {
  return <>
    <Hero />
    <TechnologyMarquee />
    <Projects />
    <InternshipTimeline />
    <Skills />
    {articles.length > 0 && <section className="section wrap" id="journal" tabIndex={-1}>
      <h2 data-reveal="text">Engineering Journal</h2>
      {articles.map(article => <div className="row" key={article.url} data-reveal="up">
        <span>{article.date}</span><ExternalLink href={article.url}>{article.title}</ExternalLink>
      </div>)}
    </section>}
    <About />
    <EducationTimeline />
    <Contact />
  </>
}

function Page() {
  const location = useLocation()
  useReveals(location.pathname)
  useAmbientMotion(location.pathname)
  useLayoutEffect(() => {
    const id = location.hash.slice(1)
    const anchor = document.getElementById(id === 'internship' ? 'experience' : id)
    if (anchor) {
      anchor.scrollIntoView()
      anchor.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.querySelector('main').focus({ preventScroll: true })
    }
  }, [location])

  useLayoutEffect(() => {
    const title = document.querySelector('h1')?.textContent
    document.title = location.pathname === '/' ? 'Samarth Joshi | Software Engineer' : title + ' | Samarth Joshi'
  }, [location.pathname])

  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectArchive />} />
        <Route path="/projects/:slug" element={<CaseStudy />} />
        <Route path="*" element={<div className="wrap section"><h1>Page not found</h1><Link to="/">Return home</Link></div>} />
      </Routes>
    </main>
    <Footer />
    <a className="back-top" href="#main" aria-label="Back to top"><FiArrowUp /></a>
  </>
}

export default function App() {
  return <BrowserRouter><Page /></BrowserRouter>
}
