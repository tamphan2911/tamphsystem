import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeAuditReadings } from "../packages/db/prisma/learning-content/derivatives-analysis/audit-readings";
import { derivativesFinalScope, derivativesMidtermScope } from "../packages/db/prisma/learning-content/derivatives-analysis/exams";
import { derivativeAuditAdditions } from "./provision-derivatives-manual-audit";
import { buildDerivativeBinomial, buildDerivativeBsm, buildDerivativeControls, buildDerivativeForward, buildDerivativeHedging, buildDerivativeMechanics, buildDerivativeOptions, buildDerivativeSwaps } from "./provision-derivatives-analysis";

test("all 45 theory lessons have distinct bilingual checks and every opening links an attributed PDF", () => {
  const additions = derivativeAuditAdditions();
  assert.equal(additions.size, 65);
  const modules = [buildDerivativeMechanics(), buildDerivativeHedging(), buildDerivativeForward(), buildDerivativeSwaps(), buildDerivativeOptions(), buildDerivativeBinomial(), buildDerivativeBsm(), buildDerivativeControls()];
  const lessons = modules.flatMap(({ sessions }) => {
    assert.ok(Array.isArray(sessions?.create));
    return sessions.create;
  }).filter(({ type }) => type === "LESSON_TEXT");
  assert.equal(lessons.length, 45);
  for (const { id } of lessons) {
    const { after } = additions.get(id!)!;
    assert.notEqual(after[0], after[1]);
    for (const body of after) assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1);
  }
  for (const [unit, reading] of Object.entries(derivativeAuditReadings)) {
    for (const body of additions.get(`derivatives-analysis-${unit}-introduction`)!.after) assert.ok(body.includes(reading.href));
    assert.equal(readFileSync(`apps/web/public${reading.href}`, { encoding: "latin1" }).slice(0, 5), "%PDF-");
  }
});

test("graded slots point to separate practice sessions in scope", () => {
  const additions = derivativeAuditAdditions();
  for (const locale of [0, 1] as const) {
    const prepared = (id: string) => [...additions.get(id)!.after[locale].matchAll(/\/sessions\/([a-z-]+)-textbook-chapter-practice-v1/g)].map((match) => match[1]);
    assert.deepEqual(prepared("derivatives-analysis-final"), [...derivativesFinalScope]);
    assert.deepEqual(prepared("derivatives-analysis-midterm"), [...derivativesMidtermScope]);
    for (const module of derivativesFinalScope) assert.deepEqual(prepared(`${module}-review`), [module]);
    assert.ok(!additions.get("derivatives-analysis-capstone")!.after[locale].includes("::reading-answer"));
  }
});
