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
import { macroTwoOpeningDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-opening-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import {
  provisionMacroTwoOpeningBank,
  provisionMacroTwoOpeningDepth,
} from "./provision-macroeconomics-2-opening-depth";

const courseId = "macroeconomics-2";
const id = (key: string) => `${courseId}-${key}`;
const newBankItem = (row: { id: string }) =>
  row.id.includes("-opening-depth-v1-");
const labor = id("labor-textbook-markup-denominators-v1");
const consumption = id("demand-textbook-intertemporal-budget-at-interest-v1");
const investment = id("demand-textbook-investment-and-spending-schedules-v1");

test("the lesson addresses both markup conventions, interest budget limits, and the two investment graphs", () => {
  for (const section of macroTwoOpeningDepth) {
    const { texts, review } = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      assert.equal(
        readingBlocks(review[field]).filter(({ kind }) => kind === "answer")
          .length,
        6,
      );
      for (const row of texts) {
        if (row.key.includes("markup-denominators")) {
          assert.match(row[field], /μ = m\/\(1 \+ m\)/);
          assert.match(row[field], /A\(1 − μ\)\/\(1 \+ η\)/);
        }
        if (row.key.includes("intertemporal-budget")) {
          assert.match(row[field], /\(40, 96\)/);
          assert.match(
            row[field],
            /93-borrowing-bringing-consumption-forward-in-time/,
          );
        }
        if (row.key.includes("investment-and-spending")) {
          assert.match(row[field], /investment-in-the-multiplier-model/);
          assert.match(row[field], /R\/\(1 \+ r\)/);
        }
      }
    }
  }
  const m = (100 - 80) / 80;
  const mu = m / (1 + m);
  assert.equal(mu, 0.2);
  assert.equal(9 / (1 + m), 9 * (1 - mu));
  assert.equal(96 - 20 * 1.2, 72);
  assert.equal(96 - 20, 76);
});

const url = process.env.MACRO_TWO_OPENING_DEPTH_DATABASE_URL;
test(
  "new readings stay before the labs and the rollout credits passed sections without changing the exams",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back Macro II opening");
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
            const priorBanks = await banks();
            assert.equal(priorBanks.length, 10);
            const student = await tx.user.create({
              data: {
                email: "macro2-opening-depth@example.test",
                passwordHash: "not-a-login",
              },
            });
            await tx.enrollment.create({
              data: { courseId, userId: student.id },
            });
            const passed = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId: id("labor-review"),
                method: "TIMED_EXERCISE",
              },
            });
            const midterm = priorBanks.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            )!;
            const rules = midterm.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const draw = drawQuestions(
              rules,
              midterm.learnBank!.questions as BankQuestion[],
              new Set(),
              (x) => x,
            );
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: midterm.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [draw[0]!.id]: "1" },
              },
            });
            const editedId = id("labor-introduction");
            const edited = await tx.session.update({
              where: { id: editedId },
              data: { contentVi: "Giới thiệu riêng của giảng viên." },
            });
            assert.equal(await provisionMacroTwoOpeningDepth(tx), 3);
            assert.equal(await provisionMacroTwoOpeningDepth(tx), 0);
            assert.equal(await provisionMacroTwoOpeningBank(tx), 90);
            assert.equal(await provisionMacroTwoOpeningBank(tx), 0);
            const after = await courseSequence(tx, courseId);
            const newIds = new Set([labor, consumption, investment]);
            assert.deepEqual(
              after.map((m) =>
                m.sessions.filter((s) => !newIds.has(s.id)).map(({ id }) => id),
              ),
              before.map((m) => m.sessions.map(({ id }) => id)),
            );
            const checkPosition = (
              module: string,
              newId: string,
              prerequisite: string,
              beforeLab: string,
            ) => {
              const ids = after
                .find((m) => m.id === id(module))!
                .sessions.map(({ id }) => id);
              assert.equal(
                ids.indexOf(newId),
                ids.indexOf(id(prerequisite)) + 1,
              );
              assert.ok(ids.indexOf(newId) < ids.indexOf(id(beforeLab)));
            };
            checkPosition(
              "labor",
              labor,
              "labor-wage-setting",
              "labor-wage-price-lab",
            );
            checkPosition(
              "demand",
              consumption,
              "demand-income-news",
              "demand-borrowing-lab",
            );
            checkPosition(
              "demand",
              investment,
              "demand-textbook-binding-credit-constraint-v1",
              "demand-borrowing-lab",
            );
            assert.equal(
              after
                .flatMap((m) => m.sessions)
                .find(({ id }) => id === consumption)?.type,
              "LESSON_EXPLORATION",
            );
            const required = await tx.session.findUniqueOrThrow({
              where: { id: id("demand-textbook-binding-credit-constraint-v1") },
            });
            assert.match(
              required.content!,
              /The price of credit and access to credit/,
            );
            assert.deepEqual(
              assessmentPlacement(after)?.midtermScope,
              assessmentPlacement(before)?.midtermScope,
            );
            const credits = await tx.sessionCompletion.findMany({
              where: { userId: student.id, sessionId: { in: [...newIds] } },
            });
            assert.deepEqual(
              credits.map(({ sessionId }) => sessionId),
              [labor],
            );
            assert.equal(
              credits[0]!.completedAt.getTime(),
              passed.completedAt.getTime(),
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: editedId } }))
                .contentVi,
              edited.contentVi,
            );
            for (const module of ["labor", "demand"]) {
              const practice = await tx.session.findUniqueOrThrow({
                where: { id: id(`${module}-textbook-chapter-practice-v1`) },
              });
              assert.equal(
                readingBlocks(practice.content).filter(
                  ({ kind }) => kind === "answer",
                ).length,
                6,
              );
              assert.equal(
                readingBlocks(practice.contentVi).filter(
                  ({ kind }) => kind === "answer",
                ).length,
                6,
              );
            }
            const afterBanks = await banks();
            for (const [i, b] of afterBanks.entries()) {
              assert.deepEqual(b.learnExercise, priorBanks[i]!.learnExercise);
              const oldQuestions = priorBanks[i]!.learnBank!.questions;
              const items = b.learnBank!.questions.filter(newBankItem);
              assert.deepEqual(
                b.learnBank!.questions.filter((q) => !newBankItem(q)),
                oldQuestions,
              );
              assert.equal(
                items.length,
                b.assessmentKind === "MIDTERM" || b.assessmentKind === "FINAL"
                  ? 30
                  : [id("labor-review"), id("demand-review")].includes(b.id)
                    ? 15
                    : 0,
              );
              if (!items.length) continue;
              const blueprint = b.learnExercise!.blueprint;
              assert.ok(validRules(blueprint));
              const seen = new Set<string>();
              const seenNew = new Set<string>();
              const pool = [...items, ...oldQuestions] as BankQuestion[];
              for (let attempt = 0; attempt < 10; attempt++)
                for (const q of drawQuestions(
                  blueprint,
                  pool,
                  seen,
                  (x) => x,
                )) {
                  assert.ok(!seen.has(q.id));
                  seen.add(q.id);
                  if (newBankItem(q)) {
                    assert.equal(q.vi?.left.length, 3);
                    assert.equal(q.vi?.right.length, 3);
                    seenNew.add(q.id);
                  }
                }
              assert.ok(seenNew.size >= 10);
            }
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
