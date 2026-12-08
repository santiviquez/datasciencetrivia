import { pageEntries } from "@/lib/sitemap";

export const dynamic = "force-static";

/**
 * A second sitemap with only the pages that are not question cards. A crawler
 * that reads robots.txt finds it there as a sitemap it has not fetched before,
 * which /sitemap.xml cannot be: Google last downloaded that one on 2026-11-17,
 * before the calculators existed.
 */
export function GET() {
  const urls = pageEntries().map((e) => {
    const lastmod = e.lastModified ? `<lastmod>${new Date(e.lastModified).toISOString().slice(0, 10)}</lastmod>` : "";
    return `<url><loc>${e.url}</loc>${lastmod}</url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
