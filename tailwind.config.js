/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // creatorsshub: a circuit board's materials
        laminate: '#E8EBE4',
        ink: '#0E1A15',
        mask: { DEFAULT: '#123F30', deep: '#0C2E23' },
        copper: '#C2773A',
        pad: '#E2C15B',
        silk: '#F4F5EF',
        muted: '#55625B',
        // Solidify: the product's white lid, black tray and LED
        lid: '#F2F2EF',
        tray: '#151617',
        seam: '#D6D6D1',
        led: '#3FD9C7',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
};
