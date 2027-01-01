import {
  deckUpdated,
  getAllQuestions,
  getCategoryStarters,
  getCategoryTopics,
  getQuestionsByCategory,
  isIndexable,
  listingDate,
  type CategoryKey,
  type QuestionWithSlug,
  type Topic,
} from "./questions";
import { absoluteUrl, latestDate } from "./site";
import choiceList from "../content/choices.json";

/**
 * Quiz landing pages under /quiz. Each draws a short run of cards from one or
 * more categories. They exist because people search for "machine learning
 * quiz" and "ai quiz", not for flashcards, and the deck is already a quiz.
 */
export const QUESTIONS_PER_QUIZ = 10;

/** Date the quiz pages' own layout or titles last changed. */
export const QUIZ_UPDATED = "2026-12-16";

/** Shortcut hints shown beside a quiz, in place of the deck's. */
export const QUIZ_KEYS: [string, string][] = [
  ["→", "Next card"],
  ["←", "Previous card"],
  ["a", "Show answer"],
  ["g", "Got it"],
  ["m", "Missed it"],
];

/** The same, for a quiz played as multiple choice. */
export const CHOICE_KEYS: [string, string][] = [
  ["a–d", "Pick an answer"],
  ["→", "Next card"],
  ["←", "Previous card"],
];

export interface QuizDef {
  /** Name as people search for it; used in the h1 and <title>. */
  name: string;
  /** The name spelled out for the <title>, where people search both forms. */
  titleName?: string;
  categories: CategoryKey[];
  /**
   * Narrows a one-category quiz to some of that category's topic sections,
   * named by their anchors in content/topics.json and kept in this order.
   */
  topics?: string[];
  /** One-line description for metadata and the /quiz index. */
  blurb: string;
  /** Opening paragraph of the page. */
  intro: string;
  /**
   * Print every question on the page, grouped by topic, not only the opening
   * round: for a quiz people also look up as a list of questions.
   */
  listAll?: boolean;
}

export const QUIZZES = {
  "machine-learning": {
    name: "Machine Learning Quiz",
    categories: ["ml"],
    blurb: "Bias and variance, regularization, metrics, ensembles and encodings.",
    intro:
      "Ten questions on the machine learning fundamentals interviews keep coming back to: the bias-variance tradeoff, regularization, picking a metric, cross-validation, ensembles and feature encoding.",
  },
  "data-science": {
    name: "Data Science Quiz",
    categories: ["ml", "stats"],
    blurb: "Machine learning and statistics, mixed the way interviews mix them.",
    intro:
      "Ten questions drawn from machine learning and statistics together, because a data science interview rarely keeps them apart: hypothesis tests next to metrics, distributions next to models.",
  },
  ai: {
    name: "AI Quiz",
    titleName: "Artificial Intelligence (AI) Quiz",
    categories: ["genai", "dl", "history"],
    blurb: "Large language models, neural networks and the history of AI.",
    intro:
      "Ten questions on artificial intelligence: how large language models are prompted, retrieved and served, how the neural networks under them train, and the people and papers that got the field here.",
  },
  "deep-learning": {
    name: "Deep Learning Quiz",
    categories: ["dl"],
    blurb: "Activations, gradient descent, regularization and architectures.",
    intro:
      "Ten deep learning questions: activation functions, learning rates and optimizers, dropout and batch normalization, and the CNNs, RNNs and Transformers they make up.",
  },
  statistics: {
    name: "Statistics Quiz",
    categories: ["stats"],
    blurb: "Hypothesis tests, distributions, correlation and regression diagnostics.",
    intro:
      "Ten statistics questions on the ideas people most often get subtly wrong: the two kinds of error, p-values, distributions and limit theorems, correlation and confounding, and reading a regression.",
  },
  // Its own quiz because "probability quiz" is searched apart from statistics.
  probability: {
    name: "Probability Quiz",
    categories: ["stats"],
    topics: ["probability-puzzles", "probability-and-distributions"],
    blurb: "Dice, coins, cards and Bayes' theorem: the puzzles interviews ask.",
    intro:
      "Ten probability questions: puzzles on dice, coins and cards, conditional probability and Bayes' theorem, expected values, and the distributions behind them.",
    listAll: true,
  },
  // Likewise: "correlation quiz" is searched by itself.
  correlation: {
    name: "Correlation Quiz",
    categories: ["stats"],
    topics: ["correlation"],
    blurb: "Reading r, Pearson against Spearman, outliers and causation.",
    intro:
      "Ten correlation questions: what the coefficient measures and how to work it out, Pearson against Spearman, what outliers and narrow samples do to it, and why a correlation is not a cause.",
    listAll: true,
  },
  "generative-ai": {
    name: "Generative AI and LLM Quiz",
    categories: ["genai"],
    blurb: "Decoding, retrieval, fine-tuning and serving LLMs.",
    intro:
      "Ten questions on large language models in practice: temperature and top-p, retrieval-augmented generation, when to fine-tune, and what sets latency and cost.",
  },
  // Named for what people type: "ai trivia" and "artificial intelligence
  // trivia" are searched, "ai history quiz" is not.
  "ai-trivia": {
    name: "AI Trivia Quiz",
    categories: ["history"],
    blurb: "Artificial intelligence trivia: the people, papers and machines behind AI.",
    intro:
      "Ten artificial intelligence trivia questions from the history of the field: who invented what, when the famous datasets and libraries arrived, and the matches between people and machines that made headlines.",
    listAll: true,
  },
} as const satisfies Record<string, QuizDef>;

export type QuizSlug = keyof typeof QUIZZES;
export const QUIZ_SLUGS = Object.keys(QUIZZES) as QuizSlug[];

export function isQuizSlug(slug: string): slug is QuizSlug {
  return slug in QUIZZES;
}

/** A quiz's definition with its optional fields, which the literal type hides. */
export function getQuiz(slug: QuizSlug): QuizDef {
  return QUIZZES[slug];
}

/**
 * The topic sections a one-category quiz covers, in the order it prints them:
 * all of the category's sections, or only the ones the quiz names.
 */
export function getQuizTopics(slug: QuizSlug): Topic[] | null {
  const quiz = getQuiz(slug);
  if (quiz.categories.length !== 1) return null;
  const all = getCategoryTopics(quiz.categories[0]);
  if (!quiz.topics) return all;
  return quiz.topics.map((name) => {
    const topic = all.find((t) => t.slug === name);
    // A renamed section would otherwise drop its cards from the quiz in silence.
    if (!topic) throw new Error(`lib/quiz.ts: quiz "${slug}" names a topic "${name}" that content/topics.json lacks`);
    return topic;
  });
}

export function getQuizPool(slug: QuizSlug): QuestionWithSlug[] {
  const quiz = getQuiz(slug);
  if (quiz.topics) return (getQuizTopics(slug) ?? []).flatMap((t) => t.questions);
  return quiz.categories.flatMap((c) => getQuestionsByCategory(c));
}

/** A deterministic random source, so the server and the browser shuffle alike. */
function seededRandom(text: string): () => number {
  let seed = [...text].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return () => {
    // mulberry32
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const CHOICES: Record<string, { right: string; wrong: string[] } | undefined> = choiceList;

export interface Choices {
  options: string[];
  /** Index in `options` of the right one. */
  correct: number;
}

/**
 * A card's options in the order they are shown, from content/choices.json.
 * The order is shuffled once per card, not per visit, so the page and the
 * game agree on which option is A. True comes before False.
 */
export function getChoices(id: string): Choices | undefined {
  const entry = CHOICES[id];
  if (!entry) return undefined;
  const all = [entry.right, ...entry.wrong];
  const options = all.includes("True") && all.includes("False") ? ["True", "False"] : shuffled(all, seededRandom(id));
  return { options, correct: options.indexOf(entry.right) };
}

/**
 * What a printed answer says after "B. <the right option>", so that nothing is
 * said twice. Many cards' answers open with the option itself ("1950, in
 * Turing's paper…") and carry on from there; an answer that opens with the
 * option's verdict ("Yes." after "Yes: Richard Price presented it…") carries
 * on after it; any other answer follows as a sentence of its own.
 * scripts/quizzes-markdown.mjs mirrors this.
 */
export function answerAfterOption(answer: string, option: string): string {
  const opensWith = (text: string) => answer.slice(0, text.length).toLowerCase() === text.toLowerCase();
  // "2" must not match an answer that opens "23 people…".
  const rest = answer.slice(option.length);
  if (opensWith(option) && !/^[\p{L}\p{N}]/u.test(rest)) return rest || ".";
  // "Yes: Richard Price presented it…" answered by "Yes. Bayes died in 1761…".
  const verdict = option.split(": ")[0];
  const afterVerdict = answer.slice(verdict.length);
  if (verdict !== option && opensWith(verdict) && /^(\.( |$)|$)/.test(afterVerdict)) return afterVerdict || ".";
  return `. ${answer}`;
}

/** A card as a page prints it under a game: with its options, when it has them. */
export type ListedCard = QuestionWithSlug & { choices?: Choices };

/**
 * A printed card as schema.org education markup: a flashcard, or a
 * multiple-choice question with its options and the explained answer.
 */
export function questionSchema(q: ListedCard) {
  const question = { "@type": "Question", text: q.question, url: absoluteUrl(`/questions/${q.slug}`) };
  if (!q.choices) {
    return { ...question, eduQuestionType: "Flashcard", acceptedAnswer: { "@type": "Answer", text: q.answer } };
  }
  const { options, correct } = q.choices;
  const answers = options.map((text, i) => ({ "@type": "Answer", position: i, text }));
  return {
    ...question,
    eduQuestionType: "Multiple choice",
    learningResourceType: "Practice problem",
    suggestedAnswer: answers.filter((_, i) => i !== correct),
    acceptedAnswer: { ...answers[correct], answerExplanation: { "@type": "Comment", text: q.answer } },
  };
}

/**
 * The ten questions the homepage prints, in this order. The homepage is the
 * page search engines show for "data science quiz", so it carries a quiz of
 * its own: a mix of the categories, every card with a full-length answer page
 * behind it, and not the round any quiz page opens with, so no two pages
 * print the same list. Picked so the right option's letter varies down the
 * list; each card's option order is fixed by its id.
 */
const HOME_QUIZ_IDS = [
  "ml-14",
  "stats-238",
  "ml-33",
  "dl-144",
  "stats-101",
  "ml-48",
  "genai-1",
  "stats-102",
  "genai-2",
  "ml-61",
];

export function getHomeQuiz(): ListedCard[] {
  const byId = new Map(getAllQuestions().map((q) => [q.id, q]));
  return HOME_QUIZ_IDS.map((id) => {
    const q = byId.get(id);
    const choices = getChoices(id);
    // A removed or shortened card would otherwise leave a gap, or a link to a page kept from Google.
    if (!q || !choices || !isIndexable(q)) {
      throw new Error(`lib/quiz.ts: the homepage quiz lists "${id}", which needs options and a full-length answer`);
    }
    return { ...q, choices };
  });
}

/**
 * A quiz is played as multiple choice once every card in it has options;
 * until then its cards are self-marked, so one round never mixes the two.
 */
export function isMultipleChoice(slug: QuizSlug): boolean {
  return getQuizPool(slug).every((q) => CHOICES[q.id]);
}

/** True once every quiz is multiple choice, so the index can say so. */
export const ALL_MULTIPLE_CHOICE = QUIZ_SLUGS.every((s) => isMultipleChoice(s));

/** Every card some quiz draws from, counted once. */
export const QUIZ_CARD_COUNT = new Set(QUIZ_SLUGS.flatMap((s) => getQuizPool(s).map((q) => q.id))).size;

/**
 * A quiz's page title. Says "free" and gives the size of the pool, not of one
 * round: people ask for a "free machine learning quiz", and what they are
 * sent to is the quiz with the most questions.
 */
export function quizTitle(slug: QuizSlug): string {
  const n = getQuizPool(slug).length;
  const quiz = getQuiz(slug);
  const name = quiz.titleName ?? quiz.name;
  return isMultipleChoice(slug)
    ? `Free ${name}: ${n} Multiple-Choice Questions`
    : `Free ${name}: ${n} Questions with Answers`;
}

/** How a quiz's questions are counted in a sentence: "69 multiple-choice questions". */
export function quizSize(slug: QuizSlug): string {
  return `${getQuizPool(slug).length} ${isMultipleChoice(slug) ? "multiple-choice questions" : "questions"}`;
}

/**
 * When a quiz page last changed: its layout, or the question, short answer or
 * options of a card in its pool. The index at /quiz goes by the whole deck.
 */
export function quizUpdated(slug?: QuizSlug): string {
  const cards = slug ? getQuizPool(slug).map(listingDate) : [deckUpdated()];
  return latestDate([QUIZ_UPDATED, ...cards]);
}

/** One line of facts about a quiz, for its meta description and llms.txt. */
export function quizFacts(slug: QuizSlug): string {
  const answers = isMultipleChoice(slug) ? "each answer explained, with a score" : "with answers and a score";
  return `${quizSize(slug)}, ${QUESTIONS_PER_QUIZ} a round, ${answers}. No sign-up.`;
}

/**
 * The run a page renders before anyone presses "New quiz". It has to be the
 * same on the server and in the browser, so it is shuffled with a seed taken
 * from the quiz slug rather than Math.random.
 *
 * It leads with the categories' starter cards that are in the quiz, so the
 * first round, which most pages also print, covers the fundamentals the quiz
 * is named for; later rounds draw from the rest of the pool.
 */
export function getInitialRun(slug: QuizSlug): QuestionWithSlug[] {
  const rand = seededRandom(slug);
  const pool = getQuizPool(slug);
  const inPool = new Set(pool.map((q) => q.id));
  const starters = shuffled(
    QUIZZES[slug].categories.flatMap((c) => getCategoryStarters(c)).filter((q) => inPool.has(q.id)),
    rand,
  );
  const first = new Set(starters.map((q) => q.id));
  const rest = shuffled(pool.filter((q) => !first.has(q.id)), rand);
  return shuffled([...starters, ...rest].slice(0, QUESTIONS_PER_QUIZ), rand);
}
