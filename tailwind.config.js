/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Idéal pour le branding minimaliste de AKO
        'ako-dark': '#111111',
      }
    },
  },
  plugins: [],
}

