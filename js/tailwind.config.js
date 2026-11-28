// Configuración de Tailwind (Play CDN) — debe cargarse justo después de cdn.tailwindcss.com
tailwind.config = {
  theme: {
    extend: {
      colors: {
        noir: '#0A0A0A',
        carbon: '#111111',
        graphite: '#1A1A1A',
        gold: '#C9A961',
        'gold-light': '#E0C78A',
        cream: '#F5F5F5',
      },
      fontFamily: {
        display: ['"Montserrat"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
};
