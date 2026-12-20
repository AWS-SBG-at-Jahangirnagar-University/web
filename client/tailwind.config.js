/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050706',
        forest: '#0A0F0C',
        surface: '#111813',
        'surface-2': '#151E18',
        ivory: '#F4F7F1',
        muted: '#9AA79D',
        line: '#27352C',
        'line-soft': '#1A241E',
        'canopy-green': '#66E84B',
        'canopy-green-deep': '#2F7A3A',
        'canopy-cyan': '#48CAE4',
        'canopy-river': '#0C80FF',
        'canopy-purple': '#A747F5',
        'canopy-pink': '#F73E82',
        'canopy-orange': '#FF9900',
        'canopy-teal': '#083D4D',
        paper: '#F4F7F1',
      },
      fontFamily: {
        sans: ['"Instrument Sans"', '"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        canopy: '1280px',
      },
      borderRadius: {
        sharp: '2px',
        input: '4px',
      },
    },
  },
  plugins: [],
};
