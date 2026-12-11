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
import { macroTwoFinanceDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-finance-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroTwoFinanceDepth } from "./provision-macroeconomics-2-finance-depth";

const courseId = "macroeconomics-2";
const id = (key: string) => `${courseId}-${key}`;
const additions = [
  {
    module: "banking",
    key: "what-limits-bank-lending",
    after: "loan-deposit-settlement",
    workshop: "banking-ledger-brief",
    required: false,
  },
  {
    module: "banking",
    key: "leverage-denominators",
    after: "liquidity-capital",
    workshop: "banking-ledger-brief",
    required: false,
  },
  {
    module: "open-economy",
    key: "exchange-rate-transmission",
    after: "exchange-rate-quote",
    workshop: "reserves-scenario-brief",
    required: true,
  },
] as const;
const newId = ({ module, key }: (typeof additions)[number]) =>
  id(`${module}-textbook-${key}-v1`);
const fresh = (row: { id: string }) => row.id.includes("-finance-depth-v1-");

test("the banking and exchange-rate chapters disclose six bilingual answers and point to their own book exercises", () => {
  for (const section of macroTwoFinanceDepth) {
    const rows = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      const text = rows.texts.map((row) => row[field]).join("\n");
      const chapter = rows.review[field];
      assert.equal(
        readingBlocks(chapter).filter(({ kind }) => kind === "answer").length,
        6,
      );
      if (section.moduleId === id("banking")) {
        assert.match(text, /100/);
        assert.match(text, /1\/\(1 − L\/A\)/);
        assert.match(chapter, /#figure-6-12b/);
        assert.match(chapter, /#exercise-69-calculating-return-on-equity/);
      } else {
        assert.match(text, /Q = EP\*\/P/);
        assert.match(text, /#extension-79-implications-of-uip/);
        assert.match(chapter, /#question-715-choose-the-correct-answers/);
      }
    }
  }
  assert.equal(100 / (100 - 90), 10);
  assert.equal(95 / (95 - 90), 19);
});

const url = process.env.MACRO_TWO_FINANCE_DEPTH_DATABASE_URL;
test(
  "rollout keeps exam scope and old bank state, credits passed reviews, and retains instructor edits",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Macro II finance");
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
            assert.equal(original.length, 10);
            const user = async (slug: string) =>
              tx.user.create({
                data: {
                  email: `macro2-finance-${slug}@example.test`,
                  passwordHash: "not-a-login",
                },
              });
            const learner = await user("passed");
            await tx.enrollment.create({
              data: { courseId, userId: learner.id },
            });
            const reviewCredit = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: id("open-economy-review"),
                method: "TIMED_EXERCISE",
              },
            });
            const newer = await user("new");
            await tx.enrollment.create({
              data: { courseId, userId: newer.id },
            });
            const midterm = original.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            )!;
            const rules = midterm.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const draw = drawQuestions(
              rules,
              midterm.learnBank!.questions as BankQuestion[],
              new Set(),
              (q) => q,
            );
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: learner.id,
                exerciseId: midterm.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [draw[0]!.id]: "0" },
              },
            });
            const authored = await tx.session.update({
              where: { id: id("banking-introduction") },
              data: { contentVi: "Giới thiệu do giảng viên cập nhật." },
            });
            assert.deepEqual(await provisionMacroTwoFinanceDepth(tx), {
              readings: 3,
              questions: 90,
            });
            assert.deepEqual(await provisionMacroTwoFinanceDepth(tx), {
              readings: 0,
              questions: 0,
            });
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after),
              assessmentPlacement(before),
            );
            for (const row of additions) {
              const sessions = after.find(
                ({ id: value }) => value === id(row.module),
              )!.sessions;
              const ids = sessions.map(({ id }) => id);
              const position = ids.indexOf(newId(row));
              assert.equal(
                position,
                ids.indexOf(id(`${row.module}-${row.after}`)) + 1,
              );
              assert.ok(
                position < ids.indexOf(id(`${row.module}-${row.workshop}`)),
              );
              assert.equal(
                sessions[position]!.type,
                row.required ? "LESSON_TEXT" : "LESSON_EXPLORATION",
              );
              const chapter = await tx.session.findUniqueOrThrow({
                where: { id: id(`${row.module}-textbook-chapter-practice-v1`) },
              });
              for (const field of ["content", "contentVi"] as const)
                assert.equal(
                  readingBlocks(chapter[field]).filter(
                    ({ kind }) => kind === "answer",
                  ).length,
                  6,
                );
            }
            const newIds = new Set(additions.map(newId));
            assert.deepEqual(
              after.map(({ sessions }) =>
                sessions.map(({ id }) => id).filter((s) => !newIds.has(s)),
              ),
              before.map(({ sessions }) => sessions.map(({ id }) => id)),
            );
            const addedCredits = await tx.sessionCompletion.findMany({
              where: {
                userId: { in: [learner.id, newer.id] },
                sessionId: { in: [...newIds] },
              },
            });
            assert.deepEqual(
              addedCredits.map((c) => [c.userId, c.sessionId, c.completedAt]),
              [[learner.id, newId(additions[2]), reviewCredit.completedAt]],
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: authored.id },
                })
              ).contentVi,
              authored.contentVi,
            );
            const core = await tx.session.findUniqueOrThrow({
              where: {
                id: id("banking-textbook-central-bank-balance-sheet-v1"),
              },
            });
            assert.match(
              core.content!,
              /Settlement, financing and the loss buffer/,
            );
            for (const [i, bank] of (await banks()).entries()) {
              assert.deepEqual(bank.learnExercise, original[i]!.learnExercise);
              const questions = bank.learnBank!.questions;
              const stock = questions.filter((q) => !fresh(q));
              assert.deepEqual(stock, original[i]!.learnBank!.questions);
              const added = questions.filter(fresh);
              assert.equal(
                added.length,
                bank.assessmentKind === "MIDTERM" ||
                  bank.assessmentKind === "FINAL"
                  ? 30
                  : [id("banking-review"), id("open-economy-review")].includes(
                        bank.id,
                      )
                    ? 15
                    : 0,
              );
              if (!added.length) continue;
              const rules = bank.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const seen = new Set<string>();
              for (let attempt = 0; attempt < 10; attempt++)
                for (const question of drawQuestions(
                  rules,
                  [...added, ...stock] as BankQuestion[],
                  seen,
                  (q) => q,
                )) {
                  assert.ok(!seen.has(question.id));
                  seen.add(question.id);
                  if (fresh(question))
                    assert.equal(question.vi?.right.length, 3);
                }
              assert.ok(added.filter((q) => seen.has(q.id)).length >= 10);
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
