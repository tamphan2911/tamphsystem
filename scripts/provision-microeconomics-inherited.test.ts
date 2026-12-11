import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { microInheritedLessons } from "../packages/db/prisma/learning-content/microeconomics/inherited-lessons";
import { provisionMicroeconomicsInherited } from "./provision-microeconomics-inherited";

test("inherited Microeconomics lessons teach the definition before a distinct exercise with a collapsed solution", () => {
  for (const draft of Object.values(microInheritedLessons)) {
    for (const body of draft.body) {
      assert.ok(body.startsWith("## "));
      assert.ok(body.indexOf("::reading-answer") > body.indexOf("\n\n"));
      assert.match(
        body,
        /https:\/\/openstax\.org\/books\/principles-microeconomics-3e\/pages\//,
      );
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
      );
    }
  }
});

test("the externality exercise distinguishes the two welfare comparisons from revenue", () => {
  const welfare = (q: number) => (90 - 12 - 18) * q - q * q;
  const quantity = (fee: number) => (90 - 12 - fee) / 2;
  const [unregulated, efficient, overshoot] = [0, 18, 30].map(quantity);
  assert.deepEqual([unregulated, efficient, overshoot], [39, 30, 24]);
  const gain = welfare(efficient!) - welfare(unregulated!);
  const loss = welfare(efficient!) - welfare(overshoot!);
  assert.deepEqual([gain, loss], [81, 36]);
  for (const body of microInheritedLessons["review-market-tax-workshop"].body) {
    const answer = readingBlocks(body).find(
      ({ kind }) => kind === "answer",
    )!.content;
    for (const value of [18 * efficient!, 30 * overshoot!, gain, loss])
      assert.match(answer, new RegExp(`\\b${value}\\b`));
  }
});

test("the strategy exercise correctly locates each pure Nash equilibrium", () => {
  const options = ["M", "E"] as const;
  for (const [offDiagonal, expected] of [
    [11, ["(E, E)"]],
    [7, ["(M, M)", "(E, E)"]],
  ] as const) {
    const pay = [
      [
        [8, 8],
        [2, offDiagonal],
      ],
      [
        [offDiagonal, 2],
        [4, 4],
      ],
    ];
    const equilibria = options.flatMap((a, i) =>
      options.flatMap((b, j) =>
        pay[i]![j]![0]! >= pay[1 - i]![j]![0]! &&
        pay[i]![j]![1]! >= pay[i]![1 - j]![1]!
          ? [`(${a}, ${b})`]
          : [],
      ),
    );
    assert.deepEqual(equilibria, expected);
    for (const body of microInheritedLessons["review-duopoly-workshop"].body) {
      const answer = readingBlocks(body).find(
        ({ kind }) => kind === "answer",
      )!.content;
      for (const result of expected) assert.ok(answer.includes(result));
    }
  }
});

const url = process.env.MICRO_INHERITED_TEST_DATABASE_URL;
test(
  "the release preserves session order, assessments, frozen attempts, progress and instructor changes",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error(
      "rollback Microeconomics inherited lesson rehearsal",
    );
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const courseId = "microeconomics";
            const id = (topic: string) => `${courseId}-${topic}`;
            const before = await courseSequence(tx, courseId);
            const user = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const enrollmentKey = { userId: user.id, courseId };
            const enrollment = await tx.enrollment.upsert({
              where: { userId_courseId: enrollmentKey },
              create: enrollmentKey,
              update: {},
            });
            const editedId = id("foundations-systems");
            const edit = await tx.session.update({
              where: { id: editedId },
              data: { contentVi: "Giữ nguyên bản giảng viên." },
            });
            const titleEditId = id("review-market-tax-workshop");
            const titleEdit = await tx.session.update({
              where: { id: titleEditId },
              data: { titleVi: "Tiêu đề riêng" },
            });
            const scope = {
              userId: user.id,
              sessionId: id("foundations-claims"),
            };
            const progress = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: scope },
              create: { ...scope, readingSeconds: 35 },
              update: {},
            });
            const completion = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: scope },
              create: { ...scope, courseId, method: "LEGACY" },
              update: {},
            });
            const exam = await tx.learnExercise.findFirstOrThrow({
              where: {
                session: { module: { courseId }, assessmentKind: "MIDTERM" },
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exam.id,
                userId: user.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ id: "sample-frozen" }],
              },
            });
            const result = await provisionMicroeconomicsInherited(tx);
            assert.deepEqual(
              result.filter((sessionId) =>
                Object.hasOwn(
                  microInheritedLessons,
                  sessionId.slice(courseId.length + 1),
                ),
              ),
              [
                id("foundations-claims"),
                id("review-duopoly-workshop"),
                titleEditId,
              ],
            );
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
            assert.deepEqual(await courseSequence(tx, courseId), before);
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: editedId } }),
              edit,
            );
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: titleEditId },
                })
              ).titleVi,
              titleEdit.titleVi,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: scope },
              }),
              progress,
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
            assert.deepEqual(
              await tx.learnExercise.findUnique({ where: { id: exam.id } }),
              exam,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
