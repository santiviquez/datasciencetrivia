import { placeLabel, type PlotLabel } from "@/lib/plot-labels";

const W = 100;
const H = 100;
/** How far past the outermost points each axis runs, as a share of their range, so no dot sits on an axis. */
const PAD = 0.08;

/** A label's height as a share of the plot's, with a little air. */
const LINE = 8;
/** An axis label longer than this is written in compact form. */
const LONGEST = 8;
const COMPACT = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 4 });

/**
 * Paired values as dots, with the line fitted through them. Drawn like
 * DensityCurve: the SVG stretches to its box, the strokes don't scale, and
 * the labels are HTML so the type stays the same size on a phone. Each axis
 * is labelled at the smallest and largest value on it.
 */
export default function ScatterPlot({
  xs,
  ys,
  line = null,
  residuals = false,
  mark = null,
  fill,
}: {
  xs: readonly number[];
  ys: readonly number[];
  /** The line to draw across the plot. */
  line?: { slope: number; intercept: number } | null;
  /** Draw each point's distance from the line. */
  residuals?: boolean;
  /** A point to pick out, such as a prediction. The axes stretch to reach it. */
  mark?: readonly [number, number] | null;
  fill: string;
}) {
  const n = Math.min(xs.length, ys.length);

  /** The stretch of an axis that holds its values, and where a value sits on it in percent. */
  const axis = (values: readonly number[], extra: number | null) => {
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < n; i++) {
      if (values[i] < min) min = values[i];
      if (values[i] > max) max = values[i];
    }
    if (extra !== null) {
      min = Math.min(min, extra);
      max = Math.max(max, extra);
    }
    // Nothing to plot, or values that are all the same, still need an axis.
    const none = !Number.isFinite(min);
    if (none) [min, max] = [0, 0];
    const flat = !(max > min);
    const pad = flat ? 1 : (max - min) * PAD;
    const lo = min - pad;
    const hi = max + pad;
    const ends = none ? [] : flat ? [min] : [min, max];
    // As many decimals as the length of the axis makes meaningful, without trailing zeros.
    const decimals = Math.min(12, Math.max(0, 2 - Math.floor(Math.log10(hi - lo))));
    const plain = (v: number) => String(Number(v.toFixed(decimals)));
    // Numbers too long to sit beside the plot are shortened (13.83B), unless that would make both ends read the same.
    const short = (v: number) => COMPACT.format(v);
    const long = ends.some((v) => plain(v).length > LONGEST) && new Set(ends.map(short)).size === ends.length;
    const fmt = (v: number) => (long ? short(v) : plain(v)).replace(/-/g, "−");
    return { ends, at: (v: number) => ((v - lo) / (hi - lo)) * 100, lo, hi, fmt };
  };
  const x = axis(xs, mark ? mark[0] : null);
  const y = axis(ys, mark ? mark[1] : null);
  const sx = (v: number) => ((x.at(v) / 100) * W).toFixed(2);
  const sy = (v: number) => (H - (y.at(v) / 100) * H).toFixed(2);

  // A dot is a stroke with round ends and next to no length, so it stays round however the plot is stretched.
  const dot = (px: number, py: number) => `M${sx(px)},${sy(py)}h0.01`;
  let dots = "";
  let sticks = "";
  for (let i = 0; i < n; i++) {
    dots += dot(xs[i], ys[i]);
    if (line && residuals) sticks += `M${sx(xs[i])},${sy(ys[i])}V${sy(line.intercept + line.slope * xs[i])}`;
  }
  const size = n <= 40 ? 8 : n <= 200 ? 6 : 4;

  // The line runs from one edge of the plot to another, so it is cut to the stretch of x where its y is on the axis.
  let ends: [number, number] | null = null;
  if (line) {
    const { slope, intercept } = line;
    const cuts = slope === 0 ? [x.lo, x.hi] : [(y.lo - intercept) / slope, (y.hi - intercept) / slope];
    const from = Math.max(x.lo, Math.min(...cuts));
    const to = Math.min(x.hi, Math.max(...cuts));
    const level = slope !== 0 || (intercept >= y.lo && intercept <= y.hi);
    if (level && to > from) ends = [from, to];
  }

  const across: PlotLabel[] = [];
  for (const v of x.ends) placeLabel(across, x.at(v), x.fmt(v));
  // Up the side, the larger value's label gives way when the two would touch.
  const up = y.ends.map((v) => ({ at: 100 - y.at(v), text: y.fmt(v) }));
  if (up.length === 2 && up[0].at - up[1].at < LINE) up.pop();

  return (
    <div aria-hidden="true" className="flex text-[11px] tabular-nums text-[var(--muted)]">
      <div className="relative mr-1.5 h-48 shrink-0">
        {up.map((l) => (
          <span key={l.at} className="invisible block h-0 whitespace-nowrap">
            {l.text}
          </span>
        ))}
        {up.map((l) => (
          <span key={l.at} className="absolute right-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${l.at}%` }}>
            {l.text}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="border-b-[2.5px] border-l-[2.5px] border-black">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-48 w-full">
            {sticks ? (
              <path d={sticks} fill="none" stroke={fill} strokeWidth={4} vectorEffect="non-scaling-stroke" />
            ) : null}
            {line && ends ? (
              <line
                x1={sx(ends[0])}
                x2={sx(ends[1])}
                y1={sy(line.intercept + line.slope * ends[0])}
                y2={sy(line.intercept + line.slope * ends[1])}
                stroke="#000"
                strokeWidth={2.5}
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
            {mark ? (
              <>
                <path d={dot(mark[0], mark[1])} stroke="#000" strokeWidth={17} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <path d={dot(mark[0], mark[1])} stroke={fill} strokeWidth={12} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </>
            ) : null}
            <path d={dots} stroke="#000" strokeWidth={size} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="relative mt-1 h-4">
          {across.map((l) => (
            <span key={l.at} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${l.at}%` }}>
              {l.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
