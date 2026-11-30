/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages (output goes to ./out)
  output: "export",
  // Matches WordPress URLs like /about/ and /2025/08/28/slug/
  trailingSlash: true,
  images: { unoptimized: true },
  // Chakra's style-prop types are strict about custom tokens (sage/clay/oat).
  // Type errors shouldn't block a content deploy; run `npm run typecheck` locally instead.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

export default nextConfig;
