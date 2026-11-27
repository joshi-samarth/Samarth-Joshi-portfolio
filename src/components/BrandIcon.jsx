import React from 'react';

// Relative luminance of a hex color (WCAG formula)
const luminance = (hex = '') => {
    const h = hex.replace('#', '');
    if (h.length !== 6) return 0.5;
    const [r, g, b] = [0, 2, 4].map((i) => {
        const c = parseInt(h.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Very dark brand colors disappear in dark mode, very light ones on cream.
// The CSS in index.css adjusts those two tones per theme.
const toneOf = (hex) => {
    const l = luminance(hex);
    if (l < 0.09) return 'dark';
    if (l > 0.55) return 'light';
    return 'mid';
};

const BrandIcon = ({ icon: Icon, color, className = '' }) => {
    if (!Icon) return null;
    return (
        <Icon
            className={`brand-icon ${className}`}
            data-tone={toneOf(color)}
            style={{ '--brand': color || 'currentColor' }}
            aria-hidden="true"
        />
    );
};

export default BrandIcon;
