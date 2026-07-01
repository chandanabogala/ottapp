/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0B0B0B',
        accent: {
          DEFAULT: '#E50914',
          hover: '#B80710',
          light: '#FF1E27',
        },
        darkCard: '#121212',
        darkCardHover: '#1A1A1A',
        grayText: '#8C8C8C',
        borderGray: '#1F1F1F',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 12px 40px -10px rgba(0, 0, 0, 0.9)',
        'accent-glow': '0 0 25px rgba(229, 9, 20, 0.45)',
        'card-glow': '0 10px 25px -5px rgba(0, 0, 0, 0.8)',
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      }
    },
  },
  plugins: [],
}
