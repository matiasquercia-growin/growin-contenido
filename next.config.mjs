export default {
  async redirects() {
    return [
      { source: '/cartas-venta', destination: '/presentaciones', permanent: true },
      { source: '/cartas-venta/mentoria-12-semanas.html', destination: '/presentaciones/mentoria-12-semanas-diapositivas.html', permanent: true },
      { source: '/cartas-venta/:path*', destination: '/presentaciones/:path*', permanent: true },
      { source: '/presentaciones/mentoria-12-semanas.html', destination: '/presentaciones/mentoria-12-semanas-diapositivas.html', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: '/clase-2027', destination: '/clase-2027/index.html' },
      { source: '/clase-2027/gracias', destination: '/clase-2027/gracias.html' },
      { source: '/presentaciones', destination: '/presentaciones/index.html' },
      { source: '/fechas-especiales', destination: '/fechas-especiales/index.html' },
      { source: '/fechas-especiales/calculadora', destination: '/fechas-especiales/calculadora.html' },
    ];
  },
};
