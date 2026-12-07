/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0B0B0D',
          900: '#111115',
          850: '#141418',
          800: '#1A1A20',
          700: '#27272E',
          600: '#363640',
        },
        ink: {
          primary: '#F4F3EE',
          secondary: '#9A9AA2',
          muted: '#6E6E77',
        },
        champagne: {
          DEFAULT: '#E2C07D',
          hover: '#EDD29C',
          secondary: '#F5E6C4',
          muted: 'rgba(226, 192, 125, 0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
