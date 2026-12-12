import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { PrismaClient } from "@prisma/client";
import { economicsModels, teachingBondPrice } from "../apps/web/sites/learn/lib/economicsModels";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { sectionOpenings } from "../packages/db/prisma/learning-content/section-openings";
import { openingBody } from "../packages/db/prisma/learning-content/section-openings/model";
import { microOpeningPlans } from "../packages/db/prisma/learning-content/microeconomics/section-openings";
import { microOpeningBody } from "../packages/db/prisma/learning-content/microeconomics/section-opening-model";
import { theoryTargets } from "../packages/db/prisma/learning-content/theory-depth";
import { depthReadingPath, expandTheory } from "../packages/db/prisma/learning-content/theory-depth/model";
import { macroTextbookReadings } from "../packages/db/prisma/learning-content/macroeconomics/textbook-depth";
import { macroInheritedDepth } from "../packages/db/prisma/learning-content/macroeconomics/inherited-depth-extensions";
import { macroCaseDepth } from "../packages/db/prisma/learning-content/macroeconomics/case-depth";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import stock from "./theory-depth-stock.json";
import { provisionTheoryDepth } from "./provision-theory-depth";

test("every theory revision resolves to one scoped stock session and its visuals", () => {
  assert.equal(theoryTargets.length, new Set(theoryTargets.map(({id}) => id)).size);
  assert.deepEqual(theoryTargets.map(({id}) => id).sort(), Object.keys(stock).sort());
  for (const target of theoryTargets) {
    assert.ok(target.id.startsWith(target.courseId + "-"));
    assert.ok(target.moduleId.startsWith(target.courseId + "-"));
    assert.ok(target.note.every(([en, vi]) => en && vi && en !== vi), target.id);
    if (target.visual?.figure) {
      const figure = readingFigure(target.visual.figure);
      assert.deepEqual(figure?.target, { id: target.id });
      assert.equal(figure?.inline, true);
    }
    if (target.visual?.lab) assert.ok(economicsModels[target.visual.lab], target.id);
  }
});

test("theory precedes the example in both languages, and openings keep their download", () => {
  for (const target of theoryTargets) {
    const key = target.moduleId.slice(target.courseId.length + 1);
    for (const lang of [0, 1] as const) {
      const example = lang === 0 ? "## Worked example" : "## Ví dụ có lời giải";
      const previousOpening = sectionOpenings[target.courseId]?.[key];
      const microOpening = target.courseId === "microeconomics" &&
        microOpeningPlans[key as keyof typeof microOpeningPlans];
      const body = target.type === "LESSON_INTRODUCTION" && microOpening
        ? microOpeningBody(key, microOpening, lang)
        : target.type === "LESSON_INTRODUCTION" && previousOpening
        ? openingBody(target.courseId, key, previousOpening, lang)
        : `${example}\n\nAn existing example.\n\n::reading-answer\n\nAnswer\n\n::end-reading-answer`;
      const updated = expandTheory(body, target, lang);
      const position = updated.indexOf(target.note[0][lang]);
      assert.ok(position >= 0 && position < updated.indexOf(example), target.id);
      assert.ok(updated.includes("::end-reading-answer"), target.id);
      if (target.type === "LESSON_INTRODUCTION") {
        assert.equal(
          updated.slice(updated.indexOf(example)),
          body.slice(body.indexOf(example)),
        );
        const pdf = /\(\/(course-materials\/[^)]+\.pdf)\)/.exec(updated)?.[1];
        assert.ok(pdf, target.id);
        assert.equal(readFileSync(resolve("apps/web/public", pdf)).subarray(0, 4).toString(), "%PDF");
        if (target.visual?.openingReading) assert.equal(`/${pdf}`, depthReadingPath(target, lang));
      } else {
        assert.ok(updated.endsWith(body));
        if (target.visual?.openingReading) {
          const pdf = depthReadingPath(target, lang);
          assert.ok(updated.includes(`(${pdf})`), target.id);
          assert.equal(readFileSync(resolve("apps/web/public", `.${pdf}`)).subarray(0, 4).toString(), "%PDF");
        }
      }
    }
  }
});

test("the spending graph clears the expenditure line and applies the advertised multiplier", () => {
  const lab = economicsModels["macro-two-expenditure"];
  for (let a = 20; a <= 80; a += 5) {
    const { point, curves } = lab.sample(a);
    assert.deepEqual(point, [2 * a, 2 * a]);
    for (const [, intercept, slope] of curves) {
      assert.equal(intercept + slope * point![0], point![1]);
    }
  }
});

const url = process.env.THEORY_DEPTH_TEST_DATABASE_URL;
test("bond yield moves the price marker along a decreasing curve through par", () => {
  const model = economicsModels["securities-bond-yield"];
  assert.ok(Math.abs(teachingBondPrice(5) - 100) < 1e-9);
  assert.ok(teachingBondPrice(0) > teachingBondPrice(5));
  assert.ok(teachingBondPrice(10) < teachingBondPrice(5));
  for (let yieldPct = 0; yieldPct <= 16; yieldPct += 0.5) {
    const sample = model.sample(yieldPct);
    assert.deepEqual(sample.point, sample.paths[0]![1][yieldPct * 2]);
  }
});

test("the FinTech lab crosses the fixed cost line at 60 accounts", () => {
  const model = economicsModels["fintech-break-even"];
  assert.deepEqual(model.sample(60).point, [60, 12]);
  assert.equal(model.sample(60).values[1]?.[1], 0);
  assert.ok(model.sample(55).values[1]![1] < 0);
  assert.ok(model.sample(65).values[1]![1] > 0);
});

test("a seeded LMS has every revision, skips a one-language edit, and remains idempotent", {skip: !url}, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("Rollback rehearsal");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const rows = await tx.session.findMany({
        where: {id: {in: theoryTargets.map(({id}) => id)}},
        select: {id: true, assessmentKind: true, content: true, contentVi: true},
      });
      assert.equal(rows.length, theoryTargets.length);
      const byId = new Map(rows.map(row => [row.id, row]));
      for (const target of theoryTargets) {
        const row = byId.get(target.id)!;
        assert.equal(row.assessmentKind, null, target.id);
        assert.ok(row.content?.includes(target.note[0][0]), target.id);
        assert.ok(row.contentVi?.includes(target.note[0][1]), target.id);
      }
      const courseIds = [...new Set(theoryTargets.map(({courseId}) => courseId))];
      const teaching = await tx.session.findMany({
        where: {
          module: { courseId: {in: courseIds} },
          assessmentKind: null,
          type: {not: "EXERCISE_QUIZ"},
        },
        select: {id: true, type: true, content: true, contentVi: true},
      });
      const coveredEarlier = [
        ...Object.keys(macroTextbookReadings).map(key => "macroeconomics-1-" + key),
        ...Object.keys(macroInheritedDepth).map(key => "macroeconomics-1-" + key),
        ...Object.keys(macroCaseDepth).map(key => "macroeconomics-1-" + key + "-quarterly-policy-case-v1"),
      ];
      // The earlier Microeconomics remaster owns the written readings.
      const previouslyReviewedMicroReadings = teaching
        .filter(row => row.type === "LESSON_TEXT" && row.id.startsWith("microeconomics-"))
        .map(({id}) => id);
      assert.equal(previouslyReviewedMicroReadings.length, 102);
      const retainedReadings = [
        ["crowdfunding-and-crowd-markets", 139],
        ["business-analysis", 148],
        ["fintech-entrepreneurship", 113],
      ].flatMap(([course, total]) => {
        const readings = teaching.filter(row =>
          row.type === "LESSON_TEXT" && row.id.startsWith(`${course}-`) && !byId.has(row.id),
        );
        assert.equal(readings.length, total);
        for (const row of readings) {
          for (const body of [row.content, row.contentVi]) {
            const foundations = body?.split(/\n## /).slice(0, 3).join("\n");
            assert.ok((foundations?.match(/\S+/g)?.length ?? 0) >= 90, row.id);
          }
        }
        return readings.map(row => row.id);
      });
      assert.deepEqual(
        teaching.map(({id}) => id).sort(),
        [...new Set([...byId.keys(), ...coveredEarlier, ...previouslyReviewedMicroReadings, ...retainedReadings])].sort(),
      );
      for (const courseId of courseIds) await validateCourseAssessments(tx, courseId);
      const revised = rows.find(row => row.id === "macroeconomics-2-fiscal-debt-ratio-reconciliation")!;
      const override = revised.contentVi + "\n\nInstructor edit.";
      await tx.session.update({where: {id: revised.id}, data: {contentVi: override}});
      assert.deepEqual(await provisionTheoryDepth(tx), {});
      const saved = await tx.session.findUniqueOrThrow({where: {id: revised.id}});
      assert.equal(saved.content, revised.content);
      assert.equal(saved.contentVi, override);
      throw rollback;
    }), err => err === rollback);
  } finally {
    await db.$disconnect();
  }
});
