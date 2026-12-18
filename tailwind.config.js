/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'sacred-maroon': '#742D35',
        'deep-kumkum': '#431B24',
        'temple-sandstone': '#E8D9BC',
        'warm-ivory': '#FBF6EA',
        'antique-copper': '#A66C42',
        'temple-brass': '#C5A35A',
        'saffron-amber': '#E3A43D',
        'accessible-bronze': '#81532A',
        'sacred-charcoal': '#302620',
        'muted-stone': '#71665B',
        'lotus-blush': '#F3E1DC',
        'soft-sand': '#F0E7D5',
        'natural-border': '#DED1BA',
        'temple-green': '#485B43',
        'pale-gold': '#F7EBC9',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'system-ui', '-apple-system', 'sans-serif'],
        'tamil-serif': ['"Noto Serif Tamil"', 'serif'],
        'tamil-sans': ['"Noto Sans Tamil"', 'sans-serif'],
      },
      maxWidth: {
        site: '1440px',
        content: '1280px',
      },
    },
  },
  plugins: [],
};
