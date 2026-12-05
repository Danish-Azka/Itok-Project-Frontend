/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Playfair Display', 'serif'] },
    colors: { ink: '#090909', paper: '#f4f2ed', muted: '#a5a5a5', line: 'rgba(255,255,255,.13)' },
    letterSpacing: { widest2: '.22em' },
    boxShadow: { soft: '0 20px 70px rgba(0,0,0,.25)' }
  }},
  plugins: []
}