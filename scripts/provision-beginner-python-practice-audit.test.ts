import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  legacyNotebook,
  legacyPractice,
} from "../packages/db/prisma/learning-content/python-finance-lessons/legacy-practice";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  stringReadingBody,
  stringReadings,
} from "../packages/db/prisma/learning-content/python-finance-lessons/strings-audit";
import { provisionBeginnerPythonLegacyPractice } from "./provision-beginner-python-legacy-practice";
import { provisionBeginnerPythonStrings } from "./provision-beginner-python-strings";

function run(source: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", source], {
    encoding: "utf8",
    timeout: 8000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("all 68 notebook variants are localized and their code cells run in order", () => {
  type Cell = { cell_type: "code" | "markdown"; source: string; id: string };
  for (const plan of legacyPractice) {
    for (const solution of [false, true]) {
      const versions = ([0, 1] as const).map((locale) => {
        const path =
          "apps/web/public" +
          companionPath(legacyNotebook(plan), locale, solution);
        const book = JSON.parse(readFileSync(path, "utf8")) as {
          nbformat: number;
          cells: Cell[];
        };
        assert.equal(book.nbformat, 4, path);
        assert.equal(
          new Set(book.cells.map((c) => c.id)).size,
          book.cells.length,
          path,
        );
        assert.deepEqual(
          book.cells.map((c) => c.cell_type),
          [
            "markdown",
            "markdown",
            "code",
            "markdown",
            "code",
            "markdown",
            "code",
          ],
        );
        const notes = book.cells
          .filter((c) => c.cell_type === "markdown")
          .map((c) => c.source);
        const code = book.cells
          .filter((c) => c.cell_type === "code")
          .map((c) => c.source);
        assert(notes[0]?.includes(plan.task[locale]), path);
        assert.equal(
          run(code.join("\n\n")),
          solution
            ? plan.cases
                .slice(0, 2)
                .map((row) => row![1])
                .join("\n")
            : "TODO",
          path,
        );
        return { notes, code };
      });
      assert.deepEqual(versions[0]!.code, versions[1]!.code);
      assert.notDeepEqual(versions[0]!.notes, versions[1]!.notes);
    }
  }
});

test("string readings explain the rules before examples and execute against boundary inputs", () => {
  const entries = Object.entries(stringReadings) as [
    keyof typeof stringReadings,
    (typeof stringReadings)[keyof typeof stringReadings],
  ][];
  for (const [key, reading] of entries) {
    assert.equal(run(reading.code), reading.result, key);
    for (const locale of [0, 1] as const) {
      const body = stringReadingBody(key, locale);
      const positions = [
        reading.foundation[locale],
        "https://www.py4e.com/",
        reading.worked[locale],
        reading.code,
        "::reading-answer",
      ].map((text) => body.indexOf(text));
      assert(
        positions.every((n, i) => n >= 0 && (!i || n > positions[i - 1]!)),
        key,
      );
    }
  }
  const parser = stringReadings["parse-and-format"].code;
  const normalize = stringReadings["normalize-and-inspect"].code;
  assert.equal(
    run(
      parser.replace('" fee | monthly account service "', '"007|cash deposit"'),
    ),
    "007     | cash deposit",
  );
  for (const line of ["CARD||250", " fee| ", "fee", "FEE|Office|USD"])
    assert.equal(
      run(
        parser.replace(
          '" fee | monthly account service "',
          JSON.stringify(line),
        ),
      ),
      "INVALID",
      line,
    );
  assert.equal(
    run(normalize.replace('"  Fee : MONTHLY: account  "', '" CARD : Office "')),
    "card / Office",
  );
  for (const line of ["Fee:", ": service", "card"])
    assert.equal(
      run(
        normalize.replace('"  Fee : MONTHLY: account  "', JSON.stringify(line)),
      ),
      "INVALID",
      line,
    );
});

const url = process.env.LEARN_INTRO_PRACTICE_AUDIT_DATABASE_URL;
test(
  "stock upgrades work with generated IDs despite the old marker, preserve custom cohorts, and are idempotent",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback practice audit");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId } };
            const before = await tx.session.findMany({
              where: scope,
              orderBy: { id: "asc" },
            });
            assert.equal(before.length, 188);
            const fixed = before.filter(
              (row) =>
                row.type === "EXERCISE_CODING" &&
                row.expectedOutput &&
                row.completionTests === null,
            );
            assert.equal(fixed.length, 8);
            assert.equal(
              fixed.filter((row) => !row.id.startsWith("python-finance-"))
                .length,
              8,
            );
            assert(
              await tx.learnProvisioning.findUnique({
                where: { key: "beginner-python-legacy-multi-input-v1" },
              }),
            );
            const kept = fixed[0]!;
            const custom = await tx.session.update({
              where: { id: kept.id },
              data: {
                contentVi: kept.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            const user = await tx.user.create({
              data: {
                email: "python-practice-audit-progress@example.invalid",
                passwordHash: "not-a-login",
              },
            });
            const progress = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId: fixed[1]!.id,
                completedAt: new Date("2026-01-02T03:04:05Z"),
                method: "CODING_TESTS",
              },
            });
            const exam = await tx.learnExercise.findFirstOrThrow({
              where: { session: { ...scope, assessmentKind: "MIDTERM" } },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.id,
                deadlineAt: new Date("2027-01-02T03:04:05Z"),
                questions: [{ id: "saved", prompt: "Saved midterm" }],
              },
            });
            assert.equal(await provisionBeginnerPythonLegacyPractice(tx), 16);
            assert.equal(await provisionBeginnerPythonStrings(tx), 3);
            assert.equal(await provisionBeginnerPythonLegacyPractice(tx), 0);
            assert.equal(await provisionBeginnerPythonStrings(tx), 0);
            const after = await tx.session.findMany({
              where: scope,
              orderBy: { id: "asc" },
            });
            assert.deepEqual(
              after.map((s) => [s.id, s.moduleId, s.order, s.assessmentKind]),
              before.map((s) => [s.id, s.moduleId, s.order, s.assessmentKind]),
            );
            assert.deepEqual(
              after.find((row) => row.id === kept.id),
              custom,
            );
            const supported = after.filter((row) =>
              row.content?.includes("ledger-practice-"),
            );
            assert.equal(supported.length, 16);
            for (const row of supported) {
              assert(
                Array.isArray(row.completionTests) &&
                  row.completionTests.length >= 4,
                row.id,
              );
              assert.equal(row.expectedOutput, null);
              assert.match(
                row.contentVi!,
                /::reading-answer[\s\S]+solution-vi\.ipynb/,
              );
            }
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: progress.id },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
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
