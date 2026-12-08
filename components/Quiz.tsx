"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import TriviaCard from "./TriviaCard";
import QuizOptions from "./QuizOptions";
import { ActionButton, Arrow, RateButton, RevealButton } from "./DeckControls";
import { LinkedInIcon, XIcon } from "./SocialIcons";
import type { CategoryKey } from "@/lib/questions";

export interface QuizCard {
  id: string;
  category: CategoryKey;
  question: string;
  answer: string;
  proposedBy?: string;
  /** Options that make the card multiple choice; without them you mark yourself. */
  choices?: { options: string[]; correct: number };
}

type Mark = "got" | "missed";

interface QuizProps {
  name: string;
  url: string;
  /** The run rendered on the server; "New quiz" draws a fresh one from `pool`. */
  initial: QuizCard[];
  pool: QuizCard[];
}

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number> }) => void;
  }
}

function draw(pool: readonly QuizCard[], n: number): QuizCard[] {
  const out = [...pool];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, n);
}

/**
 * The next round: cards not played yet in this visit, so the rounds work
 * through the whole pool before any card comes back. When fewer than a round
 * are left, the rest of the round is drawn from the cards already played.
 */
function nextRun(pool: readonly QuizCard[], seen: ReadonlySet<string>, n: number): QuizCard[] {
  const fresh = draw(pool.filter((q) => !seen.has(q.id)), n);
  const ids = new Set(fresh.map((q) => q.id));
  return [...fresh, ...draw(pool.filter((q) => !ids.has(q.id)), n - fresh.length)];
}

/**
 * Where to go once a card is answered: the next open card, wrapping back to
 * any that were skipped, and the score when none is left.
 */
function nextStop(run: readonly QuizCard[], marks: Record<string, Mark>, index: number): number {
  const open = (from: number) => run.findIndex((q, i) => i >= from && !marks[q.id]);
  const after = open(index + 1);
  const stop = after === -1 ? open(0) : after;
  return stop === -1 ? run.length : stop;
}

function verdict(score: number, total: number): string {
  const share = score / total;
  if (share === 1) return "Perfect run. Share it before it goes to your head.";
  if (share >= 0.8) return "Interview ready on this one.";
  if (share >= 0.5) return "Solid, with a few gaps. Go back with the arrows to see the ones you missed.";
  return "Plenty to review. Go back with the arrows to see the ones you missed.";
}

/**
 * The deck, played as a quiz: the same card and arrows. A card with options
 * is multiple choice: pick one and the card shows its answer as the
 * explanation. A card without them is self-marked, with the face buttons
 * answering "did you get it?" instead of "how hard was it?". After the last
 * card, one more card holds the score.
 */
export default function Quiz({ name, url, initial, pool }: QuizProps) {
  const [run, setRun] = useState(initial);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [marks, setMarks] = useState<Record<string, Mark>>({});
  const [picks, setPicks] = useState<Record<string, number>>({});
  const seen = useRef(new Set(initial.map((q) => q.id)));
  const nextButton = useRef<HTMLButtonElement>(null);
  const focusNext = useRef(false);

  const total = run.length;
  const score = run.filter((q) => marks[q.id] === "got").length;
  const done = run.every((q) => marks[q.id]);
  // Once every card is marked there is one more card: the score.
  const last = done ? total : total - 1;
  const onScore = done && index === total;
  const current = onScore ? undefined : run[index];
  const multipleChoice = Boolean(current?.choices);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => Math.min(Math.max(i + delta, 0), last));
      setRevealed(false);
    },
    [last],
  );

  const report = useCallback(
    (next: Record<string, Mark>) => {
      if (run.some((q) => !next[q.id])) return;
      window.plausible?.("Quiz completed", {
        props: { quiz: name, score: run.filter((q) => next[q.id] === "got").length },
      });
    },
    [run, name],
  );

  const mark = useCallback(
    (m: Mark) => {
      if (!current || current.choices || !revealed) return;
      const next = { ...marks, [current.id]: m };
      setMarks(next);
      setRevealed(false);
      setIndex(nextStop(run, next, index));
      report(next);
    },
    [current, revealed, marks, run, index, report],
  );

  // Picking an option marks the card and stays on it, so the explanation can
  // be read; the button under the options moves on.
  const pick = useCallback(
    (option: number) => {
      const choices = current?.choices;
      if (!current || !choices || marks[current.id] || option >= choices.options.length) return;
      const next = { ...marks, [current.id]: option === choices.correct ? ("got" as const) : ("missed" as const) };
      setMarks(next);
      setPicks((p) => ({ ...p, [current.id]: option }));
      focusNext.current = true;
      report(next);
    },
    [current, marks, report],
  );

  const advance = useCallback(() => {
    setIndex(nextStop(run, marks, index));
    setRevealed(false);
  }, [run, marks, index]);

  // After a pick, Enter moves on: the button to do so only exists once the
  // pick has rendered, so it is focused here.
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    nextButton.current?.focus({ preventScroll: true });
  });

  const restart = useCallback(() => {
    const next = nextRun(pool, seen.current, initial.length);
    // A repeat means the pool ran out: start counting again from this round.
    if (next.some((q) => seen.current.has(q.id))) seen.current = new Set();
    for (const q of next) seen.current.add(q.id);
    setRun(next);
    setMarks({});
    setPicks({});
    setIndex(0);
    setRevealed(false);
  }, [pool, initial.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      // On a multiple-choice card a to d, or 1 to 4, pick an option.
      const option = Math.max("abcd".indexOf(key), "1234".indexOf(key));
      if (multipleChoice && key.length === 1 && option !== -1) {
        pick(option);
        return;
      }

      switch (key) {
        case "arrowright": e.preventDefault(); go(1); break;
        case "arrowleft": e.preventDefault(); go(-1); break;
        case "a": setRevealed((r) => !r); break;
        case "g": mark("got"); break;
        case "m": mark("missed"); break;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, mark, pick, multipleChoice]);

  const shareText = `I scored ${score}/${total} on the ${name} at Data Science Trivia. Can you beat it?`;
  const xShare = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
  const linkedInShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const answered = Object.keys(marks).length;
  const m = current ? marks[current.id] : undefined;

  return (
    <div className="flex h-full w-full flex-col items-center">
      {/* Where the deck has its category filter: where you are in the run. */}
      <p className="mb-4 flex shrink-0 items-center gap-x-5 text-[13px] text-[var(--muted)]" aria-live="polite">
        <span className="text-[#1a202c]">{name}</span>
        <span>{onScore ? "Done" : `${index + 1} of ${total}`}</span>
        {answered > 0 ? <span>{score} right</span> : null}
      </p>

      <div className="flex min-h-0 w-full flex-1 items-center justify-center">
        <Arrow dir="left" label="Previous card" onClick={() => go(-1)} disabled={index === 0} />
        {current ? (
          <TriviaCard
            category={current.category}
            question={current.question}
            answer={current.answer}
            proposedBy={current.proposedBy}
            revealed={revealed || Boolean(m)}
          />
        ) : (
          <TriviaCard
            category={run[0].category}
            question={`You scored ${score}/${total}`}
            answer={verdict(score, total)}
            revealed
          />
        )}
        <Arrow dir="right" label="Next card" onClick={() => go(1)} disabled={index >= last} />
      </div>

      {current?.choices ? (
        <>
          <QuizOptions
            key={current.id}
            options={current.choices.options}
            correct={current.choices.correct}
            picked={picks[current.id]}
            onPick={pick}
          />
          {/* Kept in the layout on a wide screen so the card does not resize on a pick. */}
          <ActionButton
            ref={nextButton}
            onClick={advance}
            className={`mt-3 ${m ? "" : "hidden sm:invisible sm:inline-block"}`}
          >
            {done ? "See your score" : "Next question"}
          </ActionButton>
        </>
      ) : current ? (
        <>
          {m ? (
            <p className="mt-6 shrink-0 py-2 text-sm text-[var(--muted)]">
              {m === "got" ? "You got this one." : "You missed this one."}
            </p>
          ) : (
            <RevealButton revealed={revealed} onClick={() => setRevealed((r) => !r)} />
          )}
          <div className={`mt-4 flex shrink-0 items-center gap-1 ${revealed || m ? "" : "invisible"}`}>
            <RateButton active={m === "got"} tone="#38a169" onClick={() => mark("got")} icon="happy">
              Got it
            </RateButton>
            <RateButton active={m === "missed"} tone="#e53e3e" onClick={() => mark("missed")} icon="sad">
              Missed it
            </RateButton>
          </div>
        </>
      ) : (
        <>
          <ActionButton onClick={restart}>New quiz</ActionButton>
          <div className="mt-4 flex shrink-0 items-center gap-2">
            <ShareButton href={xShare} text={shareText} url={url} className="bg-black">
              <XIcon size={14} />
              Share on X
            </ShareButton>
            <ShareButton href={linkedInShare} text={shareText} url={url} className="bg-[#0a66c2]">
              <LinkedInIcon size={14} />
              Share on LinkedIn
            </ShareButton>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * A link to the network's own share page. On a phone it opens the system share
 * sheet instead, because that is the only way a web page can hand the post to
 * the X or LinkedIn app; their web share pages open in the browser.
 */
function ShareButton({
  href,
  text,
  url,
  className,
  children,
}: {
  href: string;
  text: string;
  url: string;
  className: string;
  children: React.ReactNode;
}) {
  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (!touch || typeof navigator.share !== "function") return;
    e.preventDefault();
    // The link goes inside the text: given a separate url, the X and LinkedIn
    // apps keep only the link and drop the score. Rejected when the sheet is
    // dismissed; nothing to do then.
    navigator.share({ text: `${text} ${url}` }).catch(() => {});
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white transition hover:opacity-85 ${className}`}
    >
      {children}
    </a>
  );
}
