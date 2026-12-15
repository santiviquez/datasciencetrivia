/**
 * Tells the WebSub hub named in /feed.xml that the feed changed, so the hub
 * fetches it and pushes the new entries to its subscribers. Google documents
 * WebSub as the way to broadcast changes in an Atom or RSS feed to search
 * engines; it is a push, where a sitemap waits to be fetched.
 *
 * Runs from .github/workflows/indexnow.yml after each push to master.
 */
const FEED = "https://www.datasciencetrivia.com/feed.xml";

const feed = await fetch(FEED).then((r) => {
  if (!r.ok) throw new Error(`feed.xml returned ${r.status}`);
  return r.text();
});
// Ping the hub the live feed names, so the two cannot drift apart.
const hub = feed.match(/<link rel="hub" href="([^"]+)"/)?.[1];
if (!hub) throw new Error("feed.xml names no hub");
const entries = (feed.match(/<entry>/g) ?? []).length;

const res = await fetch(hub, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ "hub.mode": "publish", "hub.url": FEED }),
});

// The hub answers 204 when it accepts the ping.
console.log(`WebSub: told ${hub} about ${FEED} (${entries} entries), status ${res.status}`);
if (!res.ok) {
  console.log(await res.text());
  process.exit(1);
}
