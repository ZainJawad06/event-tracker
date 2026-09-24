/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#12151A',
          text: '#F4F1EA',
        },
        cream: {
          DEFAULT: '#EAE4D8',
          text: '#12151A',
        },
        coral: {
          DEFAULT: '#C8433A',
          text: '#F4F1EA',
        },
        lineArt: 'rgba(244, 241, 234, 0.08)',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Archivo', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Space Mono"', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        pill: '4px',
      },
      letterSpacing: {
        micro: '0.05em',
      },
    },
  },
  plugins: [],
};
