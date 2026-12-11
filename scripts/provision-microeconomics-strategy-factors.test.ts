import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  slotKey,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { factorReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/factor-reading-revisions";
import {
  figures,
  renderFigure,
} from "../packages/db/prisma/learning-content/microeconomics/figures";
import { imperfectReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/imperfect-reading-revisions";
import { provisionMicroeconomicsFirmBank } from "./provision-microeconomics-firm-bank";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";

const courseId = "microeconomics";
const id = (key: string) => `${courseId}-${key}`;
const revisions = { ...imperfectReadingRevisions, ...factorReadingRevisions };
const pools = [id("imperfect"), id("factors")];
const practices = pools.map((s) => s + "-textbook-chapter-practice-v1").sort();

test("strategy and factor readings are standalone and graph values match the lesson", () => {
  for (const { body } of Object.values(revisions)) {
    for (const text of body) {
      assert.ok(text.startsWith("## "));
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        1,
      );
    }
  }
  for (const body of revisions["imperfect-bertrand"].body) {
    assert.match(body, /P = 60 − Q/);
    assert.match(body, /MC = 12/);
    assert.match(body, /(?:at most|tối đa) 20/);
    assert.match(body, /(?:48, leaving 8|48, thiếu 8)/);
  }
  for (const body of revisions["factors-factor-policy"].body) {
    assert.match(body, /W = 36 − 2L/);
    assert.match(body, /W = 6 \+ L/);
    assert.match(body, /figures\/wage-floor/);
    assert.doesNotMatch(body, /figures\/labor/);
  }
  assert.deepEqual(
    figures["wage-floor"]!.marks!.map(({ point }) => point),
    [
      [(36 - 20) / 2, 20],
      [20 - 6, 20],
      [10, 16],
    ],
  );
  assert.match(renderFigure("wage-floor", 0) ?? "", /excess supply of 6/);
  assert.match(renderFigure("wage-floor", 1) ?? "", /dư cung 6/);
  const pay = [
    [
      [8, 8],
      [3, 11],
    ],
    [
      [11, 3],
      [2, 2],
    ],
  ];
  const equilibria: string[] = [];
  for (const row of [0, 1])
    for (const col of [0, 1]) {
      const here = pay[row]![col]!;
      if (
        here[0]! >= pay[1 - row]![col]![0]! &&
        here[1]! >= pay[row]![1 - col]![1]!
      )
        equilibria.push(`${row},${col}`);
    }
  assert.deepEqual(equilibria, ["0,1", "1,0"]);
  assert.match(
    revisions["imperfect-game"].body[0],
    /\(Cut, Hold\) and \(Hold, Cut\)/,
  );
});

const url = process.env.MICRO_STRATEGY_FACTORS_TEST_DATABASE_URL;
test(
  "the release preserves the midterm, existing questions, saved progress, and instructor work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const sequence = await courseSequence(tx, courseId);
            const { id: userId } = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const key = { userId, sessionId: id("factors-factor-policy") };
            const progress = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: key },
              create: { ...key, readingSeconds: 62 },
              update: {},
            });
            const custom = await tx.session.update({
              where: { id: id("imperfect-differentiation") },
              data: { contentVi: "Nội dung do giảng viên sửa." },
            });
            const readBanks = () =>
              tx.session.findMany({
                where: {
                  id: {
                    in: [
                      id("midterm-v1"),
                      id("final-v1"),
                      ...pools.map((s) => s + "-section-review-v1"),
                    ],
                  },
                },
                select: {
                  id: true,
                  learnExercise: true,
                  learnBank: {
                    select: { questions: { orderBy: { id: "asc" } } },
                  },
                },
                orderBy: { id: "asc" },
              });
            const before = await readBanks();
            const { learnExercise } = before.find(
              (s) => s.id === id("final-v1"),
            )!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: learnExercise!.id,
                userId,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ id: "unchanged-final" }],
              },
            });
            assert.deepEqual(
              (await provisionMicroeconomicsInherited(tx)).filter((s) =>
                Object.hasOwn(revisions, s.slice(courseId.length + 1)),
              ),
              Object.keys(revisions)
                .map(id)
                .filter((s) => s !== custom.id)
                .sort(),
            );
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
            assert.deepEqual(
              (await provisionMicroeconomicsChapterPractice(tx)).filter((s) =>
                practices.includes(s),
              ),
              practices,
            );
            assert.deepEqual(
              await provisionMicroeconomicsChapterPractice(tx),
              [],
            );
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 258);
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 0);
            for (const [i, s] of (await readBanks()).entries()) {
              const prior = before[i]!;
              assert.deepEqual(s.learnExercise, prior.learnExercise);
              const raw = s.learnBank!.questions;
              const previousIds = new Set(
                prior.learnBank!.questions.map((q) => q.id),
              );
              assert.deepEqual(
                raw.filter((q) => previousIds.has(q.id)),
                prior.learnBank!.questions,
              );
              const added = raw.filter(
                (q) =>
                  !previousIds.has(q.id) && pools.includes(q.poolKey ?? ""),
              );
              assert.equal(
                added.length,
                s.id.endsWith("-review-v1")
                  ? 18
                  : s.id === id("final-v1")
                    ? 24
                    : 0,
              );
              const rules = s.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              for (const q of added)
                assert.ok(rules.some((r) => slotKey(r) === slotKey(q)));
              const recent = new Set<string>();
              for (let draw = 0; draw < 10; draw++) {
                const frozen = drawQuestions(
                  rules,
                  raw as unknown as BankQuestion[],
                  recent,
                  (values) => values.reverse(),
                );
                for (const q of frozen) {
                  assert.ok(!recent.has(q.id));
                  recent.add(q.id);
                }
              }
            }
            for (const s of await tx.session.findMany({
              where: { id: { in: practices } },
            })) {
              for (const text of [s.content, s.contentVi])
                assert.equal(
                  readingBlocks(text ?? "").filter(
                    ({ kind }) => kind === "answer",
                  ).length,
                  6,
                );
            }
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: custom.id } }),
              custom,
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
