import { parseDemoTable } from "./demo-calculations";

const deck = "https://www.vietcombank.com.vn/-/media/Project/VCB-Sites/VCB/Nha-Dau-tu/Files/KQKD-quy/";
const tcb = "https://techcombank.com/content/dam/techcombank/public-site/documents/";
export const releases = {
  tcb: ["TCB · FY21, 1Q23, FY23, FY25, 9M26", "https://techcombank.com/en/investors/financial-information/highlights"],
  earlier: ["TCB · 3Q24, p. 10", tcb + "3q24-techcombank-press-release.pdf#page=10"],
  later: ["TCB · 1Q25, p. 11", tcb + "techcombank-thong-cao-bao-chi-kqkd-1q25.pdf#page=11"],
  balances23: ["VCB · 2Q23, p. 36", "https://portal.vietcombank.com.vn/content/en-us/Investors/Investors/Investor%20Presentations/Presentations/2023/2Q2023_VCB%20Investors%20Presentation_Full.pdf#page=36"],
  mix23: ["VCB · 1Q24, p. 31", deck + "2024/240610_Victory_WS1_NDR-deck_vF-Upload.pdf#page=31"],
  mix24: ["VCB · 1Q25, p. 10", deck + "2025/1Q2025_VCB-Investors-Presentation_Upload.pdf?ts=00010101000000#page=10"],
  balances24: ["VCB · 1Q25, p. 15", deck + "2025/1Q2025_VCB-Investors-Presentation_Upload.pdf?ts=00010101000000#page=15"],
  mix25: ["VCB · 1Q26, p. 9", deck + "2026/1Q2026_VCB-Investors-Presentation---EN-PUBLIC.pdf?ts=20260528074015#page=9"],
  balances25: ["VCB · 1Q26, p. 16", deck + "2026/1Q2026_VCB-Investors-Presentation---EN-PUBLIC.pdf?ts=20260528074015#page=16"],
} as const;

export type Vintage = "later" | "earlier" | "local";
export type Balance = { bank: string; period: string; deposits: number; assets: number; casa: number | null };
export const header = "bank_period,deposits_bn,assets_bn,casa_pct";
export function sourceKeys(bank: string, period: string, vintage: Vintage): (keyof typeof releases)[] {
  if (vintage === "local") return [];
  if (bank === "TCB") return [period >= "2024Q1" && period <= "2024Q3" ? vintage : "tcb"];
  if (period < "2023Q1") return ["balances23"];
  if (period < "2024Q1") return [period <= "2023Q2" ? "balances23" : "balances24", "mix23"];
  if (period < "2025Q1") return ["balances24", "mix24"];
  return ["balances25", "mix25"];
}

// Keep the two published comparisons paired: both the deposits and the reported CASA ratio differ.
export function samplePanel(vintage: Exclude<Vintage, "local">) {
  const comparison = vintage === "earlier" ? `TCB_2024Q1,458041,885653,42.5
TCB_2024Q2,481860,908307,40.3
TCB_2024Q3,494954,927053,40.5` : `TCB_2024Q1,467589,885653,41.7
TCB_2024Q2,495977,908307,39.2
TCB_2024Q3,514467,927053,38.9`;
  return `${header}
TCB_2020Q4,277459,439603,46.1
TCB_2021Q1,287446,462823,44.2
TCB_2021Q2,289335,504304,46.1
TCB_2021Q3,316376,541635,49
TCB_2021Q4,314753,568811,50.5
TCB_2022Q1,328914,615270,50.4
TCB_2022Q2,321634,623739,47.5
TCB_2022Q3,318919,671354,46.5
TCB_2022Q4,358404,699033,37
TCB_2023Q1,387298,723518,32
TCB_2023Q2,381947,732470,34.9
TCB_2023Q3,409045,781279,33.6
TCB_2023Q4,454661,849482,39.9
${comparison}
TCB_2024Q4,564536,978799,40.8
TCB_2025Q1,569855,989216,39.4
TCB_2025Q2,589078,1037645,41.1
TCB_2025Q3,638453,1129570,42.5
TCB_2025Q4,665550,1192344,40.4
TCB_2026Q1,650921,1190454,37.9
VCB_2022Q2,1195392,1602392,
VCB_2022Q3,1197151,1649664,
VCB_2022Q4,1243468,1814188,
VCB_2023Q1,1281488,1846431,28.7
VCB_2023Q2,1326854,1704273,28.1
VCB_2023Q3,1349007,1731306,29.5
VCB_2023Q4,1395698,1839613,33.1
VCB_2024Q1,1347326,1773714,33
VCB_2024Q2,1374683,1905639,32
VCB_2024Q3,1430071,1932362,33
VCB_2024Q4,1514665,2085397,35
VCB_2025Q1,1509113,2109261,33.4
VCB_2025Q2,1586683,2217941,34.8
VCB_2025Q3,1611967,2378186,33.3
VCB_2025Q4,1672534,2441929,33.7
VCB_2026Q1,1682032,2550963,32.6`;
}

export function quarterIndex(period: string) {
  return Number(period.slice(0, 4)) * 4 + Number(period.slice(-1));
}

export function readPanel(csv: string): { rows: Balance[] } | { error: "format" | "range" | "gap" | "size"; line?: number } {
  if (csv.length > 40000 || csv.trim().split("\n").length > 501) return { error: "size" };
  if (csv.replace(/^\uFEFF/, "").split(/\r?\n/)[0]?.replaceAll("\t", ",") !== header) return { error: "format", line: 1 };
  const table = parseDemoTable(csv, 4);
  if ("error" in table) return { error: "format", line: table.line };
  const rows: Balance[] = [];
  const previous = new Map<string, number>();
  for (const [i, { key, values }] of table.rows.entries()) {
    const [bank, period] = key.split("_");
    if (!bank || !period || !/^[A-Z][A-Z0-9]{1,9}_(19|20)\d\dQ[1-4]$/.test(key)) return { error: "format", line: i + 2 };
    const [deposits, assets, casa] = values;
    if (!deposits || !assets || deposits < 1 || deposits > assets || assets > 1e10 || (casa != null && (casa < 0 || casa > 100))) return { error: "range", line: i + 2 };
    const q = quarterIndex(period);
    if (previous.has(bank) && previous.get(bank) !== q - 1) return { error: "gap", line: i + 2 };
    previous.set(bank, q);
    rows.push({ bank, period, deposits, assets, casa: casa ?? null });
  }
  return { rows };
}
