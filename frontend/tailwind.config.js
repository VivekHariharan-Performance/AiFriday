/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        primary: '#10b981',
        secondary: '#3b82f6',
      },
      animation: {
        fadeInUp: 'fadeInUp 0.3s ease-out',
        'spin-slow': 'spin-slow 3s linear infinite',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};
