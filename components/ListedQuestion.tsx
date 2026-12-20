import Link from "next/link";
import { CATEGORIES } from "@/lib/questions";
import { answerAfterOption, type ListedCard } from "@/lib/quiz";

const LETTERS = ["A", "B", "C", "D"];

/** One question in a printed list: its options, and the answer folded away. */
export default function ListedQuestion({ q, n }: { q: ListedCard; n: number }) {
  const number = (
    <span className="mr-2 font-[family-name:var(--font-card)] text-xs text-[var(--muted)]" aria-hidden="true">
      {String(n).padStart(2, "0")}
    </span>
  );
  const longer = (
    <Link
      href={`/questions/${q.slug}`}
      className="whitespace-nowrap underline decoration-[var(--rule)] underline-offset-2 hover:decoration-current"
    >
      Longer answer
    </Link>
  );

  return (
    <li className="border-l-[3px] pl-4" style={{ borderColor: CATEGORIES[q.category].color }}>
      {q.choices ? (
        <>
          <p className="leading-snug">
            {number}
            <span className="font-medium">{q.question}</span>
          </p>
          <ol className="mt-2 space-y-1 text-sm">
            {q.choices.options.map((option, o) => (
              <li key={option} className="flex gap-2">
                <span className="font-[family-name:var(--font-card)] text-xs leading-5 text-[var(--muted)]">
                  {LETTERS[o]}
                </span>
                {option}
              </li>
            ))}
          </ol>
          <details className="group mt-2">
            <summary className="cursor-pointer list-none text-xs text-[var(--muted)] underline underline-offset-2 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show answer</span>
              <span className="hidden group-open:inline">Hide answer</span>
            </summary>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              <span className="font-medium text-[var(--fg)]">
                {LETTERS[q.choices.correct]}. {q.choices.options[q.choices.correct]}
              </span>
              {answerAfterOption(q.answer, q.choices.options[q.choices.correct])} {longer}
            </p>
          </details>
        </>
      ) : (
        <details className="group">
          <summary className="cursor-pointer list-none leading-snug [&::-webkit-details-marker]:hidden">
            {number}
            <span className="font-medium">{q.question}</span>{" "}
            <span className="whitespace-nowrap text-xs text-[var(--muted)] underline underline-offset-2 group-open:hidden">
              Show answer
            </span>
          </summary>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
            {q.answer} {longer}
          </p>
        </details>
      )}
    </li>
  );
}
