import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient, type Prisma } from "@prisma/client";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  scoreAttempt,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { objectiveBlueprint } from "../packages/db/prisma/learning-content/objective-exams";
import {
  vietnamMarketAssessment,
  vietnamMarketPool,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/exams";
import {
  tradingAssessmentQuestions,
  tradingPool,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/trading-assessment";
import { vietnamMarketCourseId as courseId } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import { provisionVietnamMarketTradingBank } from "./provision-vietnam-securities-markets";

const targets = [
  {
    id: tradingPool + "-review",
    kind: "SECTION_REVIEW",
    keys: ["trading"],
    count: 8,
  },
  {
    id: courseId + "-midterm",
    kind: "MIDTERM",
    keys: ["foundations", "exchanges", "scale", "issuance", "trading"],
    count: 15,
  },
  {
    id: courseId + "-final",
    kind: "FINAL",
    keys: [
      "foundations",
      "exchanges",
      "scale",
      "issuance",
      "trading",
      "regulation",
      "products",
    ],
    count: 21,
  },
] as const;
const identity = <T>(collection: T[]) => collection;
const orderType = (prompt: string) =>
  prompt.startsWith("At the HOSE opening")
    ? "ATO"
    : prompt.startsWith("At the closing auction")
      ? "ATC"
      : prompt.startsWith("On the pre-transfer")
        ? "PLO"
        : "LO";

test("each review includes all four decisions; both exams rotate through all types with no scope or point changes", () => {
  const scenarios = new Set<string>();
  for (const { id, kind, keys, count } of targets) {
    const current = vietnamMarketAssessment(id, [...keys], kind);
    const old = objectiveBlueprint(
      id,
      keys.map((key) => vietnamMarketPool(key, kind)),
      kind,
    );
    const n = (rules: Rule[], name: "count" | "points") =>
      rules.reduce(
        (sum, r) => sum + r.count * (name === "count" ? 1 : r.points),
        0,
      );
    assert.equal(current.seconds, old.seconds);
    assert.equal(n(current.blueprint, "count"), count);
    assert.equal(n(current.blueprint, "points"), n(old.blueprint, "points"));
    assert.ok(
      isProgressive(current.blueprint) &&
        hasRotationCapacity(current.blueprint, current.questions),
    );
    assert.deepEqual(
      current.questions.filter((q) => q.poolKey !== tradingPool),
      old.questions.filter((q) => q.poolKey !== tradingPool),
    );
    const bank = tradingAssessmentQuestions(id, kind);
    const ids = new Set(bank.map((q) => q.id));
    for (const q of bank) {
      assert.ok(q.promptVi && q.definitionVi);
      assert.equal(q.definition.options!.length, 4);
      assert.deepEqual(q.definition.correct, q.definitionVi.correct);
      assert.ok(!scenarios.has(q.prompt.split("\n")[0]!), q.prompt);
      scenarios.add(q.prompt.split("\n")[0]!);
    }
    const seen = new Set<string>();
    for (let form = 0; form < 10; form++) {
      const drawn = drawQuestions(
        current.blueprint,
        current.questions,
        seen,
        identity,
      );
      const cases = drawn.filter((q) => ids.has(q.id));
      assert.equal(cases.length, kind === "SECTION_REVIEW" ? 5 : 1);
      if (kind === "SECTION_REVIEW") {
        assert.deepEqual(
          new Set(cases.map((q) => orderType(q.prompt))),
          new Set(["LO", "ATO", "ATC", "PLO"]),
        );
      }
      for (const q of drawn) {
        assert.ok(!seen.has(q.id) && q.vi);
        seen.add(q.id);
      }
    }
    assert.deepEqual(
      new Set(bank.map((q) => orderType(q.prompt))),
      new Set(["LO", "ATO", "ATC", "PLO"]),
    );
  }
});

test("keyed answers reflect price, fills and remainders in both languages", () => {
  const questions = tradingAssessmentQuestions(targets[0].id, "SECTION_REVIEW");
  const checks = [
    [
      0,
      /100 shares at 24,800 VND; 200 shares at 24,900 VND.*100 shares stay.*25,000/,
      /100 cổ phiếu ở 24\.800 đồng; 200 cổ phiếu ở 24\.900 đồng.*100 cổ phiếu vẫn chờ.*25\.000/,
    ],
    [
      20,
      /300 shares at 25,200 VND.*100 shares expire/,
      /300 cổ phiếu ở 25\.200 đồng.*100 cổ phiếu còn lại hết hiệu lực/,
    ],
    [
      30,
      /100 shares at 27,500 VND.*200 shares expire/,
      /100 cổ phiếu ở 27\.500 đồng.*200 cổ phiếu còn lại hết hiệu lực/,
    ],
    [
      40,
      /200 shares at 25,000 VND.*200 shares stay eligible; 100 expire at 15:00/,
      /200 cổ phiếu ở 25\.000 đồng.*200 cổ phiếu tiếp tục chờ khớp; 100 hết hiệu lực lúc 15:00/,
    ],
  ] as const;
  for (const [index, en, vi] of checks) {
    const q = questions[index]!;
    const selected = (definition: BankQuestion["definition"]) =>
      definition.correct!.map((index) => definition.options![index]).join(" ");
    assert.match(selected(q.definition), en);
    assert.match(selected(q.definitionVi!), vi);
  }
});

test("the pre-existing course bank is not changed for courses without the trading module", () => {
  const id = courseId + "-foundations-review";
  const original = objectiveBlueprint(
    id,
    [vietnamMarketPool("foundations", "SECTION_REVIEW")],
    "SECTION_REVIEW",
  );
  assert.deepEqual(
    vietnamMarketAssessment(id, ["foundations"], "SECTION_REVIEW"),
    original,
  );
});

const database = process.env.LEARN_TRADING_BANK_TEST_DATABASE;
test(
  "releases all three banks idempotently without altering a frozen active attempt",
  { skip: !database },
  async () => {
    const prisma = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback");
    try {
      await assert.rejects(
        prisma.$transaction(async (tx) => {
          const course = await tx.course.findUniqueOrThrow({
            where: { id: courseId },
          });
          const before = await tx.learnExercise.findUniqueOrThrow({
            where: { sessionId: targets[0].id },
          });
          const beforeBank = await tx.learnTestBank.findUniqueOrThrow({
            where: { sessionId: targets[0].id },
            include: { questions: true },
          });
          const oldBank = beforeBank.questions.map((q) => ({
            ...q,
            definition: q.definition as BankQuestion["definition"],
            definitionVi: q.definitionVi as BankQuestion["definitionVi"],
          }));
          const frozen = drawQuestions(
            before.blueprint as Rule[],
            oldBank,
            new Set(),
            identity,
          );
          const answers = Object.fromEntries(
            frozen.map((q) => [
              q.id,
              q.kind === "MULTIPLE_CHOICE"
                ? q.definition.correct!.map(String)
                : String(q.definition.correct![0]),
            ]),
          );
          const attempt = await tx.learnExerciseAttempt.create({
            data: {
              userId: course.authorId,
              exerciseId: before.id,
              deadlineAt: new Date(Date.now() + 600_000),
              questions: frozen as Prisma.InputJsonValue,
              answers,
            },
          });
          assert.equal(await provisionVietnamMarketTradingBank(tx), true);
          assert.equal(await provisionVietnamMarketTradingBank(tx), false);
          const saved = await tx.learnExerciseAttempt.findUniqueOrThrow({
            where: { id: attempt.id },
          });
          assert.deepEqual(saved.questions, attempt.questions);
          assert.deepEqual(saved.answers, attempt.answers);
          assert.equal(
            scoreAttempt(saved.questions as unknown as typeof frozen, answers),
            10,
          );
          for (const { id, kind } of targets) {
            const ids = tradingAssessmentQuestions(id, kind).map(
              (row) => row.id,
            );
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: id },
              include: { questions: true },
            });
            assert.equal(
              bank.questions.filter((q) => ids.includes(q.id)).length,
              ids.length,
            );
            assert.ok(
              bank.questions.every((q) =>
                ["SINGLE_CHOICE", "MULTIPLE_CHOICE", "TRUE_FALSE"].includes(
                  q.kind,
                ),
              ),
            );
          }
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
