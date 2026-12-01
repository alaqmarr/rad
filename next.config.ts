import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/:asset(favicon\\.ico|icon-\\d+\\.png|apple-touch-icon\\.png|og-default\\.png)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.r2.dev",
      },
      {
        protocol: "https",
        hostname: "**.cloudflarestorage.com",
      },
      {
        protocol: "https",
        hostname: "radiantindustrial.in",
      },
      {
        protocol: "https",
        hostname: "dmctools.com",
      },
      {
        protocol: "https",
        hostname: "www.gazelleindustrial.com",
      },
      {
        protocol: "https",
        hostname: "gazelleindustrial.com",
      },
      {
        protocol: "https",
        hostname: "karamonline.com",
      },
      {
        protocol: "https",
        hostname: "assets.udyogisafety.com",
      },
      {
        protocol: "https",
        hostname: "udyogisafety.com",
      },
      {
        protocol: "https",
        hostname: "assets.stanleytools.com",
      },
      {
        protocol: "https",
        hostname: "www.stanleytools.com",
      },
      {
        protocol: "https",
        hostname: "media.toolbuy.com",
      },
      {
        protocol: "https",
        hostname: "havells.com",
      },
      {
        protocol: "https",
        hostname: "static.godrejenterprises.com",
      },
      {
        protocol: "https",
        hostname: "www.supreme.co.in",
      },
      {
        protocol: "https",
        hostname: "www.jindalstainless.com",
      },
      {
        protocol: "https",
        hostname: "www.bostik.com",
      },
      {
        protocol: "https",
        hostname: "www.festo.com",
      },
      {
        protocol: "https",
        hostname: "cms.polycab.com",
      },
      {
        protocol: "https",
        hostname: "dm.henkel-dam.com",
      },
      {
        protocol: "https",
        hostname: "media-eshop.kirloskarpumps.com",
      },
      {
        protocol: "https",
        hostname: "www.honeywellstore.com",
      },
      {
        protocol: "https",
        hostname: "cdn11.bigcommerce.com",
      },
      {
        protocol: "https",
        hostname: "cdn.builder.io",
      },
      {
        protocol: "https",
        hostname: "www.tubesandvalves.com",
      },
      {
        protocol: "https",
        hostname: "www.jains.com",
      },
      {
        protocol: "https",
        hostname: "www.netafimindia.com",
      },
      {
        protocol: "https",
        hostname: "unbrako.com",
      },
      {
        protocol: "https",
        hostname: "www.trelleborg.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "fevicol.in",
      },
      {
        protocol: "https",
        hostname: "safetycart.in",
      },
      {
        protocol: "https",
        hostname: "gurudattaagro.in",
      },
      {
        protocol: "https",
        hostname: "cdn.moglix.com",
      },
      {
        protocol: "https",
        hostname: "sealants.pidilite.com",
      },
      {
        protocol: "https",
        hostname: "www.ellsworth.com",
      },
      {
        protocol: "https",
        hostname: "www.badarihardwares.com",
      },
      {
        protocol: "https",
        hostname: "tvashta.co.in",
      },
      {
        protocol: "https",
        hostname: "materialrunner.in",
      },
      {
        protocol: "https",
        hostname: "onlyscrews.in",
      },
      {
        protocol: "https",
        hostname: "hardwaredepot.in",
      },
    ],
  },
  serverExternalPackages: ["@libsql/client", "bcryptjs", "nodemailer"],
};

export default nextConfig;
