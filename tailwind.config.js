/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#100D10',
        wine: '#260A14',
        oxblood: '#4A0718',
        crimson: {
          DEFAULT: '#8F001F',
          deep: '#6E0018',
          bright: '#F02D55',
        },
        ivory: '#FFF5ED',
        champagne: {
          DEFAULT: '#E7C8AA',
          soft: '#F3E4D3',
        },
        blush: '#D9ADB4',
        silver: '#D7D2D4',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'Impact', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      boxShadow: {
        glow: '0 18px 60px -18px rgba(143, 0, 31, 0.65)',
        card: '0 24px 60px -30px rgba(38, 10, 20, 0.35)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
