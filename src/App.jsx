import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import InternshipTimeline from './components/InternshipTimeline';
import About from './components/About';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import EducationTimeline from './components/EducationTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <div className="wrap">
          <Hero />
          <Projects />
          <InternshipTimeline />
          <About />
          <Skills />
          <CodingProfiles />
          <EducationTimeline />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
