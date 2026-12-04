module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#1A1A1A', accent: '#FFB800', amberdark: '#8A5A00', mist: '#F5F5F5' },
      fontFamily: { sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'] },
      borderRadius: { card: '22px' }
    }
  },
  plugins: []
};
