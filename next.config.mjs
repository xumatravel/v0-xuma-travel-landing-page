/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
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
