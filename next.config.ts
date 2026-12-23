import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Product landing pages are self-contained static pages built from the Taste Engine designs
  // (OS Life vault: Personal/Taste Engine/previews/pocketshop-full.html and dexai-full.html).
  async redirects() {
    // Raftel Town now opens as a console on the home page.
    return [{ source: "/town", destination: "/#raftel", permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/forma/demo", destination: "/products/forma/demo.html" },
        { source: "/forma", destination: "/products/forma.html" },
        { source: "/pocketshop", destination: "/products/pocketshop.html" },
        { source: "/dexai", destination: "/products/dexai.html" },
        // Consumer concepts (working names, noindex until naming checks are done).
        { source: "/fitroll", destination: "/products/fitroll.html" },
        { source: "/focus-cafe", destination: "/products/focus-cafe.html" },
        { source: "/couple-space", destination: "/products/couple-space.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
