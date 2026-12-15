import assert from "node:assert/strict";
import test from "node:test";
import { getThesis, thesisCatalogs } from "./researchGallery/theses";
import { isPublicLearnPath } from "./publicRoutes";
import { detailedFintech } from "./researchGallery/theses/deep-fintech";
import { normalizeSpotCandles, parseDemoTable, runDemo } from "./researchGallery/theses/demo-calculations";
import type { Demo } from "./researchGallery/theses/deep-model";

const getDemo = (kind: Demo["kind"]) => {
  const demo = Object.values(detailedFintech).find((study) => study?.demo.kind === kind)!.demo;
  assert(demo.kind === kind);
  return demo;
};
function calculate(demo: Demo, input = demo.sample!, threshold = 0) {
  const parsed = parseDemoTable(input, demo.columns.length);
  assert("rows" in parsed, JSON.stringify(parsed));
  const result = runDemo(demo.kind, parsed.rows, threshold);
  assert("results" in result, JSON.stringify(result));
  return result.results;
}

test("seven individually written studies cover each group and give a public lab with real-data provenance", () => {
  const entries = Object.entries(detailedFintech);
  assert.equal(entries.length, 7);
  const groups = new Set<string>();
  for (const [slug, study] of entries) {
    const match = getThesis(slug);
    assert(match && study, slug);
    groups.add(match.group.slug);
    assert(isPublicLearnPath(`/use-cases/fintech/theses/${slug}/lab`));
    assert.equal(new URL(study.demo.source.href).protocol, "https:");
    for (const lang of [0, 1] as const) {
      for (const part of [study.proxy, study.novelty, study.vietnam, study.replication, study.extension, study.application]) {
        assert(part.map((item) => item.body[lang]).join(" ").length > 150, slug);
      }
    }
    if (study.demo.kind !== "deposit-forecast" && study.demo.sample) assert(calculate(study.demo).some((row) => row.value !== null), slug);
  }
  assert.equal(groups.size, thesisCatalogs.fintech.length);
  assert(!isPublicLearnPath("/use-cases/business/theses/test/lab"));
});

test("sourced examples preserve zero awards and missing WDI years and reconcile advertised calculations", () => {
  const auction = calculate(getDemo("ratio"), undefined, 50);
  assert.deepEqual(auction.map((row) => row.flag), [false, true, true]);
  assert.equal(auction[2]!.value, 0);
  const equity = calculate(getDemo("dupont"));
  assert.equal(equity[0]!.value, null);
  for (const row of equity.slice(1)) assert(Math.abs(row.value! - row.secondary!) < 1e-9);
  const gdp = calculate(getDemo("divergence"));
  assert.deepEqual(gdp.slice(-2).map(({ value, flag }) => [value, flag]), [[null, false], [null, false]]);
  assert.equal(gdp.find(({ key }) => key === "2020")?.flag, true);
  assert(Math.abs(calculate(getDemo("spread"))[0]!.value! - 3.53) < .00001);
});

test("imports handle both Binance timestamp units, stable spacing, duplicate records, and input errors", () => {
  const fmt = (ts: string) => `${ts},100,101,99,101,5,0,0,1,0,0,0`;
  const raw = normalizeSpotCandles([fmt("1736899200000000"), fmt("1736899500000000")].join("\n"));
  assert.match(raw, /2025-01-15T00:05:00.000Z/);
  assert.match(normalizeSpotCandles(fmt("1736899200000")), /2025-01-15T00:00:00.000Z/);
  const rows = calculate(getDemo("variance"), raw);
  assert(Math.abs(rows[1]!.value! - 2 * rows[0]!.value!) < 1e-10);
  const parsed = parseDemoTable(raw.replace("00:05:", "00:10:"), 3);
  assert("rows" in parsed);
  assert.deepEqual(runDemo("variance", parsed.rows, 0), { error: "calendar", line: 3 });
  assert.deepEqual(parseDemoTable("key,n\na,1\na,2", 2), { error: "duplicate", line: 3 });
  assert.deepEqual(parseDemoTable("key,n\na,Infinity", 2), { error: "format", line: 2 });
  assert.deepEqual(parseDemoTable("key,n\na,1\n\nb,2", 2), { error: "format", line: 3 });
});
