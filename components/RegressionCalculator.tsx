"use client";

import { useEffect, useMemo, useState, type ClipboardEvent } from "react";
import ScatterPlot from "@/components/ScatterPlot";
import ToolCard, { type CardLook } from "@/components/ToolCard";
import { ListCell, NumberCell, ResultChoice, ToolActions, replaceUrlSearch, useUrlSearch } from "@/components/ToolControls";
import { MAX_LINK, badEntry, parseList, shown } from "@/lib/number-list";
import { criticalValue, linearFit, twoTail, type LinearFit } from "@/lib/stats";

type Stat = "line" | "slope" | "intercept" | "r" | "r2";

interface State {
  x: string;
  y: string;
  /** An x to predict y at. Optional. */
  at: string;
  show: Stat;
}

/** Eight students' hours of study and exam scores, scattered around ŷ = 5x + 50 so that the line, and its t statistic of 5, come out whole. */
const EXAMPLE: State = { x: "1, 2, 3, 4, 5, 6, 7, 8", y: "61, 51, 65, 73, 81, 71, 85, 93", at: "6.5", show: "line" };

const STATS: { value: Stat; label: string }[] = [
  { value: "line", label: "Line of best fit" },
  { value: "slope", label: "Slope" },
  { value: "intercept", label: "Intercept" },
  { value: "r", label: "Correlation" },
  { value: "r2", label: "R squared" },
];
const MAX = 1e12;

const minus = (text: string) => text.replace(/-/g, "−");
/** A typed number as JavaScript prints it, with a real minus sign. */
const typed = (v: number) => minus(String(v));
/** A negative number in brackets, where it follows a sign. */
const wrap = (text: string) => (text.startsWith("−") ? `(${text})` : text);

/** `shown` to any number of significant digits, with a plain minus sign so it reads back as a number. */
function rounded(v: number, digits: number): string {
  if (v === 0) return "0";
  const size = Math.floor(Math.log10(Math.abs(v)));
  return size < -4 ? v.toExponential(digits - 1).replace(/\.?0+e/, "e") : String(Number(v.toFixed(Math.max(2, digits - 1 - size))));
}

/** A correlation or an R²: `shown`, with as many more digits as it takes not to round a near-perfect fit up to 1. */
function unit(v: number): string {
  const gap = 1 - Math.abs(v);
  if (!(gap > 0) || shown(Math.abs(v)) !== "1") return shown(v);
  return minus(String(Number(v.toFixed(Math.min(15, 1 - Math.floor(Math.log10(gap)))))));
}

/**
 * The numbers in a line of working, to as few digits (five or more) as it
 * takes for the arithmetic on them to give the result as printed.
 */
function working(values: number[], combine: (...v: number[]) => number, result: string, print = shown): string[] {
  for (let digits = 5; digits < 15; digits++) {
    const texts = values.map((v) => rounded(v, digits));
    if (print(combine(...texts.map(Number))) === result) return texts.map(minus);
  }
  return values.map(shown);
}

/** The line as an equation, such as ŷ = 5x + 50, without a coefficient of 1 or an intercept of 0. */
function equation(slope: number, intercept: number): string {
  if (slope === 0) return `ŷ = ${shown(intercept)}`;
  const b = shown(slope);
  const term = b === "1" ? "x" : b === "−1" ? "−x" : `${b.includes("e") ? `(${b})` : b}x`;
  if (intercept === 0) return `ŷ = ${term}`;
  return `ŷ = ${term} ${intercept < 0 ? "−" : "+"} ${shown(Math.abs(intercept))}`;
}

/** A t statistic: three decimals, or two significant digits where that would round to zero. */
const stat = (v: number) => minus(v === 0 || Math.abs(v) >= 0.001 ? String(Number(v.toFixed(3))) : v.toPrecision(2));

/** Four decimals, or two significant digits once that would round to zero. */
function formatP(p: number): string {
  if (p >= 0.0001) return p.toFixed(4);
  if (p === 0) return "< 1e−300";
  return minus(p.toExponential(1));
}

/** An interval's end, to enough decimals to show three digits of its margin, and never fewer than two. */
function bound(v: number, margin: number): string {
  const decimals = Math.min(8, Math.max(2, 2 - Math.floor(Math.log10(margin))));
  const text = v.toFixed(decimals);
  return Number(text) === 0 ? text.replace("-", "") : minus(text);
}

/**
 * Two columns pasted from a spreadsheet (or two rows of one), as the text of
 * the x and y lists. A header row is dropped. Null for anything else.
 */
function columns(text: string): [string, string] | null {
  const tabbed = text.includes("\t");
  let rows = text
    .split(/\r?\n/)
    .map((line) => (tabbed ? line.split("\t").map((cell) => cell.trim()) : line.trim().split(/[\s,;]+/)).filter(Boolean))
    .filter((cells) => cells.length > 0);
  const named = (cells: string[]) => cells.every((cell) => /\p{L}/u.test(cell) && !Number.isFinite(Number(cell)));

  // Two long rows: the first holds x and the second y.
  if (tabbed && rows.length === 2 && rows[0].length > 2 && rows[0].length === rows[1].length) {
    const lists = rows.map((cells) => (named(cells.slice(0, 1)) ? cells.slice(1) : cells).join(", "));
    return [lists[0], lists[1]];
  }
  if (rows.length > 0 && rows[0].length === 2 && named(rows[0])) rows = rows.slice(1);
  if (rows.length < 2 || rows.some((cells) => cells.length !== 2)) return null;
  return [rows.map((cells) => cells[0]).join(", "), rows.map((cells) => cells[1]).join(", ")];
}

/** A shared link (?x=1,2,3&y=2,4,5&at=4&show=slope) as calculator state. */
function fromSearch(search: string): State | null {
  const params = new URLSearchParams(search);
  const [x, y] = [params.get("x"), params.get("y")];
  if (x === null || y === null) return null;
  const list = (text: string) => text.split(",").join(", ");
  const show = STATS.find((s) => s.value === params.get("show"))?.value ?? "line";
  return { x: list(x), y: list(y), at: params.get("at") ?? "", show };
}

export default function RegressionCalculator({ look }: { look: CardLook }) {
  // The link's numbers show until the first edit; after that the edits are the state.
  const search = useUrlSearch();
  const shared = useMemo(() => fromSearch(search), [search]);
  const [edited, setEdited] = useState<State | null>(null);
  const state = edited ?? shared ?? EXAMPLE;
  const { show } = state;
  const set = (patch: Partial<State>) => setEdited({ ...state, ...patch });

  const x = useMemo(() => parseList(state.x), [state.x]);
  const y = useMemo(() => parseList(state.y), [state.y]);
  const atValue = state.at.trim() === "" ? null : Number(state.at);
  const atValid = atValue === null || (Number.isFinite(atValue) && Math.abs(atValue) <= MAX);
  const at = atValid ? atValue : null;

  const { fit, note: problem } = useMemo<{ fit: LinearFit | null; note: string | null }>(() => {
    const bad = x.bad ?? y.bad;
    const [nx, ny] = [x.values.length, y.values.length];
    if (bad !== null) return { fit: null, note: badEntry(bad) };
    if (nx === 0 || ny === 0) return { fit: null, note: null };
    if (nx !== ny) return { fit: null, note: `x and y need the same count. These have ${nx} and ${ny}.` };
    if (nx < 2) return { fit: null, note: "A line needs at least two points." };
    const fit = linearFit(x.values, y.values);
    if (!(fit.sxx > 0)) return { fit: null, note: "Every x is the same, so there is no line to fit." };
    return { fit, note: null };
  }, [x, y]);

  /** What a link to these inputs carries. Null while there is nothing to share, or too much. */
  const link = useMemo<Record<string, string> | null>(() => {
    if (!fit) return null;
    const lists = { x: x.values.join(","), y: y.values.join(",") };
    if (lists.x.length + lists.y.length > MAX_LINK) return null;
    return { ...lists, ...(at === null ? {} : { at: String(at) }), show };
  }, [fit, x, y, at, show]);

  // Only edits are written to the URL, so a shared link survives the first render.
  useEffect(() => {
    if (edited && link) replaceUrlSearch(link);
  }, [edited, link]);

  const results: Record<Stat, string> = { line: "—", slope: "—", intercept: "—", r: "—", r2: "—" };
  let steps: string[] = [];
  let rows: [label: string, value: string][] = [];
  const notes = problem ? [problem] : [];
  const predicted = fit && at !== null ? fit.slope * at + fit.intercept : null;
  if (fit) {
    const { slope, intercept, r, sxx, syy, sxy, sse, df } = fit;
    const related = Number.isFinite(r);
    const r2 = r * r;
    results.line = equation(slope, intercept);
    results.slope = shown(slope);
    results.intercept = shown(intercept);
    if (related) {
      results.r = `r = ${unit(r)}`;
      results.r2 = `R² = ${unit(r2)}`;
    }

    if (show === "line" && at !== null && predicted !== null) {
      const [b, a] = working([slope, Math.abs(intercept)], (b, a) => b * at + Math.sign(intercept) * a, shown(predicted));
      const rest = intercept === 0 ? "" : ` ${intercept < 0 ? "−" : "+"} ${a}`;
      steps = [`ŷ = ${b} × ${wrap(typed(at))}${rest} = ${shown(predicted)}`];
    } else if (show === "slope") {
      const [top, bottom] = working([sxy, sxx], (a, b) => a / b, results.slope);
      steps = [
        `x̄ = ${shown(fit.meanX)}, ȳ = ${shown(fit.meanY)}`,
        `Sxy = Σ(x − x̄)(y − ȳ) = ${top}`,
        `Sxx = Σ(x − x̄)² = ${bottom}`,
        `slope = Sxy / Sxx = ${top} / ${bottom} = ${results.slope}`,
      ];
    } else if (show === "intercept") {
      const [my, b, mx] = working([fit.meanY, slope, fit.meanX], (my, b, mx) => my - b * mx, results.intercept);
      steps = [`x̄ = ${mx}, ȳ = ${my}`, `intercept = ȳ − slope × x̄ = ${my} − ${wrap(b)} × ${wrap(mx)} = ${results.intercept}`];
    } else if (show === "r" && related) {
      const [top, a, b] = working([sxy, sxx, syy], (top, a, b) => top / Math.sqrt(a * b), unit(r), unit);
      steps = [
        `Sxy = Σ(x − x̄)(y − ȳ) = ${top}`,
        `Sxx = Σ(x − x̄)² = ${a}`,
        `Syy = Σ(y − ȳ)² = ${b}`,
        `r = Sxy / √(Sxx × Syy) = ${top} / √(${a} × ${b}) = ${unit(r)}`,
      ];
    } else if (show === "r2" && related) {
      const [left, total] = working([sse, syy], (left, total) => 1 - left / total, unit(r2), unit);
      steps = [
        `SSE = Σ(y − ŷ)² = ${left}`,
        `SST = Σ(y − ȳ)² = ${total}`,
        `R² = 1 − SSE / SST = 1 − ${left} / ${total} = ${unit(r2)}`,
      ];
    }

    if (at !== null && predicted !== null) {
      rows.push([`Prediction at x = ${typed(at)}`, shown(predicted)]);
      const first = x.values.reduce((a, b) => Math.min(a, b));
      const last = x.values.reduce((a, b) => Math.max(a, b));
      if (at < first || at > last) {
        notes.push(`${typed(at)} is outside the x values (${typed(first)} to ${typed(last)}), so this prediction is an extrapolation.`);
      }
    }
    if (!related) notes.push("Every y is the same, so r and R² are undefined.");
    else if (sse === 0) notes.push("Every point is on the line.");
    else if (df > 0) {
      const margin = criticalValue("t", 0.95, [df]) * fit.slopeSe;
      const t = slope / fit.slopeSe;
      const p = formatP(twoTail("t", t, [df]));
      rows = [
        ...rows,
        ["Slope, 95% CI", `${bound(slope - margin, margin)} to ${bound(slope + margin, margin)}`],
        [`Slope, t(${df}) = ${stat(t)}`, `p ${p.startsWith("<") ? p : `= ${p}`}`],
        ["Residual standard error", shown(fit.s)],
      ];
    }
  }

  const paste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const lists = columns(event.clipboardData.getData("text"));
    if (!lists) return;
    event.preventDefault();
    set({ x: lists[0], y: lists[1] });
  };

  return (
    <div className="space-y-8">
      <ToolCard title="Linear regression" look={look} footer={fit ? results.line : ""}>
        <div className="space-y-2">
          <ListCell
            label="x"
            name="x values, separated by commas, spaces or new lines"
            value={state.x}
            onChange={(text) => set({ x: text })}
            onPaste={paste}
            invalid={x.bad !== null}
            count={x.values.length}
            placeholder="x values, or paste both columns"
          />
          <ListCell
            label="y"
            name="y values, separated by commas, spaces or new lines"
            value={state.y}
            onChange={(text) => set({ y: text })}
            onPaste={paste}
            invalid={y.bad !== null}
            count={y.values.length}
            placeholder="y values"
          />
          <NumberCell
            label="Predict y at x"
            name="An x value to predict y at (optional)"
            value={state.at}
            onChange={(text) => set({ at: text })}
            invalid={!atValid}
            color={look.color}
            signed
          />
        </div>

        <div className="mt-5">
          <ScatterPlot
            xs={fit ? x.values : []}
            ys={fit ? y.values : []}
            line={fit}
            residuals={show === "r2"}
            mark={at !== null && predicted !== null ? [at, predicted] : null}
            fill="var(--color-dl)"
          />
        </div>

        <ToolActions
          className="mt-2"
          onExample={() => set({ x: EXAMPLE.x, y: EXAMPLE.y, at: EXAMPLE.at })}
          onClear={() => set({ x: "", y: "", at: "" })}
          canShare={link !== null}
        />
      </ToolCard>

      <section aria-label="Results">
        <ResultChoice
          legend="The line of best fit, slope, intercept, correlation and R squared. Choose one to see its working."
          name="show"
          options={STATS.map((s) => ({ ...s, text: results[s.value] }))}
          value={show}
          onChange={(s) => set({ show: s })}
          rows
        />

        {steps.length > 0 ? (
          <ol className="mt-3 space-y-0.5 font-mono text-xs text-[var(--muted)]">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : null}
        {notes.map((note) => (
          <p key={note} className="mt-2 text-sm">{note}</p>
        ))}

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
