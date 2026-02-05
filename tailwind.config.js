/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6B9080',
        'primary-hover': '#557568',
        'primary-light': '#EAF4F0',
        'background-base': '#FDFBF7',
        'background-subtle': '#F5F2EC',
        'surface-white': '#FFFFFF',
        'text-main': '#2F3030',
        'text-muted': '#6E7070',
        'border-subtle': '#E6E2DC',
        'border-focus': '#A4C3B2',
        'func-error-bg': '#FEECEC',
        'func-error-text': '#B93C3C',
        'func-success-bg': '#ECFDF5',
        'func-success-text': '#2D8A66',
        'func-warning-bg': '#FFFBEB',
        'func-warning-text': '#B45309',
        'dark-bg': '#1C1C1A',
        'dark-surface': '#262624',
        'dark-border': '#3E3E3A',
        'dark-text': '#E8E6E3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        pill: '9999px',
      },
      boxShadow: {
        soft: '0 4px 12px -2px rgba(45, 45, 40, 0.08)',
        card: '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px -1px rgba(0,0,0,0.05)',
      },
      transitionDuration: {
        default: '150ms',
        slow: '220ms',
      },
      transitionTimingFunction: {
        default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
