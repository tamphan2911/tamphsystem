import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { passesCodingTests } from "../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { withCodingLessonSupport } from "../packages/db/prisma/learning-content/coding-lesson-support";
import {
  companionPath,
  introCompanion,
} from "../packages/db/prisma/learning-content/coding-companions";
import {
  currentLedgerCase,
  type LedgerTrial,
} from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-contract-audit";
import { ledgerWorkedReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-worked-audit";
import {
  notebookReadingBody,
  readingNotebook,
} from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import {
  ledgerCases,
  type LedgerKey,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import {
  beginnerPythonCourseId as courseId,
  ledgerCode,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonLedgerContracts } from "./provision-beginner-python-ledger-contracts";

const publicDir = "apps/web/public";
const fileDir = resolve(publicDir, "course-materials/python-finance");
function run(code: string, input?: string, cwd?: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", code], {
    input,
    cwd,
    encoding: "utf8",
    timeout: 6000,
  });
  if (result.status !== 0) return { result, output: null };
  return { result, output: result.stdout.trimEnd().replaceAll("\r\n", "\n") };
}

function notebook(path: string) {
  const book = JSON.parse(readFileSync(publicDir + path, "utf8")) as {
    nbformat: number;
    cells: { cell_type: string; source: string }[];
  };
  assert.equal(book.nbformat, 4, path);
  return book.cells;
}

test("all 64 localized notebooks execute and attach only the relevant data", () => {
  assert.equal(Object.keys(ledgerWorkedReadings).length, 8);
  for (const [key, reading] of Object.entries(ledgerWorkedReadings)) {
    for (const lang of [0, 1] as const) {
      const content = notebookReadingBody(reading, key, lang);
      const [practice, answer] = readingBlocks(content);
      const starter = companionPath(readingNotebook(key), lang);
      const solution = companionPath(readingNotebook(key), lang, true);
      assert(
        practice?.kind === "text" && practice.content.includes(starter),
        key,
      );
      assert(
        answer?.kind === "answer" && answer.content.includes(solution),
        key,
      );
      for (const path of [starter, solution]) {
        const cells = notebook(path);
        const notes = cells
          .filter((c) => c.cell_type === "markdown")
          .map((c) => c.source)
          .join("\n");
        assert.equal(
          notes.includes(
            "https://learn.tamph.com/course-materials/python-finance/sample-ledger.csv",
          ),
          key === "files-guided-trace",
        );
        assert(notes.includes(reading.title[lang]));
        const code = cells
          .filter((c) => c.cell_type === "code")
          .map((c) => c.source);
        assert.deepEqual(
          code,
          [
            reading.worked.code,
            path === starter ? reading.starterCode : reading.answer.code,
          ],
          path,
        );
        const { output, result } = run(
          code.join("\n\n"),
          undefined,
          key === "files-guided-trace" && path === solution
            ? fileDir
            : undefined,
        );
        assert.equal(result.status, 0, result.stderr);
        assert.equal(
          output,
          path === starter
            ? reading.worked.result
            : reading.worked.result + "\n" + reading.answer.result,
          path,
        );
      }
    }
  }
  for (const key of Object.keys(ledgerCases) as LedgerKey[]) {
    const plan = currentLedgerCase(key);
    for (const lang of [0, 1] as const) {
      for (const solution of [false, true]) {
        const path = companionPath(introCompanion(key), lang, solution);
        const cells = notebook(path);
        assert(cells[0]?.source.includes(plan.contract[lang]));
        const code = cells
          .filter((cell) => cell.cell_type === "code")
          .map((cell) => cell.source);
        assert.equal(code.length, 3);
        const { result, output } = run(code.join("\n\n"));
        assert.equal(result.status, 0, result.stderr);
        assert.equal(
          output,
          solution
            ? plan.cases
                .map(([, expected]) =>
                  Array.isArray(expected)
                    ? `[${expected.join(", ")}]`
                    : JSON.stringify(expected),
                )
                .join("\n")
            : "TODO",
          path,
        );
      }
    }
  }
});

test("the new grading inputs reject fixed-column splitting and uppercasing the whole code", () => {
  const verify = (body: string, trials: readonly LedgerTrial[]) => {
    const tests = trials.map(([input, expected]) => ({
      input: JSON.stringify(input),
      expectedOutput: JSON.stringify(expected),
    }));
    const results = tests.map(
      ({ input }) => run(ledgerCode(body), input + "\n").output,
    );
    return passesCodingTests(tests, results);
  };
  const shortcuts = {
    strings:
      "branch, code = data.split('-', 1)\nreturn branch.strip().upper() + '-' + code.strip().upper()",
    files:
      "amounts = [line.split(',')[1].strip() for line in data.splitlines()[1:]]\nreturn sum(int(amount) for amount in amounts if amount)",
  };
  for (const key of ["strings", "files"] as const) {
    assert(verify(shortcuts[key], ledgerCases[key].cases), key);
    assert(!verify(shortcuts[key], currentLedgerCase(key).cases), key);
    assert(
      verify(ledgerCases[key].solution, currentLedgerCase(key).cases),
      key,
    );
  }
});

const dbUrl = process.env.LEARN_INTRO_LEDGER_CONTRACTS_DATABASE_URL;
test(
  "the rollout applies the revised contracts without replacing instructor work or learner history",
  { skip: !dbUrl },
  async () => {
    const target = new URL(dbUrl!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: dbUrl });
    const rollback = new Error("rollback ledger contract rehearsal");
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
            const editedId = "python-finance-setup-ledger-worked-v1";
            const edited = await tx.session.update({
              where: { id: editedId },
              data: { contentVi: "Nội dung riêng của lớp." },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "intro-ledger-contracts-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId, progressPercentage: 17 },
            });
            const sessionId = "python-finance-files-ledger-submit-v1";
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId,
                courseId,
                userId: student.id,
                method: "CODING_TESTS",
              },
            });
            const exercise = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!.learnExercise!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved" }],
              },
            });
            assert.deepEqual(await provisionBeginnerPythonLedgerContracts(tx), {
              readings: 7,
              introductions: 2,
              submissions: 2,
            });
            assert.deepEqual(await provisionBeginnerPythonLedgerContracts(tx), {
              readings: 0,
              introductions: 0,
              submissions: 0,
            });
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: editedId },
                include: { learnExercise: true },
              }),
              edited,
            );
            await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi: before.find((row) => row.id === editedId)!.contentVi,
              },
            });
            assert.deepEqual(await provisionBeginnerPythonLedgerContracts(tx), {
              readings: 1,
              introductions: 0,
              submissions: 0,
            });
            const after = await sessions();
            assert.equal(after.length, before.length);
            let changes = 0;
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              const {
                title,
                titleVi,
                content,
                contentVi,
                completionTests,
                ...fields
              } = row;
              assert.deepEqual(
                {
                  ...fields,
                  title: prior.title,
                  titleVi: prior.titleVi,
                  content: prior.content,
                  contentVi: prior.contentVi,
                  completionTests: prior.completionTests,
                },
                prior,
              );
              if (content === prior.content && contentVi === prior.contentVi)
                continue;
              changes++;
              const revision =
                /python-finance-(files|strings)-ledger-submit-v1/.exec(row.id);
              if (!revision) {
                assert.deepEqual(completionTests, prior.completionTests);
                continue;
              }
              const key = revision[1] as "files" | "strings";
              const plan = currentLedgerCase(key);
              assert.deepEqual(
                completionTests,
                plan.cases.map(([input, expected]) => ({
                  input: JSON.stringify(input),
                  expectedOutput: JSON.stringify(expected),
                })),
              );
              for (const [lang, body] of [
                [0, content],
                [1, contentVi],
              ] as const) {
                const enriched = withCodingLessonSupport(
                  courseId,
                  row.moduleId,
                  row.id,
                  row.initialCode,
                  body,
                  lang,
                );
                assert(
                  enriched?.includes(companionPath(introCompanion(key), lang)),
                );
                assert(
                  enriched!.indexOf("::reading-answer") <
                    enriched!.indexOf(
                      companionPath(introCompanion(key), lang, true),
                    ),
                );
              }
            }
            assert.equal(changes, 12);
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
