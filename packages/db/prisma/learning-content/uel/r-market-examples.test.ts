import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import {
  marketClose,
  marketCsv,
  marketExpiry,
  marketFreshness,
  marketRefreshPrompt,
  rHoseClose,
} from "../market-snapshots";
import { addRLessonAids } from "./r-lesson-aids";
import { marketPool, rMarketQuestion } from "./r-market-bank";
import {
  marketLessonKinds,
  rMarketExample,
  rMarketFigure,
} from "./r-market-examples";
import { rReturnsWorkshops } from "./r-returns-workshops";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";

test("HOSE data has one decimal, CSV provenance, and a local three-month boundary", () => {
  assert.equal(marketClose(47850), "47.9");
  assert.equal(marketClose(236000), "236.0");
  assert.match(marketCsv(), /2026-12-08,FPT,47\.9/);
  assert.equal(marketExpiry("2026-01-31"), "2026-04-30");
  assert.equal(marketExpiry("2026-12-08"), "2027-03-08");
  const scope = rHoseClose.courseId;
  const current = marketFreshness(scope, new Date("2027-03-07T16:59:59Z"))!;
  assert.equal(current.stale, false);
  assert.equal(
    marketFreshness(scope, new Date("2027-03-07T17:00:00Z"))?.stale,
    true,
  );
  assert.equal(marketFreshness("unknown"), null);
  assert.match(
    marketRefreshPrompt(scope, "R for Finance", current),
    /frozen attempts/,
  );
});

test("market bank has 20 distinct variants per assessment type in both languages", () => {
  for (const kind of ["MATCHING", "MULTIPLE_CHOICE", "SHORT_ANSWER"] as const) {
    const source: BankQuestion = {
      id: "fixture",
      kind,
      poolKey: marketPool,
      difficulty: "HARD",
      prompt: "",
      definition: {},
    };
    const questions = Array.from({ length: 20 }, (_, i) =>
      rMarketQuestion(source, i),
    );
    assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, 20);
    assert.equal(new Set(questions.map(({ promptVi }) => promptVi)).size, 20);
    for (const row of questions) {
      assert.match(row.prompt, /\|Session\|VNM\|FPT\|VIC\|/);
      assert.match(row.promptVi, /\|Phiên\|VNM\|FPT\|VIC\|/);
      if ("pairs" in row.definition && row.definition.pairs)
        assert.equal(
          new Set(row.definition.pairs.map(({ right }) => right)).size,
          3,
        );
    }
  }
});

test("matrix audit puts labels next to inputs and does not overwrite edited prose", () => {
  const key = marketPool + "-containers-worked";
  for (const lang of [0, 1] as const) {
    const body = rReturnsWorkshops["containers-worked"].body[lang];
    const edited = "Instructor note.\n\n" + body;
    const after = addRLessonAids(marketPool, key, edited, lang);
    assert(after.startsWith("Instructor note.\n\n"));
    assert.match(after, /\| VNM \(/);
    assert.match(after, /"VNM", "FPT"/);
    assert.match(after, /18 27/);
    const replaced = body.replace(
      body.split("\n\n")[1]!,
      "Instructor's own example.",
    );
    assert.equal(addRLessonAids(marketPool, key, replaced, lang), replaced);
  }
});

test("both locales use the same code, observed output, and download; every script runs in base R", () => {
  const r = spawnSync("Rscript", ["--version"], { encoding: "utf8" });
  for (const kind of marketLessonKinds) {
    const en = rMarketExample(kind, 0)!;
    const vi = rMarketExample(kind, 1)!;
    const extract = (s: string) =>
      [
        ...s.matchAll(/^\x60\x60\x60(?:r|console)\n([\s\S]*?)^\x60\x60\x60$/gm),
      ].map((m) => m[1]!.trim());
    const [code, output] = extract(en);
    assert(code && output, kind);
    assert.deepEqual(extract(vi), [code, output], kind);
    assert.match(en, /hose-close.csv/);
    assert.match(vi, /hose-close.csv/);
    if (!r.error) {
      const run = spawnSync(
        "Rscript",
        ["--vanilla", "-e", `pdf(tempfile()); ${code}`],
        { encoding: "utf8" },
      );
      assert.equal(run.status, 0, `${kind}: ${run.stderr}`);
      assert.equal(
        run.stdout
          .trim()
          .split("\n")
          .map((s) => s.trimEnd())
          .join("\n"),
        output,
        kind,
      );
    }
  }
  const chart = rMarketFigure();
  assert(chart.kind === "plots");
  assert.equal(chart.panels[0]!.plot.frames[0]!.lines?.length, 3);
});
