import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  applyBankingEvent,
  equity,
  openingBanks,
  totalAssets,
  type BankingEvent,
} from "./banking-ledger";
import { macroTwoBanking } from "./banking";
import { macroTwoPractice } from "./model";

const path = macroTwoPractice + "/banking-events.csv";
const url = new URL("../../../../../apps/web/public" + path, import.meta.url);
const events = readFileSync(url, "utf8")
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((row, i): BankingEvent => {
    const [step, kind, bank, amount] = row.split(",");
    assert.equal(Number(step), i + 1);
    assert.ok(bank === "A" || bank === "B");
    assert.ok(
      kind === "originate" ||
        kind === "transfer" ||
        kind === "central-bank-loan" ||
        kind === "writedown" ||
        kind === "repay",
    );
    assert.ok(Number(amount) > 0);
    return { kind, bank, amount: Number(amount) };
  });

test("each banking event reconciles the bank balances and system totals", () => {
  let next = openingBanks;
  const snapshots = events.map((event) => {
    next = applyBankingEvent(next, event);
    const { A, B } = next;
    return [
      A.reserves,
      A.loans,
      A.deposits,
      A.funding,
      equity(A),
      B.reserves,
      B.deposits,
      A.reserves + B.reserves,
      A.deposits + B.deposits,
    ];
  });
  assert.deepEqual(snapshots, [
    [20, 82, 100, 0, 12, 30, 90, 50, 190],
    [11, 82, 91, 0, 12, 39, 99, 50, 190],
    [21, 82, 91, 10, 12, 39, 99, 60, 190],
    [21, 76, 91, 10, 6, 39, 99, 60, 190],
    [21, 72, 87, 10, 6, 39, 99, 60, 186],
  ]);
  assert.equal(totalAssets(next.A), 103);
  assert.equal(equity(next.B), 10);
  assert.equal(openingBanks.A.reserves, 20);
  assert.throws(
    () =>
      applyBankingEvent(openingBanks, {
        kind: "transfer",
        bank: "A",
        amount: 21,
      }),
    /requires more funds/,
  );
});

test("more reserve funding does not repair negative equity after a credit loss", () => {
  const alternate = events.map((event): BankingEvent =>
    event.kind === "writedown" ? { ...event, amount: 14 } : event,
  );
  const next = alternate.reduce(applyBankingEvent, openingBanks);
  assert.equal(next.A.reserves, 21);
  assert.equal(totalAssets(next.A), 95);
  assert.equal(equity(next.A), -2);
  const funded = applyBankingEvent(next, {
    kind: "central-bank-loan",
    bank: "A",
    amount: 10,
  });
  assert.equal(funded.A.reserves, 31);
  assert.equal(equity(funded.A), -2);
  const floor = events
    .map((event): BankingEvent =>
      event.kind === "central-bank-loan" ? { ...event, amount: 4 } : event,
    )
    .reduce(applyBankingEvent, openingBanks);
  assert.equal(floor.A.reserves, 15);
  assert.equal(equity(floor.A), 6);
});

test("the new ledger is assigned to its own bilingual workshop only", () => {
  assert.ok(isLessonPracticeFile(path));
  assert.equal(macroTwoBanking.lessons.length, 4);
  for (const session of macroTwoBanking.lessons) {
    assert.ok(
      session.completionCheck && session.completionCheck.options.length === 3,
    );
    for (const body of [session.content, session.contentVi]) {
      assert.equal(body.includes(path), session.type === "LESSON_WORKSHOP");
      assert.match(body, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(
        body,
        /https:\/\/books\.core-econ\.org\/the-economy\/macroeconomics\/06-/,
      );
    }
  }
});
