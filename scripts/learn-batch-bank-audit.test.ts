import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { slotKey, validRules } from "../apps/web/sites/learn/lib/exerciseRules";

const codingCourses = [
  "introduction-to-python-in-finance",
  "machine-learning",
  "large-scale-data-analytics",
  "web-design-and-security",
  "econometrics",
];
const trackedCourses = [
  ...codingCourses,
  "data-mining",
  "microeconomics",
  "macroeconomics-1",
  "macroeconomics-2",
  "crowdfunding-and-crowd-markets",
  "business-analysis",
  "fintech-entrepreneurship",
  "business-information-systems",
];

const url = process.env.LEARN_BATCH_BANK_AUDIT_DATABASE_URL;
test(
  "tracked assessments draw bilingual questions and coding courses do not draw numeric short answers",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    try {
      const published = await db.course.findMany({
        where: { id: { in: trackedCourses }, isPublished: true },
        select: { id: true },
      });
      assert.equal(published.length, trackedCourses.length);
      for (const course of published)
        await validateCourseAssessments(db, course.id);
      const assessments = await db.session.findMany({
        where: {
          module: { courseId: { in: trackedCourses } },
          assessmentKind: { not: null },
        },
        select: {
          id: true,
          module: { select: { courseId: true } },
          learnExercise: { select: { blueprint: true } },
          learnBank: {
            select: {
              questions: {
                select: {
                  kind: true,
                  difficulty: true,
                  poolKey: true,
                  id: true,
                  promptVi: true,
                  definitionVi: true,
                },
              },
            },
          },
        },
      });
      for (const {
        id,
        module: { courseId },
        learnExercise,
        learnBank,
      } of assessments) {
        const blueprint = learnExercise?.blueprint;
        assert.ok(validRules(blueprint), id);
        assert.ok(learnBank?.questions.length, id);
        const drawn = new Set(blueprint.map(slotKey));
        if (codingCourses.includes(courseId))
          assert.ok(
            blueprint.every(({ kind }) => kind !== "SHORT_ANSWER"),
            id,
          );
        for (const q of learnBank.questions) {
          if (!drawn.has(slotKey(q))) continue;
          assert.ok(
            q.promptVi?.trim(),
            `${id}: missing Vietnamese prompt for ${q.id}`,
          );
          assert.ok(
            q.definitionVi,
            `${id}: missing Vietnamese definition for ${q.id}`,
          );
        }
      }
    } finally {
      await db.$disconnect();
    }
  },
);
