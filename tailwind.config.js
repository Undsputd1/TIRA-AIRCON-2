/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // ← CRITICAL: This matches your HTML
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
