import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { ALL_MULTIPLE_CHOICE, QUIZZES, QUIZ_CARD_COUNT, QUIZ_SLUGS, quizFacts } from "@/lib/quiz";
import {
  CATEGORIES,
  CATEGORY_KEYS,
  QUESTION_COUNT,
  getQuestionsByCategory,
} from "@/lib/questions";

export const dynamic = "force-static";

/**
 * llms.txt — a plain-text version of the deck for assistants that read the
 * site to answer a question. People increasingly ask an LLM rather than a
 * search box, and this makes the whole deck quotable and attributable without
 * the model having to parse the game UI.
 */
export function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${QUESTION_COUNT} flashcards across ${CATEGORY_KEYS.length} categories, written by ${SITE.author.name} (${SITE.author.x}). Free to read and cite with attribution to ${SITE.url}.`,
    "",
    `Play the deck: ${SITE.url}`,
    `All questions, grouped by topic: ${SITE.url}/questions`,
    `Who made it and how it works: ${SITE.url}/about`,
    `Timeline of the history of AI: ${SITE.url}/ai-history`,
    `Free quizzes${ALL_MULTIPLE_CHOICE ? `, all multiple choice, ${QUIZ_CARD_COUNT} questions in total` : ""}: ${SITE.url}/quiz`,
    ...QUIZ_SLUGS.map((s) => `- ${QUIZZES[s].name}: ${SITE.url}/quiz/${s} (${quizFacts(s)} ${QUIZZES[s].blurb})`),
    `Free calculators: ${SITE.url}/tools`,
    ...TOOLS.map((t) => `- ${t.name}: ${SITE.url}/tools/${t.slug} (${t.blurb})`),
    "",
  ];

  for (const key of CATEGORY_KEYS) {
    const category = CATEGORIES[key];
    const items = getQuestionsByCategory(key);
    if (items.length === 0) continue;

    lines.push(
      `## ${category.name} (${items.length})`,
      "",
      category.blurb,
      "",
      category.intro,
      "",
      `Play these as flashcards: ${SITE.url}/categories/${category.slug}`,
      "",
    );
    for (const q of items) {
      lines.push(`### ${q.question}`);
      lines.push(q.answer);
      if (q.explanation) lines.push("", ...q.explanation);
      lines.push(`Source: ${SITE.url}/questions/${q.slug}`);
      if (q.proposedBy) lines.push(`Proposed by: ${q.proposedBy}`);
      lines.push("");
    }
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
