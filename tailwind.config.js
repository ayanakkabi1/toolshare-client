/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#27524b',
          dark: '#17322e',
          light: '#4d7b73',
        },
        mint: {
          DEFAULT: '#8fb8ae',
          light: '#a8c9c0',
        },
        sage: {
          DEFAULT: '#dcebe6',
          light: '#e8f3ef',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
