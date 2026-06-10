/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'electric-blue': '#00D9FF',
        'neon-purple': '#B700FF',
        'gaming-gold': '#FFD700',
        'gaming-black': '#0A0E27',
        'gaming-dark': '#1A1F3A',
      },
      fontFamily: {
        gaming: ['Arial', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'spark': 'spark 1s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { textShadow: '0 0 10px #00D9FF, 0 0 20px #B700FF' },
          '50%': { textShadow: '0 0 20px #00D9FF, 0 0 40px #B700FF, 0 0 60px #FFD700' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'spark': {
          '0%': { opacity: '1', transform: 'translate(0, 0)' },
          '100%': { opacity: '0', transform: 'translate(var(--tx), var(--ty))' },
        },
      },
    },
  },
  plugins: [],
}
