import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  econometricsLabFiles,
  econometricsSolutionBody,
  provisionEconometricsLabSolutions,
} from "./provision-econometrics-lab-solutions";
import {
  buildEconometricsModules,
  econometricsId as courseId,
} from "./provision-econometrics";

const labs = new Map<string, string>(
  Object.entries(econometricsLabFiles).map(([key, name]) => [
    `${courseId}-${key}`,
    name,
  ]),
);
const dir = "apps/web/public/course-materials/practice/econometrics";

test("each of nine workshop files has bilingual comments, equivalent code and a link inside the collapsed answer", () => {
  assert.equal(labs.size, 9);
  const sessions = buildEconometricsModules().flatMap((m) => m.sessions.create);
  for (const [id, name] of labs) {
    const row = sessions.find((item) => item.id === id)!;
    const en = readFileSync(`${dir}/${name}-solution.r`, "utf8");
    const vi = readFileSync(`${dir}/${name}-solution-vi.r`, "utf8");
    const executable = (s: string) =>
      s
        .split(/\r?\n/)
        .filter((x) => x && !x.startsWith("#") && !x.startsWith("source("));
    assert.deepEqual(executable(en), executable(vi));
    assert.ok(en.includes(`source("${name}.r",`));
    assert.ok(vi.includes(`source("${name}-vi.r",`));
    assert.notEqual(en.split("\n")[0], vi.split("\n")[0]);
    assert.equal(row.type, "LESSON_WORKSHOP");
    for (const lang of [0, 1] as const) {
      const prior = (lang ? row.contentVi : row.content)!;
      const body = econometricsSolutionBody(prior, name, lang);
      const [shown, closed] = body.split("::reading-answer");
      assert.equal(shown, prior.split("::reading-answer")[0]);
      assert.match(
        closed!,
        new RegExp(`${name}-solution${lang ? "-vi" : ""}\\.r`),
      );
      assert.ok(closed?.endsWith("::end-reading-answer"));
    }
  }
});

const r = process.env.ECONOMETRICS_RSCRIPT;
test(
  "runs all 18 solution files from their own folder with base R",
  { skip: !r },
  () => {
    for (const name of labs.values())
      for (const locale of ["", "-vi"]) {
        const file = `${name}-solution${locale}.r`;
        const run = spawnSync(r!, ["--vanilla", file], {
          cwd: dir,
          encoding: "utf8",
          timeout: 20000,
        });
        assert.equal(run.status, 0, `${file}\n${run.stderr}`);
      }
  },
);

const url = process.env.ECONOMETRICS_SOLUTIONS_TEST_DATABASE_URL;
test(
  "updates only existing stock workshop links and preserves progress, bank and exam attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Econometrics I solution rehearsal");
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
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const stock = await sessions();
            const [custom, saved] = stock.filter((row) => labs.has(row.id));
            assert.ok(custom && saved);
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nGhi chú riêng." },
            });
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 26 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: saved.id,
                method: "READING_TIME",
              },
            });
            const final = stock.find((row) => row.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen" }],
                answers: {},
              },
            });
            const banks = await questions();
            const before = await sessions();
            assert.equal(await provisionEconometricsLabSolutions(tx), 8);
            assert.equal(await provisionEconometricsLabSolutions(tx), 0);
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                const name = labs.get(row.id);
                if (!name || row.id === custom.id) return row;
                return {
                  ...row,
                  content: econometricsSolutionBody(row.content!, name, 0),
                  contentVi: econometricsSolutionBody(row.contentVi!, name, 1),
                };
              }),
            );
            assert.deepEqual(await questions(), banks);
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
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionEconometricsLabSolutions(tx), 1);
            await validateCourseAssessments(tx, courseId);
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
