import { SITE, homeDescription } from "./site";
import { CATEGORIES, CATEGORY_KEYS, QUESTION_COUNT, getAllQuestions, getQuestionsByCategory, pageTitle } from "./questions";
import { ALL_MULTIPLE_CHOICE, QUESTIONS_PER_QUIZ, QUIZZES, QUIZ_CARD_COUNT, QUIZ_SLUGS, quizFacts, quizTitle } from "./quiz";
import { TOOLS } from "./tools";
import { TIMELINE_SPAN } from "./timeline";
import { cardEntries, pageEntries } from "./sitemap";

/** The public WebSub hub the feed names; scripts/websub.mjs reads it from the live feed and pings it. */
export const FEED_HUB = "https://pubsubhubbub.appspot.com/";

export interface FeedEntry {
  url: string;
  title: string;
  summary: string;
  /** YYYY-MM-DD, the page's <lastmod> in the sitemap. */
  updated: string;
}

/** Title and summary for every page the sitemaps list, keyed by path. */
function describePages(): Map<string, { title: string; summary: string }> {
  const pages = new Map<string, { title: string; summary: string }>();
  pages.set("/", {
    title: `${SITE.name}: free data science quiz and ${QUESTION_COUNT} flashcards`,
    summary: homeDescription(QUESTION_COUNT),
  });
  pages.set("/questions", {
    title: `${QUESTION_COUNT} data science interview questions and answers`,
    summary: "Every card in the deck, grouped by topic.",
  });
  pages.set("/ai-history", {
    title: `History of artificial intelligence: a timeline from ${TIMELINE_SPAN.from} to ${TIMELINE_SPAN.to}`,
    summary: "The people, papers and machines that built AI, in order.",
  });
  pages.set("/quiz", {
    title: ALL_MULTIPLE_CHOICE
      ? `Free data science and AI quizzes: ${QUIZ_CARD_COUNT} multiple-choice questions`
      : "Free data science, machine learning and AI quizzes",
    summary: `${QUIZ_SLUGS.length} quizzes, ${QUESTIONS_PER_QUIZ} questions a round, with answers and a score. No sign-up.`,
  });
  for (const s of QUIZ_SLUGS) {
    pages.set(`/quiz/${s}`, { title: quizTitle(s), summary: `${quizFacts(s)} ${QUIZZES[s].blurb}` });
  }
  pages.set("/tools", {
    title: "Free data science and machine learning calculators",
    summary: `${TOOLS.map((t) => t.name).join(", ")}.`,
  });
  for (const t of TOOLS) {
    pages.set(`/tools/${t.slug}`, { title: t.name, summary: t.blurb });
  }
  for (const k of CATEGORY_KEYS) {
    const c = CATEGORIES[k];
    const subject = k === "history" ? "History of AI" : c.name;
    pages.set(`/categories/${c.slug}`, {
      title: `${subject} flashcards: ${getQuestionsByCategory(k).length} questions and answers`,
      summary: c.blurb,
    });
  }
  for (const q of getAllQuestions()) {
    pages.set(`/questions/${q.slug}`, { title: pageTitle(q), summary: q.answer });
  }
  return pages;
}

/**
 * The pages offered to search engines, as feed entries, latest change first.
 * It lists what the sitemaps list and takes its dates from them, so the two
 * cannot disagree. /about is left out: nothing to read there twice.
 */
export function feedEntries(): FeedEntry[] {
  const pages = describePages();
  const entries = [...pageEntries(), ...cardEntries()]
    .map((e) => ({ path: new URL(e.url).pathname, url: e.url, lastModified: e.lastModified }))
    .filter((e) => e.path !== "/about")
    .map((e) => {
      const page = pages.get(e.path);
      // A new kind of page in the sitemap has to be named here before it ships.
      if (!page || !e.lastModified) throw new Error(`lib/feed.ts: no title or date for ${e.path}`);
      return { url: e.url, ...page, updated: new Date(e.lastModified).toISOString().slice(0, 10) };
    });
  // Array.prototype.sort is stable, so pages changed on the same day keep the sitemap's order.
  return entries.sort((a, b) => b.updated.localeCompare(a.updated));
}
