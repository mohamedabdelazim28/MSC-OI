import type {Config} from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        msc: {
          ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
          paper: 'rgb(var(--surface-page-rgb) / <alpha-value>)',
          muted: 'rgb(var(--surface-muted-rgb) / <alpha-value>)',
          accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          brand: 'rgb(var(--color-brand-rgb) / <alpha-value>)',
          brandSupport: 'rgb(var(--color-brand-2-rgb) / <alpha-value>)',
          surface: 'rgb(var(--surface-card-rgb) / <alpha-value>)',
          surfaceMuted: 'rgb(var(--surface-muted-rgb) / <alpha-value>)',
          border: 'rgb(var(--border-subtle-rgb) / <alpha-value>)',
          focus: 'rgb(var(--focus-ring-rgb) / <alpha-value>)',
          violet: 'rgb(var(--color-violet-rgb) / <alpha-value>)',
          active: 'rgb(var(--status-active-rgb) / <alpha-value>)',
          success: 'rgb(var(--status-active-rgb) / <alpha-value>)',
          chart: {
            primary: 'rgb(var(--chart-primary-rgb) / <alpha-value>)',
            secondary: 'rgb(var(--chart-secondary-rgb) / <alpha-value>)',
            accent: 'rgb(var(--chart-accent-rgb) / <alpha-value>)',
            muted: 'rgb(var(--chart-muted-rgb) / <alpha-value>)',
            premium: 'rgb(var(--chart-premium-rgb) / <alpha-value>)'
          }
        }
      }
    }
  },
  plugins: []
};

export default config;
