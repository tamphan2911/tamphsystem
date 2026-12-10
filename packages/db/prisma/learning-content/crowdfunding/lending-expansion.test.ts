import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { readingFigureCatalog } from "../lesson-figures";
import { crowdDraft } from "./index";
import {
  readingLendingUnderwriting,
  underwritingFile,
} from "./lending-underwriting";

test("the underwriting download is assigned only to the worksheet that uses it", () => {
  assert(isLessonPracticeFile(underwritingFile));
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.includes(underwritingFile),
          lesson.key === readingLendingUnderwriting.key,
        );
    }
  }
});

test("moving the receipt preserves total coverage but increases the reserve needed", () => {
  const fixture = new URL(
    "../../../../../apps/web/public" + underwritingFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(fixture, "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "month,expected_cash_in_million_vnd,essential_cash_out_million_vnd,original_debt_due_million_vnd,revised_debt_due_million_vnd,collection_delayed_million_vnd",
  );
  const values = lines.map((line, i) => {
    assert.match(line, /^\d+(?:,\d+){5}$/);
    const [month, cash, out, original, revised, delay] = line
      .split(",")
      .map(Number);
    assert.equal(month, i + 1);
    assert(cash >= delay);
    return { net: cash - out, original, revised, delay };
  });
  const total = (column: number[]) => column.reduce((sum, n) => sum + n, 0);
  assert.equal(total(values.map(({ net }) => net)), 52);
  assert.equal(total(values.map(({ original }) => original)), 49);
  assert.equal(total(values.map(({ revised }) => revised)), 49);
  const forecast = (schedule: "original" | "revised", lag = 0) => {
    let balance = 1;
    return values.map((row, i) => {
      const shift = lag ? (values[i - lag]?.delay ?? 0) - row.delay : 0;
      return (balance += row.net + shift - row[schedule]);
    });
  };
  assert.deepEqual(forecast("original"), [4, -1, 0, 4]);
  assert.deepEqual(forecast("revised"), [4, 2, 0, 4]);
  assert.deepEqual(forecast("revised", 1), [4, -2, 0, 4]);
  assert.deepEqual(forecast("revised", 2), [4, -2, -4, 4]);
  const figure = readingFigureCatalog["crowd-underwriting-cash-timing"];
  assert.deepEqual(
    figure.panels[0]!.plot.frames[0]!.lines!.map(({ points }) =>
      points.map(([, balance]) => balance),
    ),
    [forecast("revised"), forecast("revised", 1)],
  );
  for (const body of [
    readingLendingUnderwriting.content,
    readingLendingUnderwriting.contentVi,
  ]) {
    assert(body.includes("52 / 49"));
    assert(body.includes("4, −2, −4"));
    assert(
      body
        .split("\n")
        .includes("::reading-figure crowd-underwriting-cash-timing"),
    );
  }
});

test("independently check credit sizing, recovery timing, effective cost and ownership", () => {
  const expected = (p: number, exposure: number, recovery: number) =>
    (p * exposure * (1 - recovery)).toFixed(2);
  assert.deepEqual(
    [
      expected(0.08, 70, 0.45),
      expected(0.08, 90, 0.45),
      expected(0.04, 75, 0.6),
    ],
    ["3.08", "3.96", "1.20"],
  );
  const pv = (receipt: number, rate: number, years: number) =>
    (receipt / (1 + rate) ** years).toFixed(2);
  assert.deepEqual(
    [pv(55, 0.1, 2), pv(55, 0.1, 1), pv(55, 0.08, 2)],
    ["45.45", "50.00", "47.15"],
  );
  const priority = (available: number) => [
    Math.min(60, available),
    Math.min(40, Math.max(0, available - 60)),
  ];
  assert.deepEqual(
    [priority(70), priority(50), priority(82)],
    [
      [60, 10],
      [50, 0],
      [60, 22],
    ],
  );
  assert.deepEqual(
    [0.6, 0.4].map((w) => (82 * w).toFixed(1)),
    ["49.2", "32.8"],
  );
  const annual = (paid: number) => (((paid / 96) ** 2 - 1) * 100).toFixed(2);
  assert.deepEqual([annual(105), annual(103)], ["19.63", "15.12"]);
  assert.deepEqual(
    [1000 + 200, 200 * 0.4, 50 * 0.4, (95000 / 1200).toFixed(2)],
    [1200, 80, 20, "79.17"],
  );
  assert.deepEqual(
    [(5 * 100) / 50, (4 * 100) / 50, (90 * 100) / 500, (120 * 100) / 500],
    [10, 8, 18, 24],
  );
});
