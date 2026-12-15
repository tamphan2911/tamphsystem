import assert from "node:assert/strict";
import test from "node:test";
import { backtest, contrast, defaults, examples, models, scores } from "./researchGallery/theses/deposit-model";
import { header, readPanel, samplePanel, type Vintage } from "./researchGallery/theses/deposit-panel";
import { depositStudy } from "./researchGallery/theses/deposit-study";

function panel(vintage: Exclude<Vintage, "local"> = "later") {
  const parsed = readPanel(samplePanel(vintage));
  assert("rows" in parsed);
  return parsed.rows;
}
const rows = panel();
const runs = backtest(rows, defaults);

test("deposit guide covers both languages; cited data and derived tables match the independent NumPy reproduction", () => {
  assert.equal(depositStudy.demo.kind, "deposit-forecast");
  assert.equal(rows.length, 38);
  assert.equal(examples(rows).length, 28);
  assert.deepEqual(runs.map(f => f.n), [12, 14, 16, 18, 20, 22, 24, 26]);
  const last = runs.at(-1)!;
  assert.equal(last.target, "2026Q1");
  assert(Math.abs(last.predictions.interaction - 2.616426633838641) < 1e-10);
  assert(Math.abs(last.fits.boost.steps[0]!.split - 53.127220616801694) < 1e-9);
  assert.equal(last.fits.boost.steps.length, 20);
  assert.deepEqual(models.map(m => scores(runs, m).mae.toFixed(3)), ["2.258","1.848","1.693","1.710","1.736","2.394"]);
  assert.equal(contrast(runs, "mix", "interaction")!.wins, 4);
  for (const lang of [0, 1] as const) {
    assert(depositStudy.replication.some(p => p.body[lang].includes(lang ? "2,6164%" : "2.6164%")));
    assert(depositStudy.extension.some(p => p.body[lang].includes(lang ? "6,978" : "6.978")));
    assert(depositStudy.application.some(p => p.exhibit === "solution"));
  }
});

test("changing future deposits of either bank does not affect inputs, fits or past forecasts", () => {
  const changed = backtest(rows.map(r => r.period >= "2025Q3" ? { ...r, deposits: r.deposits * 0.85, casa: 23 } : r), defaults);
  const pos = runs.findIndex(r => r.target === "2025Q3");
  assert.deepEqual(changed.slice(0, pos), runs.slice(0, pos));
  assert.notEqual(changed[pos]!.actual, runs[pos]!.actual);
  assert.deepEqual(changed[pos]!.predictions, runs[pos]!.predictions);
  assert(runs.every(r => r.last <= r.origin && r.origin < r.target));
});

test("training excludes the test bank and each release swap affects only its intended inputs", () => {
  const alt = backtest(panel("earlier"), defaults);
  const excluded = backtest(rows, { ...defaults, holdout: true });
  assert.equal(scores(alt, "interaction").mae.toFixed(3), "1.709");
  assert.equal(scores(excluded, "interaction").mae.toFixed(3), "6.978");
  assert(excluded.every(f => f.banks.length === 1 && f.banks[0] === "TCB"));
  for (const other of [alt, excluded]) {
    assert.deepEqual(other.map(r => [r.actual, r.predictions.seasonal]), runs.map(r => [r.actual, r.predictions.seasonal]));
  }
  const reduced = backtest(rows, { ...defaults, bank: "TCB", holdout: true });
  assert.equal(reduced.length, 5);
  assert.deepEqual(backtest(rows.slice(0, 10), { ...defaults, bank: "TCB" }), []);
  const constant = backtest(rows.map(r => ({ ...r, casa: 35 })), defaults);
  assert(constant.every(r => r.fits.interaction.terms[4]!.effect === 0 && Number.isFinite(r.predictions.boost)));
});

test("panel reader rejects duplicates, wrong columns, gaps, injection-like keys and impossible amounts", () => {
  const first = "VCB_2022Q2,1195392,1602392,";
  for (const raw of [
    header.replace("assets_bn", "other") + "\n" + first,
    header + "\n" + first + "\n" + first,
    header + "\n" + first + "\nVCB_2022Q4,10,20,24",
    header + "\n=VCB_2022Q4,10,20,24",
    header + "\nVCB_2022Q4,30,20,24",
    header + "\nVCB_2022Q4,10,20,101",
    header + "\nVCB_2022Q4,10,20,24".repeat(501),
  ]) assert("error" in readPanel(raw));
  assert.deepEqual(readPanel(samplePanel("later").replaceAll(",", "\t")), { rows });
});
