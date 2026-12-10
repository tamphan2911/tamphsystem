import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  financingOffersFile,
  readingFinancingOffers,
} from "./lending-financing-workshop";

test("the financing workbook download appears only in its bilingual workshop", () => {
  assert(isLessonPracticeFile(financingOffersFile));
  for (const section of crowdDraft)
    for (const lesson of section.lessons)
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.split(financingOffersFile).length - 1,
          Number(lesson.key === readingFinancingOffers.key),
        );
});

test("students compare the same four cash dates and the same ownership floor", () => {
  const path = new URL(
    "../../../../../apps/web/public" + financingOffersFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(path, "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "offer,gross_loan_million_vnd,new_share_cash_million_vnd,closing_fees_million_vnd,new_shares,debt_month_1_million_vnd,debt_month_2_million_vnd,debt_month_3_million_vnd",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(loan_only|equity_only|combined)(?:,\d+){7}$/);
    const [offer, ...cells] = line.split(",");
    const [loan, equity, fee, shares, ...debt] = cells.map(Number);
    assert(debt.reduce((a, b) => a + b, 0) >= loan);
    return { offer, loan, equity, fee, shares, debt };
  });
  const evaluate = (r: (typeof rows)[number], delay = 0) => {
    const proceeds = r.loan + r.equity - r.fee;
    const balances = [proceeds - (72 - 8)];
    for (const [i, net] of [12, 20 - delay, 38 + delay].entries()) {
      balances.push(balances.at(-1)! + net - r.debt[i]!);
    }
    const founder = 1000 / (1000 + r.shares);
    const minimum = Math.min(...balances);
    return {
      proceeds,
      balances,
      founder,
      minimum,
      passes: founder >= 0.85 && minimum >= 2,
    };
  };
  assert.deepEqual(
    rows.map(({ offer }) => offer),
    ["loan_only", "equity_only", "combined"],
  );
  assert.deepEqual(
    rows.map((row) => evaluate(row)),
    [
      {
        proceeds: 68,
        balances: [4, 6, 2, -4],
        founder: 1,
        minimum: -4,
        passes: false,
      },
      {
        proceeds: 72,
        balances: [8, 20, 40, 78],
        founder: 0.8,
        minimum: 8,
        passes: false,
      },
      {
        proceeds: 72,
        balances: [8, 12, 20, 25],
        founder: 25 / 28,
        minimum: 8,
        passes: true,
      },
    ],
  );
  const combined = rows[2]!;
  assert.deepEqual(evaluate(combined, 13).balances, [8, 12, 7, 25]);
  assert(evaluate(combined, 18).passes);
  assert.deepEqual(evaluate(combined, 19).balances, [8, 12, 1, 25]);
  assert(!evaluate(combined, 19).passes);
  for (const body of [
    readingFinancingOffers.content,
    readingFinancingOffers.contentVi,
  ]) {
    for (const formula of ["=B2+C2-D2", "=1000/(1000+E2)", "=MIN(J2:M2)"])
      assert(body.includes(formula));
  }
});

test("partial receipts, deferrals and capped reimbursement reconcile separately", () => {
  const allocate = (
    cash: number,
    fee: number,
    interest: number,
    due: number,
    balance: number,
  ) => {
    const applied = Math.min(due, Math.max(0, cash - fee - interest));
    return [balance - applied, due - applied];
  };
  assert.deepEqual(allocate(4200, 200, 800, 5000, 36000), [32800, 1800]);
  assert.deepEqual(allocate(2500, 300, 700, 4000, 28000), [26500, 2500]);
  assert.equal((0.4 + 20.4 + 20.2 - 40.5).toFixed(1), "0.5");
  const deferrals = (principal: number, rate: number) =>
    [
      principal * (1 + rate),
      principal * (1 + 2 * rate),
      principal * (1 + rate) ** 2,
    ].map((n) => n.toFixed(3));
  assert.deepEqual(deferrals(50, 0.02), ["51.000", "52.000", "52.020"]);
  assert.deepEqual(deferrals(80, 0.015), ["81.200", "82.400", "82.418"]);
  const losses = (
    owed: number,
    recovery: number,
    cover: number,
    cap: number,
  ) => {
    const before = owed - recovery;
    return [before, before - Math.min(before * cover, cap)];
  };
  assert.deepEqual(losses(90, 42, 0.6, 25), [48, 23]);
  assert.deepEqual(losses(90, 60, 0.6, 25), [30, 12]);
  assert.deepEqual(losses(70, 30, 0.5, 15), [40, 25]);
});

test("overdue balances and equity proceeds answer distinct reporting questions", () => {
  const aging = (balances: readonly [number, number, number][]) => {
    const total = balances.reduce((sum, [balance]) => sum + balance, 0);
    const affected = balances.filter(
      ([, amount, days]) => amount > 0 && days > 30,
    );
    return [
      affected.length / balances.length,
      affected.reduce((sum, [, late]) => sum + late, 0) / total,
      affected.reduce((sum, [balance]) => sum + balance, 0) / total,
    ];
  };
  assert.deepEqual(
    aging([
      [40, 5, 45],
      [35, 0, 0],
      [15, 3, 31],
      [10, 1, 30],
    ]),
    [0.5, 0.08, 0.55],
  );
  assert.deepEqual(
    aging([
      [40, 5, 45],
      [35, 0, 0],
      [12, 0, 0],
      [10, 1, 30],
    ]),
    [0.25, 5 / 97, 40 / 97],
  );
  assert.deepEqual(
    aging([
      [40, 5, 45],
      [35, 0, 0],
      [15, 3, 31],
      [10, 1, 31],
    ]),
    [0.75, 0.09, 0.65],
  );
  assert.deepEqual(
    [(36 + 80) / 100, (56 + 60) / 100, 56 / 100],
    [1.16, 1.16, 0.56],
  );
  assert.equal((240 + 36) / 1500, 0.184);
  assert.equal((150 + 15) / 1200, 0.1375);
});
