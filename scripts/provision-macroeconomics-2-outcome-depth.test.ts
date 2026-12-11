import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { macroTwoOutcomeDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-outcome-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroTwoOutcomeDepth } from "./provision-macroeconomics-2-outcome-depth";

const courseId = "macroeconomics-2";
const id = (key: string) => `${courseId}-${key}`;
const additions = [
  [
    "crisis",
    "asset-prices-and-expectations",
    "textbook-stability-and-feedback-v1",
    "collateral-and-haircut",
  ],
  [
    "crisis",
    "household-credit-and-spending",
    "fire-sale-feedback",
    "counterparty-crisis-brief",
  ],
  [
    "growth",
    "growth-levels-and-ratio-scales",
    "introduction",
    "textbook-capital-deepening-and-technology-v1",
  ],
  [
    "growth",
    "convergence-and-income-gaps",
    "steady-state-level-growth",
    "conditional-convergence-brief",
  ],
] as const;
const newId = ([section, key]: (typeof additions)[number]) =>
  id(`${section}-textbook-${key}-v1`);
const newQuestion = (row: { id: string }) =>
  row.id.includes("-outcome-depth-v1-");

test("chapter-led readings and self-checks cover prices, household credit, scale and distribution", () => {
  for (const section of macroTwoOutcomeDepth) {
    const { texts, review } = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      assert.equal(
        readingBlocks(review[field]).filter(({ kind }) => kind === "answer")
          .length,
        6,
      );
      const reading = texts.map((row) => row[field]).join("\n");
      assert.match(
        reading,
        section.moduleId.endsWith("crisis")
          ? /#figure-8-22/
          : /\(yₙ\/y₀\)\^\(1\/n\) − 1/,
      );
      assert.match(
        review[field],
        section.moduleId.endsWith("crisis")
          ? /#exercise-86-the-financial-accelerator/
          : /#exercise-913-between-country-inequality/,
      );
    }
  }
  assert.ok(12 / 55 > 10 / 50);
  assert.ok(55 - 12 > 50 - 10);
});

const url = process.env.MACRO_TWO_OUTCOME_DEPTH_DATABASE_URL;
test(
  "rollout adds required readings after the midterm without moving exams, preserves attempts, and credits passed sections",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Macro II outcomes");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, courseId);
            const banks = () =>
              tx.session.findMany({
                where: { module: { courseId }, assessmentKind: { not: null } },
                orderBy: { id: "asc" },
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const original = await banks();
            const data = (label: string) => ({
              email: `macro2-outcome-${label}@example.test`,
              passwordHash: "not-a-login",
            });
            const [learner, graduate, newcomer] = await Promise.all(
              ["passed", "graduate", "new"].map((label) =>
                tx.user.create({ data: data(label) }),
              ),
            );
            const completedAt = new Date("2026-10-17T04:00:00Z");
            await tx.enrollment.createMany({
              data: [
                { courseId, userId: learner!.id },
                { courseId, userId: newcomer!.id },
                {
                  courseId,
                  userId: graduate!.id,
                  completedAt,
                  progressPercentage: 100,
                },
              ],
            });
            const review = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner!.id,
                sessionId: id("growth-review"),
                method: "TIMED_EXERCISE",
              },
            });
            const required = before.flatMap(({ sessions }) =>
              sessions.filter(({ type }) => type !== "LESSON_EXPLORATION"),
            );
            await tx.sessionCompletion.createMany({
              data: required.map(({ id: sessionId }) => ({
                courseId,
                userId: graduate!.id,
                sessionId,
                completedAt,
                method: "LEGACY",
              })),
            });
            const final = original.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const rules = final.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const questions = drawQuestions(
              rules,
              final.learnBank!.questions as BankQuestion[],
              new Set(),
              (q) => q,
            );
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: learner!.id,
                exerciseId: final.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(questions)),
                answers: { [questions[0]!.id]: "1" },
              },
            });
            const instructor = await tx.session.update({
              where: { id: id("crisis-introduction") },
              data: { contentVi: "Bản giới thiệu do giảng viên viết." },
            });

            assert.deepEqual(await provisionMacroTwoOutcomeDepth(tx), {
              readings: 4,
              questions: 60,
            });
            assert.deepEqual(await provisionMacroTwoOutcomeDepth(tx), {
              readings: 0,
              questions: 0,
            });
            const after = await courseSequence(tx, courseId);
            const b = assessmentPlacement(before)!;
            const a = assessmentPlacement(after)!;
            assert.deepEqual(a, { ...b, midtermPercent: 70 });
            const midterm = await tx.session.findUniqueOrThrow({
              where: { id: id("midterm") },
            });
            assert.match(midterm.content!, /about 70%/);
            assert.match(midterm.contentVi!, /khoảng 70%/);
            const additionsSet = new Set(additions.map(newId));
            assert.deepEqual(
              after.map(({ sessions }) =>
                sessions
                  .map(({ id }) => id)
                  .filter((s) => !additionsSet.has(s)),
              ),
              before.map(({ sessions }) => sessions.map(({ id }) => id)),
            );
            for (const row of additions) {
              const [section, , anchor, beforeId] = row;
              const sessions = after.find(
                (m) => m.id === id(section),
              )!.sessions;
              const ids = sessions.map(({ id }) => id);
              const position = ids.indexOf(newId(row));
              assert.equal(
                position,
                ids.indexOf(id(`${section}-${anchor}`)) + 1,
              );
              assert.ok(position < ids.indexOf(id(`${section}-${beforeId}`)));
              assert.equal(sessions[position]!.type, "LESSON_TEXT");
            }
            for (const section of ["crisis", "growth"]) {
              const practice = await tx.session.findUniqueOrThrow({
                where: { id: id(`${section}-textbook-chapter-practice-v1`) },
              });
              for (const field of ["content", "contentVi"] as const)
                assert.equal(
                  readingBlocks(practice[field]).filter(
                    ({ kind }) => kind === "answer",
                  ).length,
                  6,
                );
            }
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: instructor.id },
                })
              ).contentVi,
              instructor.contentVi,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            const newCredits = await tx.sessionCompletion.findMany({
              where: { courseId, sessionId: { in: [...additionsSet] } },
            });
            assert.equal(newCredits.length, 6);
            assert.equal(
              newCredits.filter((credit) => credit.userId === graduate!.id)
                .length,
              4,
            );
            const learnerCredits = newCredits.filter(
              (credit) => credit.userId === learner!.id,
            );
            assert.equal(learnerCredits.length, 2);
            assert.ok(
              learnerCredits.every(
                (credit) =>
                  credit.sessionId.startsWith(id("growth")) &&
                  credit.completedAt.getTime() === review.completedAt.getTime(),
              ),
            );
            const saved = await tx.enrollment.findUniqueOrThrow({
              where: { userId_courseId: { userId: graduate!.id, courseId } },
            });
            assert.equal(saved.progressPercentage, 100);
            assert.deepEqual(saved.completedAt, completedAt);

            for (const [i, bank] of (await banks()).entries()) {
              const stock = original[i]!.learnBank!.questions;
              const questions = bank.learnBank!.questions;
              assert.deepEqual(bank.learnExercise, original[i]!.learnExercise);
              assert.deepEqual(
                questions.filter((question) => !newQuestion(question)),
                stock,
              );
              const fresh = questions.filter(newQuestion);
              assert.equal(
                fresh.length,
                bank.assessmentKind === "FINAL"
                  ? 30
                  : [id("crisis-review"), id("growth-review")].includes(bank.id)
                    ? 15
                    : 0,
              );
              if (!fresh.length) continue;
              const rules = bank.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const seen = new Set<string>();
              for (let attempt = 0; attempt < 10; attempt++)
                for (const question of drawQuestions(
                  rules,
                  [...fresh, ...stock] as BankQuestion[],
                  seen,
                  (q) => q,
                )) {
                  assert.ok(!seen.has(question.id));
                  seen.add(question.id);
                  if (newQuestion(question))
                    assert.equal(question.vi?.right.length, 3);
                }
              assert.ok(
                fresh.filter((question) => seen.has(question.id)).length >= 10,
              );
            }
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
