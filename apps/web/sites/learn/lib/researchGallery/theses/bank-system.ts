import source from "./vn-banks-v4.json";
import { ridge } from "./deposit-model";

// Harvard Dataverse doi:10.7910/DVN/RIWA3B, v4, file 7677329 (CC0).
// Data!A:C,J:K,Q,U in original row order. Keep the MB text cell uncoerced in the extract.
export const archive = "https://dataverse.harvard.edu/api/access/datafile/7677329";
export const groups = ["SOCB", "JSCB", "FOCB"] as const;
export type BankGroup = typeof groups[number];
export const bankRows = source.map((cells, i) => {
  const [bank, year, group, raw, equity, assets, expense] = cells as [string, number, BankGroup, number | string, number, number | null, number | null];
  const deposits = typeof raw === "string" ? Number(raw.replaceAll(".", "")) : raw;
  const reason = bank === "VBSP" ? "policy" : !assets ? "missing" : deposits > assets ? "balance" :
    expense == null ? "cost" : "valid";
  return { bank, year, group, raw, deposits, equity, assets, expense, reason, row: i + 2 };
});
export type BankRow = typeof bankRows[number];
export const commercial = bankRows.filter(r => r.reason !== "policy");
export const codes = [...new Set(commercial.map(r => r.bank))].sort();
const avg = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
const index = new Map(commercial.map(row => [row.bank + row.year, row]));
export const annualModels = ["prior", "core", "cost", "interaction"] as const;
export type AnnualMethod = typeof annualModels[number];

export function trainingPanel(trim: boolean) {
  return commercial.flatMap(row => {
    const before = index.get(row.bank + (row.year - 1));
    const after = index.get(row.bank + (row.year + 1));
    if (row.reason !== "valid" || !before || !after || !before.assets || before.deposits > before.assets ||
      !after.assets || after.deposits > after.assets) return [];
    const prior = 100 * Math.log(row.deposits / before.deposits);
    const gap = 100 * Math.log(row.assets! / before.assets) - prior;
    const cost = 100 * row.expense! / row.deposits;
    if (trim && cost > 40) return [];
    const actual = 100 * Math.log(after.deposits / row.deposits);
    const x = [prior, Math.log(row.assets!), 100 * row.deposits / row.assets!, 100 * row.equity / row.assets!, gap, cost, gap * cost / 10];
    return [{ bank: row.bank, group: row.group, origin: row.year, target: after.year, x, actual, row: row.row }];
  });
}

type Panel = ReturnType<typeof trainingPanel>;
export function systemTest(panel: Panel, exclude: boolean, start: number) {
  const predictions = panel.filter(r => r.target >= start).flatMap(test => {
    const train = panel.filter(r => r.target <= test.origin && (!exclude || r.bank !== test.bank));
    if (train.length < 40) return [];
    const fit = (k: number) => ridge(train, test, k, 10).prediction;
    return [{ ...test, n: train.length, predictions: { prior: test.x[0]!, core: fit(5), cost: fit(6), interaction: fit(7) } }];
  });
  return predictions;
}
export type AnnualFold = ReturnType<typeof systemTest>[number];
export function performance(folds: AnnualFold[], model: AnnualMethod) {
  if (!folds.length) return null;
  const errors = folds.map(f => f.predictions[model] - f.actual);
  const byBank = [...new Set(folds.map(f => f.bank))].map(bank =>
    avg(folds.filter(f => f.bank === bank).map(f => Math.abs(f.predictions[model] - f.actual))));
  return { n: folds.length, mae: avg(errors.map(Math.abs)), macro: avg(byBank),
    bias: avg(errors), rmse: Math.sqrt(avg(errors.map(e => e * e))), banks: byBank.length };
}

// Demean by bank and year iteratively: a single subtraction of both means is wrong in an unbalanced panel.
export function withinEffect(panel: Panel) {
  const rows = panel.map(r => [r.actual, ...r.x.slice(1, 6)]);
  if (rows.length < 40) return null;
  const partitions = (["bank", "origin"] as const).map(k => {
    const groups = new Map<number | string, number[]>();
    panel.forEach((r, i) => {
      if (!groups.has(r[k])) groups.set(r[k], []);
      groups.get(r[k])!.push(i);
    });
    return [...groups.values()];
  });
  for (let step = 0; step < 100; step++) {
    let delta = 0;
    for (const partition of partitions) for (const ids of partition) {
      for (let j = 0; j < 6; j++) {
        const offset = avg(ids.map(i => rows[i]![j]!));
        delta = Math.max(delta, Math.abs(offset));
        for (const i of ids) rows[i]![j] = rows[i]![j]! - offset;
      }
    }
    if (delta < 1e-9) break;
    if (step === 99) return null;
  }
  // Partial out the four balance-sheet controls from both variables using orthogonal projections.
  const cols = rows[0]!.map((_, j) => rows.map(r => r[j]!));
  const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i]!, 0);
  for (let j = 1; j < 5; j++) {
    const basis = cols[j]!;
    const norm = dot(basis, basis);
    if (norm < 1e-10) return null;
    for (const k of [0, ...Array.from({ length: 5 - j }, (_, i) => j + 1 + i)]) {
      const slope = dot(basis, cols[k]!) / norm;
      cols[k] = cols[k]!.map((v, i) => v - slope * basis[i]!);
    }
  }
  const cost = cols[5]!, growth = cols[0]!;
  const divisor = dot(cost, cost);
  return divisor < 1e-10 ? null : dot(cost, growth) / divisor;
}
