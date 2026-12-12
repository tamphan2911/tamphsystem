import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { deepenMiningConcept } from "../packages/db/prisma/learning-content/uel/data-mining-concept-depth";
import {
  miningDepthTargets,
  provisionDataMiningConceptDepth,
} from "./provision-data-mining-concept-depth";

const courseId = "data-mining";
const targets = new Map(
  Object.entries(miningDepthTargets).map(([key, x]) => [
    courseId + "-" + key,
    x,
  ]),
);
const url = process.env.DATA_MINING_DEPTH_TEST_DATABASE_URL;

test("27 bilingual concepts lead with the mechanism, then use independent practice and a closed answer", () => {
  assert.equal(targets.size, 27);
  for (const expansion of targets.values())
    for (const lang of [0, 1] as const) {
      const stub = lang
        ? "## Khái niệm\n\nGiải thích.\n\n## Giới hạn\n\nLưu ý."
        : "## Concept\n\nTopic.\n\n## Limits\n\nBoundary.";
      const body = deepenMiningConcept(stub, expansion, lang);
      const order = [
        expansion.explanation[lang],
        expansion.example[lang],
        expansion.task[lang],
        "::reading-answer",
        expansion.answer[lang],
        "::end-reading-answer",
      ].map((x) => body.indexOf(x));
      assert.ok(order.every((n, i) => n >= 0 && (!i || n > order[i - 1]!)));
    }
});

test(
  "preserves published source links, instructor edits, original checks and existing learner records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Data Mining concept-depth rehearsal");
    const links = (body: string) =>
      [...body.matchAll(/https?:\/\/[^)\s]+/g)].map((x) => x[0]);
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const stock = await sessions();
            const [custom, saved] = stock.filter((row) => targets.has(row.id));
            assert.ok(custom && saved);
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nGhi chú riêng." },
            });
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 34 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: saved.id,
                method: "READING_TIME",
              },
            });
            const final = stock.find((row) => row.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen" }],
                answers: {},
              },
            });
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const bank = await questions();
            const before = await sessions();
            assert.equal(
              await provisionDataMiningConceptDepth(tx),
              targets.size - 1,
            );
            assert.equal(await provisionDataMiningConceptDepth(tx), 0);
            const after = await sessions();
            for (const [i, row] of after.entries()) {
              const old = before[i]!;
              const expansion = targets.get(row.id);
              if (!expansion || row.id === custom.id) {
                assert.deepEqual(row, old);
                continue;
              }
              assert.deepEqual(links(row.content!), links(old.content!));
              assert.deepEqual(links(row.contentVi!), links(old.contentVi!));
              if (expansion.replaceDuplicateSection) {
                assert.ok(!row.content!.includes("\n\n## Concept\n\n"));
                assert.ok(!row.contentVi!.includes("\n\n## Khái niệm\n\n"));
                assert.ok(row.content!.startsWith("## Definition and scope"));
                assert.ok(
                  row.contentVi!.startsWith("## Định nghĩa và phạm vi"),
                );
              }
              assert.deepEqual(row, {
                ...old,
                content: deepenMiningConcept(old.content!, expansion, 0),
                contentVi: deepenMiningConcept(old.contentVi!, expansion, 1),
              });
            }
            assert.deepEqual(await questions(), bank);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionDataMiningConceptDepth(tx), 1);
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
