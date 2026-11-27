import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useDarkMode, useActiveSection } from '../hooks/useCustomHooks';
import { personalInfo, navLinks } from '../data/data';

const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const offset = 70;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: offsetPosition, behavior: reduceMotion ? 'auto' : 'smooth' });
};

const ThemeToggle = ({ isDark, onToggle }) => (
    <button
        onClick={onToggle}
        className="w-9 h-9 flex items-center justify-center rounded-md text-[#291C0E] dark:text-[#F7EDE2] bg-[#EDE6DA] dark:bg-[#120D0A] hover:bg-[#D8CEC2] dark:hover:bg-[#3A2A20] border border-[#D8CEC2] dark:border-[#3A2A20] transition-colors"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
    >
        {isDark ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />}
    </button>
);

const Header = () => {
    const [isDark, setIsDark] = useDarkMode();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const sectionIds = navLinks.map(link => link.href);
    const activeSection = useActiveSection(sectionIds);

    // Close the mobile menu with Escape
    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const onKey = (e) => e.key === 'Escape' && setIsMobileMenuOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isMobileMenuOpen]);

    const goTo = (id) => {
        scrollToSection(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-[#F7F3ED]/90 dark:bg-[#0C0907]/90 backdrop-blur-md border-b border-[#D8CEC2] dark:border-[#3A2A20]"
        >
            <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Main Navigation">

                {/* Brand Name / Logo */}
                <button
                    onClick={() => goTo('home')}
                    className="text-base font-extrabold text-[#291C0E] dark:text-[#F7EDE2] hover:text-[#6E473B] dark:hover:text-[#F59E6B] transition-colors tracking-tight"
                >
                    {personalInfo.shortName}
                </button>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href;
                        return (
                            <button
                                key={link.href}
                                onClick={() => goTo(link.href)}
                                aria-current={isActive ? 'true' : undefined}
                                className={`text-sm font-medium py-1 border-b-2 transition-colors ${
                                    isActive
                                        ? 'text-[#6E473B] dark:text-[#F59E6B] border-[#6E473B] dark:border-[#F59E6B]'
                                        : 'text-[#291C0E] dark:text-[#C8BBB0] border-transparent hover:text-[#6E473B] dark:hover:text-[#F59E6B]'
                                }`}
                            >
                                {link.name}
                            </button>
                        );
                    })}
                </div>

                {/* Actions: Theme Toggle & Resume CTA */}
                <div className="hidden md:flex items-center gap-3">
                    <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
                    <a
                        href={personalInfo.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                    >
                        Resume
                    </a>
                </div>

                {/* Mobile: Theme Toggle & Hamburger */}
                <div className="flex md:hidden items-center gap-2">
                    <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-[#291C0E] dark:text-[#F7EDE2]"
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

            </nav>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div id="mobile-menu" className="md:hidden bg-[#F7F3ED] dark:bg-[#0C0907] border-b border-[#D8CEC2] dark:border-[#3A2A20] px-4 py-4 space-y-1">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href;
                        return (
                            <button
                                key={link.href}
                                onClick={() => goTo(link.href)}
                                aria-current={isActive ? 'true' : undefined}
                                className={`block w-full text-left py-2.5 text-sm font-medium ${
                                    isActive
                                        ? 'text-[#6E473B] dark:text-[#F59E6B]'
                                        : 'text-[#291C0E] dark:text-[#C8BBB0] hover:text-[#6E473B] dark:hover:text-[#F59E6B]'
                                }`}
                            >
                                {link.name}
                            </button>
                        );
                    })}
                    <div className="pt-3 border-t border-[#D8CEC2] dark:border-[#3A2A20]">
                        <a
                            href={personalInfo.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary w-full text-center"
                        >
                            Resume
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
