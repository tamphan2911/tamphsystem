import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient, type Prisma } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  scoreAttempt,
  type BankQuestion,
  type FrozenQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { derivativeVietnamLessons } from "../packages/db/prisma/learning-content/derivatives-analysis/vietnam-lessons";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  marketFamilyExam,
  marketFamilyExamKinds,
} from "../packages/db/prisma/learning-content/market-family-exams";
import {
  marketChapters,
  vietnamMarketUnits,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/products";
import { vietnamMarketAssessment } from "../packages/db/prisma/learning-content/vietnam-securities-markets/exams";
import {
  marketPdf,
  marketReadings,
  vietnamMarketCourseId,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import {
  buildVietnamMarketUnits,
  provisionVietnamSecuritiesMarkets,
} from "./provision-vietnam-securities-markets";
import {
  provisionDerivativesVietnam,
  reviseMarketFamilyBanks,
} from "./provision-market-family";

const allowed = ["SINGLE_CHOICE", "MULTIPLE_CHOICE", "TRUE_FALSE"];
const identity = <T>(rows: T[]) => rows;

function gradeFull(questions: FrozenQuestion[]) {
  return scoreAttempt(
    questions,
    Object.fromEntries(
      questions.map((q) => [
        q.id,
        q.kind === "MATCHING"
          ? Object.fromEntries(q.matchIds.map((answer, idx) => [idx, answer]))
          : q.kind === "MULTIPLE_CHOICE"
            ? q.definition.correct!.map(String)
            : String(q.definition.correct![0]),
      ]),
    ),
  );
}

test("six objective exams supply all taught sections and ten non-overlapping bilingual forms", () => {
  const svgDraft = vietnamMarketUnits.map(({ id, lessons }) => ({
    id,
    sessions: lessons,
  }));
  const placement = assessmentPlacement(svgDraft)!;
  const keys = marketChapters.map(({ key }) => key);
  const exams = [
    ...(["securities", "derivatives"] as const).flatMap((family) =>
      marketFamilyExamKinds.map((kind) => ({
        ...marketFamilyExam(family, kind),
        sections: kind === "MIDTERM" ? 6 : 8,
      })),
    ),
    ...marketFamilyExamKinds.map((kind) => {
      const id = vietnamMarketCourseId + "-" + kind.toLowerCase();
      const scope =
        kind === "MIDTERM"
          ? keys.slice(0, placement.midtermScope.length)
          : keys;
      return {
        id,
        sections: scope.length,
        ...vietnamMarketAssessment(id, scope, kind),
      };
    }),
  ];
  for (const { id, questions, blueprint, sections } of exams) {
    assert.equal(new Set(blueprint.map((r) => r.poolKey)).size, sections, id);
    assert.deepEqual(
      new Set(blueprint.map((r) => r.kind)),
      new Set(allowed),
      id,
    );
    assert.equal(
      new Set(questions.map((q) => q.id)).size,
      questions.length,
      id,
    );
    for (const q of questions) {
      assert.ok(allowed.includes(q.kind), q.id);
      assert.ok(q.prompt.length > 12 && (q.promptVi?.length ?? 0) > 12, q.id);
      assert.equal(
        new Set(q.definition.options).size,
        q.kind === "TRUE_FALSE" ? 2 : 4,
        q.prompt,
      );
      assert.equal(
        new Set(q.definitionVi!.options).size,
        q.kind === "TRUE_FALSE" ? 2 : 4,
        q.promptVi ?? "",
      );
      assert.deepEqual(q.definition.correct, q.definitionVi!.correct, q.id);
      assert.equal(
        q.definition.correct?.length,
        q.kind === "MULTIPLE_CHOICE" ? 2 : 1,
        q.id,
      );
      assert.ok(
        q.definition.correct!.every(
          (index) => index >= 0 && index < q.definition.options!.length,
        ),
      );
    }
    const recent = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const drawn = drawQuestions(blueprint, questions, recent, identity);
      assert.equal(drawn.length, sections * 3, id);
      assert.equal(gradeFull(drawn), 10, id);
      assert.equal(scoreAttempt(drawn, {}), 0, id);
      for (const q of drawn) {
        assert.ok(!recent.has(q.id));
        assert.ok(q.vi?.prompt);
        recent.add(q.id);
      }
    }
  }
});

test("market course opens each chapter with a scoped PDF, then theory, practice and assessment", () => {
  const units = buildVietnamMarketUnits();
  assert.equal(units.length, 7);
  assert.equal(vietnamMarketUnits.flatMap((m) => m.lessons).length, 35);
  for (const key of Object.keys(
    marketReadings,
  ) as (keyof typeof marketReadings)[]) {
    const pdf = marketPdf(key);
    assert.ok(existsSync("apps/web/public" + pdf), pdf);
    assert.ok(
      vietnamMarketUnits.some(({ lessons }) =>
        lessons[0]!.content.includes(pdf),
      ),
      pdf,
    );
  }
  assert.equal(derivativeVietnamLessons.length, 8);
  for (const lesson of [
    ...vietnamMarketUnits.flatMap((m) => m.lessons),
    ...derivativeVietnamLessons,
  ]) {
    for (const match of lesson.content.matchAll(/::reading-figure ([\w-]+)/g)) {
      assert.deepEqual(readingFigure(match[1]!)?.target, { id: lesson.id });
      assert.ok(lesson.contentVi.includes(match[0]));
    }
    if (
      lesson.type === "LESSON_WORKSHOP" ||
      lesson.id.startsWith("derivatives-")
    ) {
      assert.match(
        lesson.content,
        /::reading-answer[\s\S]+::end-reading-answer/,
      );
      assert.match(
        lesson.contentVi,
        /::reading-answer[\s\S]+::end-reading-answer/,
      );
    }
  }
});

const databaseUrl = process.env.LEARN_MARKET_TEST_DATABASE;
test(
  "release is idempotent and preserves the grading of an in-flight matching attempt",
  { skip: !databaseUrl },
  async () => {
    const prisma = new PrismaClient({ datasourceUrl: databaseUrl });
    const rollback = new Error("rollback");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const course = await tx.course.findUniqueOrThrow({
              where: { id: "derivatives-analysis" },
            });
            const session = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: "derivatives-analysis-midterm" },
            });
            const q: BankQuestion = {
              id: "historic-question",
              difficulty: "MEDIUM",
              kind: "MATCHING",
              prompt: "Match each right to its contract",
              definition: {
                pairs: [
                  { left: "Option", right: "Exercise right" },
                  { left: "Forward", right: "Delivery obligation" },
                ],
              },
            };
            const snapshot = drawQuestions(
              [{ kind: "MATCHING", difficulty: "MEDIUM", count: 1, points: 2 }],
              [q],
              new Set(),
              identity,
            );
            const saved = await tx.learnExerciseAttempt.create({
              data: {
                userId: course.authorId,
                exerciseId: session.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: snapshot as Prisma.InputJsonValue,
              },
            });
            assert.equal(
              await provisionVietnamSecuritiesMarkets(tx, course.authorId),
              true,
            );
            assert.equal(await provisionDerivativesVietnam(tx), true);
            assert.deepEqual(await reviseMarketFamilyBanks(tx), {
              securities: true,
              derivatives: true,
            });
            assert.equal(
              await provisionVietnamSecuritiesMarkets(tx, course.authorId),
              false,
            );
            assert.equal(await provisionDerivativesVietnam(tx), false);
            assert.deepEqual(await reviseMarketFamilyBanks(tx), {
              securities: false,
              derivatives: false,
            });
            const after = await tx.learnExerciseAttempt.findUniqueOrThrow({
              where: { id: saved.id },
            });
            assert.deepEqual(after.questions, saved.questions);
            assert.equal(
              gradeFull(after.questions as unknown as FrozenQuestion[]),
              10,
            );
            for (const id of [
              vietnamMarketCourseId,
              "securities-analysis",
              course.id,
            ]) {
              const syllabus = await courseSequence(tx, id);
              assert.equal(
                await tx.learnBankQuestion.count({
                  where: {
                    bank: {
                      session: {
                        module: { courseId: id },
                        assessmentKind: { in: ["MIDTERM", "FINAL"] },
                      },
                    },
                    kind: { in: ["SHORT_ANSWER", "MATCHING", "ESSAY"] },
                  },
                }),
                0,
                id,
              );
              assert.equal(
                syllabus
                  .flatMap((m) => m.sessions)
                  .filter((s) => !!s.assessmentKind).length,
                syllabus.length + 2,
              );
            }
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
