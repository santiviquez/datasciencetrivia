import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameScreen from "@/components/GameScreen";
import { SITE, absoluteUrl } from "@/lib/site";
import {
  CATEGORIES,
  CATEGORY_KEYS,
  type CategoryKey,
  getCategoryBySlug,
  getCategoryStarters,
  getCategoryTopics,
  getQuestionsByCategory,
  inSentence,
} from "@/lib/questions";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_KEYS.map((k) => ({ category: CATEGORIES[k].slug }));
}

export const dynamicParams = false;

/**
 * What a category's cards are called in titles and headings. Every deck is
 * interview material except the history one, which is trivia about AI.
 */
function naming(key: CategoryKey): { subject: string; kind: string } {
  return key === "history"
    ? { subject: "History of AI", kind: "trivia" }
    : { subject: CATEGORIES[key].name, kind: "interview" };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const key = getCategoryBySlug(slug);
  if (!key) return {};
  const c = CATEGORIES[key];
  const count = getQuestionsByCategory(key).length;
  const { subject, kind } = naming(key);
  const Kind = kind[0].toUpperCase() + kind.slice(1);

  return {
    // "Flashcards" leads because it is what the page is and what people and
    // AI assistants search for ("machine learning interview flashcards").
    title: { absolute: `${subject} Flashcards: ${count} ${Kind} Questions & Answers` },
    description: `${count} free ${inSentence(c.name)} flashcards with answers. Flip through the deck or read every answer. ${c.blurb}`,
    alternates: { canonical: `/categories/${c.slug}` },
    openGraph: {
      type: "website",
      title: `${subject} flashcards and ${kind} questions — ${SITE.name}`,
      description: c.blurb,
      url: absoluteUrl(`/categories/${c.slug}`),
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: slug } = await params;
  const key = getCategoryBySlug(slug);
  if (!key) notFound();

  const c = CATEGORIES[key];
  const items = getQuestionsByCategory(key);
  const starters = getCategoryStarters(key);
  const topics = getCategoryTopics(key);
  const { subject, kind } = naming(key);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absoluteUrl(`/categories/${c.slug}#faq`),
    name: `${subject} ${kind} questions and answers`,
    mainEntity: topics.flatMap((t) => t.questions).map((q) => ({
      "@type": "Question",
      name: q.question,
      url: absoluteUrl(`/questions/${q.slug}`),
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "All questions", item: absoluteUrl("/questions") },
      { "@type": "ListItem", position: 3, name: c.name, item: absoluteUrl(`/categories/${c.slug}`) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      {/* The category's deck fills the first screen, as on the homepage; the
          same cards as a readable list sit below it. */}
      <GameScreen
        questions={items}
        category={key}
        heading={`${subject} flashcards: ${items.length} ${kind} questions and answers`}
      >
        <div className="mx-auto w-full max-w-3xl px-6 py-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[var(--muted)]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline underline-offset-2 hover:text-[var(--fg)]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/questions" className="underline underline-offset-2 hover:text-[var(--fg)]">All questions</Link></li>
            </ol>
          </nav>

          <span className="mb-4 inline-block h-3 w-16" style={{ backgroundColor: c.color }} aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl">
            {subject} {kind} questions
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[var(--muted)]">{c.blurb}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {items.length} question{items.length === 1 ? "" : "s"} in this category.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            {c.intro}
          </p>

          {starters.length > 0 ? (
            <section aria-labelledby="start-here" className="mt-8 border border-[var(--rule)] p-5 sm:p-6">
              <h3 id="start-here" className="font-[family-name:var(--font-card)] text-sm font-bold uppercase">
                Start with these
              </h3>
              <ol className="mt-4 space-y-2.5">
                {starters.map((q, i) => (
                  <li key={q.id} className="flex gap-3 text-sm leading-snug">
                    <span className="shrink-0 font-[family-name:var(--font-card)] text-xs text-[var(--muted)]" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link href={`/questions/${q.slug}`} className="underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current">
                      {q.question}
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <nav aria-label="Topics" className="mt-10 flex flex-wrap gap-3">
            {topics.map((t) => (
              <a
                key={t.slug}
                href={`#${t.slug}`}
                className="border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
              >
                {t.name} <span className="font-normal">{t.questions.length}</span>
              </a>
            ))}
          </nav>

          {topics.map((t) => (
            <section key={t.slug} id={t.slug} aria-labelledby={`topic-${t.slug}`} className="mt-14 scroll-mt-6">
              <h3
                id={`topic-${t.slug}`}
                className="font-[family-name:var(--font-card)] text-lg font-bold uppercase"
              >
                {t.name}
                <span className="ml-2 text-xs font-normal normal-case text-[var(--muted)]">
                  {t.questions.length} question{t.questions.length === 1 ? "" : "s"}
                </span>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{t.lead}</p>

              <dl className="mt-5 space-y-6">
                {t.questions.map((q) => (
                  <div key={q.id} className="border-l-[3px] pl-4" style={{ borderColor: c.color }}>
                    <dt className="font-medium leading-snug">
                      <Link href={`/questions/${q.slug}`} className="underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current">
                        {q.question}
                      </Link>
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                      {q.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          <div className="mt-12 flex flex-wrap gap-3">
            {CATEGORY_KEYS.filter((k) => k !== key).map((k) => (
              <Link
                key={k}
                href={`/categories/${CATEGORIES[k].slug}`}
                className="border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
              >
                {CATEGORIES[k].name}
              </Link>
            ))}
          </div>

        </div>
      </GameScreen>
    </>
  );
}
