/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Nunito"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Nunito"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        sidebar: {
          DEFAULT: '#12316B',
          dark: '#0C234F',
          active: '#2B6CE6',
        },
        brand: {
          blue: '#1E4FA3',
          purple: '#7A3EE8',
          green: '#22A447',
          orange: '#F58A1F',
        },
      },
      boxShadow: {
        card: '0 8px 24px -6px rgba(18, 49, 107, 0.08), 0 2px 8px -2px rgba(18, 49, 107, 0.04)',
        soft: '0 12px 32px -8px rgba(30, 79, 163, 0.14)',
      },
    },
  },
  plugins: [],
};
