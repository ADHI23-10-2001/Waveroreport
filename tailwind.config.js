export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EC',
        ink: '#171717',
        charcoal: '#202020',
        muted: '#77736C',
        accent: '#FF6B3D',
        lime: '#A4FF4F',
        lavender: '#DDD7FF',
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '4px',
        sm: '2px',
        md: '4px',
        lg: '6px',
      },
      letterSpacing: {
        label: '0.12em',
      },
      maxWidth: {
        shell: '1320px',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
}
