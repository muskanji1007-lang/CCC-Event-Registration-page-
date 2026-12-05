/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#101113',
          900: '#181A1E',
          850: '#1C1F24',
          800: '#202329',
          700: '#2A2E37',
          600: '#373C47',
        },
        ink: {
          primary: '#F5F5F5',
          secondary: '#9CA3AF',
          muted: '#6B7280',
        },
        limeaccent: {
          DEFAULT: '#B6E36A',
          hover: '#C5EC82',
          muted: 'rgba(182, 227, 106, 0.12)',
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
