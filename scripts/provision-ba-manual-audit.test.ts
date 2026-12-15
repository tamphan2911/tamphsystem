import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { baAudit, baAuditDownload, type BAAuditUnit } from "../packages/db/prisma/learning-content/business-analysis/manual-audit";
import { businessExamPlacement } from "../packages/db/prisma/learning-content/business-analysis/exams";
import { baManualAuditAdditions } from "./provision-ba-manual-audit";
import { applyQualityAddition } from "./provision-learn-quality-pass";

test("each section assigns an offline book passage and separates distinct starter and lesson solutions", () => {
  const changes = baManualAuditAdditions();
  assert.equal(changes.size, 35);
  for (const [key, unit] of Object.entries(baAudit)) {
    const href = baAuditDownload(key as BAAuditUnit);
    assert.ok(existsSync("apps/web/public" + href));
    const id = `business-analysis-${key}`;
    const opening = changes.get(id + "-introduction")!;
    for (const lang of [0, 1] as const) {
      assert.ok(opening.after![lang].includes(href));
      for (const [slug] of [unit.first, unit.second]) {
        const lessonId = id + "-textbook-" + slug + "-v1";
        assert.ok(opening.after![lang].includes(lessonId));
        const lesson = changes.get(lessonId)!;
        const revised = applyQualityAddition("Existing text", lesson, lang);
        assert.equal(readingBlocks(revised).filter(({ kind }) => kind === "answer").length, 1);
        assert.notEqual(opening.practice![0][lang], lesson.practice![0][lang]);
      }
    }
  }
  assert.ok(baAudit.feasibility.second[1][1][0].includes((-100 + 60 / 1.1 + 60 / 1.1 ** 2).toFixed(2)));
});

test("graded assessment and project additions link independent practice without including its solution", () => {
  const changes = baManualAuditAdditions();
  for (const [kind, n] of [["midterm", businessExamPlacement.midtermScope.length], ["final", 8]] as const) {
    for (const body of changes.get("business-analysis-" + kind)!.after!) {
      assert.equal([...body.matchAll(/-textbook-chapter-practice-v1\)/g)].length, n);
      assert.ok(!body.includes("::reading-answer"));
    }
  }
  const project = changes.get("business-analysis-requirements-capstone")!;
  assert.ok(project.after!.every((body) => body.includes("-with-an-unrelated-sample")));
  assert.ok(project.after!.every((body) => !body.includes("::reading-answer")));
});
