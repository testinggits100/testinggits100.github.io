/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.{html,js,ejs}", "./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'club-blue': '#1e40af',
        'club-light-blue': '#3b82f6',
        'club-navy': '#1e3a8a',
      }
    },
  },
  plugins: [],
} 