/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        status: {
          waiting: '#6B7280',  // Gray
          valid: '#10B981',     // Green
          corrupted: '#F59E0B', // Yellow
          error: '#F97316',     // Orange
          closed: '#EF4444',    // Red
        },
      },
    },
  },
  plugins: [],
}


