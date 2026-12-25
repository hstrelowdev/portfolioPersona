/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole portfolio is prerendered, so Netlify can host
  // the resulting out/ folder as plain static files (no server compute).
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
