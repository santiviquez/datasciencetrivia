/**
 * Link check for the sources cited under the longer answers. Requests every
 * distinct source URL in content/questions.json and fails if one is gone.
 *
 * Not part of the build: it needs the network, and a publisher's hiccup
 * should not block a deploy. Run it by hand with `npm run check:sources`
 * after adding sources and every few months, since links rot.
 *
 * A DOI link is only asked where it points (doi.org answers with a redirect),
 * because many publishers refuse scripts with a 403 that says nothing about
 * whether the paper is still there. Every other link has to answer 200.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const cards = JSON.parse(readFileSync(join(here, "..", "content", "questions.json"), "utf8"));

const citedBy = new Map();
for (const q of cards) {
  for (const s of q.sources ?? []) {
    citedBy.set(s.url, [...(citedBy.get(s.url) ?? []), q.id]);
  }
}

const headers = { "User-Agent": "Mozilla/5.0 (compatible; link-check/1.0)" };
const failures = [];

for (const [url, ids] of citedBy) {
  const isDoi = url.startsWith("https://doi.org/");
  let outcome;
  try {
    const res = await fetch(url, { headers, redirect: isDoi ? "manual" : "follow" });
    const ok = isDoi ? res.status >= 300 && res.status < 400 && res.headers.has("location") : res.status === 200;
    outcome = ok ? null : `status ${res.status}`;
  } catch (err) {
    outcome = err instanceof Error ? (err.cause?.code ?? err.message) : String(err);
  }
  if (outcome) failures.push(`${url} (${ids.join(", ")}): ${outcome}`);
  // doi.org and arXiv both ask scripts to go slowly.
  await new Promise((r) => setTimeout(r, 300));
}

if (failures.length) {
  console.error(`${failures.length} of ${citedBy.size} sources did not answer:\n` + failures.join("\n"));
  process.exit(1);
}
console.log(`sources OK: ${citedBy.size} links from ${cards.filter((q) => q.sources).length} cards answer`);
