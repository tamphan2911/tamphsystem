import type { Demo } from "./deep-model";

export type DemoInput = { key: string; values: (number | null)[] };
export type DemoResult = DemoInput & { value: number | null; secondary: number | null; flag: boolean };
export type DemoError = "format" | "limit" | "duplicate" | "domain" | "calendar";

export function normalizeSpotCandles(raw: string): string {
  const lines = raw.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  const first = lines[0]?.split(",") ?? [];
  if (first.length !== 12 || raw.length > 500_000) return raw;
  const header = /^open[ _]?time$/i.test(first[0]?.trim() ?? "");
  if (!header && !/^\d{13}(?:\d{3})?$/.test(first[0] ?? "")) return raw;
  const observations = header ? lines.slice(1) : lines;
  if (observations.length > 1500) return raw;
  const values = [];
  for (const line of observations) {
    const fields = line.split(",");
    const [epoch, open, , , close] = fields;
    if (fields.length !== 12 || !epoch || !/^\d{13}(?:\d{3})?$/.test(epoch)) return raw;
    const time = Number(epoch) / (epoch.length === 16 ? 1_000 : 1);
    values.push(`${new Date(time).toISOString()},${open},${close}`);
  }
  return ["utc,open,close", ...values].join("\n");
}

export function parseDemoTable(raw: string, columns: number): { rows: DemoInput[] } | { error: DemoError; line?: number } {
  if (raw.length > 120_000) return { error: "limit" };
  const lines = raw.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines.length > 1501) return { error: "limit" };
  const separator = lines[0]?.includes("\t") ? "\t" : ",";
  if (lines.length < 2 || lines[0]?.split(separator).length !== columns) return { error: "format" };
  const rows: DemoInput[] = [];
  const keys = new Set<string>();
  // This import format is a deliberately flat table: labels cannot contain separators or quotes.
  for (const [i, line] of lines.slice(1).entries()) {
    if (!line.trim()) return { error: "format", line: i + 2 };
    const cells = line.split(separator).map((cell) => cell.trim());
    if (cells.length !== columns || !cells[0] || cells[0].length > 60 || /[",\t]/.test(cells[0])) return { error: "format", line: i + 2 };
    if (keys.has(cells[0])) return { error: "duplicate", line: i + 2 };
    keys.add(cells[0]);
    const fields = cells.slice(1);
    if (fields.some((cell) => cell && (!/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(cell) || !Number.isFinite(Number(cell))))) return { error: "format", line: i + 2 };
    rows.push({ key: cells[0], values: fields.map((cell) => cell ? Number(cell) : null) });
  }
  return rows.length ? { rows } : { error: "format" };
}

export function runDemo(kind: Demo["kind"], rows: DemoInput[], threshold: number): { results: DemoResult[] } | { error: DemoError; line?: number } {
  const results: DemoResult[] = [];
  let sum = 0;
  let lastTime: number | undefined;
  let date: string | undefined;
  for (const [i, row] of rows.entries()) {
    const [a = null, b = null, c = null, d = null] = row.values;
    const [prevA = null, prevB = null, prevC = null, prevD = null] = rows[i - 1]?.values ?? [];
    let value: number | null = null;
    let secondary: number | null = null;
    let flag = false;
    switch (kind) {
      case "growth":
        if (a === null || a < 0) return { error: "domain", line: i + 2 };
        if (prevA !== null && prevA > 0) value = 100 * (a / prevA - 1);
        break;
      case "ratio":
        if (a === null || b === null || a <= 0 || b < 0 || b > a) return { error: "domain", line: i + 2 };
        value = 100 * b / a;
        flag = value < threshold;
        break;
      case "reconcile":
      case "spread":
        if (a === null || b === null) return { error: "domain", line: i + 2 };
        value = kind === "reconcile" ? b - a : a - b;
        flag = Math.abs(value) > threshold;
        break;
      case "dupont":
        if (!/^\d{4}$/.test(row.key) || (i > 0 && Number(row.key) !== Number(rows[i - 1]?.key) + 1)) return { error: "calendar", line: i + 2 };
        if (a === null || b === null || c === null || d === null || a <= 0 || c <= 0 || d <= 0) return { error: "domain", line: i + 2 };
        if (prevC !== null && prevD !== null) {
          const averageAssets = (c + prevC) / 2, averageEquity = (d + prevD) / 2;
          value = (100 * (b / a)) * (a / averageAssets) * (averageAssets / averageEquity);
          secondary = 100 * b / averageEquity;
        }
        break;
      case "divergence":
        if (!/^\d{4}$/.test(row.key) || (i > 0 && Number(row.key) !== Number(rows[i - 1]?.key) + 1)) return { error: "calendar", line: i + 2 };
        if (a !== null && prevA !== null) value = a - prevA;
        if (b !== null && prevB !== null) secondary = b - prevB;
        flag = value !== null && secondary !== null && value * secondary < 0;
        break;
      case "variance": {
        const time = Date.parse(row.key);
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:(?:00)(?:\.000)?Z$/.test(row.key) || !Number.isFinite(time) || !new Date(time).toISOString().startsWith(row.key.slice(0, 19)) || time % 300_000 !== 0 ||
          (date !== undefined && row.key.slice(0, 10) !== date) || (lastTime !== undefined && time - lastTime !== 300_000)) {
          return { error: "calendar", line: i + 2 };
        }
        if (a === null || b === null || a <= 0 || b <= 0) return { error: "domain", line: i + 2 };
        date = row.key.slice(0, 10);
        lastTime = time;
        sum += 10_000 * Math.log(b / a) ** 2;
        value = sum;
        break;
      }
    }
    if ((value !== null && !Number.isFinite(value)) || (secondary !== null && !Number.isFinite(secondary))) return { error: "domain", line: i + 2 };
    results.push({ ...row, value, secondary, flag });
  }
  return { results };
}
