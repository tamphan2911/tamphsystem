import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  readCompletionCheck,
  selfCheckFeedback,
} from "../apps/web/sites/learn/lib/completionRules";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { beginnerPythonFeedback } from "../packages/db/prisma/learning-content/python-finance-lessons/quick-check-feedback";
import { financeStudios } from "../packages/db/prisma/learning-content/studios/python-finance";
import { beginnerPythonFeedbackStock } from "./beginner-python-feedback-stock";
import {
  applyBeginnerPythonFeedback,
  beginnerPythonFeedbackKey,
  provisionBeginnerPythonFeedback,
} from "./provision-beginner-python-feedback";

test("all 35 feedback pairs match a distinct stock check without changing scoring", () => {
  assert.equal(Object.keys(beginnerPythonFeedbackStock).length, 35);
  assert.deepEqual(
    Object.keys(beginnerPythonFeedbackStock).sort(),
    Object.keys(beginnerPythonFeedback).sort(),
  );
  const notes = Object.values(beginnerPythonFeedback).flat();
  assert.equal(new Set(notes).size, 70);
  assert.ok(notes.every((text) => text.trim()));
});

const url = process.env.BEGINNER_FEEDBACK_TEST_DATABASE_URL;
test(
  "runs the 27 studio cases and rehearses all changes with a saved check, completion, and attempt",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const python = process.env.PYTHON ?? "python";
    const studios = financeStudios.flat().map((studio) => ({
      id: studio.id,
      snippet: studio.python!,
      inputs: studio.examples.map(([, row]) => row),
    }));
    const result = spawnSync(
      python,
      [
        "-c",
        [
          "import json, sys",
          "results = {}",
          "for studio in json.load(sys.stdin):",
          "    values = []",
          "    for a, b, c in studio['inputs']:",
          "        env = dict(a=a, b=b, c=c)",
          "        exec(studio['snippet'], env)",
          "        values.append(env['answer'])",
          "    results[studio['id']] = values",
          "print(json.dumps(results))",
        ].join("\n"),
      ],
      { input: JSON.stringify(studios), encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
    const outputs = JSON.parse(result.stdout) as Record<
      string,
      [number, number, number]
    >;
    assert.equal(Object.keys(outputs).length, 9);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Introduction to Python feedback rehearsal");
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
            const stock = await sessions();
            const touched = stock.filter(
              (row) =>
                beginnerPythonFeedbackStock[beginnerPythonFeedbackKey(row)],
            );
            assert.equal(touched.length, 35);
            for (const row of touched) {
              const key = beginnerPythonFeedbackKey(row);
              const topic = /^(ledger-.+)-(trace|lab|practice)$/.exec(key);
              if (!topic) continue;
              const [base, alternate, practice] = outputs[topic[1]!]!;
              const check = readCompletionCheck(row.completionCheck)!;
              const answer = check.options[check.correct];
              if (topic[2] === "lab") {
                assert.equal(
                  answer,
                  alternate < base
                    ? "Lower"
                    : alternate === base
                      ? "Unchanged"
                      : "Higher",
                  key,
                );
              } else {
                assert.equal(
                  Number(answer),
                  Number(
                    (topic[2] === "trace" ? alternate : practice).toFixed(4),
                  ),
                  key,
                );
              }
            }
            const [customBody, customCheck, saved] = touched;
            assert.ok(customBody && customCheck && saved);
            await tx.session.update({
              where: { id: customBody.id },
              data: {
                contentVi: customBody.contentVi + "\n\nGhi chú giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck: {
                  ...(customCheck.completionCheck as Prisma.JsonObject),
                  explanation: "Instructor feedback",
                },
              },
            });
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: learner.id, courseId, progressPercentage: 28 },
            });
            const check = readCompletionCheck(saved.completionCheck)!;
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: learner.id,
                sessionId: saved.id,
                selfCheckAnswer: check.correct,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: learner.id,
                courseId,
                sessionId: saved.id,
                method: "READING_CHECK",
              },
            });
            const final = stock.find((row) => row.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen exam question" }],
                answers: {},
              },
            });
            const bank = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const questions = await bank();
            const before = await sessions();
            assert.equal(await provisionBeginnerPythonFeedback(tx), 33);
            assert.equal(await provisionBeginnerPythonFeedback(tx), 0);
            const after = await sessions();
            let directions = 0;
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              const key = beginnerPythonFeedbackKey(row);
              if (
                !beginnerPythonFeedbackStock[key] ||
                row.id === customBody.id ||
                row.id === customCheck.id
              ) {
                assert.deepEqual(row, prior);
                continue;
              }
              const expected = applyBeginnerPythonFeedback(
                key,
                prior.completionCheck as Prisma.JsonObject,
              );
              assert.deepEqual(row, { ...prior, completionCheck: expected });
              const answered = readCompletionCheck(row.completionCheck)!;
              const original = readCompletionCheck(prior.completionCheck)!;
              assert.deepEqual(answered.options, original.options);
              assert.deepEqual(answered.optionsVi, original.optionsVi);
              assert.equal(answered.correct, original.correct);
              if (key.startsWith("ledger-") && /-(trace|practice)$/.test(key)) {
                directions++;
                assert.match(answered.prompt, /Run the lesson code/);
                assert.match(answered.promptVi!, /Chạy mã trong bài/);
                assert.match(row.content!, /\.ipynb/);
                assert.match(row.contentVi!, /\.ipynb/);
              }
              for (const answer of answered.options.keys()) {
                assert.equal(
                  selfCheckFeedback(answered, answer)?.explanationVi,
                  expected.explanationVi,
                );
              }
            }
            assert.ok(directions >= 16);
            assert.deepEqual(await bank(), questions);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: learner.id, sessionId: saved.id },
                },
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
            await tx.session.update({
              where: { id: customBody.id },
              data: { contentVi: customBody.contentVi },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck:
                  customCheck.completionCheck as Prisma.InputJsonObject,
              },
            });
            assert.equal(await provisionBeginnerPythonFeedback(tx), 2);
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
