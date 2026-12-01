/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F0',
        sand: '#F3ECE1',
        paper: '#FFFDF9',
        espresso: '#231F20',
        cocoa: '#5E534D',
        muted: '#8A7E77',
        line: 'rgba(35, 31, 32, 0.14)',
        butter: '#FFE8A3',
        'butter-soft': '#FFF5D6',
        peach: '#F4A261',
        'peach-soft': '#FDEADB',
        terracotta: '#E76F51',
        sage: '#8AB17D',
        'sage-soft': '#E7F1E3',
      },
      fontFamily: {
        hand: ['Caveat', 'cursive'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Courier Prime', 'Courier New', 'monospace'],
      },
      boxShadow: {
        editorial: '0 20px 50px -24px rgba(35, 31, 32, 0.22)',
        polaroid: '0 18px 38px -18px rgba(35, 31, 32, 0.28), 0 4px 12px -4px rgba(35, 31, 32, 0.1)',
        soft: '5px 5px 0px rgba(35, 31, 32, 0.08)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        heroBreathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.045)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'hero-breathe': 'heroBreathe 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
