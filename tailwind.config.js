/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: '#FAF7F2', deep: '#F5EFE6' },
        sand: { DEFAULT: '#F0E8DC', dark: '#E5D8C5' },
        sage: { light: '#DFE9E0', DEFAULT: '#7A9E7E', dark: '#5C8061' },
        terracotta: { light: '#F5DFD6', DEFAULT: '#C86D51', dark: '#A8543B' },
        charcoal: { DEFAULT: '#2B2B2B', soft: '#5B5650', muted: '#8A837B' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(43, 43, 43, 0.18)',
        lift: '0 22px 45px -18px rgba(43, 43, 43, 0.28)',
        pill: '0 12px 40px -10px rgba(43, 43, 43, 0.35)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
