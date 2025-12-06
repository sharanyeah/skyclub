
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'indigo': '#4669dc',
        'fadedIndigo': '#d9e4fc',
        'dark': '#1a1c1e',
        'text': '#FEFFFF',
        'gray': '#3e3e3e',
        'green': '#19a096',
      },
      fontFamily: {
        'display': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
