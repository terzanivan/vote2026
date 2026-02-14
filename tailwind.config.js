/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vote-navy': '#0f2f64',
        'vote-green': '#63e53a',
        'vote-red': '#de3f35',
        'smoke-grey': '#eff4f0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'Onest', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
