/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Fotos optimizadas por Vercel: WebP y tamaño según la pantalla (en el celular bajan ~4 veces menos).
  // Pocos tamaños y caché de 31 días para quedar muy lejos del límite gratis (5.000 transformaciones por mes).
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [256, 384],
    qualities: [70, 75, 85],
    minimumCacheTTL: 2678400,
  },
  // Encabezados de seguridad básicos (revisión del 28/12/2026)
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
  // La dirección vieja de Vercel manda a la web real, así Google solo indexa www.xuma.com.ar
  async redirects() {
    return ['v0-xuma-travel-landing-page.vercel.app', 'v0-xuma-travel-landing-page-7w.vercel.app'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://www.xuma.com.ar/:path*',
      permanent: true,
    }))
  },
}

export default nextConfig
