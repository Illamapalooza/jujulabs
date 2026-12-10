import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Product landing pages are self-contained static pages built from the Taste Engine designs
  // (OS Life vault: Personal/Taste Engine/previews/pocketshop-full.html and dexai-full.html).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/pocketshop", destination: "/products/pocketshop.html" },
        { source: "/dexai", destination: "/products/dexai.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
