import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  studioNotebook,
  studioTraceNotebooks,
  studioWorkshopNotebooks,
  type StudioTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/studio-practice-notebooks";
import { provisionBeginnerPythonStudioNotebooks } from "./provision-beginner-python-studio-notebooks";

function run(code: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", code], {
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("the 72 notebook editions reproduce the exact lab and trace outputs in both languages", () => {
  const topics = [
    ...studioWorkshopNotebooks.map((plan) => ({
      ...plan,
      kind: "workshop" as const,
      code: plan.python,
      render: plan.renderPractice,
    })),
    ...studioTraceNotebooks.map((plan) => ({
      ...plan,
      kind: "trace" as const,
      code: plan.worked,
    })),
  ];
  assert.equal(topics.length, 18);
  for (const plan of topics) {
    for (const lang of [0, 1] as const) {
      const starter = companionPath(studioNotebook(plan.id, plan.kind), lang);
      const solution = companionPath(
        studioNotebook(plan.id, plan.kind),
        lang,
        true,
      );
      const body = plan.render(lang);
      const hidden = body.indexOf("::reading-answer");
      assert(body.indexOf(starter) > 0 && body.indexOf(starter) < hidden);
      assert(body.indexOf(solution) > hidden);
      assert(body.indexOf("::end-reading-answer") > body.indexOf(solution));
      assert(body.includes(plan.task[lang]));
      for (const path of [starter, solution]) {
        const book = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(book.nbformat, 4, path);
        const notes = book.cells
          .filter(({ cell_type }) => cell_type === "markdown")
          .map(({ source }) => source)
          .join("\n");
        assert(
          notes.includes(plan.title[lang]) && notes.includes(plan.task[lang]),
          path,
        );
        const cells = book.cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.deepEqual(
          cells,
          [plan.code, path === starter ? plan.starter : plan.solution.code],
          path,
        );
        assert.equal(
          run(cells.join("\n\n")),
          path === starter
            ? plan.expected
            : plan.expected + "\n" + plan.solution.output,
          path,
        );
      }
    }
  }
  for (const plan of studioWorkshopNotebooks) {
    for (const lang of [0, 1] as const) {
      const body = plan.renderLab(lang);
      assert(body.includes(`::study-lab ${plan.id}`));
      assert(
        body.includes(companionPath(studioNotebook(plan.id, "workshop"), lang)),
      );
      assert(!body.includes("solution-"));
    }
  }
});

const url = process.env.LEARN_INTRO_STUDIO_NOTEBOOKS_DATABASE_URL;
test(
  "the studio update leaves saved checks, customized lessons, and previous attempts unchanged",
  { skip: !url },
  async () => {
    const target = new URL(url!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback studio notebook rehearsal");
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
            const customPrior = before.find((row) =>
              row.id.endsWith("-ledger-csv-reconcile-practice"),
            )!;
            const custom = await tx.session.update({
              where: { id: customPrior.id },
              data: {
                contentVi: customPrior.contentVi + "\n\nBài riêng của lớp.",
              },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "intro-studio-notebooks-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 11 },
            });
            const sessionId = before.find((row) =>
              row.id.endsWith("-ledger-quote-label-trace"),
            )!.id;
            const check = readCompletionCheck(
              before.find((row) => row.id === sessionId)!.completionCheck,
            )!;
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: student.id,
                sessionId,
                selfCheckAnswer: check.correct,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId,
                method: "READING_CHECK",
              },
            });
            const exercise = before.find(
              (row) => row.assessmentKind === "MIDTERM",
            )!.learnExercise!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "before" }],
              },
            });
            assert.deepEqual(await provisionBeginnerPythonStudioNotebooks(tx), {
              labs: 9,
              workshops: 8,
              traces: 9,
            });
            assert.deepEqual(await provisionBeginnerPythonStudioNotebooks(tx), {
              labs: 0,
              workshops: 0,
              traces: 0,
            });
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: custom.id },
                include: { learnExercise: true },
              }),
              custom,
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: customPrior.contentVi },
            });
            assert.deepEqual(await provisionBeginnerPythonStudioNotebooks(tx), {
              labs: 0,
              workshops: 1,
              traces: 0,
            });

            const after = await sessions();
            assert.equal(after.length, before.length);
            let changed = 0;
            for (const [i, row] of after.entries()) {
              const previous = before[i]!;
              const { content, contentVi, ...other } = row;
              assert.deepEqual(
                {
                  ...other,
                  content: previous.content,
                  contentVi: previous.contentVi,
                },
                previous,
              );
              if (
                content === previous.content &&
                contentVi === previous.contentVi
              )
                continue;
              changed++;
              const match =
                /-study-studios-v1-(ledger-[a-z-]+)-(lab|practice|trace)$/.exec(
                  row.id,
                );
              assert(match);
              const role = match[2];
              const id = match[1] as StudioTopic;
              if (role === "trace") {
                const plan = studioTraceNotebooks.find(
                  (item) => item.id === id,
                )!;
                assert.deepEqual(
                  [content, contentVi],
                  [plan.render(0), plan.render(1)],
                );
                const question = readCompletionCheck(row.completionCheck)!;
                assert.equal(
                  run(plan.worked),
                  question.options[question.correct],
                  row.id,
                );
                assert.equal(
                  run(plan.worked),
                  question.optionsVi![question.correct].replace(",", "."),
                  row.id,
                );
              } else {
                const plan = studioWorkshopNotebooks.find(
                  (item) => item.id === id,
                )!;
                const render =
                  role === "lab" ? plan.renderLab : plan.renderPractice;
                assert.deepEqual([content, contentVi], [render(0), render(1)]);
              }
            }
            assert.equal(changed, 27);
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
