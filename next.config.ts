import type { NextConfig } from "next";

/* old addresses -> new keyword URLs (permanent, keeps any SEO value) */
const OLD_TO_NEW: [string, string][] = [
  ["/about", "/about-us"],
  ["/services/media-mandi", "/services/performance-marketing"],
  ["/services/brand-bazaar", "/services/social-media-marketing"],
  ["/services/tech-tapri", "/services/website-development"],
  ["/services/research-raddiwala", "/services/market-research"],
  ["/services/logo-lohar", "/services/logo-brand-identity"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return OLD_TO_NEW.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
