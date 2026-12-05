/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        campus: {
          primary: '#4338CA',   // Deep Indigo
          secondary: '#7C3AED', // Soft Violet
          accent: '#06B6D4',    // Cyan
          bg: '#F8FAFC',        // Light Off-White
          surface: '#FFFFFF',   // White
          dark: '#0F172A',      // Dark Navy
          muted: '#64748B',     // Slate Grey
          teal: '#06B6D4',      // Mapped to Cyan accent for backwards compatibility
          success: '#10B981',   // Emerald
          amber: '#F59E0B',     // Amber
          crimson: '#F43F5E',   // Rose
        },
      },
    },
  },
  plugins: [],
}
