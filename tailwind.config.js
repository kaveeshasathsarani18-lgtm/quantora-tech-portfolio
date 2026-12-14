/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0B0D12',
          900: '#0F1117',
          800: '#161922',
          700: '#1E2230',
          600: '#2A3042',
        },
        brand: {
          purple: '#8B5CF6',
          purpleLight: '#A78BFA',
          blue: '#3B82F6',
          blueLight: '#60A5FA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139,92,246,0.25), 0 8px 30px rgba(59,130,246,0.12)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
      },
    },
  },
  plugins: [],
}
