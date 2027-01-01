/**
 * Content integrity gate. Runs in CI and before every deploy: a duplicate slug
 * would silently make one question unreachable, and an unknown category would
 * fail deep inside the card renderer with a much less obvious message.
 *
 * Plain JavaScript on purpose — it must run on whatever Node the build host
 * provides, without type-stripping flags.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { OUT_DIR, renderQuestionFiles, slugify } from "./questions-markdown.mjs";
import { QUIZ_DIR, renderQuizFiles, withReadmeQuiz } from "./quizzes-markdown.mjs";
import { LISTING_DATES, renderListingDates } from "./listing-dates.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(
  readFileSync(join(here, "..", "content", "questions.json"), "utf8"),
);

const VALID_CATEGORIES = new Set(["ml", "dl", "genai", "mlops", "stats", "history"]);

const errors = [];
const seenIds = new Map();
const seenSlugs = new Map();
const seenTitles = new Map();

raw.forEach((q, i) => {
  const at = `questions[${i}]`;
  for (const field of ["id", "category", "question", "answer"]) {
    if (typeof q[field] !== "string" || !q[field].trim()) {
      errors.push(`${at}: missing or empty "${field}"`);
    }
  }

  if (
    q.explanation !== undefined &&
    (!Array.isArray(q.explanation) ||
      q.explanation.length === 0 ||
      q.explanation.some((para) => typeof para !== "string" || !para.trim()))
  ) {
    errors.push(`${at}: "explanation" must be a non-empty list of non-empty paragraphs`);
  }

  // Sources sit under the longer answer, so a card without one has nowhere to
  // show them. A link that isn't https, or the same link twice, is a mistake.
  if (q.sources !== undefined) {
    if (!Array.isArray(q.sources) || q.sources.length === 0 || q.sources.length > 4) {
      errors.push(`${at}: "sources" must be a list of one to four sources`);
    } else if (q.explanation === undefined) {
      errors.push(`${at}: "sources" needs an "explanation" to sit under`);
    } else {
      const urls = new Set();
      q.sources.forEach((s, j) => {
        const label = typeof s?.label === "string" ? s.label.trim() : "";
        if (!label || label !== s.label || label.length > 60 || /[;.]$/.test(label)) {
          errors.push(`${at}: sources[${j}] needs a "label" of at most 60 characters with no closing punctuation`);
        }
        if (typeof s?.url !== "string" || !/^https:\/\/[^\s"<>]+$/.test(s.url)) {
          errors.push(`${at}: sources[${j}] needs an https "url"`);
        } else if (urls.has(s.url)) {
          errors.push(`${at}: sources[${j}] repeats ${s.url}`);
        }
        urls.add(s?.url);
        if (Object.keys(s ?? {}).some((k) => k !== "label" && k !== "url")) {
          errors.push(`${at}: sources[${j}] takes only "label" and "url"`);
        }
      });
    }
  }

  if (q.noindex !== undefined && q.noindex !== true) {
    errors.push(`${at}: "noindex" must be true or left out`);
  }

  if (
    q.updated !== undefined &&
    (typeof q.updated !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(q.updated) ||
      Number.isNaN(Date.parse(q.updated)) ||
      q.updated > new Date().toISOString().slice(0, 10))
  ) {
    errors.push(`${at}: "updated" must be a YYYY-MM-DD date that isn't in the future`);
  }

  // A search title is a question people would type, and two pages sharing a
  // <title> compete with each other for the same searches.
  if (q.title !== undefined) {
    if (typeof q.title !== "string" || !q.title.trim().endsWith("?")) {
      errors.push(`${at}: "title" must be a question ending in "?"`);
    } else if (q.title.length > 75) {
      errors.push(`${at}: "title" is ${q.title.length} characters; keep it to 75 so it fits a search result`);
    }
  }
  const shown = typeof q.title === "string" ? q.title : q.question;
  const title = typeof shown === "string" ? shown.trim().toLowerCase() : "";
  if (title) {
    if (seenTitles.has(title)) {
      errors.push(`${at}: page title "${title}" is also used at index ${seenTitles.get(title)}`);
    }
    seenTitles.set(title, i);
  }

  if (q.category && !VALID_CATEGORIES.has(q.category)) {
    errors.push(`${at}: unknown category "${q.category}"`);
  }
  if (q.id) {
    if (seenIds.has(q.id)) {
      errors.push(`${at}: duplicate id "${q.id}" (also at index ${seenIds.get(q.id)})`);
    }
    seenIds.set(q.id, i);
  }
  if (q.question) {
    // The stored slug is what routing uses; fall back to deriving one.
    const slug = typeof q.slug === "string" && q.slug ? q.slug : slugify(q.question);
    if (!slug) errors.push(`${at}: question produces an empty slug`);
    if (seenSlugs.has(slug)) {
      errors.push(
        `${at}: duplicate slug "${slug}" (also at index ${seenSlugs.get(slug)}) — reword one, or give it an explicit unique "slug"`,
      );
    }
    seenSlugs.set(slug, i);
  }
});

/**
 * Each category hub recommends a handful of cards by id in `lib/questions.ts`.
 * A typo there, or an id that a later edit removed, drops a starter from the
 * hub without anything failing — the same class of silent break the slug check
 * exists for. The ids are read out of the source text rather than imported,
 * because this script deliberately runs without type stripping.
 */
const categorySource = readFileSync(join(here, "..", "lib", "questions.ts"), "utf8");
const starterLists = [...categorySource.matchAll(/starters:\s*\[([^\]]*)\]/g)];

if (starterLists.length !== VALID_CATEGORIES.size) {
  errors.push(
    `lib/questions.ts: found ${starterLists.length} "starters" lists for ${VALID_CATEGORIES.size} categories`,
  );
}
for (const [, list] of starterLists) {
  const ids = [...list.matchAll(/"([^"]+)"/g)].map(([, id]) => id);
  if (ids.length === 0) errors.push(`lib/questions.ts: empty "starters" list`);
  for (const id of ids) {
    if (!seenIds.has(id)) {
      errors.push(`lib/questions.ts: starter "${id}" is not a question id`);
    } else if (raw[seenIds.get(id)].noindex) {
      errors.push(`lib/questions.ts: starter "${id}" is hidden from search ("noindex")`);
    }
  }
}

/**
 * Each hub shows its cards grouped by the topics in content/topics.json. A card
 * left out of every topic would vanish from its hub and the GitHub copy, and a
 * card listed twice would show up twice.
 */
const topics = JSON.parse(readFileSync(join(here, "..", "content", "topics.json"), "utf8"));
const topicOf = new Map();
for (const key of VALID_CATEGORIES) {
  if (!Array.isArray(topics[key]) || topics[key].length === 0) {
    errors.push(`content/topics.json: no topics for category "${key}"`);
  }
}
for (const [key, list] of Object.entries(topics)) {
  if (!VALID_CATEGORIES.has(key)) errors.push(`content/topics.json: unknown category "${key}"`);
  if (!Array.isArray(list)) continue;
  const names = new Set();
  list.forEach((t, i) => {
    const at = `content/topics.json: ${key}[${i}]`;
    if (typeof t.name !== "string" || !t.name.trim()) errors.push(`${at}: missing "name"`);
    else if (names.has(slugify(t.name))) errors.push(`${at}: "${t.name}" gives the same anchor as another topic`);
    else names.add(slugify(t.name));
    if (typeof t.lead !== "string" || !t.lead.trim()) errors.push(`${at}: missing "lead"`);
    if (!Array.isArray(t.ids) || t.ids.length === 0) {
      errors.push(`${at}: needs a non-empty "ids" list`);
      return;
    }
    for (const id of t.ids) {
      const card = raw[seenIds.get(id)];
      if (!card) errors.push(`${at}: "${id}" is not a question id`);
      else if (card.category !== key) errors.push(`${at}: "${id}" is a ${card.category} card`);
      if (topicOf.has(id)) errors.push(`${at}: "${id}" is also in ${topicOf.get(id)}`);
      topicOf.set(id, `${key}[${i}]`);
    }
  });
}
for (const q of raw) {
  if (q.id && !topicOf.has(q.id)) {
    errors.push(`content/topics.json: "${q.id}" is in no topic; add it to one under "${q.category}"`);
  }
}

/**
 * content/links.json names the phrases that link to each card from the longer
 * answers. An id that no longer exists would silently stop linking, and the
 * same phrase listed for two cards would link to whichever came first. A card
 * hidden from search ("noindex") is not a link target: links should lead to
 * pages Google can index.
 */
const linkTerms = JSON.parse(readFileSync(join(here, "..", "content", "links.json"), "utf8"));
const linkedBy = new Map();
for (const [id, names] of Object.entries(linkTerms)) {
  if (!seenIds.has(id)) errors.push(`content/links.json: "${id}" is not a question id`);
  else if (raw[seenIds.get(id)].noindex) {
    errors.push(`content/links.json: "${id}" is hidden from search ("noindex"), so pages should not link to it`);
  }
  if (!Array.isArray(names) || names.length === 0) {
    errors.push(`content/links.json: "${id}" needs a non-empty list of phrases`);
    continue;
  }
  for (const name of names) {
    if (typeof name !== "string" || !name.trim()) {
      errors.push(`content/links.json: "${id}" has an empty phrase`);
      continue;
    }
    // All-lowercase phrases match any casing, so they collide with any casing.
    const key = name === name.toLowerCase() ? name : `=${name}`;
    const clash = linkedBy.get(key) ?? linkedBy.get(name.toLowerCase());
    if (clash) errors.push(`content/links.json: "${name}" is listed for both "${clash}" and "${id}"`);
    else linkedBy.set(key, id);
  }
}

/**
 * content/choices.json gives a card the options that turn it into a
 * multiple-choice question: the right one and up to three wrong ones. A quiz
 * is played as multiple choice only when every card in it has options, so a
 * broken entry would show a question with no right answer to pick.
 */
const MAX_OPTION = 80;
const choices = JSON.parse(readFileSync(join(here, "..", "content", "choices.json"), "utf8"));
for (const [id, entry] of Object.entries(choices)) {
  const at = `content/choices.json: "${id}"`;
  if (!seenIds.has(id)) errors.push(`${at} is not a question id`);
  const options = [entry?.right, ...(Array.isArray(entry?.wrong) ? entry.wrong : [])];
  if (!Array.isArray(entry?.wrong) || entry.wrong.length < 1 || entry.wrong.length > 3) {
    errors.push(`${at} needs one to three "wrong" options`);
  }
  if (options.some((o) => typeof o !== "string" || !o.trim())) {
    errors.push(`${at} has a missing or empty option`);
    continue;
  }
  if (new Set(options.map((o) => o.trim().toLowerCase())).size !== options.length) {
    errors.push(`${at} lists the same option twice`);
  }
  for (const o of options) {
    if (o.length > MAX_OPTION) errors.push(`${at}: "${o}" is ${o.length} characters; keep options to ${MAX_OPTION}`);
  }
}

/**
 * A redirect from a merged card must land on a live card, and must not shadow
 * one: Next applies redirects before routing, so a "from" that is still a live
 * slug would make that card unreachable.
 */
const redirects = JSON.parse(
  readFileSync(join(here, "..", "content", "redirects.json"), "utf8"),
);
const seenFrom = new Set();
redirects.forEach(({ from, to }, i) => {
  const at = `redirects[${i}]`;
  if (typeof from !== "string" || typeof to !== "string" || !from || !to) {
    errors.push(`${at}: needs non-empty "from" and "to" slugs`);
    return;
  }
  if (seenSlugs.has(from)) errors.push(`${at}: "${from}" is still a live card's slug`);
  if (!seenSlugs.has(to)) errors.push(`${at}: target "${to}" is not a card slug`);
  if (seenFrom.has(from)) errors.push(`${at}: "${from}" is redirected twice`);
  seenFrom.add(from);
});

/**
 * interview-questions/ and quizzes/ are generated from the deck. A stale copy
 * would show GitHub readers answers the site has since corrected.
 */
const readme = readFileSync(join(here, "..", "README.md"), "utf8");
let markdownFiles = 0;
for (const [dir, render] of [
  [OUT_DIR, renderQuestionFiles],
  [QUIZ_DIR, renderQuizFiles],
]) {
  const markdown = render();
  markdownFiles += markdown.size;
  const onDisk = existsSync(join(here, "..", dir)) ? readdirSync(join(here, "..", dir)) : [];
  const stale = [...markdown].filter(([path, content]) => {
    const file = join(here, "..", path);
    return !existsSync(file) || readFileSync(file, "utf8") !== content;
  });
  const extra = onDisk.filter((name) => !markdown.has(`${dir}/${name}`));
  if (stale.length > 0 || extra.length > 0) {
    errors.push(
      `${dir}/ is out of date (${[...stale.map(([p]) => p), ...extra].join(", ")}): run npm run export:questions`,
    );
  }
  // GitHub's robots.txt disallows folder pages (/tree/) for Google and the AI
  // crawlers, so they find these files only through a link to each one from
  // the repo's front page.
  for (const path of markdown.keys()) {
    if (!readme.includes(`](${path})`)) errors.push(`README.md has no link to ${path}`);
  }
}

// The README prints the homepage's quiz; a stale copy would show an answer the site has since corrected.
const freshReadme = withReadmeQuiz(readme);
if (freshReadme === null) errors.push("README.md has lost the quiz:start and quiz:end markers its quiz section sits between");
else if (freshReadme !== readme) errors.push("README.md's quiz section is out of date: run npm run export:questions");

/**
 * content/listing-dates.json dates the pages that list cards. A card whose
 * question, short answer or options changed without a new date there would
 * leave those pages claiming they had not.
 */
const listing = renderListingDates();
const listingFile = join(here, "..", LISTING_DATES);
const listingOnDisk = existsSync(listingFile) ? readFileSync(listingFile, "utf8") : "";
if (listing.redated.length > 0) {
  const ids = listing.redated;
  errors.push(
    `${LISTING_DATES} is out of date (${ids.slice(0, 8).join(", ")}${ids.length > 8 ? ` and ${ids.length - 8} more` : ""}): run npm run export:questions`,
  );
} else if (listing.content !== listingOnDisk) {
  errors.push(`${LISTING_DATES} lists a card that is gone or is not laid out as written: run npm run export:questions`);
} else {
  const today = new Date().toISOString().slice(0, 10);
  for (const [id, { date }] of Object.entries(JSON.parse(listingOnDisk))) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || date > today) {
      errors.push(`${LISTING_DATES}: "${id}" needs a YYYY-MM-DD date that isn't in the future`);
    }
  }
}

if (errors.length > 0) {
  console.error(`content check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `content OK — ${raw.length} questions, ${seenSlugs.size} unique slugs, ${starterLists.length} starter lists, ${topicOf.size} cards in topics, ${linkedBy.size} link phrases, ${Object.keys(choices).length} cards with choices, ${redirects.length} redirects, ${markdownFiles} Markdown files`,
);
