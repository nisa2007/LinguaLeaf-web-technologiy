/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Cabinet Grotesk"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        matcha: {
          50:  '#f2f7ee',
          100: '#deecd4',
          200: '#bdd9a9',
          300: '#96c077',
          400: '#74a852',
          500: '#56883a',
          600: '#426b2d',
          700: '#355424',
          800: '#2b431d',
          900: '#1e2f14',
        },
        cream: {
          50:  '#fdfcf8',
          100: '#faf7f0',
          200: '#f4ede0',
          300: '#ece0cc',
          400: '#dfd0b4',
        },
        bark:  '#6b5c45',
        gold:  '#c8a96e',
        rust:  '#9b5e3a',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}