import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import {
  drawQuestions,
  hasRotationCapacity,
  publicQuestions,
  scoreAttempt,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  firmPools,
  firmReasoningQuestions,
  type FirmPool,
} from "../packages/db/prisma/learning-content/microeconomics/firm-reasoning-bank";
import { firmReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/firm-reading-revisions";
import { provisionMicroeconomicsFirmBank } from "./provision-microeconomics-firm-bank";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";

const courseId = "microeconomics";
const id = (key: string) => `${courseId}-${key}`;
const pools = Object.keys(firmPools) as FirmPool[];
const firmSections = [
  "microeconomics-production",
  "microeconomics-costs",
] as const;

test("firm readings teach distinct ideas and attach the matching passage and figure", () => {
  for (const [topic, draft] of Object.entries(firmReadingRevisions)) {
    for (const body of draft.body) {
      assert.ok(body.startsWith("## "), topic);
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
        topic,
      );
      const firstAnswer = body.indexOf("::reading-answer");
      assert.ok(
        firstAnswer > 0 && body.indexOf("::end-reading-answer") > firstAnswer,
        topic,
      );
    }
  }
  for (const body of firmReadingRevisions["production-isocost"].body) {
    assert.doesNotMatch(body, /figures\/isoquant/);
  }
  for (const body of firmReadingRevisions["production-min-cost"].body) {
    assert.match(body, /figures\/isoquant/);
    assert.match(body, /2√\(LK\)/);
  }
  for (const body of firmReadingRevisions["costs-long-run-cost"].body) {
    assert.match(body, /7-5-costs-in-the-long-run/);
    assert.doesNotMatch(body, /7-3-costs-in-the-short-run/);
    const totalAt = (q: number) => Math.min(20 + 6 * q, 60 + 2 * q);
    const result = totalAt(8) / 8;
    assert.equal(result, 8.5);
    assert.match(body, /68\/8 = 8[.,]5/);
  }
  for (const body of firmReadingRevisions["costs-revenue-profit"].body) {
    assert.match(body, /9-2-how-a-profit-maximizing-monopoly/);
    assert.match(body, /200 − 80 = 120/);
  }
});

test("reasoning pools are bilingual and score independently of option order", () => {
  for (const key of pools) {
    const signatures = new Set<string>();
    for (const kind of ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const) {
      const pool = firmReasoningQuestions("test-" + kind, key, kind);
      for (const lang of ["definition", "definitionVi"] as const) {
        const covered = new Set<string>();
        for (const q of pool) {
          assert.equal(q[lang]?.pairs?.length, 3);
          for (const pair of q[lang]!.pairs!) covered.add(pair.left);
          assert.equal(
            new Set(q[lang]?.pairs?.map(({ right }) => right)).size,
            3,
          );
        }
        assert.equal(covered.size, 8);
      }
      for (const q of pool) {
        const signature = JSON.stringify(q.definition.pairs);
        assert.ok(!signatures.has(signature));
        signatures.add(signature);
      }
      const sample = pool[0]!;
      const [draw] = drawQuestions(
        [
          {
            kind: sample.kind,
            poolKey: key,
            difficulty: sample.difficulty,
            count: 1,
            points: 3,
          },
        ],
        [sample],
        new Set(),
        (items) => items.reverse(),
      );
      assert.ok(draw);
      assert.deepEqual(draw.matchIds, ["2", "1", "0"]);
      assert.equal(
        scoreAttempt([draw], { [draw.id]: { "0": "2", "1": "1", "2": "0" } }),
        10,
      );
      assert.equal(
        scoreAttempt([draw], { [draw.id]: { "0": "2", "1": "0", "2": "1" } }),
        3.33,
      );
      assert.ok(publicQuestions([draw])[0]?.vi);
      assert.ok(!("definition" in publicQuestions([draw])[0]!));
    }
    assert.equal(signatures.size, 42);
  }
});

const url = process.env.MICRO_FIRM_TEST_DATABASE_URL;
test(
  "the firm rollout preserves existing banks, rotation, edits, progress, and frozen attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back firm rollout rehearsal");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const order = await courseSequence(tx, courseId);
            const user = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const key = {
              userId: user.id,
              sessionId: id("production-isocost"),
            };
            const reading = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: key },
              create: { ...key, readingSeconds: 46 },
              update: {},
            });
            const completion = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: key },
              create: { ...key, courseId, method: "LEGACY" },
              update: {},
            });
            const edited = await tx.session.update({
              where: { id: id("production-productivity") },
              data: { contentVi: "Bài giảng của giảng viên." },
            });
            const practiceId = id("production-textbook-chapter-practice-v1");
            const customPractice = await tx.session.update({
              where: { id: practiceId },
              data: { contentVi: "Bài luyện tập bổ sung của giảng viên." },
            });
            const readBanks = () =>
              tx.session.findMany({
                where: {
                  id: {
                    in: [
                      ...firmSections.map((p) => p + "-section-review-v1"),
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
            const before = await readBanks();
            assert.equal(before.length, 4);
            const oldExam = before.find(
              (s) => s.id === id("midterm-v1"),
            )!.learnExercise!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: oldExam.id,
                deadlineAt: new Date(Date.now() + 300_000),
                questions: [{ id: "frozen-firm-attempt" }],
              },
            });
            const updated = await provisionMicroeconomicsInherited(tx);
            assert.deepEqual(
              updated.filter((sessionId) =>
                Object.hasOwn(
                  firmReadingRevisions,
                  sessionId.slice(courseId.length + 1),
                ),
              ),
              Object.keys(firmReadingRevisions)
                .map(id)
                .filter((sessionId) => sessionId !== edited.id)
                .sort(),
            );
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
            const changedPractice =
              await provisionMicroeconomicsChapterPractice(tx);
            assert.ok(
              changedPractice.includes(
                id("costs-textbook-chapter-practice-v1"),
              ),
            );
            assert.ok(!changedPractice.includes(practiceId));
            assert.deepEqual(
              await provisionMicroeconomicsChapterPractice(tx),
              [],
            );
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 228);
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 0);
            assert.deepEqual(await courseSequence(tx, courseId), order);
            for (const [i, s] of (await readBanks()).entries()) {
              const prior = before[i]!;
              assert.deepEqual(s.learnExercise, prior.learnExercise);
              const raw = s.learnBank!.questions;
              assert.deepEqual(
                raw.filter(({ id }) => !id.includes("-firm-reasoning-v1-")),
                prior.learnBank!.questions,
              );
              assert.equal(
                raw.length - prior.learnBank!.questions.length,
                s.id.endsWith("-section-review-v1")
                  ? 18
                  : s.id === id("final-v1")
                    ? 72
                    : 48,
              );
              const rules = s.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              assert.ok(hasRotationCapacity(rules, raw));
              const recent = new Set<string>();
              for (let j = 0; j < 10; j++) {
                const fresh = drawQuestions(
                  rules,
                  raw as unknown as BankQuestion[],
                  recent,
                  (values) => values,
                );
                assert.equal(
                  fresh.length,
                  rules.reduce((sum, rule) => sum + rule.count, 0),
                );
                for (const { id } of fresh) {
                  assert.ok(!recent.has(id));
                  recent.add(id);
                }
              }
            }
            await validateCourseAssessments(tx, courseId);
            const isocost = await tx.session.findUniqueOrThrow({
              where: { id: key.sessionId },
            });
            const check = readCompletionCheck(isocost.completionCheck);
            assert.match(check?.prompt ?? "", /labor costs 2/);
            assert.equal(check?.correct, 1);
            assert.ok(check?.explanationVi);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: practiceId } }),
              customPractice,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: key },
              }),
              reading,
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
