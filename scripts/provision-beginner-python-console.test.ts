import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  consoleCompanion,
  introAppliedNotebooks,
  introConsoleNotebooks,
} from "../packages/db/prisma/learning-content/python-finance-lessons/applied-notebooks";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  consoleExerciseBody,
  introConsolePlan,
  provisionBeginnerPythonConsole,
} from "./provision-beginner-python-console";

function run(code: string, input?: string, status = 0) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", code], {
    input,
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, status, result.error?.message ?? result.stderr);
  return {
    output: result.stdout.trimEnd().replaceAll("\r\n", "\n"),
    error: result.stderr,
  };
}

test("68 notebook files run the same five inputs in both languages and keep solutions separate", () => {
  assert.equal(introConsoleNotebooks.length, 17);
  for (const plan of introConsoleNotebooks) {
    assert.equal(plan.tests.length, 5, plan.key);
    assert.equal(
      new Set(plan.tests.map(({ input }) => input)).size,
      5,
      plan.key,
    );
    assert(
      new Set(plan.tests.map(({ expectedOutput }) => expectedOutput)).size >= 2,
      plan.key,
    );
    const prior = plan.priorTests;
    assert.deepEqual(plan.tests.slice(0, prior.length), prior);
    const expected = plan.tests
      .map(({ input, expectedOutput }) => `${input}: ${expectedOutput}`)
      .join("\n");
    for (const lang of [0, 1] as const) {
      const starter = companionPath(consoleCompanion(plan), lang);
      const solution = companionPath(consoleCompanion(plan), lang, true);
      const body = consoleExerciseBody(plan, lang);
      const startOfAnswer = body.indexOf("::reading-answer");
      assert(
        body.indexOf(starter) > 0 && body.indexOf(starter) < startOfAnswer,
        plan.key,
      );
      assert(body.indexOf(solution) > startOfAnswer, plan.key);
      assert(
        body.indexOf("::end-reading-answer") > body.indexOf(solution),
        plan.key,
      );
      for (const path of [starter, solution]) {
        const book = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(book.nbformat, 4, path);
        assert(book.cells[0]?.source.includes(plan.task[lang]), path);
        const code = book.cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.equal(code.length, 3, path);
        assert.match(code[1]!, /def run_case\(line\)/);
        assert.equal(
          code[1]!.includes("raise NotImplementedError"),
          path === starter,
        );
        assert.equal(
          run(code.join("\n\n")).output,
          path === starter ? "TODO" : expected,
          path,
        );
      }
    }
  }
});

test("all 85 inputs run as console programs, and zero-share orders do not pay the fixed charge", () => {
  const payload = introConsoleNotebooks.map(({ key, solutionCode, tests }) => ({
    key,
    code: solutionCode,
    tests,
  }));
  const validation = `from contextlib import redirect_stdout
from io import StringIO
import json
import sys

for plan in json.load(sys.stdin):
    compiled = compile(plan['code'], plan['key'], 'exec')
    for item in plan['tests']:
        output = StringIO()
        with redirect_stdout(output):
            exec(compiled, {'input': lambda: item['input']})
        assert output.getvalue().strip() == item['expectedOutput'], (plan['key'], item)
`;
  run(validation, JSON.stringify(payload));
  const trade = introAppliedNotebooks.find(
    ({ key }) => key === "numbers-applied-lab",
  )!;
  assert.equal(run(trade.solutionCode, "0 99 3\n").output, "0");
  assert.equal(run(trade.solutionCode, "1 99 0\n").output, "104");
  assert.equal(run(trade.solutionCode, "2 99 1\n").output, "204");
});

const url = process.env.LEARN_INTRO_CONSOLE_AUDIT_DATABASE_URL;
test(
  "the console rollout keeps existing tests, custom exercises and learner progress",
  { skip: !url },
  async () => {
    const target = new URL(url!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback console rehearsal");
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
            const editedId = "python-finance-lists-applied-lab";
            const original = before.find(({ id }) => id === editedId)!;
            const custom = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi: original.contentVi + "\n\nBài tập riêng của lớp.",
              },
              include: { learnExercise: true },
            });
            const fixture = await tx.user.create({
              data: {
                email: "intro-console-rehearsal@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: fixture.id, progressPercentage: 10 },
            });
            const completionSession = "python-finance-numbers-applied-lab";
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId: completionSession,
                courseId,
                userId: fixture.id,
                method: "CODING_TESTS",
              },
            });
            const final = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )?.learnExercise;
            assert(final);
            const snapshot = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId: fixture.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "frozen" }],
              },
            });
            assert.equal(await provisionBeginnerPythonConsole(tx), 16);
            assert.equal(await provisionBeginnerPythonConsole(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, prior] of before.entries()) {
              const row = after[i]!;
              const plan = introConsolePlan(prior.id, prior.moduleId);
              if (prior.id === editedId) assert.deepEqual(row, custom);
              else if (!plan) assert.deepEqual(row, prior);
              else {
                const { content, contentVi, completionTests, ...other } = row;
                assert.equal(content, consoleExerciseBody(plan, 0));
                assert.equal(contentVi, consoleExerciseBody(plan, 1));
                assert.deepEqual(completionTests, plan.tests);
                assert.deepEqual(
                  {
                    ...other,
                    content: prior.content,
                    contentVi: prior.contentVi,
                    completionTests: prior.completionTests,
                  },
                  prior,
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
                where: { id: snapshot.id },
              }),
              snapshot,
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
