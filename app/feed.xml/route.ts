import { FEED_PATH, SITE, absoluteUrl } from "@/lib/site";
import { FEED_HUB, feedEntries } from "@/lib/feed";

export const dynamic = "force-static";

function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * An Atom feed of the pages the sitemaps list, latest change first. Google
 * and Bing read a feed as a sitemap, and the feed names a WebSub hub: after
 * each deploy scripts/websub.mjs tells the hub the feed changed, and the hub
 * pushes the new entries to whoever subscribed. It is the one way to push a
 * change to Google from the site itself.
 */
export function GET() {
  const entries = feedEntries();
  const self = absoluteUrl(FEED_PATH);
  const stamp = (day: string) => `${day}T00:00:00Z`;

  const xml = [
    `<?xml version="1.0" encoding="utf-8"?>`,
    `<feed xmlns="http://www.w3.org/2005/Atom">`,
    `<title>${esc(SITE.name)}</title>`,
    `<subtitle>${esc(SITE.description)}</subtitle>`,
    `<id>${esc(absoluteUrl("/"))}</id>`,
    `<link rel="alternate" type="text/html" href="${esc(absoluteUrl("/"))}"/>`,
    `<link rel="self" type="application/atom+xml" href="${esc(self)}"/>`,
    `<link rel="hub" href="${esc(FEED_HUB)}"/>`,
    `<updated>${stamp(entries[0].updated)}</updated>`,
    `<author><name>${esc(SITE.author.name)}</name><uri>${esc(absoluteUrl("/about"))}</uri></author>`,
    ...entries.map(
      (e) =>
        `<entry><title>${esc(e.title)}</title><link rel="alternate" type="text/html" href="${esc(e.url)}"/><id>${esc(e.url)}</id><updated>${stamp(e.updated)}</updated><summary>${esc(e.summary)}</summary></entry>`,
    ),
    `</feed>`,
    ``,
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      // WebSub subscribers may look for the hub here before they parse the feed.
      Link: `<${FEED_HUB}>; rel="hub", <${self}>; rel="self"`,
    },
  });
}
