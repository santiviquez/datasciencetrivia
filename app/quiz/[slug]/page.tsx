import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameScreen from "@/components/GameScreen";
import ListedQuestion from "@/components/ListedQuestion";
import Quiz, { type QuizCard } from "@/components/Quiz";
import { SITE, absoluteUrl, described } from "@/lib/site";
import { SCHEMA_ID } from "@/lib/schema";
import { CATEGORIES, inSentence, type QuestionWithSlug } from "@/lib/questions";
import {
  CHOICE_KEYS,
  QUESTIONS_PER_QUIZ,
  QUIZ_KEYS,
  QUIZZES,
  QUIZ_SLUGS,
  getChoices,
  getInitialRun,
  getQuiz,
  getQuizPool,
  getQuizTopics,
  isMultipleChoice,
  isQuizSlug,
  questionSchema,
  quizSize,
  quizTitle,
  quizUpdated,
  type ListedCard,
  type QuizSlug,
} from "@/lib/quiz";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return QUIZ_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

function toCard(q: QuestionWithSlug, choice: boolean): QuizCard {
  return {
    id: q.id,
    category: q.category,
    question: q.question,
    answer: q.answer,
    proposedBy: q.proposedBy,
    choices: choice ? getChoices(q.id) : undefined,
  };
}

function quizDescription(slug: QuizSlug): string {
  const quiz = QUIZZES[slug];
  const answers = isMultipleChoice(slug) ? "answers explained" : "with answers";
  return described(`Free ${inSentence(quiz.name)}: ${quizSize(slug)}, ${answers}, no sign-up. ${quiz.blurb}`);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isQuizSlug(slug)) return {};
  const title = quizTitle(slug);
  const description = quizDescription(slug);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/quiz/${slug}` },
    openGraph: { type: "website", title, description, url: absoluteUrl(`/quiz/${slug}`) },
  };
}

export default async function QuizPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!isQuizSlug(slug)) notFound();

  const quiz = getQuiz(slug);
  const pool = getQuizPool(slug);
  const choice = isMultipleChoice(slug);
  const withChoices = (q: QuestionWithSlug): ListedCard => ({ ...q, choices: choice ? getChoices(q.id) : undefined });
  const initial = getInitialRun(slug).map(withChoices);
  const url = absoluteUrl(`/quiz/${slug}`);
  // What a one-category quiz covers, as links into that category's sections
  // (or, where the page lists every question, down to that topic's questions).
  const topics = getQuizTopics(slug);
  // A quiz on a single section has no topics to link to or group by.
  const sections = topics && topics.length > 1 ? topics : null;
  // The questions printed under the game: the opening round, or the whole quiz by topic.
  const groups: { name?: string; slug?: string; questions: ListedCard[] }[] =
    quiz.listAll && topics
      ? topics.map((t) => ({ name: sections ? t.name : undefined, slug: t.slug, questions: t.questions.map(withChoices) }))
      : [{ questions: initial }];
  const listed = groups.flatMap((g) => g.questions);
  const starts = groups.map((_, i) => groups.slice(0, i).reduce((sum, g) => sum + g.questions.length, 0));

  // schema.org's education markup: a Quiz made of the Questions the page prints.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "@id": `${url}#quiz`,
    name: quiz.name,
    description: quizDescription(slug),
    url,
    educationalLevel: "intermediate",
    isAccessibleForFree: true,
    inLanguage: "en",
    dateModified: quizUpdated(slug),
    about: quiz.categories.map((c) => ({ "@type": "Thing", name: CATEGORIES[c].name })),
    author: { "@type": "Person", "@id": SCHEMA_ID.person, name: SITE.author.name },
    isPartOf: { "@type": "WebSite", "@id": SCHEMA_ID.website },
    hasPart: listed.map(questionSchema),
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Quizzes", item: absoluteUrl("/quiz") },
      { "@type": "ListItem", position: 3, name: quiz.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <GameScreen
        heading={`Free ${inSentence(quiz.name)}: ${quizSize(slug)} with answers`}
        keys={choice ? CHOICE_KEYS : QUIZ_KEYS}
        tall={choice}
        game={
          <Quiz
            name={quiz.name}
            url={url}
            initial={initial.map((q) => toCard(q, choice))}
            pool={pool.map((q) => toCard(q, choice))}
          />
        }
      >
        <div className="mx-auto w-full max-w-4xl px-6 py-16">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[var(--muted)]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline underline-offset-2">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/quiz" className="underline underline-offset-2">Quizzes</Link></li>
            </ol>
          </nav>

          <section aria-labelledby="about-quiz" className="max-w-2xl">
            <h2 id="about-quiz" className="font-[family-name:var(--font-display)] text-lg">
              About the {inSentence(quiz.name)}
            </h2>
            <p className="mt-4 leading-relaxed">
              {quiz.intro}
              {choice ? " Multiple choice, and each answer comes with its explanation." : null}
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">
              {quizSize(slug)}, {QUESTIONS_PER_QUIZ} a round, score at the end. Free,{" "}
              <span className="whitespace-nowrap">no sign-up</span>.
              Every question comes from the{" "}
              {quiz.categories.map((c, i) => (
                <span key={c}>
                  {i > 0 ? (i === quiz.categories.length - 1 ? " and " : ", ") : null}
                  <Link href={`/categories/${CATEGORIES[c].slug}`} className="underline underline-offset-2">
                    {inSentence(CATEGORIES[c].name)} interview questions
                  </Link>
                </span>
              ))}
              {slug === "ai-trivia" || slug === "ai" ? (
                <>
                  , and the{" "}
                  <Link href="/ai-history" className="underline underline-offset-2">AI history timeline</Link>{" "}
                  puts {slug === "ai-trivia" ? "them" : "the history ones"} in order
                </>
              ) : null}
              .
            </p>
            {sections ? (
              <nav aria-label="Topics in this quiz" className="mt-6 flex flex-wrap gap-3">
                {sections.map((t) => (
                  <Link
                    key={t.slug}
                    href={quiz.listAll ? `#${t.slug}` : `/categories/${CATEGORIES[quiz.categories[0]].slug}#${t.slug}`}
                    className="border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
                  >
                    {t.name} <span className="font-normal">{t.questions.length}</span>
                  </Link>
                ))}
              </nav>
            ) : null}
          </section>

          {/*
            The run the quiz opens with (or every question, by topic),
            answers folded away. It puts the questions the Quiz markup lists
            on the page itself, and gives someone who searched for a quiz the
            questions without playing.
          */}
          <section aria-labelledby="answers" className="mt-14 max-w-2xl">
            <h2 id="answers" className="font-[family-name:var(--font-display)] text-lg">
              {quiz.listAll ? `All ${listed.length} questions and answers` : "Questions and answers"}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {quiz.listAll
                ? `Every question in the quiz${sections ? ", by topic" : ""}.`
                : `The ${QUESTIONS_PER_QUIZ} questions this quiz opens with.`}{" "}
              Play first, then open one to check your answer.
            </p>
            {groups.map((g, gi) => (
              <div key={g.name ?? "opening"}>
                {g.name ? (
                  <h3 id={g.slug} className="mt-10 scroll-mt-6 font-[family-name:var(--font-card)] text-sm font-bold uppercase">
                    {g.name}
                  </h3>
                ) : null}
                <ol className={g.name ? "mt-4 space-y-5" : "mt-6 space-y-5"}>
                  {g.questions.map((q, i) => (
                    <ListedQuestion key={q.id} q={q} n={starts[gi] + i + 1} />
                  ))}
                </ol>
              </div>
            ))}
          </section>

          <section aria-labelledby="more" className="mt-14">
            <h2 id="more" className="font-[family-name:var(--font-display)] text-lg">More quizzes</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {QUIZ_SLUGS.filter((s) => s !== slug).map((s) => (
                <Link
                  key={s}
                  href={`/quiz/${s}`}
                  className="border-2 border-black px-3 py-1.5 text-xs font-semibold transition hover:bg-black hover:text-white"
                >
                  {QUIZZES[s].name}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </GameScreen>
    </>
  );
}
