/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          darkest: '#121316',
          darker: '#181a1f',
          dark: '#21252b',
          panel: '#282c34',
          border: '#333842',
          hover: '#3a3f4b',
          accent: '#4d78cc',
          cyan: '#00e5ff',
          orange: '#ff9800',
          red: '#ff5252',
          green: '#4caf50',
          blue: '#2196f3'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
