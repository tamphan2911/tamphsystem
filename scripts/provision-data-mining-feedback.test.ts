import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { selfCheckFeedback } from "../apps/web/sites/learn/lib/completionRules";
import { miningFeedback } from "../packages/db/prisma/learning-content/uel/data-mining-feedback";
import {
  miningFeedbackTargets,
  provisionDataMiningFeedback,
} from "./provision-data-mining-feedback";

const courseId = "data-mining";
const optionalId = courseId + "-text-text-notebook";
const filenames = [
  "text-phrases-en",
  "text-phrases-vi",
  "text-phrases-solution-en",
  "text-phrases-solution-vi",
];
const code = (file: string) =>
  JSON.parse(
    readFileSync(
      `apps/web/public/course-materials/practice/data-mining/${file}.ipynb`,
      "utf8",
    ),
  ).cells.filter((cell: { cell_type: string }) => cell.cell_type === "code");

test("39 unique feedback pairs and localized notebooks with matching worked and solution code", () => {
  assert.equal(miningFeedbackTargets.size, 39);
  assert.equal(Object.keys(miningFeedback).length, 39);
  const wording = [...miningFeedbackTargets.values()].flatMap(({ pair }) => [
    ...pair,
  ]);
  assert.ok(wording.every((text) => text.trim()));
  assert.equal(new Set(wording).size, 78);
  const [en, vi, solEn, solVi] = filenames.map(code);
  assert.deepEqual(en[0], vi[0]);
  assert.deepEqual(en[0], solEn[0]);
  assert.deepEqual(solEn, solVi);
  assert.notDeepEqual(en[1], solEn[1]);
  assert.equal(
    [...miningFeedbackTargets.values()].filter(({ notebook }) => notebook)
      .length,
    1,
  );
});

const url = process.env.DATA_MINING_FEEDBACK_TEST_DATABASE_URL;
test(
  "changes feedback and the one optional workbook only; preserves the no-code path and prior work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Data Mining feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const [customBody, customCheck] = [...miningFeedbackTargets.keys()];
            const original = async (id: string) =>
              tx.session.findUniqueOrThrow({ where: { id } });
            const body = await original(customBody!);
            const check = await original(customCheck!);
            await tx.session.update({
              where: { id: body.id },
              data: {
                contentVi: body.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: check.id },
              data: {
                completionCheck: {
                  ...(check.completionCheck as Prisma.JsonObject),
                  explanationVi: "Phản hồi riêng.",
                },
              },
            });
            const sessionState = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const bankState = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const before = await sessionState();
            const bank = await bankState();
            const final = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const user = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: user.id, courseId, progressPercentage: 55 },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { userId: user.id, sessionId: body.id, selfCheckAnswer: 1 },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: user.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen" }],
                answers: {},
              },
            });
            assert.equal(await provisionDataMiningFeedback(tx), 37);
            assert.equal(await provisionDataMiningFeedback(tx), 0);
            const after = await sessionState();
            assert.equal(after.length, before.length);
            for (const [index, row] of after.entries()) {
              const old = before[index]!;
              const target = miningFeedbackTargets.get(row.id);
              if (!target || row.id === body.id || row.id === check.id) {
                assert.deepEqual(row, old);
                continue;
              }
              const prior = old.completionCheck as Prisma.JsonObject;
              const [explanation, explanationVi] = target.pair;
              assert.deepEqual(row.completionCheck, {
                ...prior,
                explanation,
                explanationVi,
              });
              assert.equal(
                selfCheckFeedback(
                  row.completionCheck,
                  ((prior.correct as number) + 1) % 3,
                )?.explanationVi,
                explanationVi,
              );
              if (row.id === optionalId) {
                assert.equal(row.type, "LESSON_EXPLORATION");
                for (const [locale, text] of [
                  ["en", row.content],
                  ["vi", row.contentVi],
                ]) {
                  const [practice, answer] = text!.split("::reading-answer");
                  assert.ok(practice?.includes(`text-phrases-${locale}.ipynb`));
                  assert.doesNotMatch(practice!, /text-phrases-solution/);
                  assert.ok(
                    answer?.includes(`text-phrases-solution-${locale}.ipynb`),
                  );
                  assert.ok(answer?.includes("::end-reading-answer"));
                }
                assert.deepEqual(row, {
                  ...old,
                  completionCheck: row.completionCheck,
                  content: row.content,
                  contentVi: row.contentVi,
                });
              } else {
                assert.deepEqual(row, {
                  ...old,
                  completionCheck: row.completionCheck,
                });
              }
            }
            assert.deepEqual(await bankState(), bank);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: user.id, sessionId: body.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.session.update({
              where: { id: body.id },
              data: { contentVi: body.contentVi },
            });
            await tx.session.update({
              where: { id: check.id },
              data: {
                completionCheck:
                  check.completionCheck as Prisma.InputJsonObject,
              },
            });
            assert.equal(await provisionDataMiningFeedback(tx), 2);
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
