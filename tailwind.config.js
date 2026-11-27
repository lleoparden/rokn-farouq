/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: { 950: '#0d1d14', 900: '#12241a', 800: '#1b3325', 700: '#234434' },
        cream: { DEFAULT: '#f3ead3', dark: '#e9dcbd' },
        gold: { DEFAULT: '#c9a227', soft: '#e3c86a' },
        maroon: '#7a1f1f',
        ink: '#2a2118',
      },
      fontFamily: {
        display: ['"Aref Ruqaa"', 'Amiri', 'serif'],
        body: ['Amiri', '"Noto Naskh Arabic"', 'serif'],
      },
    },
  },
  plugins: [],
}
