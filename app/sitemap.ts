import type { MetadataRoute } from "next";
import { SITE, CONTENT_UPDATED, ABOUT_UPDATED, HOME_UPDATED, HUBS_UPDATED, latestDate } from "@/lib/site";
import { CATEGORIES, CATEGORY_KEYS, deckUpdated, getAllQuestions, isIndexable } from "@/lib/questions";
import { QUIZ_SLUGS, quizUpdated } from "@/lib/quiz";
import { TOOLS, TOOLS_UPDATED } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED);
  // Pages that list cards changed when their cards last did; the homepage
  // also lists the calculators. A stale date tells a crawler not to come back.
  const deck = deckUpdated();
  const home = latestDate([HOME_UPDATED, TOOLS_UPDATED, deck]);

  return [
    { url: `${SITE.url}/`, lastModified: new Date(home), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/questions`, lastModified: new Date(deck), changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${SITE.url}/about`,
      lastModified: new Date(ABOUT_UPDATED),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: `${SITE.url}/ai-history`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/quiz`, lastModified: new Date(quizUpdated()), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/tools`, lastModified: new Date(TOOLS_UPDATED), changeFrequency: "monthly", priority: 0.8 },
    ...TOOLS.map((t) => ({
      url: `${SITE.url}/tools/${t.slug}`,
      lastModified: new Date(TOOLS_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...QUIZ_SLUGS.map((s) => ({
      url: `${SITE.url}/quiz/${s}`,
      lastModified: new Date(quizUpdated(s)),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...CATEGORY_KEYS.map((k) => ({
      url: `${SITE.url}/categories/${CATEGORIES[k].slug}`,
      lastModified: new Date(latestDate([HUBS_UPDATED, deckUpdated(k)])),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllQuestions()
      .filter(isIndexable)
      .map((q) => ({
        url: `${SITE.url}/questions/${q.slug}`,
        lastModified: new Date(q.updated ?? CONTENT_UPDATED),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
