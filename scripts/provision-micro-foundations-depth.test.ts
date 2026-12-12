import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  deepenMicroFoundationsPractice,
  deepenMicroFoundationsReading,
  microFoundationsDepth,
} from "../packages/db/prisma/learning-content/microeconomics/foundations-depth";
import {
  microFoundationsModule,
  microFoundationsReadingOrder,
  provisionMicroFoundationsDepth,
} from "./provision-micro-foundations-depth";

test("eight foundations explain definitions and mechanisms before applying them", () => {
  assert.equal(Object.keys(microFoundationsDepth).length, 8);
  for (const [key, plan] of Object.entries(microFoundationsDepth)) {
    for (const lang of [0, 1] as const) {
      const marker = plan.before?.[lang];
      assert.ok(marker, key);
      const suffix =
        marker +
        "\n\nMaterial already assigned.\n\n::reading-answer\n\nAn answer.\n\n::end-reading-answer";
      const body = deepenMicroFoundationsReading(
        "Prior opening\n\n" + suffix,
        plan,
        lang,
      );
      assert.ok(body.endsWith(suffix), key);
      assert.equal(
        plan.sections.every(
          ([title, text]) =>
            body.indexOf(title[lang]) < body.indexOf(suffix) &&
            body.includes(text[lang]),
        ),
        true,
        key,
      );
      assert.ok(plan.sections.length >= 2);
    }
  }
  for (const lang of [0, 1] as const) {
    const heading = lang
      ? "## Bài tập và tài liệu ôn thêm"
      : "## Further practice and review";
    const body = deepenMicroFoundationsPractice(
      `Initial question.\n\n${heading}\n\nOld reading directions.\n\n- [Textbook](https://example.test)`,
      lang,
    );
    assert.equal(
      readingBlocks(body).filter(({ kind }) => kind === "answer").length,
      4,
    );
    assert.match(body, /12–13.*16–18/);
    assert.ok(body.endsWith("[Textbook](https://example.test)"));
  }
});

const url = process.env.MICRO_FOUNDATIONS_DEPTH_TEST_DATABASE_URL;
test(
  "published rollout updates only section one and retains checks, attempts, and instructor edits",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const courseId = "microeconomics";
    const rollback = Error("Microeconomics section one rehearsal");
    const links = (s: string | null) =>
      [...(s ?? "").matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    const closed = (s: string | null) =>
      readingBlocks(s)
        .filter(({ kind }) => kind === "answer")
        .map(({ content }) => content);
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const list = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await list();
            const margin = before.find(
              (s) => s.id === `${microFoundationsModule}-margin`,
            )!;
            const sectionQuiz = before.find(
              (s) => s.id === `${microFoundationsModule}-section-review-v1`,
            )!;
            assert.ok(margin && sectionQuiz.learnExercise);
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 42 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: margin.id,
                method: "READING_TIME",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: sectionQuiz.learnExercise.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen" }],
                answers: {},
              },
            });

            await tx.session.update({
              where: { id: margin.id },
              data: {
                contentVi: margin.contentVi + "\n\nGhi chú của giảng viên.",
                order: 35,
              },
            });
            const edited = Error("restore editorial fixture");
            await tx.$executeRaw`SAVEPOINT micro_original`;
            try {
              assert.equal(await provisionMicroFoundationsDepth(tx), 9);
              const kept = await tx.session.findUniqueOrThrow({
                where: { id: margin.id },
              });
              assert.match(kept.contentVi!, /Ghi chú của giảng viên\.$/);
              assert.equal(kept.order, 35);
              throw edited;
            } catch (error) {
              if (error !== edited) throw error;
              await tx.$executeRaw`ROLLBACK TO SAVEPOINT micro_original`;
            }
            await tx.session.update({
              where: { id: margin.id },
              data: { contentVi: margin.contentVi, order: margin.order },
            });
            assert.equal(await provisionMicroFoundationsDepth(tx), 10);
            assert.equal(await provisionMicroFoundationsDepth(tx), 0);
            const after = await list();
            assert.equal(after.length, before.length);
            const section = after
              .filter((s) => s.moduleId === microFoundationsModule)
              .sort((a, b) => a.order - b.order);
            assert.deepEqual(
              section.slice(0, 9).map((s) => s.id),
              microFoundationsReadingOrder.map(
                (key) => `${microFoundationsModule}-${key}`,
              ),
            );
            assert.equal(section.at(-1)?.id, sectionQuiz.id);
            for (const [i, current] of after.entries()) {
              const previous = before[i]!;
              if (
                current.moduleId !== microFoundationsModule ||
                current.assessmentKind ||
                (current.order > 9 &&
                  !current.id.endsWith("-textbook-chapter-practice-v1"))
              ) {
                assert.deepEqual(current, previous);
                continue;
              }
              assert.deepEqual(
                current.completionCheck,
                previous.completionCheck,
              );
              for (const field of ["content", "contentVi"] as const) {
                for (const link of links(previous[field]))
                  assert.ok(
                    links(current[field]).includes(link),
                    `${current.id} lost ${link}`,
                  );
                for (const answer of closed(previous[field]))
                  assert.ok(
                    closed(current[field]).includes(answer),
                    `${current.id} lost a prior solution`,
                  );
                assert.ok(
                  current[field]!.length > previous[field]!.length,
                  current.id,
                );
              }
            }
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
            await validateCourseAssessments(tx, courseId);
            // Rehearse a release that updated text but retained the former order.
            for (const row of before.filter(
              (s) => s.moduleId === microFoundationsModule && s.order <= 9,
            ))
              await tx.session.update({
                where: { id: row.id },
                data: { order: row.order },
              });
            assert.equal(await provisionMicroFoundationsDepth(tx), 0);
            assert.deepEqual(await list(), after);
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
