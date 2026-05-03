/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'room-empty': '#22c55e',     // green-500
        'room-half': '#eab308',      // yellow-500
        'room-almost': '#f97316',    // orange-500
        'room-full': '#ef4444',      // red-500
        'brand-primary': '#4f46e5',  // indigo-600
        'brand-secondary': '#818cf8',// indigo-400
        'brand-dark': '#1e1b4b',     // indigo-950
      }
    },
  },
  plugins: [],
}
