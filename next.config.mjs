const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  distDir:
    process.env.NODE_ENV === 'development' ? `.next-dev-${process.env.PORT || 'local'}` : '.next',
  trailingSlash: true,
  devIndicators: false,
  images: { remotePatterns: [] },
};
export default nextConfig;
