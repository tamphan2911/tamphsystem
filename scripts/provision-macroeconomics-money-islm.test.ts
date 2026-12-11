import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  scoreAttempt,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  moneyIslmReading,
  moneyIslmReadings,
  type MoneyIslmKey,
} from "../packages/db/prisma/learning-content/macroeconomics/money-islm-readings";
import {
  moneyIslmEvidence,
  moneyIslmQuestions,
  type MoneyIslmPool,
} from "../packages/db/prisma/learning-content/macroeconomics/money-islm-bank";
import { macroPolicyDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import { provisionMacroeconomicsReasoningBank } from "./provision-macroeconomics-reasoning-bank";

const courseId = "macroeconomics-1";
const id = (key: string) => `${courseId}-${key}`;
const units = ["money", "islm"];
const keys = Object.keys(moneyIslmReadings) as MoneyIslmKey[];

test("the two policy experiments balance both markets and change only the monetary rule", () => {
  const is = (intercept: number, i: number) => intercept - 20 * i;
  const moneyDemand = (y: number, i: number) => 0.5 * y - 10 * i;
  for (const [intercept, y, i, balances] of [
    [320, 240, 4, 80],
    [360, 260, 5, 80],
    [360, 280, 4, 100],
  ] as const) {
    assert.equal(is(intercept, i), y);
    assert.equal(moneyDemand(y, i), balances);
  }
  const targets = {
    "money-definitions": /macro-money\.pdf/,
    "money-banks": /::reading-figure macro-bank-origination/,
    "money-multiplier": /money-creation-in-the-modern-economy/,
    "money-transmission": /::reading-figure macro-money-transmission/,
    "islm-is": /::economics-lab goods-market-is/,
    "islm-lm": /pset3\.pdf#page=2/,
    "islm-joint": /islm-lab-is-lm/,
    "islm-crowding": /240.*260.*280/,
  };
  for (const key of keys) {
    const reading = moneyIslmReading(key);
    assert.notEqual(reading.content, reading.contentVi);
    for (const body of [reading.content, reading.contentVi]) {
      assert.match(body, targets[key]);
      assert.doesNotMatch(
        body,
        /::reading-answer|^## (Worked example|Ví dụ có lời giải)/m,
      );
    }
  }
  for (const unit of macroPolicyDepth.slice(2, 4)) {
    const practice = lessonRows(unit).review;
    for (const body of [practice.content, practice.contentVi])
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        8,
      );
  }
});

test("timed forms cover every new topic and retain pair order across translations", () => {
  for (const pool of Object.keys(moneyIslmEvidence) as MoneyIslmPool[]) {
    const signatures = new Set<string>();
    for (const scope of ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const) {
      const covered = new Set<string>();
      for (const q of moneyIslmQuestions(scope, pool, scope)) {
        const pairs = q.definition.pairs!;
        const signature = pairs.map(({ left }) => left).join("|");
        assert.ok(!signatures.has(signature));
        signatures.add(signature);
        pairs.forEach(({ left }) => covered.add(left));
        assert.equal(
          new Set(q.definitionVi!.pairs!.map(({ right }) => right)).size,
          3,
        );
        const [frozen] = drawQuestions(
          [
            {
              kind: "MATCHING",
              difficulty: q.difficulty,
              poolKey: pool,
              count: 1,
              points: 3,
            },
          ],
          [q],
          new Set(),
          (rows) => rows.reverse(),
        );
        assert.ok(frozen?.vi);
        const answer = Object.fromEntries(
          q.definitionVi!.pairs!.map(({ left, right }, index) => {
            assert.equal(frozen.vi!.left[index], left);
            return [
              String(index),
              frozen.vi!.right.find(({ text }) => text === right)!.id,
            ];
          }),
        );
        assert.equal(scoreAttempt([frozen], { [q.id]: answer }), 10);
      }
      assert.equal(covered.size, moneyIslmEvidence[pool].length);
    }
  }
});

const url = process.env.MACRO_MONEY_ISLM_DATABASE_URL;
test(
  "the populated course keeps IDs, exercise rules, past questions, attempts, and instructor content",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back money and IS–LM upgrade");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sequence = await courseSequence(tx, courseId);
            const ids = [
              ...keys.map(id),
              ...units.map((unit) =>
                id(`${unit}-textbook-chapter-practice-v1`),
              ),
            ];
            const assessments = [
              ...units.map((unit) => id(`${unit}-section-review-v1`)),
              id("midterm-v1"),
              id("final-v1"),
            ];
            const snapshot = () =>
              tx.session.findMany({
                where: { id: { in: assessments } },
                orderBy: { id: "asc" },
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await snapshot();
            assert.equal(before.length, 4);
            const read = (key: string) =>
              tx.session.findUniqueOrThrow({ where: { id: key } });
            const editedId = id("money-banks");
            const edited = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi:
                  (await read(editedId)).contentVi +
                  "\n\nGhi chú riêng của giảng viên.",
              },
            });
            const final = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const blueprint = final.learnExercise!.blueprint;
            assert.ok(validRules(blueprint));
            const draw = drawQuestions(
              blueprint,
              final.learnBank!.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const user = await tx.user.create({
              data: {
                email: "macro-money-islm@example.test",
                passwordHash: "not-a-login",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: final.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [draw[0]!.id]: "1" },
              },
            });
            const key = { userId: user.id, sessionId: id("islm-joint") };
            const progress = await tx.learnSessionProgress.create({
              data: { ...key, selfCheckAnswer: 1, readingSeconds: 90 },
            });
            const checks = await tx.session.findMany({
              where: { id: { in: ids } },
              orderBy: { id: "asc" },
              select: { id: true, completionCheck: true },
            });
            const changed = await provisionMacroeconomicsTheoryReadings(
              tx,
              units,
            );
            assert.deepEqual(
              changed.sort(),
              ids.filter((target) => target !== editedId).sort(),
            );
            assert.deepEqual(await read(editedId), edited);
            assert.deepEqual(
              await provisionMacroeconomicsTheoryReadings(tx, units),
              [],
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              90,
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              0,
            );
            for (const [i, row] of (await snapshot()).entries()) {
              const old = before[i]!;
              const existing = old.learnBank!.questions;
              const all = row.learnBank!.questions;
              const additions = all.filter(({ id }) =>
                id.includes("-money-islm-v1-"),
              );
              assert.deepEqual(row.learnExercise, old.learnExercise);
              assert.deepEqual(
                all.filter(({ id }) => !id.includes("-money-islm-v1-")),
                existing,
              );
              assert.equal(
                additions.length,
                row.assessmentKind === "SECTION_REVIEW" ? 15 : 30,
              );
              const rules = row.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const seen = new Set<string>();
              const newSeen = new Set<string>();
              for (let round = 0; round < 10; round++) {
                for (const q of drawQuestions(
                  rules,
                  [...additions, ...existing] as BankQuestion[],
                  seen,
                  (rows) => rows,
                )) {
                  assert.ok(!seen.has(q.id));
                  seen.add(q.id);
                  if (q.id.includes("-money-islm-v1-")) newSeen.add(q.id);
                }
              }
              assert.ok(newSeen.size >= 10);
            }
            assert.deepEqual(
              await tx.session.findMany({
                where: { id: { in: ids } },
                orderBy: { id: "asc" },
                select: { id: true, completionCheck: true },
              }),
              checks,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: key },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            await validateCourseAssessments(tx, courseId);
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
