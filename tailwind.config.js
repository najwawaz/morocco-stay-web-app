/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: {
          50: '#FBF1EB',
          100: '#F6DFD2',
          200: '#EDBFAB',
          300: '#E09E80',
          400: '#D5865F',
          500: '#C96F4A',
          600: '#B25C39',
          700: '#94482C',
          800: '#743722',
          900: '#572919',
        },
        beige: {
          50: '#FFF8F0',
          100: '#FDF0E3',
          200: '#F7E3CE',
          300: '#EFD2B4',
          400: '#E3BC90',
        },
        ink: {
          500: '#6B5D52',
          700: '#4A3F37',
          900: '#2E2620',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
