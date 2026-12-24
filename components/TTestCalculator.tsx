"use client";

import { useEffect, useMemo, useState } from "react";
import DensityCurve, { type Tail } from "@/components/DensityCurve";
import ToolCard, { type CardLook } from "@/components/ToolCard";
import { ListCell, NumberCell, ResultChoice, Segmented, ToolActions, replaceUrlSearch, useUrlSearch } from "@/components/ToolControls";
import { MAX_LINK, badEntry, parseList, shown } from "@/lib/number-list";
import {
  criticalValue,
  lowerTail,
  oneSampleT,
  pooledSd,
  sampleOf,
  twoSampleT,
  twoTail,
  upperQuantile,
  upperTail,
  type Sample,
  type TTest,
} from "@/lib/stats";

type Kind = "one" | "two" | "paired";
/** A sample goes in as its mean, standard deviation and size, or as the numbers themselves. */
type Entry = "summary" | "data";
type Fields = Record<"mean" | "sd" | "n", string>;

/** A choice's label, shorter and smaller on a phone, where three of them share the card's width. */
const fit = (label: string, narrow = label) => (
  <span className="whitespace-nowrap text-xs min-[360px]:text-sm min-[480px]:text-base">
    <span className="min-[480px]:hidden">{narrow}</span>
    <span className="hidden min-[480px]:inline">{label}</span>
  </span>
);

const KINDS = [
  { value: "one", label: fit("One sample", "1 sample"), title: "One-sample t-test" },
  { value: "two", label: fit("Two samples", "2 samples"), title: "Two-sample t-test" },
  { value: "paired", label: fit("Paired"), title: "Paired t-test" },
] as const;

const ENTRIES = [
  { value: "summary", label: fit("Mean, SD, n"), title: "Enter each sample's mean, standard deviation and size" },
  { value: "data", label: fit("Data"), title: "Enter the numbers themselves" },
] as const;

const TAILS: { value: Tail; label: string }[] = [
  { value: "two", label: "Two-tailed" },
  { value: "right", label: "Right tail" },
  { value: "left", label: "Left tail" },
];
/** The alternative hypothesis each tail tests. */
const RELATION: Record<Tail, string> = { two: "≠", right: ">", left: "<" };

interface State {
  kind: Kind;
  entry: Entry;
  /** Summary statistics: the one sample, the two samples, and a paired sample's differences. */
  one: Fields;
  first: Fields;
  second: Fields;
  diff: Fields;
  /** The mean under the null hypothesis of a one-sample test. */
  mu: string;
  /** Raw data: the one sample, then the two lists that the two-sample and paired tests share. */
  list: string;
  listA: string;
  listB: string;
  tail: Tail;
}

/**
 * The t-test flashcard's three examples. Cups that should hold 250 ml: 16
 * average 247 with a standard deviation of 6 (the list is 8 cups with the
 * same mean and spread). Two page designs shown to 25 users each. And 8
 * users timed before and after a redesign, whose differences average 1.375.
 */
const EXAMPLE: State = {
  kind: "two",
  entry: "summary",
  one: { mean: "247", sd: "6", n: "16" },
  first: { mean: "5.2", sd: "1.5", n: "25" },
  second: { mean: "4.4", sd: "1.3", n: "25" },
  diff: { mean: "1.375", sd: "0.744", n: "8" },
  mu: "250",
  list: "245, 238, 252, 256, 243, 249, 242, 251",
  listA: "12, 15, 9, 20, 14, 11, 18, 16",
  listB: "11, 13, 9, 18, 12, 10, 16, 15",
  tail: "two",
};
const EMPTY: Fields = { mean: "", sd: "", n: "" };
const MAX = 1e9;
const ALPHA = 0.05;

const isKind = (v: string | null): v is Kind => KINDS.some((k) => k.value === v);
const isTail = (v: string | null): v is Tail => TAILS.some((t) => t.value === v);

function parse(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

const inRange = (v: number | null): v is number => v !== null && Math.abs(v) <= MAX;
const validSd = (v: number | null): v is number => v !== null && v > 0 && v <= MAX;
/** One observation has no spread to estimate, so a sample needs two. */
const validN = (v: number | null): v is number => v !== null && Number.isInteger(v) && v >= 2 && v <= MAX;

function sampleFrom(fields: Fields): Sample | null {
  const [mean, sd, n] = [parse(fields.mean), parse(fields.sd), parse(fields.n)];
  return inRange(mean) && validSd(sd) && validN(n) ? { mean, sd, n } : null;
}

const minus = (text: string) => text.replace(/-/g, "−");
/** A typed number as JavaScript prints it, with a real minus sign. */
const typed = (v: number) => minus(String(v));
/** A negative number in brackets, where it follows a sign. */
const wrap = (text: string) => (text.startsWith("−") ? `(${text})` : text);

/** A t statistic or critical value: three decimals, or two significant digits where that would round to zero. */
const stat = (v: number) =>
  minus(v === 0 || Math.abs(v) >= 0.001 ? String(Number(v.toFixed(3))) : v.toPrecision(2));

/** Whole for one sample, two decimals for Welch's. */
const degrees = (df: number) => String(Number(df.toFixed(2)));

/** Four decimals, or two significant digits once that would round to zero. */
function formatP(p: number): string {
  if (p >= 0.0001) return p.toFixed(4);
  if (p === 0) return "< 1e−300";
  return minus(p.toExponential(1));
}

/** An interval's end, to enough decimals to show three digits of its margin, and never fewer than two. */
function bound(v: number, margin: number): string {
  const decimals = margin > 0 ? Math.min(8, Math.max(2, 2 - Math.floor(Math.log10(margin)))) : 2;
  const text = v.toFixed(decimals);
  return Number(text) === 0 ? text.replace("-", "") : minus(text);
}

/** Two decimals, without the minus sign a rounded-away negative would leave on a zero. */
function fixed2(v: number): string {
  const text = v.toFixed(2);
  return Number(text) === 0 ? text.replace("-", "") : minus(text);
}

/**
 * The standard error to as few digits, three significant or more, as it takes
 * for the division by it to give the t statistic as printed.
 */
function divisor(top: string, se: number, t: string): string {
  const numerator = Number(top.replace(/−/g, "-"));
  for (let digits = 3; digits < 14; digits++) {
    const text = String(Number(se.toPrecision(digits)));
    if (stat(numerator / Number(text)) === t) return minus(text);
  }
  return shown(se);
}

/** A shared link, such as ?test=two&mean1=5.2&sd1=1.5&n1=25&mean2=4.4&sd2=1.3&n2=25 or ?test=paired&a=12,15&b=11,13, as calculator state. */
function fromSearch(search: string): State | null {
  const params = new URLSearchParams(search);
  const kind = params.get("test");
  if (!isKind(kind)) return null;
  const get = (key: string) => params.get(key) ?? "";
  const list = (key: string) => get(key).split(",").join(", ");
  const fields = (suffix = ""): Fields => ({ mean: get(`mean${suffix}`), sd: get(`sd${suffix}`), n: get(`n${suffix}`) });
  const tail = params.get("tail");
  const base: State = { ...EXAMPLE, kind, entry: "summary", tail: isTail(tail) ? tail : EXAMPLE.tail };
  if (kind === "one") {
    const mu = get("mu");
    return params.has("data") ? { ...base, entry: "data", list: list("data"), mu } : { ...base, one: fields(), mu };
  }
  if (params.has("a")) return { ...base, entry: "data", listA: list("a"), listB: list("b") };
  return kind === "two" ? { ...base, first: fields("1"), second: fields("2") } : { ...base, diff: fields() };
}

interface Solved {
  /** What was tested: the one sample, the two samples, or a paired sample's differences. */
  samples: Sample[];
  /** The mean under the null hypothesis: the typed one for one sample, otherwise no difference. */
  mu: number;
  /** Welch's test when there are two samples. */
  test: TTest;
  /** Student's test for the same two samples, which assumes they share a variance. */
  pooled: TTest | null;
}

export default function TTestCalculator({ look }: { look: CardLook }) {
  // The link's inputs show until the first edit; after that the edits are the state.
  const search = useUrlSearch();
  const shared = useMemo(() => fromSearch(search), [search]);
  const [edited, setEdited] = useState<State | null>(null);
  const state = edited ?? shared ?? EXAMPLE;
  const { kind, entry, tail } = state;
  const set = (patch: Partial<State>) => setEdited({ ...state, ...patch });

  const lists = useMemo(
    () => ({ one: parseList(state.list), a: parseList(state.listA), b: parseList(state.listB) }),
    [state.list, state.listA, state.listB],
  );
  const rawMu = parse(state.mu);

  const { solved, note } = useMemo<{ solved: Solved | null; note: string | null }>(() => {
    const mu = kind === "one" ? rawMu : 0;
    let samples: Sample[] | null = null;
    let note: string | null = null;

    if (entry === "summary") {
      const fields = kind === "one" ? [state.one] : kind === "two" ? [state.first, state.second] : [state.diff];
      const read = fields.map(sampleFrom);
      if (read.every((s) => s !== null)) samples = read;
    } else {
      const used = kind === "one" ? [lists.one] : [lists.a, lists.b];
      const bad = used.find((l) => l.bad !== null);
      const sizes = used.map((l) => l.values.length);
      if (bad) note = badEntry(bad.bad!);
      else if (sizes.some((n) => n === 0)) note = null;
      else if (kind === "paired" && sizes[0] !== sizes[1]) {
        note = `Paired samples need the same count. These have ${sizes[0]} and ${sizes[1]}.`;
      } else if (sizes.some((n) => n < 2)) note = "Each sample needs at least two numbers.";
      else if (kind === "paired") samples = [sampleOf(lists.a.values.map((v, i) => v - lists.b.values[i]))];
      else samples = used.map((l) => sampleOf(l.values));
    }

    if (!samples || !inRange(mu) || samples.some((s) => !inRange(s.mean))) return { solved: null, note };
    const test = samples.length === 2 ? twoSampleT(samples[0], samples[1]) : oneSampleT(samples[0], mu);
    // Differences of typed decimals carry rounding error (1.1 − 0.1 is not exactly 1), so a standard
    // error that small beside the numbers themselves is zero, as in R's "data are essentially constant".
    const typedIn = entry !== "data" ? [] : kind === "one" ? lists.one.values : [...lists.a.values, ...lists.b.values];
    const largest = typedIn.reduce((most, v) => Math.max(most, Math.abs(v)), 0);
    if (!(test.se > 16 * Number.EPSILON * largest)) {
      return { solved: null, note: "The numbers don't vary, so there is no t statistic." };
    }
    const pooled = samples.length === 2 ? twoSampleT(samples[0], samples[1], true) : null;
    return { solved: { samples, mu, test, pooled }, note };
  }, [kind, entry, rawMu, state.one, state.first, state.second, state.diff, lists]);

  /** What a link to these inputs carries. Null while there is nothing to share, or too much. */
  const link = useMemo<Record<string, string> | null>(() => {
    if (!solved) return null;
    const { samples, mu } = solved;
    const fields = ({ mean, sd, n }: Sample, suffix = "") => ({
      [`mean${suffix}`]: String(mean),
      [`sd${suffix}`]: String(sd),
      [`n${suffix}`]: String(n),
    });
    let inputs: Record<string, string>;
    if (entry === "data") {
      const [a, b] = [lists.a.values.join(","), lists.b.values.join(",")];
      inputs = kind === "one" ? { data: lists.one.values.join(","), mu: String(mu) } : { a, b };
      if (Object.values(inputs).join().length > MAX_LINK) return null;
    } else if (kind === "one") {
      inputs = { ...fields(samples[0]), mu: String(mu) };
    } else {
      inputs = kind === "two" ? { ...fields(samples[0], "1"), ...fields(samples[1], "2") } : fields(samples[0]);
    }
    return { test: kind, ...inputs, tail };
  }, [solved, entry, kind, lists, tail]);

  // Only edits are written to the URL, so a shared link survives the first render.
  useEffect(() => {
    if (edited && link) replaceUrlSearch(link);
  }, [edited, link]);

  const p = useMemo<Record<Tail, number> | null>(() => {
    if (!solved) return null;
    const { t, df } = solved.test;
    return { two: twoTail("t", t, [df]), right: upperTail("t", t, [df]), left: lowerTail("t", t, [df]) };
  }, [solved]);

  let report = "";
  let steps: string[] = [];
  let rows: [label: string, value: string][] = [];
  if (solved && p) {
    const { samples, mu, test, pooled } = solved;
    const [a, b] = samples;
    const { diff, se, t, df } = test;
    // Typed numbers print as typed; ones worked out from data are rounded.
    const num = entry === "summary" ? typed : shown;
    const T = stat(t);
    const top = shown(diff);
    const SE = divisor(top, se, T);
    const two = kind === "two";
    const subject = two ? "μ₁" : kind === "one" ? "μ" : "mean diff";
    const against = two ? "μ₂" : typed(mu);
    report = `t(${degrees(df)}) = ${T}`;

    if (entry === "data") {
      const line = (s: Sample) => `mean = ${shown(s.mean)}, s = ${shown(s.sd)}, n = ${s.n}`;
      steps = two ? [`sample 1: ${line(a)}`, `sample 2: ${line(b)}`] : [`${kind === "paired" ? "differences: " : ""}${line(a)}`];
    }
    steps.push(
      `H₀: ${subject} = ${against}, H₁: ${subject} ${RELATION[tail]} ${against}`,
      two
        ? `t = (${num(a.mean)} − ${wrap(num(b.mean))}) / √(${num(a.sd)}²/${a.n} + ${num(b.sd)}²/${b.n}) = ${top} / ${SE} = ${T}`
        : kind === "one"
          ? `t = (${num(a.mean)} − ${wrap(typed(mu))}) / (${num(a.sd)} / √${a.n}) = ${top} / ${SE} = ${T}`
          : `t = ${num(a.mean)} / (${num(a.sd)} / √${a.n}) = ${top} / ${SE} = ${T}`,
      two ? `df = ${degrees(df)} (Welch–Satterthwaite)` : `df = ${a.n} − 1 = ${df}`,
      `p = ${{ two: `2 × P(T ≥ ${stat(Math.abs(t))})`, right: `P(T ≥ ${T})`, left: `P(T ≤ ${T})` }[tail]} = ${formatP(p[tail])}`,
    );

    const significant = p[tail] < ALPHA;
    const critical = upperQuantile("t", tail === "two" ? ALPHA / 2 : ALPHA, [df]);
    // Where t stands against the critical value: past it, or short of it.
    const region = {
      two: `|t| ${significant ? "≥" : "<"} ${stat(critical)}`,
      right: `t ${significant ? "≥" : "<"} ${stat(critical)}`,
      left: `t ${significant ? "≤" : ">"} ${stat(-critical)}`,
    }[tail];
    // The interval is around what was measured: the mean of one sample, or the difference.
    const centre = kind === "one" ? a.mean : diff;
    const margin = criticalValue("t", 0.95, [df]) * se;
    const d = diff / (two ? pooledSd(a, b) : a.sd);
    rows = [
      [`α = ${ALPHA}`, `${significant ? "Significant" : "Not significant"} (${region})`],
      [
        // The interval is two-sided whichever tail the test uses, and says so when they differ.
        `${kind === "one" ? "Mean" : kind === "two" ? "Difference" : "Mean diff"} (95% CI${tail === "two" ? "" : ", two-sided"})`,
        `${shown(centre)} (${bound(centre - margin, margin)} to ${bound(centre + margin, margin)})`,
      ],
      ["Cohen's d", fixed2(d)],
    ];
    if (pooled) {
      const pooledP = { two: twoTail, right: upperTail, left: lowerTail }[tail]("t", pooled.t, [pooled.df]);
      rows.push(["Equal variances", `t(${pooled.df}) = ${stat(pooled.t)}, p = ${formatP(pooledP)}`]);
    }
  }

  /** The three cells of one sample's summary. */
  const sampleCells = (key: "one" | "first" | "second" | "diff") => {
    const fields = state[key];
    const mark = key === "first" ? "₁" : key === "second" ? "₂" : "";
    const of = key === "diff" ? " of the differences" : key === "one" ? "" : ` of sample ${key === "first" ? 1 : 2}`;
    const short = key === "diff" ? " diff" : mark;
    const change = (patch: Partial<Fields>) => set({ [key]: { ...fields, ...patch } });
    return (
      <div className="grid grid-cols-3 gap-2">
        <NumberCell
          label={`Mean${short}`}
          name={`Mean${of}`}
          value={fields.mean}
          onChange={(mean) => change({ mean })}
          invalid={!inRange(parse(fields.mean))}
          signed
          dense
        />
        <NumberCell
          label={`SD${short}`}
          name={`Standard deviation${of}`}
          value={fields.sd}
          onChange={(sd) => change({ sd })}
          invalid={!validSd(parse(fields.sd))}
          dense
        />
        <NumberCell
          label={`n${mark}`}
          name={key === "diff" ? "Number of pairs" : `Size${of || " of the sample"}`}
          value={fields.n}
          onChange={(n) => change({ n })}
          invalid={!validN(parse(fields.n))}
          integer
          dense
        />
      </div>
    );
  };

  const listCell = (key: "list" | "listA" | "listB", label: string, parsed: { values: number[]; bad: string | null }) => (
    <ListCell
      label={label}
      name={`${label}: numbers separated by commas, spaces or new lines`}
      value={state[key]}
      onChange={(text) => set({ [key]: text })}
      invalid={parsed.bad !== null}
      count={parsed.values.length}
      placeholder="Paste or type numbers"
    />
  );

  /** The inputs on show, as the example fills them and as Clear empties them. */
  const inputs = (from: State | null): Partial<State> => {
    const fields = (key: "one" | "first" | "second" | "diff") => ({ [key]: from ? from[key] : EMPTY });
    const text = (key: "list" | "listA" | "listB") => ({ [key]: from ? from[key] : "" });
    const mu = { mu: from ? from.mu : "" };
    if (entry === "data") return kind === "one" ? { ...text("list"), ...mu } : { ...text("listA"), ...text("listB") };
    if (kind === "one") return { ...fields("one"), ...mu };
    return kind === "two" ? { ...fields("first"), ...fields("second") } : fields("diff");
  };

  return (
    <div className="space-y-8">
      <ToolCard title="t-test" look={look} footer={report}>
        <Segmented legend="Test" name="test" options={KINDS} value={kind} onChange={(k) => set({ kind: k })} />
        <div className="mt-2">
          <Segmented legend="Enter" name="entry" options={ENTRIES} value={entry} onChange={(e) => set({ entry: e })} />
        </div>

        <div className="mt-2 space-y-2">
          {entry === "summary" ? (
            kind === "two" ? (
              <>
                {sampleCells("first")}
                {sampleCells("second")}
              </>
            ) : (
              sampleCells(kind === "one" ? "one" : "diff")
            )
          ) : kind === "one" ? (
            listCell("list", "Sample", lists.one)
          ) : (
            <>
              {listCell("listA", "Sample 1", lists.a)}
              {listCell("listB", "Sample 2", lists.b)}
            </>
          )}
          {kind === "one" ? (
            <NumberCell
              label="H₀ mean (μ₀)"
              name="The mean under the null hypothesis"
              value={state.mu}
              onChange={(mu) => set({ mu })}
              invalid={!inRange(rawMu)}
              color={look.color}
              signed
            />
          ) : null}
        </div>

        <div className="mt-5">
          <DensityCurve
            dist="t"
            df={[solved?.test.df ?? 20]}
            x={solved?.test.t ?? null}
            tail={tail}
            fill="var(--color-dl)"
          />
        </div>

        <ToolActions
          className="mt-2"
          onExample={() => set(inputs(EXAMPLE))}
          onClear={() => set(inputs(null))}
          canShare={link !== null}
        />
      </ToolCard>

      <section aria-label="Results">
        <ResultChoice
          legend="P-value by tail. Choose one to see its working."
          name="tail"
          options={TAILS.map((t) => ({ ...t, text: p ? formatP(p[t.value]) : "—" }))}
          value={tail}
          onChange={(t) => set({ tail: t })}
        />

        {steps.length > 0 ? (
          <ol className="mt-3 space-y-0.5 font-mono text-xs text-[var(--muted)]">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : null}
        {note ? <p className="mt-2 text-sm">{note}</p> : null}

        {rows.length > 0 ? (
          <table className="mt-6 w-full text-sm">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t border-[var(--rule)] align-baseline">
                  <th scope="row" className="py-2 pr-3 text-left font-normal">{label}</th>
                  <td className="py-2 text-right font-semibold tabular-nums">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </section>
    </div>
  );
}
