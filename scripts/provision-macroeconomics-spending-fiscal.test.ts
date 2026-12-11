import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseSequence } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  scoreAttempt,
  slotKey,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  spendingFiscalEvidence,
  spendingFiscalQuestions,
  type SpendingFiscalPool,
} from "../packages/db/prisma/learning-content/macroeconomics/spending-fiscal-bank";
import {
  spendingFiscalReading,
  spendingFiscalReadings,
  type SpendingFiscalKey,
} from "../packages/db/prisma/learning-content/macroeconomics/spending-fiscal-readings";
import { macroPolicyDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import { provisionMacroeconomicsReasoningBank } from "./provision-macroeconomics-reasoning-bank";

const courseId = "macroeconomics-1";
const id = (key: string) => `${courseId}-${key}`;
const units = ["expenditure", "fiscal"];
const keys = Object.keys(spendingFiscalReadings) as SpendingFiscalKey[];
const closingPractice = units.map((key) =>
  id(`${key}-textbook-chapter-practice-v1`),
);
const newQuestion = (row: { id: string }) =>
  row.id.includes("-spending-fiscal-v1-");

test("spending and fiscal readings keep the figure and labs and leave extended exercises in chapter practice", () => {
  for (const key of keys) {
    const row = spendingFiscalReading(key);
    for (const body of [row.content, row.contentVi]) {
      assert.match(body, /^## .+\n\n\S/);
      assert.doesNotMatch(
        body,
        /::reading-answer|^## Worked example|^## Ví dụ có lời giải/m,
      );
      if (key === "expenditure-multiplier") {
        assert.match(body, /macro-multiplier-crossings/);
        assert.match(body, /400.*480/);
        assert.match(body, /expenditure-lab-keynesian-cross/);
      } else if (key === "fiscal-leakages") {
        assert.match(body, /c\(1 − t\) − m/);
        assert.match(body, /b-the-expenditure-output-model/);
        assert.doesNotMatch(body, /macro-fiscal\.pdf/);
      } else if (key === "fiscal-target") {
        assert.match(body, /17-6-practical-problems/);
      }
    }
  }
  assert.deepEqual(
    [100, 120].map((a) => a / (1 - 0.75)),
    [400, 480],
  );
  assert.ok(Math.abs(1 / (1 - (0.8 * (1 - 0.25) - 0.1)) - 2) < 1e-12);
  assert.equal(60 / -1.6, -37.5);
  for (const section of macroPolicyDepth.slice(0, 2)) {
    const { review } = lessonRows(section);
    for (const body of [review.content, review.contentVi])
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        8,
      );
  }
});

test("timed matching samples each concept and scores the same pairs in both languages", () => {
  for (const pool of Object.keys(
    spendingFiscalEvidence,
  ) as SpendingFiscalPool[]) {
    const signatures = new Set<string>();
    for (const scope of ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const) {
      const covered = new Set<string>();
      for (const q of spendingFiscalQuestions(scope, pool, scope)) {
        const pairs = q.definition.pairs!;
        const signature = pairs.map(({ left }) => left).join("|");
        assert.ok(!signatures.has(signature));
        signatures.add(signature);
        pairs.forEach(({ left }) => covered.add(left));
        for (const def of [q.definition, q.definitionVi!])
          assert.equal(new Set(def.pairs!.map(({ right }) => right)).size, 3);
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
        const answers = Object.fromEntries(
          pairs.map((_, index) => {
            const translated = frozen.vi!.right.find(
              ({ text }) => text === q.definitionVi!.pairs![index]!.right,
            );
            assert.equal(
              frozen.vi!.left[index],
              q.definitionVi!.pairs![index]!.left,
            );
            return [String(index), translated!.id];
          }),
        );
        assert.equal(scoreAttempt([frozen], { [q.id]: answers }), 10);
      }
      assert.equal(covered.size, 8);
    }
  }
});

const url = process.env.MACRO_SPENDING_FISCAL_DATABASE_URL;
test(
  "populated release preserves instructor content, bank rules, past questions and a frozen midterm",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back spending and fiscal upgrade");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const read = (key: string) =>
              tx.session.findUniqueOrThrow({ where: { id: key } });
            const bankIds = [
              id("expenditure-section-review-v1"),
              id("fiscal-section-review-v1"),
              id("midterm-v1"),
              id("final-v1"),
            ];
            const banks = () =>
              tx.session.findMany({
                where: { id: { in: bankIds } },
                orderBy: { id: "asc" },
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await banks();
            const sequence = await courseSequence(tx, courseId);
            assert.equal(before.length, 4);
            const midterm = before.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            )!;
            const rules = midterm.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const draw = drawQuestions(
              rules,
              midterm.learnBank!.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const user = await tx.user.create({
              data: {
                email: "macro-spending-fiscal@example.test",
                passwordHash: "not-a-login",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: midterm.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [draw[0]!.id]: "1" },
              },
            });
            const editedId = id("fiscal-leakages");
            const saved = await read(editedId);
            const customized = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi: saved.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            const readingCheck = (await read(id("expenditure-multiplier")))
              .completionCheck;
            const changed = await provisionMacroeconomicsTheoryReadings(
              tx,
              units,
            );
            assert.deepEqual(
              changed.sort(),
              [...keys.map(id), ...closingPractice]
                .filter((key) => key !== editedId)
                .sort(),
            );
            assert.deepEqual(await read(editedId), customized);
            assert.deepEqual(
              (await read(id("expenditure-multiplier"))).completionCheck,
              readingCheck,
            );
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
            for (const [index, row] of (await banks()).entries()) {
              const prior = before[index]!;
              assert.deepEqual(row.learnExercise, prior.learnExercise);
              const all = row.learnBank!.questions;
              assert.deepEqual(
                all.filter((q) => !newQuestion(q)),
                prior.learnBank!.questions,
              );
              const added = all.filter(newQuestion);
              assert.equal(
                added.length,
                row.assessmentKind === "SECTION_REVIEW" ? 15 : 30,
              );
              const blueprint = row.learnExercise!.blueprint;
              assert.ok(validRules(blueprint));
              for (const q of added)
                assert.ok(
                  blueprint.some((rule) => slotKey(rule) === slotKey(q)),
                );
              // Exercise the added items deterministically, not by database sort order.
              const pool = [
                ...added,
                ...all.filter((q) => !newQuestion(q)),
              ] as BankQuestion[];
              const recent = new Set<string>();
              const newSeen = new Set<string>();
              for (let round = 0; round < 10; round++) {
                const form = drawQuestions(
                  blueprint,
                  pool,
                  recent,
                  (rows) => rows,
                );
                for (const q of form) {
                  assert.ok(!recent.has(q.id));
                  recent.add(q.id);
                  if (newQuestion(q)) newSeen.add(q.id);
                }
              }
              assert.ok(newSeen.size >= 10);
            }
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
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
