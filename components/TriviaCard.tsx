"use client";

import { useEffect, useRef } from "react";
import { CATEGORIES, type CategoryKey } from "@/lib/questions";

interface TriviaCardProps {
  category: CategoryKey;
  question: string;
  answer: string;
  proposedBy?: string;
  revealed: boolean;
  /** The focused question on a permalink page is the page's heading. */
  as?: "h1" | "p";
}

/** Space kept above an answer's first line when the card scrolls to it, in px. */
const FIRST_LINE_GAP = 4;

export default function TriviaCard({
  category,
  question,
  answer,
  proposedBy,
  revealed,
  as: QuestionTag = "p",
}: TriviaCardProps) {
  const meta = CATEGORIES[category];
  const long = question.length > 105;
  const body = useRef<HTMLDivElement>(null);
  const answerText = useRef<HTMLParagraphElement>(null);

  // On a small screen an answer can run past the bottom of the card. When
  // someone reveals it, scroll the card's text just far enough to show the end
  // of the answer, and never past its first line. A card you arrive at, even
  // one that opens with its answer showing, starts at the top: its question
  // has not been read yet.
  const last = useRef<{ question: string; revealed: boolean } | null>(null);
  useEffect(() => {
    const before = last.current;
    last.current = { question, revealed };
    const el = body.current;
    if (!el) return;
    const shown = answerText.current;
    const opened = before !== null && before.question === question && !before.revealed && revealed;
    if (!opened || !shown) {
      el.scrollTop = 0;
      return;
    }
    const hidden = el.scrollHeight - el.clientHeight;
    if (hidden <= 0) return;
    const top = Math.max(0, Math.min(hidden, shown.offsetTop - FIRST_LINE_GAP));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top, behavior: still ? "auto" : "smooth" });
  }, [question, revealed]);

  return (
    <article className="flex h-full max-h-[520px] min-h-[260px] w-[260px] flex-col border-[10px] border-black bg-white sm:w-[320px]">
      <header className="flex h-[75px] shrink-0 border-b-[10px] border-black sm:h-[100px]">
        <div className="flex flex-1 items-center border-r-[10px] border-black px-4">
          <span className="font-[family-name:var(--font-card)] text-[14px] uppercase leading-tight sm:text-[25px]">
            {meta.name}
          </span>
        </div>
        <div
          className="w-[75px] shrink-0 sm:w-[100px]"
          style={{ backgroundColor: meta.color }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={meta.pattern} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        </div>
      </header>

      <div ref={body} className="card-text relative flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
        <QuestionTag
          className={`font-[family-name:var(--font-card)] uppercase ${
            long
              ? "text-[12px] leading-[16px] sm:text-[13px] sm:leading-7"
              : "text-[12px] leading-[16px] sm:text-[20px] sm:leading-7"
          }`}
        >
          {question}
        </QuestionTag>

        {revealed ? (
          <p ref={answerText} className="mt-3 font-[family-name:var(--font-body)] text-[12px] leading-relaxed sm:text-[16px]">
            {answer}
          </p>
        ) : null}

        {proposedBy ? (
          <p className="mt-auto pt-3 text-[11px] text-black/50">
            Proposed by {proposedBy}
          </p>
        ) : null}
      </div>

      <footer
        className="flex h-[28px] shrink-0 items-center justify-end border-t-[10px] border-black pr-3"
        style={{ backgroundColor: meta.color }}
      >
        <span className="text-[11px] font-semibold">datasciencetrivia.com</span>
      </footer>
    </article>
  );
}
