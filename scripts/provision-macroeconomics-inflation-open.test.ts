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
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import {
  inflationOpenEvidence,
  inflationOpenQuestions,
  type InflationOpenPool,
} from "../packages/db/prisma/learning-content/macroeconomics/inflation-open-bank";
import {
  inflationOpenReading,
  inflationOpenReadings,
  type InflationOpenKey,
} from "../packages/db/prisma/learning-content/macroeconomics/inflation-open-readings";
import { macroOutcomesDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import { provisionMacroeconomicsReasoningBank } from "./provision-macroeconomics-reasoning-bank";

const courseId = "macroeconomics-1";
const id = (key: string) => `${courseId}-${key}`;
const units = ["inflation", "open"];
const keys = Object.keys(inflationOpenReadings) as InflationOpenKey[];
const isNew = (row: { id: string }) => row.id.includes("-inflation-open-v1-");

test("the outcomes readings explain the measures before assigning matching labs or source passages", () => {
  const fragments = {
    "inflation-inflation-types": /9-1-tracking-inflation/,
    "inflation-redistribution": /9-4-the-confusion-over-inflation/,
    "inflation-unemployment-types": /8-4-what-causes-changes/,
    "inflation-expectations": /inflation-lab-phillips/,
    "open-trade": /macro-trade\.pdf/,
    "open-exchange-rates": /open-lab-forex/,
    "open-balance-of-payments": /ch02\.xml/,
    "open-regimes": /16-4-exchange-rate-policies/,
  };
  for (const key of keys) {
    const reading = inflationOpenReading(key);
    assert.notEqual(reading.content, reading.contentVi);
    for (const [lang, body] of [
      [0, reading.content],
      [1, reading.contentVi],
    ] as const) {
      const module = id(key.split("-")[0]!);
      const learner = withAuditedEconomicsReading(
        courseId,
        module,
        id(key),
        body,
        lang,
      )!;
      assert.match(learner, fragments[key]);
      assert.doesNotMatch(
        learner,
        /::reading-answer|^## (Worked example|Ví dụ có lời giải)/m,
      );
      if (key === "inflation-expectations")
        assert.doesNotMatch(learner, /macro-phillips\.pdf/);
      if (key === "open-exchange-rates")
        assert.doesNotMatch(learner, /macro-rates\.pdf/);
    }
  }
  const ca = -30 - 10 + 8;
  const newLiabilities = 32;
  assert.deepEqual([ca, 0 - newLiabilities, newLiabilities], [-32, -32, 32]);
  assert.deepEqual(
    [25_000, 26_000].map((e) => 100 * e),
    [2_500_000, 2_600_000],
  );
  assert.deepEqual(
    [0, 2].map((shock) => 4 - 0.5 * (7 - 5) + shock),
    [3, 5],
  );
  for (const unit of macroOutcomesDepth) {
    const practice = lessonRows(unit).review;
    for (const body of [practice.content, practice.contentVi])
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        8,
      );
    assert.ok(
      unit.reviewLinks.every(([, url]) => url.endsWith("-review-questions")),
    );
  }
});

test("the final and review sample every new reasoning objective with bilingual matching keys", () => {
  for (const pool of Object.keys(
    inflationOpenEvidence,
  ) as InflationOpenPool[]) {
    const used = new Set<string>();
    for (const scope of ["SECTION_REVIEW", "FINAL"] as const) {
      const covered = new Set<string>();
      for (const q of inflationOpenQuestions(scope, pool, scope)) {
        const pairs = q.definition.pairs!;
        const signature = pairs.map(({ left }) => left).join("|");
        assert.ok(!used.has(signature));
        used.add(signature);
        pairs.forEach(({ left }) => covered.add(left));
        const [frozen] = drawQuestions(
          [
            {
              kind: "MATCHING",
              difficulty: q.difficulty,
              poolKey: pool,
              count: 1,
              points: 2,
            },
          ],
          [q],
          new Set(),
          (rows) => rows.reverse(),
        );
        assert.ok(frozen?.vi);
        const answers = Object.fromEntries(
          q.definitionVi!.pairs!.map(({ left, right }, i) => {
            assert.equal(frozen.vi!.left[i], left);
            return [
              String(i),
              frozen.vi!.right.find(({ text }) => text === right)!.id,
            ];
          }),
        );
        assert.equal(scoreAttempt([frozen], { [q.id]: answers }), 10);
      }
      assert.equal(covered.size, inflationOpenEvidence[pool].length);
    }
  }
});

const url = process.env.MACRO_INFLATION_OPEN_DATABASE_URL;
test(
  "the release preserves progress, a frozen exam, stock questions and a custom translation",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back outcomes upgrade");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessionIds = [
              ...keys.map(id),
              ...units.map((unit) =>
                id(`${unit}-textbook-chapter-practice-v1`),
              ),
            ];
            const examIds = [
              ...units.map((unit) => id(`${unit}-section-review-v1`)),
              id("midterm-v1"),
              id("final-v1"),
            ];
            const bankSnapshot = () =>
              tx.session.findMany({
                where: { id: { in: examIds } },
                orderBy: { id: "asc" },
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const read = (id: string) =>
              tx.session.findUniqueOrThrow({ where: { id } });
            const checks = () =>
              tx.session.findMany({
                where: { id: { in: sessionIds } },
                orderBy: { id: "asc" },
                select: { id: true, completionCheck: true },
              });
            const sequence = await courseSequence(tx, courseId);
            const originalChecks = await checks();
            const before = await bankSnapshot();
            const final = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const rules = final.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const form = drawQuestions(
              rules,
              final.learnBank!.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const user = await tx.user.create({
              data: {
                email: "macro-inflation-open@example.test",
                passwordHash: "not-a-login",
              },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: final.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(form)),
                answers: { [form[0]!.id]: "1" },
              },
            });
            const progressKey = {
              userId: user.id,
              sessionId: id("open-regimes"),
            };
            const activity = await tx.learnSessionProgress.create({
              data: { ...progressKey, readingSeconds: 99, selfCheckAnswer: 1 },
            });
            const editedId = id("open-balance-of-payments");
            const edited = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi:
                  (await read(editedId)).contentVi + "\n\nGhi chú riêng.",
              },
            });
            const changed = await provisionMacroeconomicsTheoryReadings(
              tx,
              units,
            );
            assert.deepEqual(
              changed.sort(),
              sessionIds.filter((key) => key !== editedId).sort(),
            );
            assert.deepEqual(await read(editedId), edited);
            assert.deepEqual(
              await provisionMacroeconomicsTheoryReadings(tx, units),
              [],
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              60,
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              0,
            );
            for (const [i, row] of (await bankSnapshot()).entries()) {
              const original = before[i]!;
              const all = row.learnBank!.questions;
              const items = all.filter(isNew);
              assert.deepEqual(row.learnExercise, original.learnExercise);
              assert.deepEqual(
                all.filter((q) => !isNew(q)),
                original.learnBank!.questions,
              );
              assert.equal(
                items.length,
                row.assessmentKind === "MIDTERM"
                  ? 0
                  : row.assessmentKind === "FINAL"
                    ? 30
                    : 15,
              );
              const rules = row.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const recent = new Set<string>();
              const recentNew = new Set<string>();
              for (let attempt = 0; attempt < 10; attempt++) {
                for (const q of drawQuestions(
                  rules,
                  [...items, ...all.filter((q) => !isNew(q))] as BankQuestion[],
                  recent,
                  (rows) => rows,
                )) {
                  assert.ok(!recent.has(q.id));
                  recent.add(q.id);
                  if (isNew(q)) recentNew.add(q.id);
                }
              }
              if (items.length) assert.ok(recentNew.size >= 10);
            }
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(await checks(), originalChecks);
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: progressKey },
              }),
              activity,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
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
