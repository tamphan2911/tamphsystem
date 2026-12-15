import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { crowdAuditReadings } from "../packages/db/prisma/learning-content/crowdfunding/audit-practice";
import { crowdExamPlacement, crowdSequence } from "../packages/db/prisma/learning-content/crowdfunding/exams";
import { crowdCourseId as id } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { crowdAuditAdditions } from "./provision-crowdfunding-manual-audit";

test("manual review adds five worked checks and five verified textbook excerpts", () => {
  const changes = crowdAuditAdditions();
  assert.equal(changes.size, 18);
  const checks = [...changes].filter(([key]) => key.includes("-textbook-"));
  assert.equal(checks.length, 5);
  for (const [key, { after }] of checks) {
    assert.notEqual(after[0], after[1]);
    for (const body of after) assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1, key);
  }
  for (const [unit, reading] of Object.entries(crowdAuditReadings)) {
    for (const body of changes.get(`${id}-${unit}-introduction`)!.after) assert.ok(body.includes(reading.href));
    assert.equal(readFileSync(`apps/web/public${reading.href}`, { encoding: "latin1" }).slice(0, 5), "%PDF-");
  }
});

test("the existing seven assessments and capstone point to separate practice within scope", () => {
  const changes = crowdAuditAdditions();
  for (const lang of [0, 1] as const) {
    const prepared = (key: string) => [...changes.get(key)!.after[lang].matchAll(/\/sessions\/([a-z-]+)-textbook-chapter-practice-v1/g)].map((match) => match[1]);
    assert.deepEqual(prepared(`${id}-midterm`), [...crowdExamPlacement.midtermScope]);
    assert.deepEqual(prepared(`${id}-final`), crowdSequence.map(({ id: module }) => module));
    for (const { id: module } of crowdSequence) assert.deepEqual(prepared(`${module}-review`), [module]);
    assert.ok(!changes.get(`${id}-operations-memo`)!.after[lang].includes("::reading-answer"));
  }
});
