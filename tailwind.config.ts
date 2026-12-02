import type { Config } from 'tailwindcss';

// TODO: swap to NouvelR when Renault provides the font files
const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'renault-yellow': '#EFDF00',
        'renault-yellow-soft': '#EFDF0026',
        'renault-black': '#000000',
        'cabin-bg': '#0E0E0E',
        'cabin-surface': '#1A1A1A',
        'cabin-surface-2': '#242424',
        'cabin-line': '#2E2E2E',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B3B3B3',
        'text-tertiary': '#7A7A7A',
        'status-success': '#3DDC84',
        'status-warning': '#FFB020',
        'status-info': '#4DA3FF',
        'partner-label': '#C9B8FF',
        'page-bg': '#F4F4F2',
        'page-ink': '#111111',
        'page-card': '#FFFFFF',
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
        bezel: '28px',
      },
      boxShadow: {
        device: '0 30px 80px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
