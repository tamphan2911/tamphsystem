import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { slotKey, validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { provisionBeginnerPythonDiagnostics } from "./provision-beginner-python-evidence";

const courseId = "introduction-to-python-in-finance";
const database = process.env.LEARN_INTRO_BANK_AUDIT_DATABASE_URL;

test(
  "the populated Python upgrade fixes active stock only and preserves attempts, settings, and progress",
  { skip: !database },
  async () => {
    const url = new URL(database!);
    assert.equal(url.hostname, "127.0.0.1");
    assert.match(url.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback diagnostic bank rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId }, learnExercise: { isNot: null } },
                orderBy: { id: "asc" },
                include: {
                  learnExercise: true,
                  learnBank: {
                    select: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await sessions();
            assert.equal(before.length, 26);
            const final = before.find((row) => row.assessmentKind === "FINAL")!;
            const fallback = final.learnBank!.questions.filter((row) =>
              row.prompt.includes("Example input in JSON format:"),
            );
            assert(fallback.length > 2);
            const edited = await tx.learnBankQuestion.update({
              where: { id: fallback[0]!.id },
              data: { promptVi: "Phiên bản riêng của giảng viên." },
            });
            const student = await tx.user.create({
              data: {
                email: "python-diagnostics-rehearsal@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId, progressPercentage: 12 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: before[0]!.id,
                method: "TIMED_EXERCISE",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: final.learnExercise!.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [
                  { id: fallback[1]!.id, prompt: fallback[1]!.prompt },
                ],
                answers: { [fallback[1]!.id]: "1" },
              },
            });
            assert.equal(await provisionBeginnerPythonDiagnostics(tx), 2199);
            assert.equal(await provisionBeginnerPythonDiagnostics(tx), 0);
            const after = await sessions();
            let reviewed = 0;
            let retiredMatching = 0;
            for (const [index, prior] of before.entries()) {
              const { learnBank, ...row } = after[index]!;
              const { learnBank: oldBank, ...priorRow } = prior;
              assert.deepEqual(row, priorRow);
              const blueprint = row.learnExercise!.blueprint;
              assert(validRules(blueprint));
              const active = new Set(blueprint.map(slotKey));
              for (const [i, question] of learnBank!.questions.entries()) {
                const previous = oldBank!.questions[i]!;
                if (question.id === edited.id) {
                  assert.deepEqual(question, edited);
                } else if (!active.has(slotKey(question))) {
                  assert.deepEqual(question, previous);
                  if (question.kind === "MATCHING") retiredMatching++;
                } else if (
                  previous.prompt.includes("Example input in JSON format:")
                ) {
                  assert.equal(question.kind, "SINGLE_CHOICE");
                  assert.match(question.prompt, /\x60{3}python/);
                  assert.match(question.promptVi!, /\x60{3}python/);
                  assert.doesNotMatch(
                    question.prompt,
                    /Example input in JSON format:/,
                  );
                  assert.equal(slotKey(question), slotKey(previous));
                  assert.equal(question.id, previous.id);
                  assert.equal(question.bankId, previous.bankId);
                  reviewed++;
                } else assert.deepEqual(question, previous);
              }
            }
            assert.equal(reviewed, 2199);
            assert(retiredMatching > 0);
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
