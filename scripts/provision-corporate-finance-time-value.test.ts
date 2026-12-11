import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { corporateFinanceFoundationsId } from "../packages/db/prisma/learning-content/corporate-finance/foundations";
import {
  corporateFinanceTimeValue,
  financeTimeValueId,
} from "../packages/db/prisma/learning-content/corporate-finance/time-value";
import { financeTimeValueReview } from "../packages/db/prisma/learning-content/corporate-finance/time-value-review";
import {
  loanOffer,
  paymentOffers,
} from "../packages/db/prisma/learning-content/corporate-finance/time-value-workshops";
import {
  corporateFinanceId as id,
  financeTimeValueReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import {
  buildCorporateFinanceTimeValue,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceTimeValue,
} from "./provision-corporate-finance";

test("dated offers and twelve amortization rows reproduce both language versions", () => {
  const cost = (flows: readonly number[], rate: number) =>
    flows.reduce((pv, cash, i) => pv + cash / (1 + rate) ** i, 0);
  const [lowerRateCost, higherRateCost] = paymentOffers.rates.map((r) =>
    cost(paymentOffers.dated, r),
  ) as [number, number];
  assert.ok(
    lowerRateCost > paymentOffers.today && higherRateCost < paymentOffers.today,
  );
  assert.deepEqual(
    [lowerRateCost.toFixed(2), higherRateCost.toFixed(2)],
    ["120.82", "117.49"],
  );
  const r = paymentOffers.rates[0];
  const regrouped = 28 + (34 * (1 - (1 + r) ** -3)) / r + 11 / (1 + r) ** 3;
  assert.ok(Math.abs(regrouped - lowerRateCost) < 1e-10);
  const practice = [cost([0, 31, 46], 0.08), cost([15, 31, 31], 0.08)].map(
    (v) => v.toFixed(2),
  );
  assert.deepEqual(practice, ["68.14", "70.28"]);
  const rate = loanOffer.statedAnnualRate / loanOffer.paymentsPerYear;
  const monthly =
    loanOffer.principal / cost([0, ...Array(loanOffer.months).fill(1)], rate);
  const balances: number[][] = [];
  let opening = Number(loanOffer.principal),
    totalInterest = 0,
    totalPrincipal = 0;
  for (let i = 0; i < loanOffer.months; i++) {
    const interest = opening * rate;
    const principal = monthly - interest;
    const ending = opening - principal;
    balances.push([opening, interest, principal, ending]);
    totalInterest += interest;
    totalPrincipal += principal;
    opening = ending;
  }
  assert.ok(
    Math.abs(opening) < 1e-9 &&
      Math.abs(totalPrincipal - loanOffer.principal) < 1e-9,
  );
  const annual = (100 * ((1 + rate) ** 12 - 1)).toFixed(2);
  assert.deepEqual(
    [annual, monthly.toFixed(2), totalInterest.toFixed(2)],
    ["12.68", "10.66", "7.94"],
  );
  for (const [key, shouldInclude] of [
    ["payment-timeline-workshop", ["120.82", "117.49", ...practice]],
    [
      "loan-schedule-workshop",
      [
        annual,
        monthly.toFixed(2),
        totalInterest.toFixed(2),
        "110.54",
        "100.98",
        "0.486",
      ],
    ],
  ] as const) {
    const lesson = corporateFinanceTimeValue.lessons.find(
      (row) => row.key === key,
    )!;
    for (const field of ["content", "contentVi"] as const) {
      const solution = lesson[field].slice(
        lesson[field].indexOf("::reading-answer"),
      );
      for (const value of shouldInclude)
        assert.ok(
          solution.includes(
            field === "contentVi" ? value.replace(".", ",") : value,
          ),
        );
    }
  }
});

test("both versions render the five-column amortization table inside the solution", () => {
  const parser = unified().use(remarkParse).use(remarkGfm);
  const lesson = corporateFinanceTimeValue.lessons.find(
    ({ key }) => key === "loan-schedule-workshop",
  )!;
  for (const content of [lesson.content, lesson.contentVi]) {
    const solution = readingBlocks(content).find(
      ({ kind }) => kind === "answer",
    );
    assert.ok(solution);
    const table = parser
      .parse(solution.content)
      .children.find(({ type }) => type === "table");
    assert.ok(table && "children" in table);
    assert.deepEqual(
      table.children.map((row) =>
        "children" in row ? row.children.length : 0,
      ),
      [5, 5, 5],
    );
  }
});

test("time-value theory and focused open readings precede both workshops and the timed review", () => {
  const stored = buildCorporateFinanceTimeValue().sessions?.create;
  assert.ok(Array.isArray(stored));
  assert.deepEqual(
    stored.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(stored.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const links = [
    [],
    [book.single],
    [book.timeline],
    [book.annuity, book.perpetuity],
    [book.rates],
    [book.loan],
    [],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of corporateFinanceTimeValue.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, href]) => href),
      );
      assert.equal(
        [
          ...body.matchAll(
            /::reading-answer\s+[\s\S]*?\s+::end-reading-answer/g,
          ),
        ].length,
        i === 6 || i === 7 ? 2 : i === 8 ? 5 : 0,
      );
    }
  }
});

test("the review has valid keys and ten distinct bilingual forms", () => {
  const { blueprint, questions } = financeTimeValueReview();
  for (const {
    definition,
    definitionVi,
    prompt,
    promptVi,
    kind,
  } of questions) {
    assert.ok(definitionVi && promptVi && promptVi !== prompt);
    for (const copy of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(copy.options).size, 4, prompt);
        assert.equal(
          new Set(copy.correct).size,
          kind === "SINGLE_CHOICE" ? 1 : 2,
        );
      }
    }
    assert.deepEqual(definition.correct, definitionVi.correct);
  }
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const draw = drawQuestions(blueprint, questions, seen, (values) => values);
    assert.equal(draw.length, 10);
    for (const { id, vi } of draw) {
      assert.ok(vi?.prompt && !seen.has(id));
      seen.add(id);
    }
  }
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append the time-value unit only to the ordered private draft and keep prior progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback time-value fixtures");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceTimeValue(tx), false);
            const author = await tx.user.create({
              data: {
                email: "corporate-finance-tvm-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            const edited = await tx.session.update({
              where: { id: `${corporateFinanceFoundationsId}-introduction` },
              data: { contentVi: "Giữ nội dung đã sửa trước đó." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId: id, userId: author.id, progressPercentage: 22 },
            });
            const completed = await tx.sessionCompletion.create({
              data: { courseId: id, userId: author.id, sessionId: edited.id },
            });
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceTimeValue(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: corporateFinanceFoundationsId },
              data: { order: 2 },
            });
            assert.equal(await provisionCorporateFinanceTimeValue(tx), false);
            await tx.module.update({
              where: { id: corporateFinanceFoundationsId },
              data: { order: 1 },
            });
            assert.equal(await provisionCorporateFinanceTimeValue(tx), true);
            assert.equal(await provisionCorporateFinanceTimeValue(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completed.id },
              }),
              completed,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: {
                    sessions: {
                      orderBy: { order: "asc" },
                      include: {
                        learnBank: {
                          include: { _count: { select: { questions: true } } },
                        },
                      },
                    },
                  },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.modules.length, 2);
            assert.equal(course.modules[1]?.id, financeTimeValueId);
            assert.equal(course.modules[1]?.sessions.length, 10);
            assert.equal(
              course.modules[1]?.sessions.at(-1)?.learnBank?._count.questions,
              100,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
