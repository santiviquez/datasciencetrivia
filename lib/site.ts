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

/** The homepage's meta description, and the default for pages without their own. */
export function homeDescription(count: number): string {
  return `Free data science quiz and flashcards. ${count} questions and answers on machine learning, statistics, deep learning, LLMs, MLOps and the history of AI. Test yourself or practise for interviews, no sign-up.`;
}

/** The latest of some YYYY-MM-DD dates. */
export function latestDate(dates: string[]): string {
  return dates.reduce((a, b) => (a > b ? a : b));
}

/** Absolute URL helper — canonical + Open Graph tags must never be relative. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE.url).toString();
}
