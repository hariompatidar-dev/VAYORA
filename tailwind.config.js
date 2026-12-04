/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#102F26',
        charcoal: '#171D1A',
        ivory: '#F7F3EA',
        gold: '#D6A354',
        beige: '#E9E1D3',
      },
      fontFamily: {
        sans: ['DM Sans', 'Manrope', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
