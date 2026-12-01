import { NextResponse } from "next/server";
import {
  getActiveBrands,
  getActiveDivisions,
  getActiveProductCount,
  getPopulatedCategories,
} from "@/lib/catalog";
import { getSiteSettings } from "@/lib/settings";
import { getDetectedSiteOrigin } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const [settings, productCount, divisions, categories, brands] = await Promise.all([
    getSiteSettings(),
    getActiveProductCount(),
    getActiveDivisions(),
    getPopulatedCategories(),
    getActiveBrands(),
  ]);

  const origin = await getDetectedSiteOrigin(settings);
  const companyName = settings["company_name"] || "Radiant Industrial Co.";
  const phone = settings["contact_phone"] || "+91 8522095253";
  const email = settings["contact_email"] || "info@radiantindustrial.in";
  const address =
    settings["company_address"] ||
    "Sai Vaishnavi Complex, Ranigunj, Secunderabad 500003, Telangana, India";

  const lines: string[] = [
    `# ${companyName}`,
    "",
    `> Wholesale B2B industrial MRO, factory hardware, safety PPE, electrical switchgear, bearings, valves, adhesives, pneumatics, agricultural irrigation, and custom Special Items supplier across India (${productCount.toLocaleString("en-IN")}+ active OEM SKUs across ${brands.length} brands).`,
    "",
    "## Company & Procurement Desk",
    `- Website: ${origin}/`,
    `- Headquarters: ${address}`,
    `- Phone / WhatsApp RFQ: ${phone}`,
    `- Email RFQ: ${email}`,
    `- Supply Coverage: Pan-India B2B GST-invoiced wholesale dispatch`,
    `- Sitemap: ${origin}/sitemap.xml`,
    "",
    "## Core Pages",
    `- [Home](${origin}/): Overview of industrial MRO, farm & facility procurement`,
    `- [All Products Catalog](${origin}/products): Search ${productCount.toLocaleString("en-IN")}+ industrial SKUs by part number, MPN, or brand`,
    `- [OEM Brands Directory](${origin}/brands): All ${brands.length} industrial & agricultural brands`,
    `- [Technical Documents & Catalogues](${origin}/documents): Downloadable product brochures and datasheets`,
    `- [About ${companyName}](${origin}/about): Company profile and sourcing standards`,
    `- [Contact & RFQ Desk](${origin}/contact): Submit Bill of Materials (BOM) for GST quotation`,
    "",
    "## Supply Divisions",
    ...divisions.map(
      (d) => `- [${d.name}](${origin}/divisions/${d.slug}): ${d.tagline || d.description || d.name}`
    ),
    "",
    "## Product Categories",
    ...categories.map((c) => `- [${c.name}](${origin}/categories/${c.slug})`),
    "",
    "## OEM Brands Supplied",
    ...brands.map(
      (b) =>
        `- [${b.name}](${origin}/brands/${b.slug}) (${b.countryOfOrigin}): ${b.description || b.name}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
