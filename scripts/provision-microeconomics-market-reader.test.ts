import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { consumerReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/consumer-reading-revisions";
import { marketReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/market-reading-revisions";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";

const drafts = { ...marketReadingRevisions, ...consumerReadingRevisions };
const id = (topic: string) => `microeconomics-${topic}`;

test("bilingual readings keep solutions separate and retain the intended figures and labs", () => {
  for (const [topic, { body }] of Object.entries(drafts)) {
    body.forEach((content, locale) => {
      const practice = locale === 0 ? "## Try it yourself" : "## Tự luyện tập";
      const answer = content.indexOf("::reading-answer");
      assert.ok(content.startsWith("## "), topic);
      assert.ok(
        content.indexOf(practice) > 0 && answer > content.indexOf(practice),
        topic,
      );
      assert.ok(
        content.indexOf(
          "https://openstax.org/books/principles-microeconomics-3e/pages/",
        ) > answer,
        topic,
      );
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        1,
        topic,
      );
    });
  }
  const figures = [
    ["markets-equilibrium", "equilibrium"],
    ["markets-controls", "ceiling"],
    ["markets-tax-subsidy", "tax"],
    ["consumer-budget", "budget"],
    ["consumer-optimal-bundle", "consumer"],
  ] as const;
  for (const [topic, figure] of figures) {
    drafts[topic].body.forEach((content, locale) => {
      const lang = locale === 0 ? "en" : "vi";
      assert.ok(
        content.includes(
          `](/api/learn/microeconomics/figures/${figure}?lang=${lang})`,
        ),
      );
    });
  }
  for (const [topic, marker] of [
    ["markets-equilibrium", "::economics-lab market"],
    ["consumer-budget", "::economics-lab budget"],
    ["markets-supply-shifts", "::reading-figure micro-supply-shift"],
  ] as const) {
    for (const content of drafts[topic].body) {
      assert.equal(content.split(marker).length, 2);
    }
  }
  for (const content of drafts["consumer-indifference"].body) {
    assert.ok(!content.includes("figures/consumer"));
  }
});

test("the independent checks distinguish cases with different quantities, welfare or choices", () => {
  type Topic = keyof typeof drafts;
  function expectAnswer(topic: Topic, en: string, vi = en) {
    drafts[topic].body.forEach((body, locale) => {
      const answer = readingBlocks(body).find(({ kind }) => kind === "answer")!;
      assert.ok(answer.content.includes(locale === 0 ? en : vi), topic);
    });
  }
  const supply = (p: number) => 4 * p - 8;
  const demand = (p: number) => 40 - 2 * p;
  const shortage = demand(7) - supply(7);
  assert.equal(shortage, 6);
  expectAnswer(
    "markets-controls",
    `${shortage} units per week`,
    `${shortage} đơn vị mỗi tuần`,
  );
  const quantityAfterShock = (intercept: number) =>
    (4 * (intercept + 16)) / 6 - 16;
  assert.ok(quantityAfterShock(46) > 24 && quantityAfterShock(42) < 24);
  for (const intercept of [46, 42]) {
    const q = quantityAfterShock(intercept).toFixed(2);
    expectAnswer("markets-equilibrium", q, q.replace(".", ","));
  }
  const subsidy = 3;
  const subsidyQuantity = (18 + subsidy) / 0.75;
  const baselineQuantity = 18 / 0.75;
  assert.equal(subsidy * subsidyQuantity, 84);
  assert.equal(((subsidyQuantity - baselineQuantity) * subsidy) / 2, 6);
  expectAnswer("markets-tax-subsidy", "3 × 28 = 84");
  expectAnswer("markets-tax-subsidy", "½ × 4 × 3 = 6");
  const complements = 60 / (10 + 5);
  assert.equal(complements, 4);
  expectAnswer(
    "consumer-optimal-bundle",
    `(${complements}, ${complements})`,
    `(${complements}; ${complements})`,
  );
  expectAnswer(
    "consumer-optimal-bundle",
    "every bundle on the budget line",
    "mọi giỏ trên đường ngân sách",
  );
  const marketDemand = (p: number) =>
    Math.max(0, 12 - 2 * p) + Math.max(0, 8 - p);
  assert.deepEqual([7, 8].map(marketDemand), [1, 0]);
  expectAnswer("consumer-derived-demand", "the total is 1", "tổng là 1");
});

const fixtures = [
  {
    label: "later stock readings",
    url: process.env.MICRO_MARKETS_TEST_DATABASE_URL,
  },
  {
    label: "earlier structured readings",
    url: process.env.MICRO_STRUCTURED_TEST_DATABASE_URL,
  },
  {
    label: "earliest textbook practice",
    url: process.env.MICRO_EARLY_PRACTICE_TEST_DATABASE_URL,
  },
];

for (const { label, url } of fixtures) {
  test(
    `market and consumer update is repeatable and retains saved work: ${label}`,
    { skip: !url },
    async () => {
      assert.equal(new URL(url!).hostname, "127.0.0.1");
      const prisma = new PrismaClient({ datasourceUrl: url });
      const rollback = new Error("rollback market and consumer rehearsal");
      try {
        await assert.rejects(
          prisma.$transaction(
            async (tx) => {
              const courseId = "microeconomics";
              const before = await courseSequence(tx, courseId);
              const { id: userId } = await tx.user.findFirstOrThrow({
                select: { id: true },
              });
              const sessionId = id("markets-equilibrium");
              const key = { userId, sessionId };
              const edited = await tx.session.update({
                where: { id: id("consumer-indifference") },
                data: { contentVi: "Bản giải thích riêng của giảng viên." },
              });
              const customTitle = await tx.session.update({
                where: { id: id("consumer-budget") },
                data: { titleVi: "Tiêu đề riêng" },
              });
              const marketPractice = id("markets-textbook-chapter-practice-v1");
              const consumerPractice = id(
                "consumer-textbook-chapter-practice-v1",
              );
              const priorPractice = await tx.session.findUnique({
                where: { id: marketPractice },
              });
              const editedPractice = priorPractice
                ? await tx.session.update({
                    where: { id: consumerPractice },
                    data: { contentVi: "Bộ câu hỏi riêng của giảng viên." },
                  })
                : null;
              const enrollmentKey = { userId, courseId };
              const enrollment = await tx.enrollment.upsert({
                where: { userId_courseId: enrollmentKey },
                create: enrollmentKey,
                update: {},
              });
              const progress = await tx.learnSessionProgress.upsert({
                where: { userId_sessionId: key },
                create: { ...key, readingSeconds: 35 },
                update: {},
              });
              const completion = await tx.sessionCompletion.upsert({
                where: { userId_sessionId: key },
                create: { ...key, courseId, method: "LEGACY" },
                update: {},
              });
              const exams = () =>
                tx.learnExercise.findMany({
                  where: {
                    session: {
                      module: { courseId },
                      assessmentKind: { not: null },
                    },
                  },
                  orderBy: { id: "asc" },
                });
              const banks = await exams();
              assert.ok(banks.length > 0);
              const attempt = await tx.learnExerciseAttempt.create({
                data: {
                  exerciseId: banks[0]!.id,
                  userId,
                  deadlineAt: new Date(Date.now() + 60_000),
                  questions: [{ id: "frozen-market-rehearsal" }],
                },
              });
              const expected = Object.keys(drafts)
                .map(id)
                .filter((sid) => sid !== edited.id)
                .sort();
              assert.deepEqual(
                (await provisionMicroeconomicsInherited(tx)).filter(
                  (sessionId) =>
                    Object.hasOwn(drafts, sessionId.slice(courseId.length + 1)),
                ),
                expected,
              );
              assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
              assert.deepEqual(
                (await provisionMicroeconomicsChapterPractice(tx)).filter(
                  (sessionId) =>
                    sessionId === marketPractice ||
                    sessionId === consumerPractice,
                ),
                priorPractice ? [marketPractice] : [],
              );
              assert.deepEqual(
                await provisionMicroeconomicsChapterPractice(tx),
                [],
              );
              if (priorPractice) {
                const updatedPractice = await tx.session.findUniqueOrThrow({
                  where: { id: marketPractice },
                });
                assert.equal(
                  updatedPractice.title,
                  "Chapter practice: Market equilibrium, prices, and welfare",
                );
                for (const language of ["content", "contentVi"] as const) {
                  assert.equal(
                    readingBlocks(updatedPractice[language] ?? "").filter(
                      ({ kind }) => kind === "answer",
                    ).length,
                    6,
                  );
                  assert.ok(updatedPractice[language]?.includes("21–22"));
                }
              }
              assert.deepEqual(
                await tx.session.findUnique({
                  where: { id: consumerPractice },
                }),
                editedPractice,
              );
              assert.deepEqual(await courseSequence(tx, courseId), before);
              assert.deepEqual(await exams(), banks);
              await validateCourseAssessments(tx, courseId);
              const updated = await tx.session.findUniqueOrThrow({
                where: { id: sessionId },
              });
              assert.equal(
                updated.title,
                drafts["markets-equilibrium"].title[0],
              );
              assert.equal(
                updated.contentVi,
                drafts["markets-equilibrium"].body[1],
              );
              assert.deepEqual(
                await tx.enrollment.findUnique({
                  where: { id: enrollment.id },
                }),
                enrollment,
              );
              assert.deepEqual(
                await tx.session.findUnique({ where: { id: edited.id } }),
                edited,
              );
              assert.equal(
                (
                  await tx.session.findUniqueOrThrow({
                    where: { id: customTitle.id },
                  })
                ).titleVi,
                customTitle.titleVi,
              );
              assert.deepEqual(
                await tx.learnSessionProgress.findUnique({
                  where: { userId_sessionId: key },
                }),
                progress,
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
            { timeout: 60_000 },
          ),
          (error) => error === rollback,
        );
      } finally {
        await prisma.$disconnect();
      }
    },
  );
}
