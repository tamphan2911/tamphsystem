import { parseDemoTable } from "./demo-calculations";

export const firmHeader = "ticker_year,revenue,profit,assets,equity";
export const hpg = `HPG_2021,149680,34521,178236,90781
HPG_2022,141409,8444,170336,96113
HPG_2023,118953,6800,187783,102836
HPG_2024,138855,12020,224490,114647
HPG_2025,156116,15515,257922,131220`;
export function firmSample(fpt: string) {
  return [firmHeader, ...fpt.split("\n").slice(1).map(row => "FPT_" + row), hpg].join("\n");
}
export type Profile = { key: string; ticker: string; year: number; roe: number; parts: number[] };
export function profiles(input: string) {
  const table = parseDemoTable(input, 5);
  if ("error" in table || input.replace(/^\uFEFF/,"").split(/\r?\n/)[0]?.replaceAll("\t", ",") !== firmHeader) return null;
  const byKey = new Map(table.rows.map(r => [r.key, r.values]));
  const points: Profile[] = [];
  let openings = 0, invalid = 0;
  for (const { key, values } of table.rows) {
    if (!/^[A-Z][A-Z0-9]{1,9}_(19|20)\d\d$/.test(key) || values.some(v => v != null && Math.abs(v) > 1e12)) return null;
    const [ticker, date] = key.split("_");
    const year = Number(date);
    const last = byKey.get(ticker + "_" + (year - 1));
    if (!last) { openings++; continue; }
    const [sales, profit, assets, equity] = values;
    if (sales == null || sales <= 0 || profit == null || !assets || !equity || !last[2] || !last[3] ||
      Math.min(assets, equity, last[2], last[3]) <= 0) { invalid++; continue; }
    const a = (assets + last[2]) / 2, e = (equity + last[3]) / 2;
    const parts = [100 * profit / sales, sales / a, a / e];
    const roe = 100 * profit / e;
    if (![roe,...parts].every(v => Number.isFinite(v) && Math.abs(v) <= 1e8)) return null;
    points.push({ key, ticker: ticker!, year, roe, parts });
  }
  return { points, openings, invalid };
}

// Average each component's marginal change over all six possible replacement orders.
export function bridge(from: Profile, to: Profile) {
  const changes = [0, 0, 0];
  const product = (v: number[]) => v[0]! * v[1]! * v[2]!;
  for (const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]) {
    const state = [...from.parts];
    for (const j of order) {
      const before = product(state);
      state[j] = to.parts[j]!;
      changes[j] = changes[j]! + (product(state) - before) / 6;
    }
  }
  return changes;
}

export function peerTests(points: Profile[], k: number, holdout: boolean) {
  const index = new Map(points.map(r => [r.key, r]));
  const pairs = points.flatMap(row => {
    const next = index.get(row.ticker + "_" + (row.year + 1));
    return next ? [{ ...row, actual: next.roe }] : [];
  });
  return pairs.flatMap(row => {
    const train = pairs.filter(p => p.year < row.year && (!holdout || p.ticker !== row.ticker));
    if (train.length < Math.max(2, k)) return [];
    const scale = row.parts.map((_, j) => {
      const mean = train.reduce((s, p) => s + p.parts[j]!, 0) / train.length;
      return Math.sqrt(train.reduce((s,p) => s + (p.parts[j]! - mean) ** 2, 0) / train.length);
    });
    const nearest = train.map(p => ({ key: p.key, actual: p.actual,
      distance: Math.sqrt(p.parts.reduce((s, v, i) => s + (scale[i]! ? ((v - row.parts[i]!) / scale[i]!) ** 2 : 0), 0)),
    })).sort((a,b) => a.distance - b.distance || a.key.localeCompare(b.key)).slice(0,k);
    return [{ ...row, nearest, estimate: nearest.reduce((s,r) => s + r.actual, 0) / k }];
  });
}
