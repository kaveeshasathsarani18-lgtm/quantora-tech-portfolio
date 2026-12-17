
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#111016',
          ink: '#211C29',
          blue: '#7042A0',
          blueSoft: '#8961B5',
          violet: '#8956B8',
          violetSoft: '#A47BCB',
          surface: '#211D27',
          line: '#39313F',
        },
        page: 'rgb(var(--page) / <alpha-value>)',
        'page-muted': 'rgb(var(--page-muted) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--ink-muted) / <alpha-value>)',
        'ink-faint': 'rgb(var(--ink-faint) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(0, 0, 0, 0.16), 0 10px 30px rgba(0, 0, 0, 0.20)',
        card: '0 4px 16px rgba(0, 0, 0, 0.20), 0 14px 36px rgba(0, 0, 0, 0.24)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7042A0 0%, #A47BCB 100%)',
      },
    },
  },
  plugins: [],
}
