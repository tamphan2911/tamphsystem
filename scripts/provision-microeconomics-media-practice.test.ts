import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  nextRequirement,
  permitsPlaybackCompletion,
  readCompletionCheck,
  selfCheckFeedback,
} from "../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  microMediaPractice,
  microVideoAlternative,
  microVideoBody,
  type MicroVideoKey,
} from "../packages/db/prisma/learning-content/microeconomics/media-practice";
import { provisionMicroeconomicsMediaPractice } from "./provision-microeconomics-media-practice";

const course = "microeconomics";
const keys = Object.keys(microMediaPractice) as MicroVideoKey[];
const byId = new Map(
  keys.map((key) => [course + "-" + microMediaPractice[key].id, key]),
);

test("the five videos have localized explanations before practice, relevant sources and two completion paths", () => {
  assert.equal(keys.length, 5);
  assert.equal(byId.size, keys.length);
  for (const key of keys) {
    const support = microMediaPractice[key];
    const alternative = microVideoAlternative(key);
    assert.equal(
      alternative.transcriptUrl,
      "https://learn.mru.org/lessons/" + support.source,
    );
    const check = readCompletionCheck(alternative.completionCheck);
    assert(check);
    assert.equal(check.options.length, 3);
    assert.equal(check.optionsVi?.length, 3);
    assert(check.explanation && check.explanationVi);
    const mode = nextRequirement({
      type: "LESSON_VIDEO",
      hasCheck: true,
      hasCodingTests: false,
      hasMedia: true,
      hasTranscript: true,
    });
    assert.equal(mode, "check");
    assert(permitsPlaybackCompletion("LESSON_VIDEO", mode));
    assert.equal(selfCheckFeedback(check, check.correct)?.passed, true);
    assert.equal(
      selfCheckFeedback(check, (check.correct + 1) % 3)?.passed,
      false,
    );
    for (const lang of [0, 1] as const) {
      const blocks = readingBlocks(microVideoBody(key, lang));
      assert.deepEqual(
        blocks.map(({ kind }) => kind),
        ["text", "answer", "text"],
        key,
      );
      assert(blocks[0]!.content.includes(support.concept[lang]));
      assert(
        blocks[0]!.content.indexOf(support.concept[lang]) <
          blocks[0]!.content.indexOf(support.worked[lang]),
      );
      assert(blocks[0]!.content.includes(support.practice[0][lang]));
      assert.equal(blocks[1]!.content.trim(), support.practice[1][lang]);
      assert(!blocks[0]!.content.includes(support.practice[1][lang]));
      assert(blocks[2]!.content.includes(support.reading[0]));
    }
  }
  const values = (a: number, b: number, p: number, q: number) =>
    Math.abs(a - b) / ((a + b) / 2) / (Math.abs(p - q) / ((p + q) / 2));
  assert.deepEqual(
    [80, 95, 90].map((end) => values(100, end, 10, 12).toFixed(2)),
    ["1.22", "0.28", "0.58"],
  );
  assert.deepEqual(
    [144, 108, 128].map((end) => values(100, end, 100, 120).toFixed(2)),
    ["1.98", "0.42", "1.35"],
  );
  assert.equal(
    [60, 45, 30].reduce((sum, val) => sum + val - 20, 0),
    75,
  );
  assert.equal(40 * (80 - 20) + 60 * (45 - 20), 3900);
  assert.equal(30 * (45 - 20), 750);
});

const url = process.env.LEARN_MICRO_MEDIA_DATABASE_URL;
test(
  "a populated upgrade preserves publication, completion, video progress and custom alternatives",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(intro_python_.*review|micro_.*review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Microeconomics media rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId: course } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            assert.equal(
              before.filter(({ type }) => type === "LESSON_VIDEO").length,
              5,
            );
            const [edit, custom, replaced] = keys.map((key) =>
              before.find(({ id }) => id.endsWith(microMediaPractice[key].id))!,
            );
            const student = await tx.user.create({
              data: {
                email: "micro-economics-video-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: student.id,
                courseId: course,
                progressPercentage: 56,
              },
            });
            const watched = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                sessionId: replaced!.id,
                courseId: course,
                method: "PLAYBACK",
              },
            });
            const scope = { userId: student.id, sessionId: replaced!.id };
            const progress = await tx.learnSessionProgress.create({
              data: {
                ...scope,
                playback: {
                  source: "youtube:fixture",
                  duration: 500,
                  position: 440,
                  ranges: [[0, 440]],
                },
              },
            });
            const exam = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!.learnExercise!;
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: exam.id,
                questions: [{ id: "kept", prompt: "Frozen item" }],
                answers: { kept: "1" },
                deadlineAt: new Date("2027-05-02Z"),
              },
            });
            const privateLink = "https://example.invalid/instructor-transcript";
            await tx.session.update({
              where: { id: edit!.id },
              data: { contentVi: "Ghi chú riêng của giảng viên." },
            });
            await tx.session.update({
              where: { id: custom!.id },
              data: { transcriptUrlVi: privateLink },
            });
            assert.equal(await provisionMicroeconomicsMediaPractice(tx), 3);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: edit!.id } }))
                .contentVi,
              "Ghi chú riêng của giảng viên.",
            );
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: custom!.id },
                })
              ).transcriptUrlVi,
              privateLink,
            );
            await tx.session.update({
              where: { id: edit!.id },
              data: { contentVi: edit!.contentVi },
            });
            await tx.session.update({
              where: { id: custom!.id },
              data: { transcriptUrlVi: null },
            });
            assert.equal(await provisionMicroeconomicsMediaPractice(tx), 2);
            assert.equal(await provisionMicroeconomicsMediaPractice(tx), 0);
            const after = await sessions();
            assert.deepEqual(
              after,
              before.map((row) => {
                const key = byId.get(row.id);
                return key
                  ? {
                      ...row,
                      content: microVideoBody(key, 0),
                      contentVi: microVideoBody(key, 1),
                      ...microVideoAlternative(key),
                    }
                  : row;
              }),
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: watched.id },
              }),
              watched,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: scope },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            await validateCourseAssessments(tx, course);
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
