/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bricolage Grotesque', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#0a0a0b',
        panel: '#141416',
        edge: '#26262a',
        ember: '#ff6b35',
        crust: '#f0c674',
        muted: '#8a8a92',
      },
    },
  },
  plugins: [],
}
