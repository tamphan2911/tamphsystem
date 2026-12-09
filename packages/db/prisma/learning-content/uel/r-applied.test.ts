import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { financeRModules } from "./finance-r";
import { buildUelCourse } from "./index";
import { appliedRSections } from "./r-applied";
import { appliedReview, figuresPath, practicePath } from "./r-applied/model";

const courseId = "financial-software-r";
const file = (path: string) => resolve("apps/web/public", `.${path}`);
const rBlocks = (body: string) =>
  [...body.matchAll(/^\x60{3}(?:r|console)\n([\s\S]*?)^\x60{3}$/gm)].map(
    (m) => m[1]!,
  );

test("all 136 applied R sessions retain their published ids and bilingual standalone material", () => {
  const before = buildUelCourse(courseId, financeRModules, { legacy: true });
  const after = buildUelCourse(courseId, financeRModules);
  const applied = after.modules.slice(4);
  assert.equal(applied.length, 7);
  assert.equal(
    applied.reduce((n, m) => n + m.sessions.length, 0),
    136,
  );
  for (const [index, module] of applied.entries()) {
    const section = appliedRSections[index]!;
    assert.equal(module.id, `${courseId}-${section.key}`);
    const original = before.modules[index + 4]!;
    assert.deepEqual(
      module.sessions.map((s) => s.key),
      original.sessions.map((s) => s.key),
    );
    assert(statSync(file(`${practicePath}/${section.file}`)).size > 50);
    assert(statSync(file(`${figuresPath}/${section.key}.png`)).size > 1000);
    for (const [position, session] of module.sessions.entries()) {
      for (const b of [session.content, session.contentVi]) {
        assert(b.includes(`${practicePath}/${section.file}`), session.key);
        assert.match(b, /\x60{3}r\n/);
        assert.match(b, /\x60{3}console\n[^\n]/);
        assert.equal(
          readingBlocks(b).filter((block) => block.kind === "answer").length,
          1,
        );
      }
      assert.deepEqual(
        rBlocks(session.content),
        rBlocks(session.contentVi),
        session.key,
      );
      const old = original.sessions[position]!;
      if (session.type === "LESSON_VIDEO") {
        assert("videoUrl" in session && "videoUrl" in old);
        assert.equal(session.videoUrl, old.videoUrl);
      } else if (session.type === "EXERCISE_CODING") {
        assert("completionTests" in session);
        assert.deepEqual(session.completionTests, [
          { input: "", expectedOutput: section.check.expected },
        ]);
        assert(!session.content.includes(section.check.solution));
        assert(!session.contentVi.includes(section.check.solution));
      } else if (session.type !== "LESSON_INTRODUCTION") {
        assert(
          "completionCheck" in session &&
            readCompletionCheck(session.completionCheck),
          session.key,
        );
      }
      assert.equal(
        "type" in old && old.type,
        session.type === "LESSON_INTRODUCTION" ? "LESSON_TEXT" : session.type,
      );
    }
    const review = appliedReview(section);
    assert(review.every((b) => b.includes(`${practicePath}/${section.file}`)));
    assert.deepEqual(rBlocks(review[0]), rBlocks(review[1]));
  }
});

test(
  "base R reproduces all printed worked, transfer and coding results",
  {
    skip:
      !!spawnSync("Rscript", ["--version"]).error && "Rscript is not installed",
  },
  () => {
    const log = execFileSync(
      process.execPath,
      ["--import", "tsx", "scripts/render-r-applied-lessons.ts", "--check"],
      { encoding: "utf8" },
    );
    assert.match(log, /279 R runs across 7 sections/);
  },
);
