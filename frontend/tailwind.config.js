/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { navy: { DEFAULT: '#0B1736', 800: '#10224d', 700: '#173070' }, electric: '#1677FF', solar: '#FFC928', mist: '#F4F7FC' },
      fontFamily: { display: ['Sora', 'system-ui', 'sans-serif'], sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 10px 40px -10px rgba(22,119,255,.55)', card: '0 1px 2px rgba(11,23,54,.06), 0 12px 32px -12px rgba(11,23,54,.18)' }
    }
  },
  plugins: []
}
