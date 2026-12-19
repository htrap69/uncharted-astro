/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0b0e13',
          900: '#0b0e13',
          850: '#0e1118',
          800: '#12151d',
          700: '#1a1e29',
          600: '#242a38',
        },
        slateX: {
          300: '#8b93a7',
          400: '#6b7387',
        },
        gold: {
          300: '#f3e3ae',
          400: '#e6cd7c',
          500: '#d4af37',
          600: '#b08d2e',
        },
        silver: {
          300: '#e6eaf2',
          400: '#c3cbdb',
          500: '#9aa5ba',
        },
        danger: '#e05c5c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease both',
        shimmer: 'shimmer 3.5s linear infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
