/**
 * Probability distributions for the calculators (normal, Student's t,
 * chi-square, F and binomial) and summaries of a list of numbers.
 *
 * Pure functions with no React in them. Tail probabilities are computed
 * directly (never as 1 − CDF), so a p-value of 1e-12 keeps its digits.
 * `scripts/check-stats.mjs` checks every function against reference values.
 */

const EPS = 1e-15;
const TINY = 1e-300;
const MAX_ITER = 100_000;

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
  1.5056327351493116e-7,
];

/** ln Γ(x) for x > 0 (Lanczos, g = 7). */
export function logGamma(x: number): number {
  if (x < 0.5) {
    // Reflection: Γ(x)·Γ(1 − x) = π / sin(πx)
    return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  }
  const z = x - 1;
  let sum = LANCZOS[0];
  for (let i = 1; i < LANCZOS.length; i++) sum += LANCZOS[i] / (z + i);
  const t = z + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(sum);
}

/** Lower regularized incomplete gamma P(a, x) by its series. Best for x < a + 1. */
function gammaSeries(a: number, x: number): number {
  let term = 1 / a;
  let sum = term;
  for (let n = 1; n < MAX_ITER; n++) {
    term *= x / (a + n);
    sum += term;
    if (Math.abs(term) < Math.abs(sum) * EPS) break;
  }
  return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
}

/** Upper regularized incomplete gamma Q(a, x) by a continued fraction. Best for x ≥ a + 1. */
function gammaFraction(a: number, x: number): number {
  let b = x + 1 - a;
  let c = 1 / TINY;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < MAX_ITER; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < TINY) d = TINY;
    c = b + an / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    const delta = d * c;
    h *= delta;
    if (Math.abs(delta - 1) < EPS) break;
  }
  return h * Math.exp(-x + a * Math.log(x) - logGamma(a));
}

/** Regularized lower incomplete gamma P(a, x). */
export function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  return x < a + 1 ? gammaSeries(a, x) : 1 - gammaFraction(a, x);
}

/** Regularized upper incomplete gamma Q(a, x) = 1 − P(a, x). */
export function gammaQ(a: number, x: number): number {
  if (x <= 0) return 1;
  return x < a + 1 ? 1 - gammaSeries(a, x) : gammaFraction(a, x);
}

function betaFraction(a: number, b: number, x: number): number {
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < TINY) d = TINY;
  d = 1 / d;
  let h = d;
  for (let m = 1; m < MAX_ITER; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < TINY) d = TINY;
    c = 1 + aa / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < TINY) d = TINY;
    c = 1 + aa / c;
    if (Math.abs(c) < TINY) c = TINY;
    d = 1 / d;
    const delta = d * c;
    h *= delta;
    if (Math.abs(delta - 1) < EPS) break;
  }
  return h;
}

/** Regularized incomplete beta I_x(a, b). */
export function betaI(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(
    logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x),
  );
  return x < (a + 1) / (a + b + 2)
    ? (front * betaFraction(a, b, x)) / a
    : 1 - (front * betaFraction(b, a, 1 - x)) / b;
}

export type Distribution = "z" | "t" | "chi2" | "f";

/** Degrees of freedom: none for z, one for t and chi-square, two for F. */
export type Df = readonly number[];

/** P(X ≥ x): the right-tail probability. */
export function upperTail(dist: Distribution, x: number, df: Df = []): number {
  switch (dist) {
    case "z":
      return x >= 0 ? 0.5 * gammaQ(0.5, (x * x) / 2) : 1 - 0.5 * gammaQ(0.5, (x * x) / 2);
    case "t": {
      const v = df[0];
      const half = 0.5 * betaI(v / 2, 0.5, v / (v + x * x));
      return x >= 0 ? half : 1 - half;
    }
    case "chi2":
      return x <= 0 ? 1 : gammaQ(df[0] / 2, x / 2);
    case "f": {
      const [d1, d2] = df;
      return x <= 0 ? 1 : betaI(d2 / 2, d1 / 2, d2 / (d2 + d1 * x));
    }
  }
}

/** P(X ≤ x): the left-tail probability. */
export function lowerTail(dist: Distribution, x: number, df: Df = []): number {
  switch (dist) {
    case "z":
    case "t":
      return upperTail(dist, -x, df);
    case "chi2":
      return x <= 0 ? 0 : gammaP(df[0] / 2, x / 2);
    case "f": {
      const [d1, d2] = df;
      return x <= 0 ? 0 : betaI(d1 / 2, d2 / 2, (d1 * x) / (d1 * x + d2));
    }
  }
}

/**
 * P(a ≤ Z ≤ b) for a standard normal and finite a ≤ b, taken from whichever
 * tails are small, so an interval far from the mean keeps its digits.
 */
export function normalBetween(a: number, b: number): number {
  if (!(b > a)) return 0;
  if (a >= 0) return upperTail("z", a) - upperTail("z", b);
  if (b <= 0) return lowerTail("z", b) - lowerTail("z", a);
  return 1 - lowerTail("z", a) - upperTail("z", b);
}

/** Two-tailed p-value, 2 · P(X ≥ |x|). Only defined for the symmetric distributions. */
export function twoTail(dist: "z" | "t", x: number, df: Df = []): number {
  return Math.min(1, 2 * upperTail(dist, Math.abs(x), df));
}

/** Probability density, for drawing the curve. */
export function density(dist: Distribution, x: number, df: Df = []): number {
  switch (dist) {
    case "z":
      return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
    case "t": {
      const v = df[0];
      return Math.exp(
        logGamma((v + 1) / 2) - logGamma(v / 2) - 0.5 * Math.log(v * Math.PI) -
          ((v + 1) / 2) * Math.log1p((x * x) / v),
      );
    }
    case "chi2": {
      const k = df[0];
      if (x <= 0) return 0;
      return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.LN2 - logGamma(k / 2));
    }
    case "f": {
      const [d1, d2] = df;
      if (x <= 0) return 0;
      const logBeta = logGamma(d1 / 2) + logGamma(d2 / 2) - logGamma((d1 + d2) / 2);
      return Math.exp(
        0.5 * (d1 * Math.log(d1 * x) + d2 * Math.log(d2) - (d1 + d2) * Math.log(d1 * x + d2)) -
          Math.log(x) - logBeta,
      );
    }
  }
}

/** The x with P(X ≥ x) = p: the critical value for a right-tailed test at level p. */
export function upperQuantile(dist: Distribution, p: number, df: Df = []): number {
  const symmetric = dist === "z" || dist === "t";
  if (symmetric && p === 0.5) return 0;
  if (symmetric && p > 0.5) return -upperQuantile(dist, 1 - p, df);
  // Whether x is still short of the quantile. Past the median the lower tail is the small one and
  // carries the digits (the upper tail there is 1 minus it), so the search reads whichever is small.
  const short = (x: number) => (p > 0.5 ? lowerTail(dist, x, df) < 1 - p : upperTail(dist, x, df) > p);
  let lo = 0;
  let hi = 1;
  while (short(hi) && hi < 1e12) {
    lo = hi;
    hi *= 2;
  }
  // The width is judged against the value itself, so a quantile far below 1 keeps its digits.
  for (let i = 0; i < 1100 && hi - lo > 1e-13 * hi; i++) {
    const mid = (lo + hi) / 2;
    if (short(mid)) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * P(X = k) for the number of successes in n independent trials that each
 * succeed with probability p: C(n, k) p^k (1 − p)^(n − k), built from
 * logarithms so that large n neither overflows nor underflows on the way.
 */
export function binomialPmf(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  return Math.exp(
    logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log1p(-p),
  );
}

/** P(X ≤ k) for a binomial count, through the incomplete beta function, so no terms are summed. */
export function binomialLower(k: number, n: number, p: number): number {
  if (k < 0) return 0;
  if (k >= n) return 1;
  return betaI(n - k, k + 1, 1 - p);
}

/** P(X ≥ k) for a binomial count. Computed directly, so a small upper tail keeps its digits. */
export function binomialUpper(k: number, n: number, p: number): number {
  if (k <= 0) return 1;
  if (k > n) return 0;
  return betaI(k, n - k + 1, p);
}

/** A confidence interval, with the critical value that set its width. */
export interface Interval {
  lower: number;
  upper: number;
  critical: number;
}

/** The z or t value that leaves `level` (between 0 and 1) in the middle of the distribution. */
export function criticalValue(dist: "z" | "t", level: number, df: Df = []): number {
  return upperQuantile(dist, (1 - level) / 2, df);
}

/** mean ± critical × sd / √n. The t interval uses n − 1 degrees of freedom. */
export function meanInterval(dist: "z" | "t", mean: number, sd: number, n: number, level: number): Interval {
  const critical = criticalValue(dist, level, dist === "t" ? [n - 1] : []);
  const margin = (critical * sd) / Math.sqrt(n);
  return { lower: mean - margin, upper: mean + margin, critical };
}

/**
 * The interval for a proportion of `successes` out of n. "wald" is the
 * textbook normal approximation, p ± z √(p(1 − p)/n). "wilson" is the score
 * interval, which holds up with small samples and proportions near 0 or 1.
 */
export function proportionInterval(
  method: "wald" | "wilson",
  successes: number,
  n: number,
  level: number,
): Interval {
  const z = criticalValue("z", level);
  const p = successes / n;
  const spread = (p * (1 - p)) / n;
  const scale = method === "wilson" ? 1 + (z * z) / n : 1;
  const centre = method === "wilson" ? (p + (z * z) / (2 * n)) / scale : p;
  const half = (z * Math.sqrt(method === "wilson" ? spread + (z * z) / (4 * n * n) : spread)) / scale;
  return { lower: Math.max(0, centre - half), upper: Math.min(1, centre + half), critical: z };
}

/** What a standard deviation is built from. */
export interface Spread {
  n: number;
  sum: number;
  mean: number;
  /** The sum of squared deviations from the mean. */
  ss: number;
}

/** The count, sum, mean and sum of squared deviations of a list of numbers. */
export function spread(values: readonly number[]): Spread {
  const n = values.length;
  let sum = 0;
  for (const v of values) sum += v;
  // Typed decimals are not exact in binary: 0.1 + 0.1 + 0.1 over 3 lands a hair off 0.1, and the
  // list would seem to vary. When every value is the same, the mean is that value.
  const mean = n > 0 && values.every((v) => v === values[0]) ? values[0] : sum / n;
  let ss = 0;
  for (const v of values) ss += (v - mean) ** 2;
  return { n, sum, mean, ss };
}

/** The sum of squares over n − 1 for a sample (Bessel's correction), over n for a whole population. */
export function variance({ ss, n }: Spread, sample: boolean): number {
  return ss / (sample ? n - 1 : n);
}

/** What a t-test needs to know about a sample: its mean, sample standard deviation and size. */
export interface Sample {
  mean: number;
  sd: number;
  n: number;
}

/** A list of numbers as a sample. */
export function sampleOf(values: readonly number[]): Sample {
  const s = spread(values);
  return { mean: s.mean, sd: Math.sqrt(variance(s, true)), n: s.n };
}

/** A t statistic, with the difference it tests, that difference's standard error and the degrees of freedom. */
export interface TTest {
  diff: number;
  se: number;
  t: number;
  df: number;
}

/** One sample's mean against `mu`. A paired test is this on the differences, against 0. */
export function oneSampleT({ mean, sd, n }: Sample, mu = 0): TTest {
  const diff = mean - mu;
  const se = sd / Math.sqrt(n);
  return { diff, se, t: diff / se, df: n - 1 };
}

/** The standard deviation two samples share, if they share one: their variances averaged by degrees of freedom. */
export function pooledSd(a: Sample, b: Sample): number {
  return Math.sqrt(((a.n - 1) * a.sd ** 2 + (b.n - 1) * b.sd ** 2) / (a.n + b.n - 2));
}

/**
 * Two independent samples. Welch's test lets the variances differ and takes
 * its degrees of freedom from the Welch–Satterthwaite formula. Student's
 * pools the two variances into one.
 */
export function twoSampleT(a: Sample, b: Sample, pooled = false): TTest {
  const diff = a.mean - b.mean;
  if (pooled) {
    const se = pooledSd(a, b) * Math.sqrt(1 / a.n + 1 / b.n);
    return { diff, se, t: diff / se, df: a.n + b.n - 2 };
  }
  const va = a.sd ** 2 / a.n;
  const vb = b.sd ** 2 / b.n;
  const se = Math.sqrt(va + vb);
  return { diff, se, t: diff / se, df: (va + vb) ** 2 / (va ** 2 / (a.n - 1) + vb ** 2 / (b.n - 1)) };
}

/**
 * The value a fraction p of the way through a sorted list, interpolating
 * between neighbours: p = 0.5 is the median, 0.25 and 0.75 the quartiles.
 * The convention of Excel's QUARTILE.INC, NumPy and R's default.
 */
export function sampleQuantile(sorted: readonly number[], p: number): number {
  const at = (sorted.length - 1) * p;
  const below = Math.floor(at);
  const above = Math.ceil(at);
  return sorted[below] + (sorted[above] - sorted[below]) * (at - below);
}

/** The values of a sorted list that occur most often, and how often. No modes when no value repeats. */
export function modes(sorted: readonly number[]): { values: number[]; count: number } {
  let values: number[] = [];
  let count = 1;
  for (let start = 0; start < sorted.length; ) {
    let end = start + 1;
    while (end < sorted.length && sorted[end] === sorted[start]) end++;
    const run = end - start;
    if (run > count) {
      values = [sorted[start]];
      count = run;
    } else if (run === count && run > 1) {
      values.push(sorted[start]);
    }
    start = end;
  }
  return { values, count };
}

/** A list's mean, with a second pass so a large shared offset (years, say) doesn't cost digits. */
function centre(values: readonly number[]): number {
  let sum = 0;
  for (const v of values) sum += v;
  const mean = sum / values.length;
  let rest = 0;
  for (const v of values) rest += v - mean;
  return mean + rest / values.length;
}

/** A least squares line through paired x and y values, with what its working and its tests are built from. */
export interface LinearFit {
  n: number;
  meanX: number;
  meanY: number;
  /** The sums of squared deviations of x and of y, and of their products. */
  sxx: number;
  syy: number;
  sxy: number;
  slope: number;
  intercept: number;
  /** Pearson's correlation of x and y. NaN when y doesn't vary. */
  r: number;
  /** The sum of squared residuals: exactly 0 when every point is on the line. */
  sse: number;
  /** The degrees of freedom the residuals have left, n − 2. */
  df: number;
  /** The residual standard error, then the standard errors of the slope and the intercept. NaN without a degree of freedom. */
  s: number;
  slopeSe: number;
  interceptSe: number;
}

/** Simple linear regression of y on x by least squares. The x values have to vary. */
export function linearFit(xs: readonly number[], ys: readonly number[]): LinearFit {
  const n = xs.length;
  const meanX = centre(xs);
  const meanY = centre(ys);
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  // Where the products cancel, or the line passes through the origin, rounding leaves a trace of a slope or an intercept.
  if (Math.abs(sxy) <= 1e-13 * Math.sqrt(sxx) * Math.sqrt(syy)) sxy = 0;
  const slope = sxy / sxx;
  let intercept = meanY - slope * meanX;
  if (Math.abs(intercept) <= 1e-13 * Math.max(Math.abs(meanY), Math.abs(slope * meanX))) intercept = 0;

  // Summed from the residuals themselves, which keeps its digits when the fit is close.
  let sse = 0;
  let size = 0;
  for (let i = 0; i < n; i++) {
    const e = ys[i] - meanY - slope * (xs[i] - meanX);
    sse += e * e;
    size = Math.max(size, Math.abs(ys[i]), Math.abs(slope * xs[i]));
  }
  // Points exactly on a line leave only rounding behind.
  const exact = sse <= n * (1e-13 * size) ** 2;
  if (exact) sse = 0;

  const r = exact && syy > 0 ? Math.sign(sxy) : Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx) / Math.sqrt(syy)));
  const df = n - 2;
  const s = df > 0 ? Math.sqrt(sse / df) : NaN;
  return {
    n,
    meanX,
    meanY,
    sxx,
    syy,
    sxy,
    slope,
    intercept,
    r,
    sse,
    df,
    s,
    slopeSe: s / Math.sqrt(sxx),
    interceptSe: s * Math.sqrt(1 / n + meanX ** 2 / sxx),
  };
}
