import type { MetadataRoute } from "next";
import { FEED_PATH, SITE, absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Everything is public reference material; nothing here needs hiding, and
    // AI crawlers are a real source of traffic for question-shaped content.
    rules: [{ userAgent: "*", allow: "/" }],
    // The Atom feed is listed as a sitemap too: Google and Bing read feeds as
    // sitemaps, and this is where a crawler learns that the feed exists.
    sitemap: [`${SITE.url}/sitemap.xml`, `${SITE.url}/sitemap-pages.xml`, absoluteUrl(FEED_PATH)],
    host: SITE.url,
  };
}
