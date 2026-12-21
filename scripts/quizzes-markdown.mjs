/**
 * Renders the quizzes as Markdown files under quizzes/, one per quiz plus an
 * index: every question with its options and the answer folded under it.
 *
 * Most quiz pages on the site print one round of ten, and search engines
 * index this repo's pages when they skip the site's, so the repo carries each
 * quiz in full, linking back to the quiz and to every question's page.
 *
 * The repo's front page is the one page of it every crawler reads, so the
 * README carries a quiz too: the ten questions the site's homepage prints,
 * written between two markers (withReadmeQuiz).
 *
 * Shared by scripts/export-questions.mjs, which writes the files, and
 * scripts/check-content.mjs, which fails the build when they are stale.
 * Plain JavaScript for the same reason as check-content.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  OUT_DIR,
  QUIZ_DIR,
  SITE,
  anchor,
  listOf,
  md,
  quizFile,
  readCategories,
  readHomeQuizIds,
  readQuizzes,
  repoRoot,
  slugify,
} from "./questions-markdown.mjs";

export { QUIZ_DIR };

const NOTICE =
  "<!-- Generated from content/questions.json and content/choices.json by `npm run export:questions`. Edit the JSON, not this file. -->";

const LETTERS = ["A", "B", "C", "D"];

/** The option order of getChoices in lib/quiz.ts, so A is the same option here and on the site. */
function seededRandom(text) {
  let seed = [...text].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(items, rand) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function optionsFor(id, choices) {
  const entry = choices[id];
  if (!entry) return null;
  const all = [entry.right, ...entry.wrong];
  const options = all.includes("True") && all.includes("False") ? ["True", "False"] : shuffled(all, seededRandom(id));
  return { options, correct: options.indexOf(entry.right) };
}

/**
 * A quiz's questions grouped by topic section, in the order the site prints
 * them: every section of its categories, or only the ones the quiz names.
 */
function quizSections(slug, quiz, categories, topics, byId) {
  const all = quiz.categories.flatMap((key) =>
    (topics[key] ?? []).map((t) => ({
      category: categories.find((c) => c.key === key)?.name ?? key,
      name: t.name,
      slug: slugify(t.name),
      cards: (t.ids ?? []).map((id) => byId.get(id)).filter((q) => q?.category === key),
    })),
  );
  if (!quiz.topics) return all;
  return quiz.topics.map((name) => {
    const section = all.find((s) => s.slug === name);
    if (!section) throw new Error(`quizzes-markdown: quiz "${slug}" names a topic "${name}" that content/topics.json lacks`);
    return section;
  });
}

/** "69 multiple-choice questions": the wording of quizSize in lib/quiz.ts. */
const sizeOf = (cards, choices) =>
  `${cards.length} ${cards.every((q) => choices[q.id]) ? "multiple-choice questions" : "questions"}`;

/**
 * What a printed answer says after "B. <the right option>", so that nothing is
 * said twice: an answer that opens with the option, or with its verdict
 * ("Yes." after "Yes: …"), carries on from there. Mirrors answerAfterOption in
 * lib/quiz.ts.
 */
function answerAfterOption(answer, option) {
  const opensWith = (text) => answer.slice(0, text.length).toLowerCase() === text.toLowerCase();
  // "2" must not match an answer that opens "23 people…".
  const rest = answer.slice(option.length);
  if (opensWith(option) && !/^[\p{L}\p{N}]/u.test(rest)) return rest || ".";
  // "Yes: Richard Price presented it…" answered by "Yes. Bayes died in 1761…".
  const verdict = option.split(": ")[0];
  const afterVerdict = answer.slice(verdict.length);
  if (verdict !== option && opensWith(verdict) && /^(\.( |$)|$)/.test(afterVerdict)) return afterVerdict || ".";
  return `. ${answer}`;
}

/** One question: a heading in a quiz file, a bold line in the README, which keeps its outline short. */
function renderQuestion(q, n, choices, heading = true) {
  const title = `${n}. ${md(q.question)}`;
  const lines = ["", heading ? `### ${title}` : `**${title}**`, ""];
  const longer = `[Longer answer →](${SITE}/questions/${q.slug})`;
  const picked = optionsFor(q.id, choices);
  if (picked) {
    lines.push(...picked.options.map((option, i) => `- ${LETTERS[i]}. ${md(option)}`), "");
  }
  let answer = md(q.answer);
  if (picked) {
    const right = picked.options[picked.correct];
    answer = `**${LETTERS[picked.correct]}. ${md(right)}**${md(answerAfterOption(q.answer, right))}`;
  }
  lines.push("<details>", "<summary>Answer</summary>", "", `${answer} ${longer}`, "", "</details>");
  return lines;
}

function renderQuiz(slug, quiz, sections, choices, categories) {
  const cards = sections.flatMap((s) => s.cards);
  // Where the same cards are written out without options: the quiz's category
  // files, or only its sections of one when it is a quiz on a few topics.
  const fileOf = (name) => `../${OUT_DIR}/${categories.find((c) => c.name === name).file}`;
  const plain = quiz.topics
    ? sections.map((s) => `[${s.name}](${fileOf(s.category)}#${anchor(s.name)})`)
    : [...new Set(sections.map((s) => s.category))].map((name) => `[${name} questions](${fileOf(name)})`);
  const lines = [
    `# ${quiz.titleName ?? quiz.name}: ${sizeOf(cards, choices)} with answers`,
    "",
    NOTICE,
    "",
    `All ${sizeOf(cards, choices)} of the ${quiz.name} from [Data Science Trivia](${SITE}), each with the answer explained. ${quiz.blurb}`,
    "",
    `[Take the quiz on the site](${SITE}/quiz/${slug}) to be scored: ten questions a round, free, no sign-up.`,
    "",
    `[All quizzes](README.md). The same questions with short answers and no options: ${listOf(plain)}.`,
  ];

  // A quiz on one section needs no contents list and no heading over its questions.
  const grouped = sections.length > 1;
  if (grouped) {
    const anchors = sections.map((s) => anchor(s.name));
    const twice = anchors.find((a, i) => anchors.indexOf(a) !== i);
    if (twice) throw new Error(`quizzes-markdown: quiz "${slug}" has two sections that would share the anchor #${twice}`);
    lines.push("", "## Topics");
    const mixed = quiz.categories.length > 1;
    sections.forEach((s, i) => {
      if (mixed && s.category !== sections[i - 1]?.category) lines.push("", `**${s.category}**`, "");
      else if (i === 0) lines.push("");
      lines.push(`- [${s.name}](#${anchor(s.name)}) (${s.cards.length})`);
    });
  }

  let n = 0;
  for (const s of sections) {
    if (grouped) lines.push("", `## ${s.name}`);
    for (const q of s.cards) lines.push(...renderQuestion(q, ++n, choices));
  }

  lines.push(
    "",
    "---",
    "",
    "Spotted a mistake? Open an issue or a pull request against [content/questions.json](../content/questions.json) for a question or its answer, or [content/choices.json](../content/choices.json) for the options.",
    "",
  );
  return lines.join("\n");
}

function renderIndex(quizzes, total, multipleChoice) {
  const lines = [
    "# Data science and AI quizzes with answers",
    "",
    NOTICE,
    "",
    `${total} ${multipleChoice ? "multiple-choice questions" : "questions"} in ${quizzes.length} quizzes, from [Data Science Trivia](${SITE}). Each file prints a whole quiz: every question, its options and the answer explained.`,
    "",
    `[Take them on the site](${SITE}/quiz) to be scored: ten questions a round, free, no sign-up.`,
    "",
    "| Quiz | Questions | Covers |",
    "|---|---|---|",
    ...quizzes.map((z) => `| [${z.quiz.name}](${quizFile(z.slug)}) | ${z.cards.length} | ${md(z.quiz.blurb)} |`),
    "",
    "A question can be in more than one quiz: the Data Science Quiz draws on the machine learning and statistics questions, and the AI Quiz on the deep learning, generative AI and AI trivia ones.",
    "",
    "---",
    "",
    "These files are generated from [content/questions.json](../content/questions.json) and [content/choices.json](../content/choices.json) with `npm run export:questions`; corrections go there.",
    "",
  ];
  return lines.join("\n");
}

/** The deck, the options and every quiz with its questions. */
function load() {
  const read = (name) => JSON.parse(readFileSync(join(repoRoot, "content", name), "utf8"));
  const cards = read("questions.json");
  const choices = read("choices.json");
  const topics = read("topics.json");
  const categories = readCategories();
  const byId = new Map(cards.map((q) => [q.id, q]));

  const quizzes = Object.entries(readQuizzes()).map(([slug, quiz]) => {
    const sections = quizSections(slug, quiz, categories, topics, byId);
    return { slug, quiz, sections, cards: sections.flatMap((s) => s.cards) };
  });
  const total = new Set(quizzes.flatMap((z) => z.cards.map((q) => q.id))).size;
  const multipleChoice = quizzes.every((z) => z.cards.every((q) => choices[q.id]));
  return { byId, choices, categories, quizzes, total, multipleChoice };
}

/** Every file under quizzes/, keyed by path relative to the repo root. */
export function renderQuizFiles() {
  const { choices, categories, quizzes, total, multipleChoice } = load();
  const files = new Map();
  files.set(`${QUIZ_DIR}/README.md`, renderIndex(quizzes, total, multipleChoice));
  for (const z of quizzes) {
    files.set(`${QUIZ_DIR}/${quizFile(z.slug)}`, renderQuiz(z.slug, z.quiz, z.sections, choices, categories));
  }
  return files;
}

const README_QUIZ_START =
  "<!-- quiz:start: written by `npm run export:questions` from content/ and the homepage quiz in lib/quiz.ts. Edit those, not this section. -->";
const README_QUIZ_END = "<!-- quiz:end -->";

/** The README's quiz: the questions the homepage prints, in the same order with the same options. */
function renderReadmeQuiz() {
  const { byId, choices, quizzes, total, multipleChoice } = load();
  const kind = multipleChoice ? "multiple-choice questions" : "questions";
  const ids = readHomeQuizIds();
  const lines = [
    `## 🧠 Data science quiz: ${ids.length} quick questions`,
    "",
    "Multiple choice, from across the deck. Pick an option, then open the answer.",
  ];
  ids.forEach((id, i) => {
    const q = byId.get(id);
    if (!q || !choices[id]) {
      throw new Error(`quizzes-markdown: the homepage quiz lists "${id}", which needs a card with options`);
    }
    lines.push(...renderQuestion(q, i + 1, choices, false));
  });
  lines.push(
    "",
    `Those were ${ids.length} of the ${total} ${kind} in the ${quizzes.length} quizzes. [Play a scored round on the site](${SITE}/quiz), or read [every quiz with its answers](${QUIZ_DIR}/README.md).`,
  );
  return lines.join("\n");
}

/**
 * README.md with its quiz section brought up to date. Returns null when the
 * two markers the section sits between are missing.
 */
export function withReadmeQuiz(readme) {
  const start = readme.indexOf(README_QUIZ_START);
  const end = readme.indexOf(README_QUIZ_END);
  if (start < 0 || end < start) return null;
  return `${readme.slice(0, start)}${README_QUIZ_START}\n\n${renderReadmeQuiz()}\n\n${readme.slice(end)}`;
}
