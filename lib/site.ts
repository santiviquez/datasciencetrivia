export const SITE = {
  name: "Data Science Trivia",
  url: "https://www.datasciencetrivia.com",
  tagline: "Learn Data Science The Fun Way",
  repo: "https://github.com/santiviquez/datasciencetrivia",
  description:
    "Free data science quiz and flashcards. Test your knowledge and prepare for interviews with questions on machine learning, statistics, deep learning, LLMs, MLOps and the history of AI.",
  author: {
    name: "Santiago Víquez",
    handle: "santiviquez",
    x: "https://x.com/santiviquez",
    linkedin: "https://www.linkedin.com/in/santiagoviquez/",
    github: "https://github.com/santiviquez",
  },
} as const;

/**
 * Date the question set last changed. Hard-coded rather than derived from the
 * build, so <lastmod> doesn't claim every page changed on every deploy — which
 * teaches crawlers to ignore the signal.
 */
export const CONTENT_UPDATED = "2026-10-25";

/**
 * Date /about last changed. Tracked separately from the deck so neither date
 * has to lie about the other when only one of them is edited.
 */
export const ABOUT_UPDATED = "2026-10-11";

/**
 * Date the homepage's own layout or title last changed. The deck and the
 * calculators carry their own dates; the homepage's <lastmod> is the latest
 * of the three.
 */
export const HOME_UPDATED = "2026-12-14";

/** Date the category pages' own layout last changed, as HOME_UPDATED for the homepage. */
export const HUBS_UPDATED = "2026-12-06";

/** Where the Atom feed lives (lib/feed.ts builds it); robots.txt and every page's head point at it. */
export const FEED_PATH = "/feed.xml";

/**
 * The longest meta description a search result shows whole. Past roughly this
 * many characters the result cuts it off mid-sentence.
 */
const DESCRIPTION_MAX = 160;

/**
 * A page's meta description, refused at build time if a search result would
 * cut it off. For the ones assembled from counts and names, which grow.
 */
export function described(text: string): string {
  if (text.length > DESCRIPTION_MAX) {
    throw new Error(`Meta description is ${text.length} characters, over ${DESCRIPTION_MAX}: "${text}"`);
  }
  return text;
}

/** The homepage's meta description, and the default for pages without their own. */
export function homeDescription(count: number): string {
  return described(
    `Free data science quiz and ${count} flashcards for interview practice: machine learning, statistics, deep learning, LLMs, MLOps and AI history. No sign-up.`,
  );
}

/** Room a paragraph gets when it stands in as a meta description. */
const SNIPPET_MAX = 155;
/** A cut at the end of a sentence has to leave at least this much. */
const SNIPPET_MIN = 100;
/**
 * A full stop that ends an abbreviation, not a sentence. One after a single
 * capital letter is always read as an initial (A. M. Turing): losing a place
 * to cut costs less than cutting a name in two.
 */
const NOT_A_SENTENCE_END = /\b(?:et al|e\.g|i\.e|vs|etc|[A-Z])\.$/;

/**
 * A paragraph cut down to a meta description. It ends on a whole sentence when
 * the opening sentences fill most of the room, otherwise on a whole word with
 * an ellipsis. Never mid-word.
 */
export function snippet(text: string): string {
  if (text.length <= SNIPPET_MAX) return text;

  let end = 0;
  for (const m of text.matchAll(/[.!?]["”')]?(?=\s+["“(]?[A-Z0-9])/g)) {
    const stop = m.index + m[0].length;
    if (stop > SNIPPET_MAX) break;
    if (!NOT_A_SENTENCE_END.test(text.slice(0, m.index + 1))) end = stop;
  }
  if (end >= SNIPPET_MIN) return text.slice(0, end);

  // One character is kept for the ellipsis. Punctuation and operators left
  // dangling by the cut go with it.
  const room = text.slice(0, SNIPPET_MAX - 1);
  const space = room.lastIndexOf(" ");
  const words = (space > 0 ? room.slice(0, space) : room).replace(/[\s,;:(=+×≈·\/–—−-]+$/, "");
  return /[.!?]$/.test(words) ? words : `${words}…`;
}

/** The latest of some YYYY-MM-DD dates. */
export function latestDate(dates: string[]): string {
  return dates.reduce((a, b) => (a > b ? a : b));
}

/** Absolute URL helper — canonical + Open Graph tags must never be relative. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE.url).toString();
}
