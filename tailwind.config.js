/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: "var(--sage)",
        "sage-soft": "var(--sage-soft)",
        clay: "var(--clay)",
        ivory: "var(--ivory)",
        charcoal: "var(--charcoal)",
        background: "var(--ivory)",
        foreground: "var(--charcoal)",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
        accent: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
}
