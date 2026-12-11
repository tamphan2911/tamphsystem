import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  basicsReadingBody,
  basicsReadings,
  type BasicsTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/basics-audit";
import { readingNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonBasics } from "./provision-beginner-python-basics";

const topics = Object.keys(basicsReadings) as BasicsTopic[];

function run(source: string, input?: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", source], {
    encoding: "utf8",
    input,
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("all 24 localized files contain executable worked and practice cells with the intended outputs", () => {
  for (const key of topics) {
    const topic = basicsReadings[key];
    for (const locale of [0, 1] as const) {
      const starter = companionPath(readingNotebook(key), locale);
      const solution = companionPath(readingNotebook(key), locale, true);
      const content = basicsReadingBody(key, locale);
      const positions = [
        topic.foundation[locale],
        topic.source,
        topic.worked.code,
        topic.prompt[locale],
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
        const { nbformat, cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4, path);
        assert(cells[0]?.source.includes(topic.title[locale]), path);
        const code = cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.deepEqual(
          code,
          [
            topic.worked.code,
            path === starter ? topic.starterCode : topic.answer.code,
          ],
          path,
        );
        assert.equal(
          run(code.join("\n\n")),
          path === starter
            ? topic.worked.result +
                (key === "setup-debug-first-program" ? "\n170" : "")
            : topic.worked.result + "\n" + topic.answer.result,
          path,
        );
      }
    }
  }
});

test("terminal input, exact cents, and boundary rates behave as taught", () => {
  const unitPrice = basicsReadings["numbers-keyboard-and-output"].worked.code;
  assert.equal(
    run(
      unitPrice.replace(
        'trade_total("4", "32.50")',
        "trade_total(input(), input())",
      ),
      "2\n0.07\n",
    ),
    "Trade total: 0.14\nDecimal str",
  );
  const interest = basicsReadings["numbers-operators-and-units"].worked.code;
  assert.equal(
    run(interest.replaceAll("500, 8", "500, 0")),
    "500.00\n500.00\n3 2 3.4",
  );
  assert.equal(
    run(interest.replace("shares = 17", "shares = 4")),
    "540.00\n583.20\n0 4 0.8",
  );
  assert.equal(
    run("opening = 100\nreceipt = 15\nclosing = opening + receipt"),
    "",
  );
});

const url = process.env.LEARN_INTRO_BASICS_AUDIT_DATABASE_URL;
test(
  "the migration retains customized wording, graded attempts, session order and earned completion",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback basics audit");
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
            const customId = "python-finance-numbers-classify-errors";
            const sessionId = "python-finance-setup-first-program";
            assert(before.find((row) => row.id === sessionId)?.completionCheck);
            const custom = await tx.session.update({
              where: { id: customId },
              data: { contentVi: "Gợi ý riêng của giảng viên." },
              include: { learnExercise: true },
            });
            const user = await tx.user.create({
              data: {
                email: "python-foundations-audit@example.invalid",
                passwordHash: "fixture",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId,
                selfCheckAnswer: 1,
                readingSeconds: 96,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId,
                method: "READING_CHECK",
                completedAt: new Date("2026-04-02Z"),
              },
            });
            const exam = before.find(
              (row) => row.assessmentKind === "MIDTERM",
            )?.learnExercise;
            assert(exam);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exam.id,
                userId: user.id,
                deadlineAt: new Date("2027-04-02Z"),
                questions: [{ id: "saved", prompt: "Saved item" }],
                answers: { saved: "one" },
                score: 9,
              },
            });
            assert.equal(await provisionBeginnerPythonBasics(tx), 5);
            assert.equal(await provisionBeginnerPythonBasics(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, prior] of before.entries()) {
              const row = after[i]!;
              if (prior.id === customId) assert.deepEqual(row, custom);
              else if (!ids.includes(prior.id)) assert.deepEqual(row, prior);
              else {
                const { title, titleVi, content, contentVi, ...fields } = row;
                assert.equal(
                  contentVi,
                  basicsReadingBody(
                    row.id.slice("python-finance-".length) as BasicsTopic,
                    1,
                  ),
                );
                assert.deepEqual(
                  {
                    ...fields,
                    title: prior.title,
                    titleVi: prior.titleVi,
                    content: prior.content,
                    contentVi: prior.contentVi,
                  },
                  prior,
                );
              }
            }
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: { userId: user.id, sessionId } },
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
