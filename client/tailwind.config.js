/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        campus: {
          dark: '#171738',
          primary: '#4338CA',
          teal: '#0891B2',
          sage: '#A5F3FC',
          sand: '#FEF3C7',
          amber: '#F59E0B',
          rust: '#EA580C',
          crimson: '#E11D48',
        },
      },
    },
  },
  plugins: [],
}
