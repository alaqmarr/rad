import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Radiant Industrial Co.",
    short_name: "Radiant Industrial",
    description:
      "Wholesale B2B industrial MRO, factory hardware, safety PPE, electricals, bearings, valves, and agricultural supplies across India.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBFBFA",
    theme_color: "#141A21",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
