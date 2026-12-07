/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#0B1220',
          900: '#101827',
          850: '#151F30',
          800: '#1B273B',
          700: '#263449',
          600: '#334766',
        },
        ink: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
        cyanaccent: {
          DEFAULT: '#38BDF8',
          hover: '#7DD3FC',
          secondary: '#A5F3FC',
          muted: 'rgba(56, 189, 248, 0.12)',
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
