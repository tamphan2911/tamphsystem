import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { studioOverviews } from "../packages/db/prisma/learning-content/python-finance-lessons/studio-overview-notebooks";
import { provisionBeginnerPythonStudioOverviews } from "./provision-beginner-python-studio-notebooks";

test("36 notebook variants reproduce the overview and solve its exact practice inputs", () => {
  assert.equal(studioOverviews.length, 9);
  for (const plan of studioOverviews) {
    for (const lang of [0, 1] as const) {
      const heading = lang ? "## Tự luyện tập" : "## Try it yourself";
      const intro = "# Existing reading\n\nTheory and comparison table.";
      const text = plan.render(
        intro + "\n\n" + heading + "\n\nOld practice",
        lang,
      );
      assert(text.startsWith(intro));
      assert(text.includes(plan.worked));
      assert(!text.includes("Old practice"));
      const blocks = readingBlocks(text);
      assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
      for (const solution of [false, true]) {
        const path = companionPath(plan.notebook, lang, solution);
        assert.deepEqual(
          blocks
            .filter(({ content }) => content.includes(path))
            .map(({ kind }) => kind),
          [solution ? "answer" : "text"],
          path,
        );
        const { nbformat, cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4);
        assert(cells[0]?.source.includes(plan.title[lang]));
        assert(cells.some(({ source }) => source.includes(plan.prompt(lang))));
        const code = cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.deepEqual(code, [
          plan.worked,
          solution ? plan.answer : plan.starter,
        ]);
        const run = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-c", code.join("\n\n")],
          {
            encoding: "utf8",
            timeout: 6000,
          },
        );
        assert.equal(run.status, 0, path + ": " + (run.stderr || run.error));
        assert.equal(
          run.stdout.trimEnd().replaceAll("\r\n", "\n"),
          plan.workedOutput + (solution ? "\n" + plan.expected : ""),
          path,
        );
      }
    }
  }
});

const database = process.env.LEARN_INTRO_STUDIO_OVERVIEWS_DATABASE_URL;
test(
  "revises only the original overview readings and preserves completion, grading and placement",
  { skip: !database },
  async () => {
    const target = new URL(database!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback Python studio overview rehearsal");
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
            const edited = before.find(({ id }) =>
              id.endsWith("-ledger-signed-balances-reading"),
            )!;
            await tx.session.update({
              where: { id: edited.id },
              data: { content: "An instructor's class notes." },
            });
            const student = await tx.user.create({
              data: {
                email: "intro-studio-overview-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 19 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                sessionId: edited.id,
                userId: student.id,
                method: "READING_CHECK",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: before.find(
                  ({ assessmentKind }) => assessmentKind === "FINAL",
                )!.learnExercise!.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved" }],
              },
            });
            assert.equal(await provisionBeginnerPythonStudioOverviews(tx), 8);
            assert.equal(
              (await tx.session.findUnique({ where: { id: edited.id } }))
                ?.content,
              "An instructor's class notes.",
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { content: edited.content },
            });
            assert.equal(await provisionBeginnerPythonStudioOverviews(tx), 1);
            assert.equal(await provisionBeginnerPythonStudioOverviews(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            let revised = 0;
            for (const [
              i,
              { content, contentVi, completionCheck, ...same },
            ] of after.entries()) {
              const prior = before[i]!;
              assert.deepEqual(
                {
                  ...same,
                  content: prior.content,
                  contentVi: prior.contentVi,
                  completionCheck: prior.completionCheck,
                },
                prior,
              );
              const plan = studioOverviews.find(({ id }) =>
                same.id.endsWith("-study-studios-v1-" + id + "-reading"),
              );
              if (!plan) {
                assert.deepEqual(
                  { content, contentVi, completionCheck },
                  {
                    content: prior.content,
                    contentVi: prior.contentVi,
                    completionCheck: prior.completionCheck,
                  },
                );
                continue;
              }
              revised++;
              for (const [lang, oldBody, body] of [
                [0, prior.content!, content!],
                [1, prior.contentVi!, contentVi!],
              ] as const) {
                const existingTable = oldBody.match(
                  /^\|[^\n]*\n(?:\|[^\n]*\n)+/m,
                )?.[0];
                assert(existingTable && body.includes(existingTable), same.id);
                assert(body.includes(companionPath(plan.notebook, lang)));
                if (plan.id === "ledger-csv-reconcile") {
                  assert(
                    body.includes(
                      lang
                        ? "Không cần tải tệp CSV riêng."
                        : "No separate CSV is needed.",
                    ),
                  );
                  assert(
                    body.includes(
                      lang
                        ? "dấu phẩy để ngăn các trường"
                        : "comma-separated values",
                    ),
                  );
                }
              }
              assert.deepEqual(completionCheck, {
                ...(prior.completionCheck as object),
                explanation: plan.feedback[0],
                explanationVi: plan.feedback[1],
              });
            }
            assert.equal(revised, 9);
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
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
