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
import { macroTwoPolicyDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-policy-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroTwoPolicyDepth } from "./provision-macroeconomics-2-policy-depth";

const courseId = "macroeconomics-2";
const id = (key: string) => `${courseId}-${key}`;
const newQuestion = (row: { id: string }) =>
  row.id.includes("-policy-depth-v1-");
const additions = [
  [
    "inflation",
    "anchoring-and-disinflation",
    "expectations-after-shock",
    "inflation-brief",
  ],
  [
    "fiscal",
    "primary-balance-and-debt-stock",
    "timing-and-multiplier",
    "debt-scenarios-brief",
  ],
] as const;

test("the new theory and self-checks use the stated policy models and primary sources", () => {
  assert.equal(0.8 - 0.5 * 0.8, 0.4);
  assert.equal((0.5 - 0.5 * 0.8).toFixed(2), "0.10");
  assert.equal((60 + 3) / 105, 0.6);
  const sources = [
    /05-macroeconomic-policy-10-inflation-expectations/,
    /tnmea2021005\.pdf#page=9/,
  ];
  for (const [i, section] of macroTwoPolicyDepth.entries()) {
    const { texts, review } = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      assert.equal(
        readingBlocks(review[field]).filter(({ kind }) => kind === "answer")
          .length,
        6,
      );
      assert.match(texts[1]![field], sources[i]!);
      assert.match(
        texts[1]![field],
        i === 0 ? /ρ − 0[.,]5γ/ : /\[\(i − g\)\/\(1 \+ g\)\]/,
      );
    }
  }
});

const url = process.env.MACRO_TWO_POLICY_DEPTH_DATABASE_URL;
test(
  "optional readings and new bank draws preserve enrollment, exam placement, and frozen attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Macro II policy fixture");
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
            const prior = await banks();
            assert.equal(prior.length, 10);
            const existingMidterm = prior.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            )!.learnExercise!;
            const student = await tx.user.create({
              data: {
                email: "macro2-policy-depth@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: student.id,
                courseId,
                progressPercentage: 74,
                completedAt: null,
              },
            });
            const reviewCredit = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: id("inflation-review"),
                method: "TIMED_EXERCISE",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: existingMidterm.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: [{ id: "frozen-question" }],
                answers: { "frozen-question": "a" },
              },
            });
            const custom = await tx.session.update({
              where: { id: id("fiscal-introduction") },
              data: { contentVi: "Đề cương riêng của giảng viên." },
            });

            assert.deepEqual(await provisionMacroTwoPolicyDepth(tx), {
              readings: 2,
              questions: 90,
            });
            assert.deepEqual(await provisionMacroTwoPolicyDepth(tx), {
              readings: 0,
              questions: 0,
            });
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after),
              assessmentPlacement(before),
            );
            for (const [module, key, anchor, workshop] of additions) {
              const sessions = after.find((m) => m.id === id(module))!.sessions;
              const ids = sessions.map((s) => s.id);
              const lessonId = id(`${module}-textbook-${key}-v1`);
              const position = ids.indexOf(lessonId);
              assert.equal(
                position,
                ids.indexOf(id(`${module}-${anchor}`)) + 1,
              );
              assert.ok(position < ids.indexOf(id(`${module}-${workshop}`)));
              assert.equal(sessions[position]!.type, "LESSON_EXPLORATION");
              assert.deepEqual(
                ids.filter((s) => s !== lessonId),
                before
                  .find((m) => m.id === id(module))!
                  .sessions.map((s) => s.id),
              );
              const practice = await tx.session.findUniqueOrThrow({
                where: { id: id(`${module}-textbook-chapter-practice-v1`) },
              });
              for (const lang of ["content", "contentVi"] as const)
                assert.equal(
                  readingBlocks(practice[lang]).filter(
                    ({ kind }) => kind === "answer",
                  ).length,
                  6,
                );
            }
            const required = await tx.session.findUniqueOrThrow({
              where: { id: id("inflation-textbook-claims-on-output-v1") },
            });
            assert.match(
              required.content!,
              /Three channels, one observed inflation rate/,
            );
            const requiredFiscal = await tx.session.findUniqueOrThrow({
              where: {
                id: id("fiscal-textbook-policy-instruments-and-targets-v1"),
              },
            });
            assert.match(requiredFiscal.contentVi!, /Đang xét độ trễ/);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: custom.id } }))
                .contentVi,
              custom.contentVi,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findMany({
                where: { courseId, userId: student.id },
              }),
              [reviewCredit],
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );

            for (const [i, bank] of (await banks()).entries()) {
              assert.deepEqual(bank.learnExercise, prior[i]!.learnExercise);
              const original = prior[i]!.learnBank!.questions;
              const questions = bank.learnBank!.questions;
              const fresh = questions.filter(newQuestion);
              assert.deepEqual(
                questions.filter((q) => !newQuestion(q)),
                original,
              );
              assert.equal(
                fresh.length,
                bank.assessmentKind === "MIDTERM" ||
                  bank.assessmentKind === "FINAL"
                  ? 30
                  : [id("inflation-review"), id("fiscal-review")].includes(
                        bank.id,
                      )
                    ? 15
                    : 0,
              );
              if (!fresh.length) continue;
              const rules = bank.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const seen = new Set<string>();
              for (let i = 0; i < 10; i++)
                for (const item of drawQuestions(
                  rules,
                  [...fresh, ...original] as BankQuestion[],
                  seen,
                  (q) => q,
                )) {
                  assert.ok(!seen.has(item.id));
                  seen.add(item.id);
                  if (newQuestion(item)) assert.equal(item.vi?.right.length, 3);
                }
              assert.ok(fresh.filter(({ id }) => seen.has(id)).length >= 10);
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
