import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { pythonApplicationTheory } from "../packages/db/prisma/learning-content/python-finance-lessons/theory-application";
import { addPythonTheory } from "../packages/db/prisma/learning-content/python-finance-lessons/theory-foundations";
import { provisionBeginnerPythonApplicationTheory } from "./provision-beginner-python-application-theory";

const blocks = (body: string) =>
  [...body.matchAll(/^\x60{3}python\n([\s\S]*?)^\x60{3}$/gm)].map((m) => m[1]);

test("topic theory and a distinct reading precede the worked code in both languages", () => {
  const sources = new Set<string>();
  for (const [key, theory] of Object.entries(pythonApplicationTheory)) {
    assert(!sources.has(theory.source), key);
    sources.add(theory.source);
    for (const lang of [0, 1] as const) {
      const original = "\x60\x60\x60python\nprint(1)\n\x60\x60\x60";
      const body = addPythonTheory(theory, original, lang);
      assert(
        body.startsWith(
          lang ? "## Định nghĩa và phạm vi" : "## Definition and scope",
        ),
        key,
      );
      const positions = [
        theory.concept[lang],
        theory.mechanism[lang],
        theory.limits[lang],
        theory.source,
        original,
      ].map((part) => body.indexOf(part));
      assert(
        positions.every(
          (at, i) => at >= 0 && (i === 0 || at > positions[i - 1]!),
        ),
        key,
      );
      assert.deepEqual(blocks(body), ["print(1)\n"]);
    }
  }
});

const url = process.env.LEARN_PYTHON_APPLICATION_DATABASE_URL;
test(
  "reconcile nine stock readings without disturbing edited text, progress, or exam plans",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId: beginnerPythonCourseId } };
            const before = await tx.session.findMany({
              where: scope,
              orderBy: { id: "asc" },
              include: { learnExercise: true },
            });
            const ids = Object.keys(pythonApplicationTheory).map(
              (key) => "python-finance-" + key,
            );
            const edited = before.find(
              (row) => row.id === "python-finance-control-loop-control",
            )!;
            const csv = before.find(
              (row) => row.id === "python-finance-files-csv-schema",
            )!;
            const midterm = before.find(
              (row) => row.assessmentKind === "MIDTERM",
            )!;
            assert(midterm.learnExercise);
            assert(edited.content && edited.contentVi && csv.content);
            const student = await tx.user.create({
              data: {
                email: "python-topic-theory@example.test",
                passwordHash: "not-a-login",
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId: beginnerPythonCourseId,
                sessionId: csv.id,
                method: "READING_TIME",
              },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: midterm.learnExercise.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: "frozen-topic", prompt: "Saved question" }],
                answers: { "frozen-topic": "1" },
              },
            });
            const custom =
              edited.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: custom },
            });
            assert.equal(await provisionBeginnerPythonApplicationTheory(tx), 8);
            assert.equal(await provisionBeginnerPythonApplicationTheory(tx), 0);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: edited.id } }))
                .contentVi,
              custom,
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionBeginnerPythonApplicationTheory(tx), 1);
            const after = await tx.session.findMany({
              where: scope,
              orderBy: { id: "asc" },
              include: { learnExercise: true },
            });
            assert.deepEqual(
              after.map((s) => s.id),
              before.map((s) => s.id),
            );
            const changed: string[] = [];
            for (const [i, row] of before.entries()) {
              const { content, contentVi, ...unchanged } = row;
              const {
                content: actual,
                contentVi: actualVi,
                ...rest
              } = after[i]!;
              assert.deepEqual(rest, unchanged, row.id);
              if (!ids.includes(row.id)) {
                assert.equal(actual, content, row.id);
                assert.equal(actualVi, contentVi, row.id);
                continue;
              }
              assert(
                actual?.startsWith("## Definition and scope") &&
                  actual.endsWith(content!),
                row.id,
              );
              assert(
                actualVi?.startsWith("## Định nghĩa và phạm vi") &&
                  actualVi.endsWith(contentVi!),
                row.id,
              );
          assert.deepEqual(blocks(actual!), blocks(content!));
          assert.deepEqual(blocks(actualVi!), blocks(contentVi!));
              changed.push(row.id);
            }
            assert.deepEqual(changed.sort(), ids.sort());
            const run = (id: string) => {
              const code = blocks(
                after.find((row) => row.id === "python-finance-" + id)!
                  .content!,
              )[0]!;
              const result = spawnSync(
                process.env.PYTHON_BIN ?? "python",
                ["-c", code],
                { encoding: "utf8", timeout: 6000 },
              );
              assert.equal(
                result.status,
                0,
                result.error?.message ?? result.stderr,
              );
              return result.stdout.trim().replaceAll("\r\n", "\n");
            };
            assert.equal(run("control-while-target"), "3 360");
            assert.equal(run("control-loop-control"), "Review -120");
            assert.equal(run("files-csv-schema"), "TX-01 Lunch, client 1200");
            assert.equal(
              run("tkinter-callback-and-validation"),
              "Ending balance: 1,050.00\nEnter numeric values.",
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            throw new Rollback();
          },
          { timeout: 20_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
