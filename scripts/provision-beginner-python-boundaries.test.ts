import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  notebookReadingBody,
  readingNotebook,
} from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  boundaryReadings,
  provisionBeginnerPythonBoundaries,
  type BoundaryTopic,
} from "./provision-beginner-python-boundaries";

const topics = Object.keys(boundaryReadings) as BoundaryTopic[];
const prefix = "python-finance-";
const publicDir = "apps/web/public";
const csvDir = resolve(publicDir, "course-materials/python-finance");

function run(
  source: string,
  options: { cwd?: string; expectedStatus?: number } = {},
) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", source], {
    encoding: "utf8",
    timeout: 6000,
    cwd: options.cwd,
  });
  assert.equal(
    result.status,
    options.expectedStatus ?? 0,
    result.error?.message ?? result.stderr,
  );
  return {
    stdout: result.stdout.trimEnd().replaceAll("\r\n", "\n"),
    stderr: result.stderr,
  };
}

test("all 32 boundary notebooks execute with the intended outputs and relevant data", () => {
  assert.equal(topics.length, 8);
  for (const key of topics) {
    const topic = boundaryReadings[key];
    for (const lang of [0, 1] as const) {
      const starter = companionPath(readingNotebook(key), lang);
      const solution = companionPath(readingNotebook(key), lang, true);
      const body = notebookReadingBody(topic, key, lang);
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
      ].map((part) => body.indexOf(part));
      assert(
        positions.every(
          (at, index) => at >= 0 && (!index || at > positions[index - 1]!),
        ),
        key,
      );
      for (const path of [starter, solution]) {
        const file = JSON.parse(readFileSync(publicDir + path, "utf8")) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(file.nbformat, 4, path);
        const notes = file.cells
          .filter((cell) => cell.cell_type === "markdown")
          .map((cell) => cell.source)
          .join("\n");
        assert(notes.includes(topic.title[lang]), path);
        if (key === "files-boundary-review") {
          assert.match(
            notes,
            /https:\/\/learn\.tamph\.com\/course-materials\/python-finance\/branch-ledger-reconciliation\.csv/,
          );
        } else {
          assert(!notes.includes("branch-ledger-reconciliation.csv"), path);
        }
        const cells = file.cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.deepEqual(
          cells,
          [
            topic.worked.code,
            path === solution ? topic.answer.code : topic.starterCode,
          ],
          path,
        );
        assert.equal(
          run(cells.join("\n\n"), {
            cwd:
              key === "files-boundary-review" && path === solution
                ? csvDir
                : undefined,
          }).stdout,
          path === solution
            ? topic.worked.result + "\n" + topic.answer.result
            : topic.worked.result,
          path,
        );
      }
    }
  }
});

test("the boundary assertions reject code that passes simpler examples", () => {
  const mutations = [
    ["setup-boundary-review", "3 if withdrawal > 0 else 0", "3"],
    ["numbers-boundary-review", "return 0", "return 5"],
    ["control-boundary-review", "amount <= balance", "amount < balance"],
    ["functions-boundary-review", "min(amount // 10, cap)", "amount // 10"],
    ["strings-boundary-review", "return key,", "return str(int(key)),"],
    ["lists-boundary-review", "path = [opening]", "path = [opening + 1]"],
    ["tkinter-boundary-review", "funded // 100", "path[-1] // 100"],
  ] as const;
  for (const [key, from, to] of mutations) {
    const source = boundaryReadings[key].answer.code;
    assert(source.includes(from), key);
    assert.match(
      run(source.replace(from, to), { expectedStatus: 1 }).stderr,
      /AssertionError/,
      key,
    );
  }
  const csv = boundaryReadings["files-boundary-review"];
  const ignoreCorrection = csv.worked.code.replace(
    'rejected.append((line, "invalid amount"))',
    'rejected.append((line, "invalid amount"))\n                retained[transaction] = 0',
  );
  assert.match(
    run(ignoreCorrection + "\n\n" + csv.answer.code, {
      cwd: csvDir,
      expectedStatus: 1,
    }).stderr,
    /AssertionError/,
  );
});

const url = process.env.LEARN_INTRO_BOUNDARIES_AUDIT_DATABASE_URL;
test(
  "editing the eight stock lessons preserves check choices, instructor material, and learner records",
  { skip: !url },
  async () => {
    const target = new URL(url!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback boundary rehearsal");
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
            const customId = prefix + "functions-boundary-review";
            const custom = await tx.session.update({
              where: { id: customId },
              data: { contentVi: "Bài tập riêng của giảng viên." },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "python-boundaries-audit@example.invalid",
                passwordHash: "fixture",
              },
            });
            const sessionId = prefix + "files-boundary-review";
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 12 },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { sessionId, userId: student.id, selfCheckAnswer: 1 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId,
                courseId,
                userId: student.id,
                method: "READING_CHECK",
              },
            });
            const final = before.find(
              (row) => row.assessmentKind === "FINAL",
            )?.learnExercise;
            assert(final);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "prior", prompt: "Frozen exam question" }],
              },
            });
            assert.equal(await provisionBeginnerPythonBoundaries(tx), 7);
            assert.equal(await provisionBeginnerPythonBoundaries(tx), 0);
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: customId },
                include: { learnExercise: true },
              }),
              custom,
            );
            await tx.session.update({
              where: { id: customId },
              data: {
                contentVi: before.find((row) => row.id === customId)!.contentVi,
              },
            });
            assert.equal(await provisionBeginnerPythonBoundaries(tx), 1);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const previous = before[i]!;
              const key = row.id.slice(prefix.length) as BoundaryTopic;
              if (!topics.includes(key)) {
                assert.deepEqual(row, previous);
                continue;
              }
              const {
                title,
                titleVi,
                content,
                contentVi,
                completionCheck,
                ...fields
              } = row;
              assert.deepEqual([title, titleVi], boundaryReadings[key].title);
              assert.equal(
                content,
                notebookReadingBody(boundaryReadings[key], key, 0),
              );
              assert.equal(
                contentVi,
                notebookReadingBody(boundaryReadings[key], key, 1),
              );
              const check = readCompletionCheck(completionCheck);
              assert(check?.explanation && check.explanationVi);
              const { explanation, explanationVi, ...choices } = check;
              const priorCheck = readCompletionCheck(previous.completionCheck);
              assert(priorCheck);
              const {
                explanation: priorExplanation,
                explanationVi: priorExplanationVi,
                ...priorChoices
              } = priorCheck;
              assert.deepEqual(choices, priorChoices);
              if (key !== "files-boundary-review") {
                for (const [prompt, options] of [
                  [check.prompt, check.options],
                  [check.promptVi!, check.optionsVi!],
                ] as const) {
                  assert.equal(
                    run(prompt.split("\n\n").slice(1).join("\n\n")).stdout,
                    options[check.correct],
                    key,
                  );
                }
              }
              assert.deepEqual(
                {
                  ...fields,
                  title: previous.title,
                  titleVi: previous.titleVi,
                  content: previous.content,
                  contentVi: previous.contentVi,
                  completionCheck: previous.completionCheck,
                },
                previous,
              );
            }
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: { userId: student.id, sessionId } },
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
