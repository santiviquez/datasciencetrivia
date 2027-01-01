import raw from "../content/questions.json";
import topicList from "../content/topics.json";
import linkTerms from "../content/links.json";
import listingDates from "../content/listing-dates.json";
import { createLinker, type Segment } from "./links";
import { buildRelatedIndex, type RelatedIndex } from "./related";
import { CONTENT_UPDATED, latestDate } from "./site";

/**
 * `blurb` is the one-line summary used in metadata and on the deck. `intro`
 * names the topic clusters a hub's list actually covers, for someone who
 * landed on it from a search and needs to know whether their question is in
 * here. `starters` are the cards to read first: the canonical questions of the
 * category, each one a doorway into a different cluster. `check:content`
 * fails the build if a starter id is not in the deck.
 */
export const CATEGORIES = {
  ml: {
    slug: "machine-learning",
    name: "Machine Learning",
    color: "#72D0EA",
    pattern: "/ml_pattern.svg",
    blurb:
      "Models, metrics and the tradeoffs that decide whether a model survives contact with real data.",
    intro:
      "The cards below cluster into the themes machine learning interviews keep circling back to: the bias-variance tradeoff and the regularization that moves it, picking metrics when the classes are imbalanced and reading them right, from sensitivity and specificity to calibration, log loss and ranking scores like NDCG, cross-validation and the leakage that quietly inflates it, ensembles from bagging to boosting, and the encoding choices that decide what a model ever gets to see.",
    starters: ["ml-59", "ml-63", "ml-16", "ml-55", "ml-17"],
  },
  dl: {
    slug: "deep-learning",
    name: "Deep Learning",
    color: "#EFAAAD",
    pattern: "/dl_pattern.svg",
    blurb:
      "Neural networks from backpropagation to attention, and the tricks that make them trainable.",
    intro:
      "These cards group around what you get asked to explain at a whiteboard: activation functions and why a network is a linear model without them, gradient descent and the learning rate that makes or breaks it, dropout and batch normalization, and the architectures that stack the pieces into something useful: CNNs, LSTMs and GRUs, GANs, autoencoders, Transformers and the self-attention inside them. Beyond architecture, there are training ideas such as contrastive learning and knowledge distillation.",
    starters: ["dl-169", "dl-171", "dl-159", "dl-150", "dl-172"],
  },
  genai: {
    slug: "generative-ai",
    name: "Generative AI",
    color: "#F2C86B",
    pattern: "/genai_pattern.svg",
    blurb:
      "Large language models in practice: prompting, retrieval, evaluation and the tradeoffs behind shipping them.",
    intro:
      "Five clusters run through these cards: the decoding knobs of temperature, top-p and top-k; retrieval, from chunk size through hybrid search to evaluating the pipeline; prompting and post-training, from few-shot and chain of thought to LoRA, RLHF and DPO; evaluation with LLM judges and overlap metrics like BLEU; and the efficiency details that set latency and cost, like tokenization, the KV cache, grouped-query attention, FlashAttention, speculative decoding and mixture of experts.",
    starters: ["genai-2", "genai-1", "genai-12", "genai-5", "genai-16"],
  },
  mlops: {
    slug: "mlops",
    name: "MLOps",
    color: "#B4D879",
    pattern: "/mlops_pattern.svg",
    blurb:
      "What happens after a model ships: drift, monitoring, deployment and the system design questions around them.",
    intro:
      "These cards follow a model into production, where ML engineer and system design interviews spend their time: the ways inputs and targets drift and how to measure it, monitoring while the labels are still on their way, training-serving skew, releasing safely with shadow and canary deployments, batch versus online inference and feature stores, recommender staples like cold start and two-tower retrieval, and deciding when to retrain.",
    starters: ["mlops-1", "mlops-2", "mlops-4", "mlops-6", "mlops-14"],
  },
  stats: {
    slug: "statistics",
    name: "Statistics",
    color: "#92DCCF",
    pattern: "/stats_pattern.svg",
    blurb:
      "Inference, uncertainty and the ideas that people most often get subtly wrong in interviews.",
    intro:
      "These cards cluster around inference and error: p-values, confidence intervals, power and the two ways a test can be wrong; the tests themselves, from the t-test and chi-square to ANOVA and rank-based tests, and what running many of them does; probability from conditional probability to Bayes' theorem; correlation and what fakes it, from confounders to Simpson's paradox, and the causal methods for when you can't run an experiment; regression diagnostics from residuals to multicollinearity; and the measures that compare two distributions, from KL divergence to the Kolmogorov-Smirnov test.",
    starters: ["stats-201", "stats-202", "stats-74", "stats-88", "stats-206"],
  },
  history: {
    slug: "history",
    name: "History",
    color: "#BB92D4",
    pattern: "/hist_pattern.svg",
    blurb:
      "The people, papers and moments that built the field, from the perceptron to the Transformer.",
    intro:
      "The cards run from least squares and Bayes through the perceptron, backpropagation and MNIST to AlexNet, AlphaGo and the Transformer: the papers, datasets and people whose names turn up in interview small talk, and in the citations behind everything else in the deck.",
    starters: ["history-115", "history-126", "history-122", "history-124", "history-123"],
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
export type Category = (typeof CATEGORIES)[CategoryKey];

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[];

export interface Source {
  label: string;
  url: string;
}

export interface Question {
  id: string;
  category: CategoryKey;
  question: string;
  /**
   * Optional search-facing title for a card whose text is a statement or a
   * fill-in prompt rather than something people type into a search box, e.g.
   * "Is the F1 score the harmonic mean of precision, recall and accuracy?".
   * Used for the page's <title>, its structured data and links to it; the card
   * itself keeps showing `question`.
   */
  title?: string;
  answer: string;
  /**
   * Optional longer answer, one string per paragraph, shown under the card on
   * the question's own page. The card answer stays card-sized; this is where a
   * page gets the depth a search result or an assistant needs to quote it.
   */
  explanation?: string[];
  /**
   * The studies, papers and library documentation the longer answer names,
   * linked under it so a reader can check a claim at its origin. `label` is a
   * short citation ("Tibshirani (1996)", "scikit-learn: OneHotEncoder"), and
   * `url` the DOI link, the arXiv abstract or the official documentation
   * page. Only for sources the answer actually relies on, each one checked
   * against its publisher's record before it is added. `npm run
   * check:sources` reports links that have since died.
   */
  sources?: Source[];
  /**
   * Keeps the card's page out of search results and the sitemap while the
   * card stays in the deck, the quizzes and the hubs. For cards that work as
   * a quiz prompt but can't stand alone as an answer to a search, e.g. "Tanh
   * function squishes values to be between?", so Google judges the site on
   * the pages that can. Every other card still has to clear the bar in
   * `isIndexable`.
   */
  noindex?: true;
  /**
   * Date (YYYY-MM-DD) this card's question, answer, explanation or sources
   * last changed. Feeds its own page's <lastmod> and dateModified, so a
   * crawler can tell which pages are worth refetching. Omit it and the
   * deck-wide CONTENT_UPDATED is used. The pages that list the card go by
   * `listingDate`.
   */
  updated?: string;
  /** Optional X/Twitter handle of whoever suggested the question. */
  proposedBy?: string;
  /**
   * Stored so a URL survives rewording the question. Generated at import time;
   * omit it and one is derived from the question text.
   */
  slug?: string;
}

export interface QuestionWithSlug extends Question {
  slug: string;
}

/**
 * URL slug derived from the question text, so every card gets a keyword-rich,
 * human-readable permalink. `check:content` fails the build on collisions.
 */
export function slugify(text: string): string {
  const base = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['"\u201c\u201d\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (base.length <= 90) return base;
  // Trim to the last whole word inside the limit so URLs stay readable.
  const cut = base.slice(0, 90);
  const lastDash = cut.lastIndexOf("-");
  return (lastDash > 40 ? cut.slice(0, lastDash) : cut).replace(/-+$/, "");
}

const questions: QuestionWithSlug[] = (raw as Question[]).map((q) => ({
  ...q,
  slug: q.slug ?? slugify(q.question),
}));

/**
 * A category or quiz name for the middle of a sentence: ordinary words go
 * lowercase, acronyms such as AI, LLM and MLOps keep their capitals.
 */
export function inSentence(name: string): string {
  return name
    .split(" ")
    .map((word) => (/[A-Z].*[A-Z]/.test(word) ? word : word.toLowerCase()))
    .join(" ");
}

/** The card's page title: its search-facing `title`, or the card text. */
export function pageTitle(q: Question): string {
  return q.title ?? q.question;
}

export function getAllQuestions(): QuestionWithSlug[] {
  return questions;
}

/** The fewest words a card's longer answer needs for its page to be offered to Google. */
export const INDEX_BAR_WORDS = 400;

/**
 * Whether a card's page is offered to Google. A page earns it with a longer
 * answer of at least INDEX_BAR_WORDS words; a shorter one tells Googlebot
 * noindex and stays out of the sitemap, so Google judges the site on the
 * pages that answer a search in full. Unlike a card marked `noindex`, a card
 * under the bar is still linked and recommended like any other.
 */
export function isIndexable(q: Question): boolean {
  if (q.noindex) return false;
  const words = (q.explanation ?? []).join(" ").split(/\s+/).filter(Boolean).length;
  return words >= INDEX_BAR_WORDS;
}

const LISTING_DATES: Record<string, { date: string } | undefined> = listingDates;

/**
 * Date a card last changed as other pages list it: its question, short answer
 * or quiz options. A longer answer or a source link changes the card's own
 * page only, so it moves `updated` and not this. Kept in
 * content/listing-dates.json by `npm run export:questions`; a card the file
 * does not know yet is as new as its page.
 */
export function listingDate(q: Question): string {
  return LISTING_DATES[q.id]?.date ?? q.updated ?? CONTENT_UPDATED;
}

/**
 * Date the deck, or one category of it, last changed as a list: the latest
 * `listingDate` among its cards, and never earlier than CONTENT_UPDATED.
 * Pages that list cards (the homepage, /questions, the hubs) use it for
 * <lastmod>, so the date moves only when what they print does.
 */
export function deckUpdated(key?: CategoryKey): string {
  const cards = key ? getQuestionsByCategory(key) : questions;
  return latestDate([CONTENT_UPDATED, ...cards.map(listingDate)]);
}

export function getQuestionBySlug(slug: string): QuestionWithSlug | undefined {
  return questions.find((q) => q.slug === slug);
}

export function getQuestionsByCategory(key: CategoryKey): QuestionWithSlug[] {
  return questions.filter((q) => q.category === key);
}

export function getCategoryBySlug(slug: string): CategoryKey | undefined {
  return CATEGORY_KEYS.find((k) => CATEGORIES[k].slug === slug);
}

/**
 * Handles credited in `proposedBy`, with how many cards each of them
 * contributed. Busiest first, so the About page can credit them without the
 * list needing to be maintained by hand alongside the deck.
 */
export function getProposers(): { handle: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const q of questions) {
    if (!q.proposedBy) continue;
    counts.set(q.proposedBy, (counts.get(q.proposedBy) ?? 0) + 1);
  }
  return [...counts]
    .map(([handle, count]) => ({ handle, count }))
    .sort((a, b) => b.count - a.count || a.handle.localeCompare(b.handle));
}

/**
 * The cards a hub recommends reading first, in the order they are listed.
 */
export function getCategoryStarters(key: CategoryKey): QuestionWithSlug[] {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return CATEGORIES[key].starters
    .map((id) => byId.get(id))
    .filter((q): q is QuestionWithSlug => q !== undefined);
}

export interface Topic {
  name: string;
  /** Anchor id on the hub, derived from the name. */
  slug: string;
  /** One or two sentences on what the topic's cards cover in an interview. */
  lead: string;
  questions: QuestionWithSlug[];
}

/**
 * A hub's cards grouped into the topics listed for its category in
 * `content/topics.json`, in the order written there. `check:content` fails the
 * build unless every card sits in exactly one topic of its own category.
 */
export function getCategoryTopics(key: CategoryKey): Topic[] {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return (topicList as Record<CategoryKey, { name: string; lead: string; ids: string[] }[]>)[key].map(
    (t) => ({
      name: t.name,
      slug: slugify(t.name),
      lead: t.lead,
      questions: t.ids
        .map((id) => byId.get(id))
        .filter((q): q is QuestionWithSlug => q !== undefined),
    }),
  );
}

// One index per category, built on first use and reused for the rest of the
// build. Every question page asks for its own related list, and the term
// weights only depend on the category the page belongs to.
const relatedIndexes = new Map<CategoryKey, RelatedIndex<QuestionWithSlug>>();

/**
 * Same-category cards ranked by how much of the topic they share, most
 * relevant first. See `lib/related.ts` for the scoring.
 *
 * Cards hidden from search ("noindex") stay in the index, so term weights are
 * the same for every page, but are never recommended: the related slots on a
 * page should lead to pages Google can index.
 */
export function getRelatedQuestions(
  q: QuestionWithSlug,
  limit = 4,
): QuestionWithSlug[] {
  let index = relatedIndexes.get(q.category);
  if (!index) {
    index = buildRelatedIndex(getQuestionsByCategory(q.category));
    relatedIndexes.set(q.category, index);
  }
  return index.related(q, limit, (card) => !card.noindex);
}

const linkParagraphs = createLinker(questions, linkTerms as Record<string, string[]>);

/**
 * A card's longer answer, split into text and links to the cards it mentions.
 * See `lib/links.ts`.
 */
export function getLinkedExplanation(q: QuestionWithSlug): Segment[][] {
  return q.explanation ? linkParagraphs(q.id, q.explanation) : [];
}

export const QUESTION_COUNT = questions.length;
