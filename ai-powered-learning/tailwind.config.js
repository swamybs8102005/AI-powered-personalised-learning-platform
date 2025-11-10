/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'subtle-grid':
          'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.16) 1px, transparent 0)',
      },
      boxShadow: {
        glow: '0 25px 60px -20px rgba(255, 138, 76, 0.55)',
        card: '0 30px 80px -40px rgba(31, 41, 55, 0.35)',
        neon: '0 0 30px rgba(59, 130, 246, 0.45)',
      },
    },
  },
  plugins: [],
}

