const LETTERS = ["A", "B", "C", "D"];

const BOX = "flex h-full w-full items-baseline gap-2.5 border-2 px-3 py-2 text-left text-[13px] leading-snug";

const RESULT = {
  right: { tone: "#38a169", label: "Correct answer", icon: "M5 12.5l4.5 4.5L19 7.5" },
  wrong: { tone: "#e53e3e", label: "Your answer, incorrect", icon: "M6 6l12 12M18 6L6 18" },
} as const;

/**
 * The options under a quiz card. Until one is picked they are buttons; after
 * that the right one turns green and a wrong pick red. On a phone the other
 * options then go away, which hands their room back to the card for the
 * explanation; on a wider screen they stay, dimmed, so nothing moves.
 */
export default function QuizOptions({
  options,
  correct,
  picked,
  onPick,
}: {
  options: string[];
  correct: number;
  /** Index of the option picked, once one has been. */
  picked?: number;
  onPick: (index: number) => void;
}) {
  const answered = picked !== undefined;
  // Short options sit two to a row on a phone too; longer ones need its width.
  const pairs = !answered && options.every((o) => o.length <= 22);

  return (
    <ul className={`mt-5 grid w-full max-w-[340px] shrink-0 gap-1.5 sm:max-w-[620px] sm:grid-cols-2 ${pairs ? "grid-cols-2" : ""}`}>
      {options.map((text, i) => {
        const letter = (
          <span className="w-3 shrink-0 font-[family-name:var(--font-card)] text-[11px] font-bold" aria-hidden={answered}>
            {LETTERS[i]}
          </span>
        );

        if (!answered) {
          return (
            <li key={text}>
              <button
                type="button"
                onClick={() => onPick(i)}
                className={`${BOX} border-black bg-white transition hover:bg-black hover:text-white`}
              >
                {letter}
                {text}
              </button>
            </li>
          );
        }

        const result = i === correct ? RESULT.right : i === picked ? RESULT.wrong : null;
        if (!result) {
          return (
            <li key={text} className="hidden opacity-40 sm:block">
              <div className={`${BOX} border-black bg-white`}>
                {letter}
                {text}
              </div>
            </li>
          );
        }

        return (
          <li key={text}>
            <div className={BOX} style={{ borderColor: result.tone, backgroundColor: `${result.tone}1a` }}>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke={result.tone}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 shrink-0 self-center"
                aria-hidden="true"
              >
                <path d={result.icon} />
              </svg>
              <span>
                <span className="sr-only">{result.label}: </span>
                {text}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
