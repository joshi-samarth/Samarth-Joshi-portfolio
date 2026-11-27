import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import BrandIcon from './BrandIcon';
import { skillsData } from '../data/data';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Page-wide interaction effects, set up once in App:
 *  - scroll reveal for [data-reveal] and [data-reveal-stagger]
 *  - cursor spotlight on every .card-clean (sets --mx / --my)
 *  - 3D tilt on .tilt and .card-link (desktop only)
 */
export const usePageEffects = () => {
    // Scroll reveal
    useEffect(() => {
        if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
        const root = document.documentElement;
        root.classList.add('reveal-ready');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
            root.classList.remove('reveal-ready');
        };
    }, []);

    // Spotlight + tilt
    useEffect(() => {
        if (!hasFinePointer()) return;
        const reduce = prefersReducedMotion();
        let frame = 0;
        let lastTilt = null;

        const onMove = (e) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const card = e.target.closest?.('.card-clean');
                if (card) {
                    const r = card.getBoundingClientRect();
                    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                    card.style.setProperty('--my', `${e.clientY - r.top}px`);
                }

                const tilt = reduce ? null : e.target.closest?.('.tilt, .card-link');
                if (lastTilt && lastTilt !== tilt) {
                    lastTilt.style.removeProperty('--rx');
                    lastTilt.style.removeProperty('--ry');
                }
                if (tilt) {
                    const r = tilt.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width - 0.5;
                    const py = (e.clientY - r.top) / r.height - 0.5;
                    tilt.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
                    tilt.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
                }
                lastTilt = tilt;
            });
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);
};

/** Thin gradient bar at the top showing scroll progress */
export const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="fixed top-0 left-0 right-0 h-[3px] z-[70] bg-gradient-to-r from-[#6E473B] to-[#A0674F] dark:from-[#FF7A45] dark:to-[#FFB86B] dark:shadow-[0_0_12px_rgba(255,122,69,0.8)]"
        />
    );
};

/** Soft glow that follows the cursor (desktop only; strongest in dark mode) */
export const CursorGlow = () => {
    const ref = useRef(null);

    useEffect(() => {
        if (!hasFinePointer() || prefersReducedMotion()) return;
        const el = ref.current;
        let frame = 0;
        const onMove = (e) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                el.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
                el.style.opacity = '1';
            });
        };
        const onLeave = () => { el.style.opacity = '0'; };
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="hidden md:block fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0 opacity-0 transition-opacity duration-500
                       bg-[radial-gradient(circle,rgba(110,71,59,0.07),transparent_60%)]
                       dark:bg-[radial-gradient(circle,rgba(255,122,69,0.10),transparent_60%)]"
        />
    );
};

/** Cycles through phrases with a slide-up animation */
export const RotatingText = ({ words, interval = 2400, className = '' }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion()) return;
        const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
        return () => clearInterval(id);
    }, [words.length, interval]);

    return (
        <span className={`relative inline-flex overflow-hidden align-bottom ${className}`}>
            {/* screen readers get the full list once instead of a changing word */}
            <span className="sr-only">{words.join(', ')}</span>
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={words[index]}
                    aria-hidden="true"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                    className="inline-block"
                >
                    {words[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

/** Infinite scrolling strip of every skill icon */
export const TechMarquee = () => {
    const seen = new Set();
    const items = Object.values(skillsData)
        .flatMap((c) => c.items)
        .filter((i) => (seen.has(i.name) ? false : seen.add(i.name)));

    const row = (dup) =>
        items.map((item) => (
            <div
                key={`${dup ? 'd-' : ''}${item.name}`}
                aria-hidden={dup || undefined}
                className={`${dup ? 'marquee-dup ' : ''}flex items-center gap-2.5 mx-3 px-4 py-2.5 rounded-full border border-[#D8CEC2] dark:border-[#3A2A20] bg-[#F7F3ED]/70 dark:bg-[#1A130F]/70 whitespace-nowrap`}
            >
                <BrandIcon icon={item.icon} color={item.brandColor} className="w-5 h-5" />
                <span className="text-sm font-medium text-[#291C0E] dark:text-[#F7EDE2]">{item.name}</span>
            </div>
        ));

    return (
        <section aria-label="Tech stack" className="relative py-8 border-t border-[#D8CEC2] dark:border-[#3A2A20] bg-[#EDE6DA] dark:bg-[#120D0A] overflow-hidden">
            <div className="marquee">
                <div className="marquee-track">
                    {row(false)}
                    {row(true)}
                </div>
            </div>
        </section>
    );
};
