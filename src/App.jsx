import React from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import EducationTimeline from './components/EducationTimeline';
import InternshipTimeline from './components/InternshipTimeline';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CoreSubjects from './components/CoreSubjects';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { usePageEffects, ScrollProgress, CursorGlow, TechMarquee } from './components/Effects';

function App() {
    usePageEffects();

    return (
        <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F7F3ED] dark:bg-[#0C0907] text-[#291C0E] dark:text-[#F7EDE2] antialiased selection:bg-[#6E473B] selection:text-[#F7F3ED] dark:selection:bg-[#FF7A45] dark:selection:text-[#1A0F08] transition-colors duration-300">
            <ScrollProgress />
            <CursorGlow />

            {/* Sticky Navigation Header */}
            <Header />

            {/* Main Content Sections */}
            <main>
                {/* 1. Hero Section */}
                <Hero />

                {/* Infinite tech-stack strip */}
                <TechMarquee />

                {/* 2. About Me */}
                <About />

                {/* 3. Education - Vertical Timeline */}
                <EducationTimeline />

                {/* 4. Internship - Vertical Timeline */}
                <InternshipTimeline />

                {/* 5. Projects - Most Important Showcase */}
                <Projects />

                {/* 6. Skills - Visual Tech Stack */}
                <Skills />

                {/* 7. Core CS Fundamentals */}
                <CoreSubjects />

                {/* 8. Coding & Professional Profiles */}
                <CodingProfiles />

                {/* 9. Contact Section */}
                <Contact />
            </main>

            {/* Footer */}
            <Footer />

            {/* Smooth Scroll to Top Widget */}
            <ScrollToTop />
        </div>
        </MotionConfig>
    );
}

export default App;
