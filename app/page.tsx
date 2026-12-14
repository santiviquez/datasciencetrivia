import type { Metadata } from "next";
import GameScreen from "@/components/GameScreen";
import BelowFold from "@/components/BelowFold";
import { SITE, HOME_UPDATED, absoluteUrl, homeDescription, latestDate } from "@/lib/site";
import { PERSON_NODE, WEBSITE_NODE, SCHEMA_ID, ref } from "@/lib/schema";
import { CATEGORIES, CATEGORY_KEYS, QUESTION_COUNT, deckUpdated, getAllQuestions } from "@/lib/questions";
import { getHomeQuiz, questionSchema } from "@/lib/quiz";
import { TOOLS_UPDATED } from "@/lib/tools";

export const metadata: Metadata = {
  // Names the page for what Google already shows it for ("data science quiz",
  // "data science test") and what assistants search before citing it; the
  // brand tagline lives on the page and in the Open Graph card.
  title: `${SITE.name} — Free Data Science Quiz & ${QUESTION_COUNT} Flashcards`,
  description: homeDescription(QUESTION_COUNT),
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      WEBSITE_NODE,
      PERSON_NODE,
      {
        "@type": "Quiz",
        "@id": absoluteUrl("/#quiz"),
        name: `${SITE.name} — ${QUESTION_COUNT} data science questions`,
        description: SITE.description,
        url: absoluteUrl("/"),
        numberOfQuestions: QUESTION_COUNT,
        about: CATEGORY_KEYS.map((k) => ({ "@type": "Thing", name: CATEGORIES[k].name })),
        isPartOf: ref(SCHEMA_ID.website),
        author: ref(SCHEMA_ID.person),
        publisher: ref(SCHEMA_ID.person),
        dateModified: latestDate([HOME_UPDATED, TOOLS_UPDATED, deckUpdated()]),
        inLanguage: "en",
        isAccessibleForFree: true,
        learningResourceType: "Flashcards",
        // The ten multiple-choice questions printed under the deck.
        hasPart: getHomeQuiz().map(questionSchema),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GameScreen
        questions={getAllQuestions()}
        heading={`${SITE.name} — free data science quiz and flashcards: ${QUESTION_COUNT} interview questions and answers`}
      >
        <BelowFold />
      </GameScreen>
    </>
  );
}
