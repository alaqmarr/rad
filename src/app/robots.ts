import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/settings";
import { getDetectedSiteOrigin } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings();
  const baseUrl = await getDetectedSiteOrigin(settings);
  const privateDisallow = ["/admin", "/admin/", "/setup", "/api/"];
  const publicAllow = ["/", "/products/", "/brands/", "/divisions/", "/categories/", "/sitemap/", "/llms.txt"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privateDisallow,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
        ],
        allow: publicAllow,
        disallow: privateDisallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
