/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        game: {
          bg: '#1a1b2e',
          surface: '#232442',
          lane: '#1e1f3b',
          accent: '#6c5dd3',
          button: '#ffc107',
        },
      },
      animation: {
        'slide-left': 'slideLeft 2s linear infinite',
      },
      keyframes: {
        slideLeft: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
};