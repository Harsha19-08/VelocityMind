/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'sophistai': {
          'primary': '#4a90e2',
          'node-bg': '#ffffff',
          'node-border': '#e5e5e5',
          'node-hover': '#ffd166',
          'left-panel': '#f8f9fa',
          'right-panel': '#f1f3f5',
        }
      }
    },
  },
  plugins: [],
}