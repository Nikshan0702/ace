const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  devIndicators: false,
  images: { remotePatterns: [], formats: ['image/avif', 'image/webp'] },
  // Keep Vercel test URLs (*.vercel.app) out of Google so they never compete with the real domain.
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/blog/5-signs-your-roller-shutter-needs-repair',
        destination: '/services/roller-shutter-repairs/',
        permanent: true,
      },
      { source: '/blog/:path*', destination: '/', permanent: true },
      { source: '/blog', destination: '/', permanent: true },
    ];
  },
};
export default nextConfig;
