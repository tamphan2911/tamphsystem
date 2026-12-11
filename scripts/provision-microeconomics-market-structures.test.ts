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
import { competitionReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/competition-reading-revisions";
import { monopolyReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/monopoly-reading-revisions";
import { provisionMicroeconomicsFirmBank } from "./provision-microeconomics-firm-bank";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";

const courseId = "microeconomics";
const id = (key: string) => `${courseId}-${key}`;
const revisions = {
  ...competitionReadingRevisions,
  ...monopolyReadingRevisions,
};
const pools = [id("competition"), id("monopoly")];
const practiceIds = pools
  .map((pool) => `${pool}-textbook-chapter-practice-v1`)
  .sort();

test("market-structure readings retain necessary figures and keep answers separate", () => {
  for (const { body } of Object.values(revisions)) {
    for (const text of body) {
      assert.ok(text.startsWith("## "));
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        1,
      );
    }
  }
  const tc = (q: number) => 16 + 4 * q + q * q;
  const profit = (p: number, q: number) => p * q - tc(q);
  assert.equal(profit(10, 3), -7);
  assert.ok(profit(10, 3) > profit(10, 0));
  for (const text of revisions["competition-shutdown"].body) {
    assert.match(text, /16 \+ 4Q \+ Q²/);
    assert.match(text, /figures\/competitive-firm/);
  }
  for (const text of revisions["competition-profit-output"].body) {
    assert.doesNotMatch(text, /figures\/competitive-firm/);
    assert.match(text, /sessions\/microeconomics-competition-lab-firm-cost/);
  }
  for (const text of revisions["monopoly-optimal-price"].body) {
    assert.match(text, /sessions\/microeconomics-monopoly-lab-monopoly/);
    assert.match(text, /Q = 14[^\n]+P = 26/);
  }
  const monopolyQ = (40 - 8) / 2;
  const efficientQ = 40 - 8;
  const lost = ((efficientQ - monopolyQ) * (40 - monopolyQ - 8)) / 2;
  assert.equal(lost, 128);
  for (const text of revisions["monopoly-welfare"].body) {
    assert.match(text, /½ × \(32 − 16\) × \(24 − 8\) = 128/);
    assert.match(text, /figures\/monopoly/);
  }
});

const url = process.env.MICRO_STRUCTURE_TEST_DATABASE_URL;
test(
  "the structured stock upgrade updates lessons, exercises and attempts without replacing saved work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback market-structure rehearsal");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const sequence = await courseSequence(tx, courseId);
            const custom = await tx.session.update({
              where: { id: id("monopoly-pricing-designs") },
              data: { contentVi: "Bài giảng riêng của giảng viên." },
            });
            const title = await tx.session.update({
              where: { id: id("competition-price-taking") },
              data: { titleVi: "Tiêu đề đã chỉnh" },
            });
            const { id: userId } = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const key = { userId, sessionId: id("competition-shutdown") };
            const progress = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: key },
              create: { ...key, readingSeconds: 45 },
              update: {},
            });
            const completion = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: key },
              create: { ...key, courseId, method: "LEGACY" },
              update: {},
            });
            const readBanks = () =>
              tx.session.findMany({
                where: {
                  id: {
                    in: [
                      ...pools.map((pool) => `${pool}-section-review-v1`),
                      id("midterm-v1"),
                      id("final-v1"),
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
            const old = await readBanks();
            assert.equal(old.length, 4);
            const final = old.find(
              ({ id: sid }) => sid === id("final-v1"),
            )!.learnExercise!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId,
                deadlineAt: new Date(Date.now() + 300_000),
                questions: [{ id: "frozen-structure-item" }],
              },
            });
            assert.deepEqual(
              (await provisionMicroeconomicsInherited(tx)).filter((sid) =>
                Object.hasOwn(revisions, sid.slice(courseId.length + 1)),
              ),
              Object.keys(revisions)
                .map(id)
                .filter((sid) => sid !== custom.id)
                .sort(),
            );
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
            assert.deepEqual(
              (await provisionMicroeconomicsChapterPractice(tx)).filter((sid) =>
                practiceIds.includes(sid),
              ),
              practiceIds,
            );
            assert.deepEqual(
              await provisionMicroeconomicsChapterPractice(tx),
              [],
            );
            const chapterSets = await tx.session.findMany({
              where: { id: { in: practiceIds } },
            });
            for (const s of chapterSets) {
              for (const body of [s.content, s.contentVi]) {
                assert.equal(
                  readingBlocks(body ?? "").filter(
                    ({ kind }) => kind === "answer",
                  ).length,
                  6,
                );
              }
            }
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 84);
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 0);
            const current = await readBanks();
            for (const [index, s] of current.entries()) {
              const prior = old[index]!;
              const rules = s.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              assert.deepEqual(s.learnExercise, prior.learnExercise);
              const bank = s.learnBank!.questions;
              const added = bank.filter(
                ({ poolKey, id }) =>
                  pools.includes(poolKey ?? "") &&
                  id.includes("-firm-reasoning-v1-"),
              );
              const newIds = new Set(added.map(({ id }) => id));
              assert.deepEqual(
                bank.filter(({ id }) => !newIds.has(id)),
                prior.learnBank!.questions,
              );
              assert.equal(
                added.length,
                s.id.endsWith("section-review-v1") ? 18 : 24,
              );
              for (const q of added)
                assert.ok(rules.some((rule) => slotKey(rule) === slotKey(q)));
              if (s.id === id("final-v1")) {
                assert.ok(
                  added.some(
                    (q) =>
                      q.poolKey === id("monopoly") && q.difficulty === "MEDIUM",
                  ),
                );
                assert.ok(
                  rules.some(
                    (r) =>
                      r.poolKey === id("monopoly") &&
                      r.kind === "SHORT_ANSWER" &&
                      r.difficulty === "HARD",
                  ),
                );
              }
              const recent = new Set<string>();
              for (let i = 0; i < 10; i++) {
                const drawn = drawQuestions(
                  rules,
                  bank as unknown as BankQuestion[],
                  recent,
                  (q) => q.reverse(),
                );
                for (const q of drawn) {
                  assert.ok(!recent.has(q.id));
                  recent.add(q.id);
                }
              }
            }
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: custom.id } }),
              custom,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: title.id } }))
                .titleVi,
              title.titleVi,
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
