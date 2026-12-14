import Link from "next/link";
import { TOOLS } from "@/lib/tools";
import {
  CATEGORIES,
  CATEGORY_KEYS,
  QUESTION_COUNT,
  getAllQuestions,
  getQuestionsByCategory,
  isIndexable,
  pageTitle,
} from "@/lib/questions";
import { ALL_MULTIPLE_CHOICE, QUIZZES, QUIZ_CARD_COUNT, QUIZ_SLUGS, getHomeQuiz } from "@/lib/quiz";
import ListedQuestion from "./ListedQuestion";

/**
 * Everything under the game: what a visitor or a crawler finds on the
 * homepage besides the deck. It opens with a quiz printed in full, because
 * this is the page search engines show for "data science quiz" and the only
 * one they come back to, then the calculators. It lists only the cards whose
 * answers clear the indexing bar, so its links point at the pages we want
 * judged; the other cards are one click further, on /questions and the
 * category hubs.
 */
export default function BelowFold() {
  const full = getAllQuestions().filter(isIndexable);
  const sample = getHomeQuiz();

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <section aria-labelledby="quiz">
        <h2 id="quiz" className="font-[family-name:var(--font-display)] text-xl">
          Data science quiz
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {sample.length} of {QUIZ_CARD_COUNT} {ALL_MULTIPLE_CHOICE ? "multiple-choice questions" : "questions"}. Play
          a round for a score:
        </p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {QUIZ_SLUGS.map((s) => (
            <li key={s}>
              <Link
                href={`/quiz/${s}`}
                className="inline-block border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
              >
                {QUIZZES[s].name}
              </Link>
            </li>
          ))}
        </ul>
        <ol className="mt-8 max-w-2xl space-y-5">
          {sample.map((q, i) => (
            <ListedQuestion key={q.id} q={q} n={i + 1} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="tools" className="mt-14">
        <h2 id="tools" className="font-[family-name:var(--font-display)] text-xl">
          Free calculators
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {TOOLS.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/tools/${t.slug}`}
                className="inline-block border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="longer-answers" className="mt-14">
        <h2 id="longer-answers" className="font-[family-name:var(--font-display)] text-xl">
          Longer answers
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {full.length} cards explained in full.{" "}
          <Link href="/questions" className="underline underline-offset-2">
            All {QUESTION_COUNT} questions by topic
          </Link>
          .
        </p>
        {CATEGORY_KEYS.map((key) => {
          const cards = full.filter((q) => q.category === key);
          if (cards.length === 0) return null;
          const c = CATEGORIES[key];
          return (
            <div key={key} className="mt-6">
              <h3 className="flex items-center gap-2 font-[family-name:var(--font-card)] text-xs uppercase text-[var(--muted)]">
                <span className="h-2.5 w-2.5 shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                {c.name}
              </h3>
              <ul className="mt-3 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
                {cards.map((q) => (
                  <li key={q.id} className="text-sm leading-snug">
                    <Link
                      href={`/questions/${q.slug}`}
                      className="text-[var(--fg)] underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current"
                    >
                      {pageTitle(q)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section aria-labelledby="categories" className="mt-14">
        <h2 id="categories" className="font-[family-name:var(--font-display)] text-xl">
          Browse by category
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {CATEGORY_KEYS.map((key) => {
            const c = CATEGORIES[key];
            const count = getQuestionsByCategory(key).length;
            return (
              <li key={key}>
                <Link
                  href={`/categories/${c.slug}`}
                  className="flex items-center gap-3 rounded-md border border-[var(--rule)] px-4 py-3 transition hover:border-black/30"
                >
                  <span className="h-3 w-3 shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                  <span className="font-[family-name:var(--font-card)] text-sm uppercase">{c.name}</span>
                  <span className="ml-auto text-xs text-[var(--muted)]">{count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
