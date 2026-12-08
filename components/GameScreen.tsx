import Deck, { type DeckCard } from "./Deck";
import Author from "./Author";
import Keymaps from "./Keymaps";
import type { CategoryKey, QuestionWithSlug } from "@/lib/questions";

function toDeckCard(q: QuestionWithSlug): DeckCard {
  return { id: q.id, slug: q.slug, category: q.category, question: q.question, answer: q.answer, proposedBy: q.proposedBy };
}

/**
 * The game, sized to exactly one screen so the card, its answer and the
 * available actions are all visible without scrolling. Anything passed as
 * children sits below the fold.
 */
export default function GameScreen({
  questions,
  focus,
  category,
  heading,
  game,
  keys,
  tall,
  children,
}: {
  questions?: QuestionWithSlug[];
  focus?: QuestionWithSlug;
  /** Set on a category page: `questions` is that category's deck. */
  category?: CategoryKey;
  /**
   * The page's h1. On a permalink the card itself is the heading, so this is
   * omitted there. It is visually hidden: the game has no room for a title bar
   * without pushing the card off-screen, but a page still needs one heading
   * that names it.
   */
  heading?: string;
  /** Something other than the free deck to play in the same frame, e.g. a quiz. */
  game?: React.ReactNode;
  /** Shortcut hints for `game`; the deck's own are the default. */
  keys?: [string, string][];
  /**
   * For a game that needs more height than the deck, such as a card with four
   * options under it: on a short screen the frame grows and the page scrolls,
   * where the deck would still fit.
   */
  tall?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <>
      <div
        className={`deck-frame flex h-dvh flex-col border-[10px] px-4 py-5 sm:border-[15px] sm:px-6 ${
          tall ? "[@media(max-height:659px)]:h-auto [@media(max-height:659px)]:min-h-dvh" : ""
        }`}
      >
        <main id="main" className="flex min-h-0 flex-1 flex-col items-center justify-center">
          {heading ? <h1 className="sr-only">{heading}</h1> : null}
          {game ?? (
            <Deck
              questions={(questions ?? []).map(toDeckCard)}
              focus={focus && toDeckCard(focus)}
              category={category}
            />
          )}
        </main>

        <div className="relative flex shrink-0 justify-center pt-4">
          <Author />
          <div className="absolute bottom-0 right-2">
            <Keymaps keys={keys} />
          </div>
        </div>
      </div>
      {children}
    </>
  );
}
