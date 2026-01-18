/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        'pastel': '#f8f5f0',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
}

