/**
 * Keeps content/listing-dates.json: for each card, the date it last changed
 * as other pages list it.
 *
 * The homepage, /questions, the category pages and the quizzes print a card's
 * question, short answer and options. Its longer answer and its sources
 * appear on its own page only. A card's `updated` moves with either, so
 * dating the listing pages from it told crawlers they had changed whenever a
 * longer answer did. This file dates them from what they print.
 *
 * Each entry keeps a hash of the listed fields beside the date. `npm run
 * export:questions` gives a card today's date when its hash no longer
 * matches, and `check:content` fails until it has. Listing one more field
 * changes every hash: carry the dates over by hand when you do.
 *
 * Shared by scripts/export-questions.mjs, which writes the file, and
 * scripts/check-content.mjs. Plain JavaScript for the same reason as
 * check-content.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot, slugify } from "./questions-markdown.mjs";

export const LISTING_DATES = "content/listing-dates.json";

const read = (path) => JSON.parse(readFileSync(join(repoRoot, path), "utf8"));

/** A hash of what other pages print of a card. */
function listingHash(card, choices) {
  const listed = [
    card.category,
    card.question,
    card.title ?? null,
    card.answer,
    card.slug ?? slugify(card.question),
    card.proposedBy ?? null,
    choices ? [choices.right, ...choices.wrong] : null,
  ];
  return createHash("sha256").update(JSON.stringify(listed)).digest("hex").slice(0, 12);
}

/**
 * The file as it should read now, one card a line in deck order. A card whose
 * listing is unchanged keeps its date; a new or changed one gets `today`, and
 * its id is returned in `redated`. With nothing re-dated, `content` is the
 * file as it stands, unless the file names a card that is gone or was edited
 * by hand.
 */
export function renderListingDates(today = new Date().toISOString().slice(0, 10)) {
  const stored = existsSync(join(repoRoot, LISTING_DATES)) ? read(LISTING_DATES) : {};
  const choices = read("content/choices.json");
  const redated = [];
  const lines = read("content/questions.json").map((card) => {
    const hash = listingHash(card, choices[card.id]);
    const kept = stored[card.id]?.hash === hash ? stored[card.id].date : undefined;
    if (kept === undefined) redated.push(card.id);
    return `  ${JSON.stringify(card.id)}: { "date": ${JSON.stringify(kept ?? today)}, "hash": "${hash}" }`;
  });
  return { content: `{\n${lines.join(",\n")}\n}\n`, redated };
}
