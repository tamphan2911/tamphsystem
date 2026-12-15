import type { Balance } from "./deposit-panel";

export const models = ["seasonal", "history", "pressure", "mix", "interaction", "boost"] as const;
export type Model = typeof models[number];
export const growth = (current: number, previous: number) => 100 * (current / previous - 1);
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const mean = (values: number[]) => sum(values) / values.length;
const dot = (a: number[], b: number[]) => sum(a.map((v, j) => v * b[j]!));
type Example = { bank: string; target: string; origin: string; x: number[]; actual: number; base: number };

export function examples(rows: Balance[]) {
  const samples: Example[] = [];
  for (const bank of new Set(rows.map(row => row.bank))) {
    const series = rows.filter(row => row.bank === bank);
    // Only the label uses the target quarter. A seasonal change needs two levels four quarters back.
    for (let i = 5; i < series.length; i++) {
      const now = series[i - 1]!, previous = series[i - 2]!, next = series[i]!;
      if (now.casa == null) continue;
      const lag = growth(now.deposits, previous.deposits);
      const seasonal = growth(series[i - 4]!.deposits, series[i - 5]!.deposits);
      const gap = growth(now.assets, previous.assets) - lag;
      const share = 100 * now.deposits / now.assets;
      samples.push({ bank, target: next.period, origin: now.period, base: now.deposits,
        actual: growth(next.deposits, now.deposits),
        x: [seasonal, lag, share, gap, now.casa, (now.casa - 35) * gap / 10] });
    }
  }
  return samples;
}

// Solve (Z'Z + lambda I) beta = Z'(y - mean(y)) by Cholesky; lambda > 0 even with collinear columns.
function solve(matrix: number[][], rhs: number[]) {
  const lower = matrix.map(row => row.map(() => 0));
  const b: number[] = [];
  for (let i = 0; i < rhs.length; i++) {
    const row = lower[i]!;
    for (let j = 0; j <= i; j++) {
      const v = matrix[i]![j]! - dot(row.slice(0, j), lower[j]!);
      row[j] = j === i ? Math.sqrt(v) : v / lower[j]![j]!;
    }
    b[i] = (rhs[i]! - dot(b, row)) / row[i]!;
  }
  for (let i = rhs.length - 1; i >= 0; i--) {
    let v = b[i]!;
    for (let j = i + 1; j < rhs.length; j++) v -= lower[j]![i]! * b[j]!;
    b[i] = v / lower[i]![i]!;
  }
  return b;
}

export function ridge(training: { actual: number; x: number[] }[], test: { x: number[] }, size: number, penalty: number) {
  const intercept = mean(training.map(r => r.actual));
  const centered = training.map(r => r.actual - intercept);
  const columns = test.x.slice(0, size).map((value, j) => {
    const raw = training.map(row => row.x[j]!);
    const center = mean(raw);
    const scale = Math.sqrt(mean(raw.map(v => (v - center) ** 2)));
    const standardize = (n: number) => scale < 1e-10 ? 0 : (n - center) / scale;
    return { z: raw.map(standardize), value, center, scale, score: standardize(value) };
  });
  const matrix = columns.map((col, i) => columns.map((other, j) => dot(col.z, other.z) + (i === j ? penalty : 0)));
  const beta = solve(matrix, columns.map(col => dot(col.z, centered)));
  const terms = columns.map(({ value, center, scale, score }, j) => ({ value, center, scale, score, weight: beta[j]!, effect: score * beta[j]! }));
  return { intercept, terms, prediction: intercept + sum(terms.map(t => t.effect)) };
}

type Stump = { feature: number; split: number; left: number; right: number; effect: number };
function boost(training: Example[], test: Example) {
  const intercept = mean(training.map(row => row.actual));
  const residuals = training.map(row => row.actual - intercept);
  const steps: Stump[] = [];
  const orders = test.x.map((_, j) => training.map((_, i) => i).sort((a, b) => training[a]!.x[j]! - training[b]!.x[j]!));
  for (let round = 0; round < 20; round++) {
    let best: Stump | undefined;
    let gain = 1e-10;
    const total = sum(residuals), n = training.length;
    for (const [j, order] of orders.entries()) {
      let partial = 0;
      for (let k = 1; k <= n - 3; k++) {
        partial += residuals[order[k - 1]!]!;
        const a = training[order[k - 1]!]!.x[j]!, b = training[order[k]!]!.x[j]!;
        if (k < 3 || a === b) continue;
        const left = partial / k, right = (total - partial) / (n - k);
        const improvement = k * (n - k) / n * (left - right) ** 2;
        if (improvement <= gain) continue;
        gain = improvement;
        const split = (a + b) / 2;
        best = { feature: j, split, left, right, effect: 0.1 * (test.x[j]! <= split ? left : right) };
      }
    }
    if (!best) break;
    steps.push(best);
    for (const [i, row] of training.entries()) {
      residuals[i] = residuals[i]! - 0.1 * (row.x[best.feature]! <= best.split ? best.left : best.right);
    }
  }
  return { intercept, steps, prediction: intercept + sum(steps.map(s => s.effect)) };
}

export type Settings = { bank: string; holdout: boolean; penalty: number; horizon: number };
export const defaults: Settings = { bank: "VCB", holdout: false, penalty: 10, horizon: 8 };

export function backtest(rows: Balance[], config: Settings) {
  const all = examples(rows);
  const pool = config.holdout ? all.filter(row => row.bank !== config.bank) : all;
  return all.filter(row => row.bank === config.bank).slice(-config.horizon).flatMap(test => {
    const training = pool.filter(row => row.target <= test.origin);
    if (training.length < 6) return [];
    const fits = {
      history: ridge(training, test, 2, config.penalty),
      pressure: ridge(training, test, 4, config.penalty),
      mix: ridge(training, test, 5, config.penalty),
      interaction: ridge(training, test, 6, config.penalty),
      boost: boost(training, test),
    };
    const predictions: Record<Model, number> = {
      seasonal: test.x[0]!, history: fits.history.prediction, pressure: fits.pressure.prediction,
      mix: fits.mix.prediction, interaction: fits.interaction.prediction, boost: fits.boost.prediction,
    };
    return [{ ...test, fits, predictions, n: training.length,
      banks: [...new Set(training.map(r => r.bank))], last: training.map(r => r.target).sort().at(-1)! }];
  });
}
export type Fold = ReturnType<typeof backtest>[number];

export function scores(folds: Fold[], model: Model) {
  const errors = folds.map(fold => fold.predictions[model] - fold.actual);
  return { mae: mean(errors.map(Math.abs)), rmse: Math.sqrt(mean(errors.map(x => x ** 2))), bias: mean(errors) };
}

export function contrast(folds: Fold[], baseline: Model, candidate: Model) {
  if (!folds.length) return null;
  const differences = folds.map(f => Math.abs(f.predictions[baseline] - f.actual) - Math.abs(f.predictions[candidate] - f.actual));
  const omitted = differences.length < 2 ? [] : differences.map((_, i) => mean(differences.filter((_, j) => j !== i)));
  return { gain: mean(differences), wins: differences.filter(v => v > 0).length,
    range: omitted.length ? [Math.min(...omitted), Math.max(...omitted)] as const : null };
}
