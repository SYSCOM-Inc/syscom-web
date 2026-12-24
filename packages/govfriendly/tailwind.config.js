/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Text colors darkened (gold on navy lightened) just enough for WCAG AA 4.5:1 on the backgrounds they sit on
      // (site audit, 2026-11-03: Lighthouse color-contrast failures on every page; government clients expect 508/WCAG).
      colors: {
        warm: {
          bg: '#FAFAF7',
          cream: '#F5F0E8',
          card: '#FFFFFF',
          border: '#E5DDD0',
          light: '#F7F4EE',
        },
        navy: '#1E3A5F',
        'navy-dark': '#152D4A',
        teal: '#2C786B',
        'teal-light': '#369284',
        terracotta: '#A75433',
        gold: '#C89E49',
        sage: '#58725B',
        slate: '#4A5568',
        'warm-brown': '#7E694D',
        text: '#2D3748',
        muted: '#606D7F',
      },
      fontFamily: {
        heading: ['"Source Sans 3"', '"Source Sans 3 Fallback"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', '"DM Sans Fallback"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      borderRadius: {
        warm: '14px',
      },
    },
  },
  plugins: [],
};
