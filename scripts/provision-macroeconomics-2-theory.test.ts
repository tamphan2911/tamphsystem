import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  macroTwoCourse,
  macroTwoDraft,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import {
  readingHeadings,
  readingLimitsHeading,
} from "../packages/db/prisma/learning-content/reading-structure";
import { provisionMacroeconomicsTwoTheory } from "./provision-macroeconomics-2-theory";

const courseId = macroTwoCourse.id;
const assigned = [
  /^Assigned reading: /gm,
  /^Bài đọc \(tiếng Anh\): /gm,
] as const;
const lessons = new Map(
  macroTwoDraft.flatMap(({ key, lessons }) =>
    lessons.map(
      (lesson) => [`${courseId}-${key}-${lesson.key}`, lesson] as const,
    ),
  ),
);

test("all Macro II readings and model limits precede their worked examples in both languages", () => {
  for (const lang of [0, 1] as const) {
    const linked = new Set<string>();
    let limits = 0;
    for (const [id, lesson] of lessons) {
      const body = lang ? lesson.contentVi : lesson.content;
      const method = body.indexOf(`## ${readingHeadings.method[lang]}`);
      const worked = body.indexOf(`## ${readingHeadings.worked[lang]}`);
      assert(method > 0 && worked > method, id);
      const practice = body.indexOf(`## ${readingHeadings.practice[lang]}`);
      const reveal = body.indexOf("::reading-answer");
      assert(worked < practice && practice < reveal, id);
      if (lesson.type === "LESSON_INTERACTIVE") {
        const lab = body.indexOf("::economics-lab ");
        assert(worked < lab && lab < practice, id);
      }
      const matches = [...body.matchAll(assigned[lang])];
      if (lesson.key === "household-brief") {
        assert.equal(matches.length, 0, id);
        assert.match(body, /household-scenarios\.csv/, id);
        continue;
      }
      assert.equal(matches.length, 1, id);
      const at = matches[0]!.index;
      assert(method < at && at < worked, id);
      const href = body
        .slice(at, worked)
        .match(/\]\((https:\/\/[^)]+)\)\. \S/)?.[1];
      assert(href && !linked.has(href), id);
      linked.add(href);
      const limit = body.indexOf(`## ${readingLimitsHeading[lang]}`);
      if (limit >= 0) {
        assert(method < limit && limit < at, id);
        limits++;
      }
    }
    assert.equal(linked.size, 31);
    assert.equal(limits, 8);
  }
});

const url = process.env.LEARN_MACRO_TWO_THEORY_DATABASE_URL;
test(
  "a published Macro II rollout updates stock pairs only and preserves the full learner path",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const snapshot = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const course = () =>
              tx.course.findUniqueOrThrow({ where: { id: courseId } });
            const beforeCourse = await course();
            assert.equal(beforeCourse.isPublished, true);
            const before = await snapshot();
            assert.equal(before.length, 51);
            assert.equal(
              before.filter(({ learnBank }) => learnBank).length,
              10,
            );
            const edited = before.find(
              ({ id }) => id === courseId + "-banking-liquidity-capital",
            );
            const exam = before.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            );
            const rules = exam?.learnExercise?.blueprint;
            assert(
              edited?.contentVi &&
                exam?.learnExercise &&
                exam.learnBank &&
                validRules(rules),
            );
            const draw = drawQuestions(
              rules,
              exam.learnBank.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            assert(draw.length > 0);
            const student = await tx.user.create({
              data: {
                email: "macro-two-theory@example.test",
                passwordHash: "not-a-login",
              },
            });
            const userId = student.id;
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId, progressPercentage: 37 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId,
                sessionId: courseId + "-labor-price-setting",
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { userId, sessionId: edited.id, readingSeconds: 90 },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: exam.learnExercise.id,
                deadlineAt: new Date(Date.now() + 120_000),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: {},
              },
            });
            const edit = (contentVi: string) =>
              tx.session.update({
                where: { id: edited.id },
                data: { contentVi },
              });
            const custom = edited.contentVi + "\n\nGhi chú của giảng viên.";
            await edit(custom);
            assert.equal(await provisionMacroeconomicsTwoTheory(tx), 30);
            assert.equal(await provisionMacroeconomicsTwoTheory(tx), 0);
            const retained = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(retained.content, edited.content);
            assert.equal(retained.contentVi, custom);
            await edit(edited.contentVi);
            assert.equal(await provisionMacroeconomicsTwoTheory(tx), 1);

            const after = await snapshot();
            assert.equal(after.length, before.length);
            for (const [
              i,
              { content, contentVi, ...original },
            ] of before.entries()) {
              const expected = lessons.get(original.id);
              const row = after[i]!;
              const { content: current, contentVi: currentVi, ...rest } = row;
              assert.deepEqual(rest, original, original.id);
              assert.equal(current, expected?.content ?? content, original.id);
              assert.equal(
                currentVi,
                expected?.contentVi ?? contentVi,
                original.id,
              );
              if (expected && expected.key !== "household-brief") {
                for (const [lang, previous, next] of [
                  [0, content, current],
                  [1, contentVi, currentVi],
                ] as const) {
                  const begin = `## ${readingHeadings.worked[lang]}`;
                  const reading = [...previous!.matchAll(assigned[lang])][0]!
                    .index;
                  assert.equal(
                    next!.slice(next!.indexOf(begin)),
                    previous!
                      .slice(previous!.indexOf(begin), reading)
                      .trimEnd(),
                    original.id,
                  );
                }
              }
            }
            assert.deepEqual(await course(), beforeCourse);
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
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: { userId, sessionId: edited.id } },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await validateCourseAssessments(tx, courseId);
            assert.equal(await provisionMacroeconomicsTwoTheory(tx), 0);
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
