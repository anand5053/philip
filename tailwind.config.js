/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      animation: {
        'text-fade-in': 'textFadeIn 1.5s ease-in-out forwards',
        'text-fade-out': 'textFadeOut 0.8s ease-in-out forwards',
        'logo-fade-in': 'logoFadeIn 1.5s ease-in-out forwards',
        'logo-fade-out': 'logoFadeOut 0.8s ease-in-out forwards',
        'container-fade-in': 'containerFadeIn 2s ease-in-out forwards'
      },
      keyframes: {
        textFadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        textFadeOut: {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-10px)' },
        },
        logoFadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        logoFadeOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.95)' },
        },
        containerFadeIn: {
          '0%': { opacity: '0', backgroundColor: 'rgb(0, 0, 0)' },
          '100%': { opacity: '1', backgroundColor: 'rgb(0, 0, 0)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '50%': { opacity: '0.6', transform: 'scale(1.01)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        deepFadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '30%': { opacity: '0.3', transform: 'scale(0.95)' },
          '60%': { opacity: '0.8', transform: 'scale(1.03)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        logoFadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.8) translateY(10px)' },
          '40%': { opacity: '0.4', transform: 'scale(0.9) translateY(5px)' },
          '80%': { opacity: '0.8', transform: 'scale(1.05) translateY(-2px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        fadeOut: { // 💨 smooth fade to black
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

