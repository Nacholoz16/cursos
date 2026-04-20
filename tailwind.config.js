/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class', // Cambia a 'media' si prefieres que dependa del SO del usuario
  theme: {
    extend: {
      colors: {
        // Puedes personalizar el teal aquí si necesitas tonos específicos
        smartfy: {
          light: '#f8fafc',
          dark: '#0f172a',
          teal: '#14b8a6',
          tealDark: '#0d9488'
        }
      }
    },
  },
  plugins: [],
}