import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  controlAndFunctionReadings,
  controlNotebook,
  controlReadingBody,
  type ControlTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/control-audit";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonControl } from "./provision-beginner-python-control";

const topics = Object.keys(controlAndFunctionReadings) as ControlTopic[];
function run(code: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", code], {
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("each bilingual reading teaches the rule first; all examples and local notebooks execute", () => {
  const sources = new Set<string>();
  for (const key of topics) {
    const topic = controlAndFunctionReadings[key];
    assert(!sources.has(topic.source), key);
    sources.add(topic.source);
    for (const lang of [0, 1] as const) {
      const body = controlReadingBody(key, lang);
      const starter = companionPath(controlNotebook(key), lang);
      const solution = companionPath(controlNotebook(key), lang, true);
      const positions = [
        topic.foundation[lang],
        topic.source,
        topic.worked.code,
        topic.prompt[lang],
        starter,
        "::reading-answer",
        topic.answer.code,
        solution,
        "::end-reading-answer",
      ].map((text) => body.indexOf(text));
      assert(
        positions.every((at, i) => at >= 0 && (!i || at > positions[i - 1]!)),
        key,
      );
      for (const path of [starter, solution]) {
        const { nbformat, cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4, path);
        assert(cells[0]?.source.includes(topic.title[lang]), path);
        assert(cells[3]?.source.includes(topic.prompt[lang]), path);
        const code = cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.deepEqual(
          code,
          [topic.worked.code, path === starter ? "# TODO" : topic.answer.code],
          path,
        );
        assert.equal(
          run(code.join("\n\n")),
          path === starter
            ? topic.worked.result
            : topic.worked.result + "\n" + topic.answer.result,
          path,
        );
      }
    }
  }
  const loop = controlAndFunctionReadings["control-loop-control"].answer.code;
  assert.equal(
    run(loop.replace("amount < -100", "amount <= -100")),
    "Review -100\nReview -100\nNo large outflow found",
  );
  const funds =
    controlAndFunctionReadings["control-for-accumulate"].answer.code;
  assert.equal(run(funds.replace("    print(balance)\n", "")), "Final: 75");
});

const url = process.env.LEARN_INTRO_CONTROL_AUDIT_DATABASE_URL;
test(
  "rehearsal changes only stock readings and preserves all session routes, checks and assessments",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback control audit");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId } };
            const sessions = () =>
              tx.session.findMany({
                where: scope,
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            assert.equal(before.length, 188);
            const ids = topics.map((key) => "python-finance-" + key);
            const customId = "python-finance-control-loop-control";
            const whileId = "python-finance-control-while-target";
            const originalCheck = before.find(
              (row) => row.id === "python-finance-control-if-else",
            )?.completionCheck;
            assert(originalCheck);
            const edited = await tx.session.update({
              where: { id: customId },
              data: { contentVi: "Bản ghi chú của giảng viên." },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "python-control-audit@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: student.id,
                courseId,
                progressPercentage: 35,
                enrolledAt: new Date("2026-01-02Z"),
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: whileId,
                method: "READING_TIME",
                completedAt: new Date("2026-02-02Z"),
              },
            });
            const exam = before.find(
              (row) => row.assessmentKind === "FINAL",
            )?.learnExercise;
            assert(exam);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: exam.id,
                deadlineAt: new Date("2027-01-02Z"),
                questions: [{ id: "saved", prompt: "Frozen final" }],
              },
            });
            assert.equal(await provisionBeginnerPythonControl(tx), 9);
            assert.equal(await provisionBeginnerPythonControl(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, previous] of before.entries()) {
              const actual = after[i]!;
              const { title, titleVi, content, contentVi, ...fields } = actual;
              if (previous.id === customId) assert.deepEqual(actual, edited);
              else if (!ids.includes(previous.id))
                assert.deepEqual(actual, previous);
              else
                assert.deepEqual(
                  {
                    ...fields,
                    title: previous.title,
                    titleVi: previous.titleVi,
                    content: previous.content,
                    contentVi: previous.contentVi,
                  },
                  previous,
                );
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
