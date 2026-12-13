import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SiSpringboot, SiAwslambda, SiReact } from 'react-icons/si';
import BrandIcon from './BrandIcon';
import { RotatingText } from './Effects';
import { personalInfo, projectsData, educationData, internshipData } from '../data/data';

const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 70;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: offsetPosition, behavior: reduce ? 'auto' : 'smooth' });
};

const ROLES = ['Software Developer', 'Full-Stack Engineer', 'Cloud & Serverless Builder', 'Problem Solver'];

// Letter-by-letter reveal for the name
const letterContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } }
};
const letter = {
    hidden: { y: '110%', opacity: 0 },
    visible: { y: '0%', opacity: 1, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } }
};
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }
});

const AnimatedWord = ({ word, className = '' }) => (
    <span className={`inline-flex overflow-hidden pb-1 ${className}`} aria-hidden="true">
        {word.split('').map((ch, i) => (
            <motion.span key={i} variants={letter} className="inline-block">
                {ch}
            </motion.span>
        ))}
    </span>
);

// Small tech badges that float around the photo
const FloatingBadge = ({ icon, color, label, className, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{
            opacity: { delay, duration: 0.5 },
            scale: { delay, duration: 0.5 },
            y: { delay, duration: 4, repeat: Infinity, ease: 'easeInOut' }
        }}
        className={`absolute z-20 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold shadow-lg
                    bg-[#F7F3ED]/90 dark:bg-[#1A130F]/90 backdrop-blur border border-[#D8CEC2] dark:border-[#3A2A20]
                    text-[#291C0E] dark:text-[#F7EDE2] ${className}`}
    >
        <BrandIcon icon={icon} color={color} className="w-4 h-4" />
        {label}
    </motion.div>
);

const Hero = () => {
    const [imgError, setImgError] = useState(false);
    const profileList = Object.values(personalInfo.profiles);

    const [firstName, ...rest] = personalInfo.shortName.split(' ');
    const lastName = rest.join(' ');

    const cgpa = (educationData[0]?.score || '').match(/[\d.]+/)?.[0];
    const stats = [
        cgpa && { value: cgpa, label: 'CGPA at PICT' },
        { value: projectsData.length, label: 'Full-stack projects' },
        { value: internshipData.length, label: internshipData.length === 1 ? 'Internship' : 'Internships' }
    ].filter(Boolean);

    return (
        <section
            id="home"
            className="relative overflow-hidden min-h-screen flex flex-col justify-center pt-24 pb-8 md:pt-24 md:pb-10 bg-[#F7F3ED] dark:bg-[#0C0907] transition-colors duration-300"
        >
            {/* Animated background: aurora blobs + dot grid */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                <div className="blob w-[420px] h-[420px] -top-24 -left-24 bg-[#D9B8A0] dark:bg-[#FF7A45]" />
                <div className="blob w-[380px] h-[380px] top-1/3 right-[-120px] bg-[#E8D3BE] dark:bg-[#C2410C] [animation-delay:-6s]" />
                <div className="blob w-[300px] h-[300px] bottom-[-120px] left-1/3 bg-[#CFAE95] dark:bg-[#FFB86B] [animation-delay:-12s] dark:opacity-25" />
                <div className="hero-grid" />
            </div>

            <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* Left Column */}
                    <div className="md:col-span-7 space-y-4 sm:space-y-5 text-left">

                        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#D8CEC2] dark:border-[#3A2A20] bg-[#EDE6DA]/70 dark:bg-[#1A130F]/70 backdrop-blur text-[#4A3A2E] dark:text-[#C8BBB0]">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-[#22A06B] opacity-75 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22A06B]" />
                            </span>
                            Open to internships &amp; SDE roles
                        </motion.div>

                        <motion.h1
                            variants={letterContainer}
                            initial="hidden"
                            animate="visible"
                            aria-label={personalInfo.name}
                            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-[#291C0E] dark:text-[#F7EDE2]"
                        >
                            <AnimatedWord word={firstName} />
                            <br />
                            <AnimatedWord word={lastName} className="text-ember" />
                        </motion.h1>

                        <motion.p {...fadeUp(0.5)} className="text-xl sm:text-2xl font-semibold text-[#6E473B] dark:text-[#F59E6B] flex flex-wrap items-baseline gap-x-2">
                            <span className="text-[#4A3A2E] dark:text-[#C8BBB0] font-medium">I&apos;m a</span>
                            <RotatingText words={ROLES} />
                        </motion.p>

                        <motion.p {...fadeUp(0.65)} className="text-base sm:text-lg text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed max-w-xl">
                            {personalInfo.heroIntro}
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div {...fadeUp(0.8)} className="flex flex-wrap items-center gap-4 pt-2">
                            <button onClick={() => scrollToSection('projects')} className="btn-primary group">
                                View Projects
                                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                            </button>
                            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                                View Resume
                            </a>
                        </motion.div>

                        {/* Quick stats */}
                        <motion.dl {...fadeUp(0.95)} className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
                            {stats.map((s) => (
                                <div key={s.label} className="flex flex-col">
                                    <dt className="order-2 text-xs font-medium uppercase tracking-wider text-[#6B5A4E] dark:text-[#9C8B7F]">{s.label}</dt>
                                    <dd className="order-1 text-3xl font-extrabold tabular-nums text-ember">{s.value}</dd>
                                </div>
                            ))}
                        </motion.dl>

                        {/* Social / Profile Icons */}
                        <motion.div {...fadeUp(1.1)} className="pt-4 border-t border-[#D8CEC2] dark:border-[#3A2A20]">
                            <div className="flex flex-wrap items-center gap-3">
                                {profileList.map((profile) => {
                                    const Icon = profile.icon;
                                    return (
                                        <motion.a
                                            key={profile.name}
                                            href={profile.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={profile.name}
                                            whileHover={{ y: -4, rotate: -4 }}
                                            whileTap={{ scale: 0.92 }}
                                            className="relative group p-2.5 rounded-lg bg-[#EDE6DA] dark:bg-[#1A130F] border border-[#D8CEC2] dark:border-[#3A2A20] hover:border-[#6E473B] dark:hover:border-[#FF7A45] dark:hover:shadow-[0_0_18px_rgba(255,122,69,0.35)] transition-[border-color,box-shadow] duration-200"
                                        >
                                            <BrandIcon icon={Icon} color={profile.brandColor} className="w-5 h-5" />
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#291C0E] dark:bg-[#F7EDE2] text-[#F7F3ED] dark:text-[#0C0907] text-[11px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                                                {profile.name}
                                            </span>
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Profile Image */}
                    <div className="md:col-span-5 flex justify-center items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                            className="relative"
                        >
                            <div className="photo-ring w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#EDE6DA] dark:bg-[#120D0A] border-4 border-[#F7F3ED] dark:border-[#0C0907]">
                                    <img
                                        src={imgError ? '/profile-placeholder.svg' : personalInfo.profileImage}
                                        alt={`Portrait of ${personalInfo.shortName}`}
                                        width={320}
                                        height={320}
                                        fetchPriority="high"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                        onError={() => setImgError(true)}
                                    />
                                </div>
                            </div>

                            <FloatingBadge icon={SiAwslambda} color="#FF9900" label="AWS Serverless" className="-left-6 top-8 sm:-left-10" delay={1.0} />
                            <FloatingBadge icon={SiSpringboot} color="#6DB33F" label="Spring Boot" className="-right-4 top-1/2 sm:-right-8" delay={1.2} />
                            <FloatingBadge icon={SiReact} color="#61DAFB" label="React" className="left-4 -bottom-3" delay={1.4} />
                        </motion.div>
                    </div>
                </div>

                {/* Scroll cue */}
                <motion.button
                    {...fadeUp(1.4)}
                    onClick={() => scrollToSection('about')}
                    aria-label="Scroll to About section"
                    className="hidden md:flex mx-auto mt-8 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#6B5A4E] dark:text-[#9C8B7F] hover:text-[#6E473B] dark:hover:text-[#F59E6B]"
                >
                    Scroll
                    <span className="relative block w-5 h-8 rounded-full border-2 border-current">
                        <motion.span
                            className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-1.5 rounded-full bg-current"
                            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    </span>
                </motion.button>
            </div>
        </section>
    );
};

export default Hero;
