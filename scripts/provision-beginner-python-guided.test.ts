import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  guidedReadings,
  guidedReadingBody,
  type GuidedTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/guided-audit";
import { readingNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonGuided } from "./provision-beginner-python-guided";

const topics = Object.keys(guidedReadings) as GuidedTopic[];
const prefix = "python-finance-";
const lineBreak = "\n\n";

function run(source: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", source], {
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("all 28 localized notebooks run, and only the solution includes the independent answer", () => {
  assert.equal(topics.length, 7);
  for (const key of topics) {
    const topic = guidedReadings[key];
    for (const lang of [0, 1] as const) {
      const starter = companionPath(readingNotebook(key), lang);
      const solution = companionPath(readingNotebook(key), lang, true);
      const content = guidedReadingBody(key, lang);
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
      ].map((part) => content.indexOf(part));
      assert(
        positions.every((at, i) => at >= 0 && (!i || at > positions[i - 1]!)),
        key,
      );
      for (const path of [starter, solution]) {
        const file = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(file.nbformat, 4);
        const notes = file.cells
          .filter((c) => c.cell_type === "markdown")
          .map((c) => c.source)
          .join("\n");
        assert(
          notes.includes(topic.title[lang]) &&
            notes.includes(topic.prompt[lang]),
        );
        const code = file.cells
          .filter((c) => c.cell_type === "code")
          .map((c) => c.source);
        assert.deepEqual(
          code,
          [
            topic.worked.code,
            path === solution ? topic.answer.code : topic.starterCode,
          ],
          path,
        );
        assert.equal(
          run(code.join(lineBreak)),
          path === solution
            ? topic.worked.result + "\n" + topic.answer.result
            : topic.worked.result,
          path,
        );
      }
    }
  }
});

const url = process.env.LEARN_INTRO_GUIDED_AUDIT_DATABASE_URL;
test(
  "an upgrade preserves custom text, learner history, and all seven self-check answers",
  { skip: !url },
  async () => {
    const destination = new URL(url!);
    assert.equal(destination.hostname, "127.0.0.1");
    assert.match(destination.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback guided lesson rehearsal");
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
            const before = await sessions();
            assert.equal(before.length, 188);
            const customId = prefix + "functions-guided-trace";
            const custom = await tx.session.update({
              where: { id: customId },
              data: { contentVi: "Nội dung do giảng viên bổ sung." },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "python-guided-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const sessionId = prefix + "strings-guided-trace";
          const savedAnswer = await tx.learnSessionProgress.create({
            data: { userId: student.id, sessionId, selfCheckAnswer: 1 },
          });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId, progressPercentage: 8 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId,
                method: "READING_CHECK",
              },
            });
            const exercise = before.find(
              (row) => row.assessmentKind === "FINAL",
            )?.learnExercise;
            assert(exercise);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: exercise.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved", prompt: "Original final question" }],
              },
            });
            assert.equal(await provisionBeginnerPythonGuided(tx), 6);
            assert.equal(await provisionBeginnerPythonGuided(tx), 0);
            const after = await sessions();
            for (const [index, previous] of before.entries()) {
              const row = after[index]!;
              const key = previous.id.slice(prefix.length) as GuidedTopic;
              if (row.id === customId) assert.deepEqual(row, custom);
              else if (!topics.includes(key)) assert.deepEqual(row, previous);
              else {
                const {
                  content,
                  contentVi,
                  title,
                  titleVi,
                  completionCheck,
                  ...other
                } = row;
                const prior = readCompletionCheck(previous.completionCheck);
                const current = readCompletionCheck(completionCheck);
                assert(
                  prior && current?.explanation && current.explanationVi,
                  key,
                );
                const { explanation, explanationVi, ...question } = current;
                assert.deepEqual(question, prior, key);
                for (const [prompt, options] of [
                  [current.prompt, current.options],
                  [current.promptVi!, current.optionsVi!],
                ] as const) {
                  assert.equal(
                    run(prompt.split(lineBreak).slice(1).join(lineBreak)),
                    options[current.correct],
                    key,
                  );
                }
                assert.equal(content, guidedReadingBody(key, 0));
                assert.equal(contentVi, guidedReadingBody(key, 1));
                assert.deepEqual([title, titleVi], guidedReadings[key].title);
                assert.deepEqual(
                  {
                    ...other,
                    content: previous.content,
                    contentVi: previous.contentVi,
                    title: previous.title,
                    titleVi: previous.titleVi,
                    completionCheck: previous.completionCheck,
                  },
                  previous,
                );
              }
            }
            await tx.session.update({
              where: { id: customId },
              data: {
                contentVi: before.find((row) => row.id === customId)!.contentVi,
              },
            });
            assert.equal(await provisionBeginnerPythonGuided(tx), 1);
            const check = readCompletionCheck(
              (await tx.session.findUniqueOrThrow({ where: { id: customId } }))
                .completionCheck,
            );
            assert(check?.explanationVi);
            assert.equal(
              run(check.prompt.split(lineBreak).slice(1).join(lineBreak)),
              check.options[check.correct],
            );
            assert.equal(after.length, before.length);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
            await tx.learnSessionProgress.findUnique({
              where: { userId_sessionId: { userId: student.id, sessionId } },
            }),
            savedAnswer,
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
