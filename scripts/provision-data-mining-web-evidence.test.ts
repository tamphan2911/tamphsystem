import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
  slotKey,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { dataMiningBank } from "../packages/db/prisma/learning-content/uel/data-mining-bank";
import { dataMiningModules } from "../packages/db/prisma/learning-content/uel/data-mining";
import {
  miningWebEvidenceQuestion,
  miningWebSourcePractice,
} from "../packages/db/prisma/learning-content/uel/data-mining-web-evidence";
import { provisionDataMiningWebQuestions } from "./provision-data-mining-teaching";
import {
  miningWebLessonId,
  provisionDataMiningWebPractice,
} from "./provision-data-mining-web-practice";

const courseId = "data-mining";
const { modules } = buildUelCourse(courseId, dataMiningModules);
const placement = assessmentPlacement(modules)!;
const reviewId = "data-mining-web-section-review-v1";
const finalId = "data-mining-final-v1";
const banks = [
  {
    id: reviewId,
    kind: "SECTION_REVIEW",
    scope: modules.filter(({ id }) => id === "data-mining-web"),
    revised: 24,
  },
  {
    id: "data-mining-midterm-v1",
    kind: "MIDTERM",
    scope: modules.filter(({ id }) => placement.midtermScope.includes(id)),
    revised: 0,
  },
  { id: finalId, kind: "FINAL", scope: modules, revised: 18 },
] as const;
const assets = "apps/web/public/course-materials/practice/data-mining/";
const read = (name: string) =>
  readFileSync(assets + "web-source-" + name + ".csv", "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(","));

test("the three source tables support different conclusions without code", () => {
  const pages = read("pages");
  const ids = new Set(pages.map(([page]) => page));
  assert.equal(ids.size, pages.length);
  assert.deepEqual(
    pages.filter((row) => row[2] === "returns"),
    [
      ["returns", "How to return an order", "returns"],
      ["refund-status", "Check the status of a refund", "returns"],
    ],
  );
  const links = read("links");
  assert(links.every(([from, to]) => ids.has(from) && ids.has(to)));
  assert.deepEqual(
    links.filter(([, to]) => to === "returns").map(([from]) => from),
    ["home", "help"],
  );
  assert(links.some(([from, to]) => from === "home" && to === "help"));
  assert(!links.some(([from, to]) => from === "help" && to === "home"));
  const source = read("usage");
  const events = new Map(source.map((row) => [row[0], row]));
  assert.equal(source.length - events.size, 1);
  const retried = source.filter(([event]) => event === "E01");
  assert.deepEqual(retried[0], retried[1]);
  const activity = [...events.values()];
  assert.deepEqual([...new Set(activity.map((row) => row[5]))], ["web"]);
  const clicks = activity.filter(
    (row) => row[2] === "link_click" && row[4] === "returns",
  );
  const views = activity.filter(
    (row) => row[2] === "page_view" && row[4] === "returns",
  );
  assert.equal(clicks.length, 3);
  assert.deepEqual([...new Set(clicks.map((row) => row[1]))], ["S1", "S2"]);
  assert.deepEqual(
    [...new Set(views.map((row) => row[1]))],
    ["S1", "S2", "S3"],
  );
  for (const lang of [0, 1] as const) {
    const blocks = readingBlocks(miningWebSourcePractice(lang));
    assert.deepEqual(
      blocks.map(({ kind }) => kind),
      ["text", "answer"],
    );
    for (const name of ["pages", "links", "usage"])
      assert(blocks[0]!.content.includes("web-source-" + name + ".csv"));
    assert.match(blocks[1]!.content, /S1.*S2.*S3/);
  }
});

function canonicalBank({ id, kind, scope }: (typeof banks)[number]) {
  return dataMiningBank(
    id,
    buildBank(id, scope.slice(), kind).blueprint,
    scope,
  );
}

function frozen(question: BankQuestion, blueprint: Rule[]) {
  const rule = blueprint.find((item) => slotKey(item) === slotKey(question))!;
  return drawQuestions([{ ...rule, count: 1 }], [question], new Set(), (list) =>
    list.reverse(),
  )[0]!;
}

test("42 bilingual replacements score correctly without changing draw rules or rotation", () => {
  for (const bank of banks) {
    const { blueprint, questions } = canonicalBank(bank);
    const revisions = new Map(
      questions.flatMap((q) => {
        const revision = miningWebEvidenceQuestion(q);
        return revision ? [[q.id, revision] as const] : [];
      }),
    );
    assert.equal(revisions.size, bank.revised);
    const pool = questions.map((q) => ({ ...q, ...revisions.get(q.id) }));
    assert.deepEqual(
      pool.map((q) => [q.id, slotKey(q)]),
      questions.map((q) => [q.id, slotKey(q)]),
    );
    assert(hasRotationCapacity(blueprint, pool));
    const variants = new Set<string>();
    for (const q of pool.filter(({ id }) => revisions.has(id))) {
      const entry = frozen(q, blueprint);
      assert.equal(q.poolKey, "data-mining-web");
      assert.ok(entry.vi);
      assert.notEqual(entry.prompt, entry.vi.prompt);
      const vi = q.definitionVi!;
      const signature = JSON.stringify([slotKey(q), q.prompt, q.definition]);
      assert(!variants.has(signature));
      variants.add(signature);
      const indices = q.definition.correct;
      assert.deepEqual(indices, vi.correct);
      let correct, wrong;
      if (q.kind === "MATCHING") {
        assert.equal(new Set(entry.left).size, 3);
        assert.equal(new Set(entry.vi.right.map(({ text }) => text)).size, 3);
        assert.equal(new Set(entry.right.map(({ text }) => text)).size, 3);
        correct = Object.fromEntries(entry.matchIds.map((id, i) => [i, id]));
        wrong = Object.fromEntries(
          entry.matchIds.map((_, i) => [i, entry.matchIds[(i + 1) % 3]!]),
        );
      } else if (q.kind === "MULTIPLE_CHOICE") {
        assert.equal(indices!.length, 2);
        assert.equal(new Set(entry.options).size, 4);
        assert.equal(new Set(entry.vi.options).size, 4);
        correct = indices!.map(String);
        wrong = [0, 1, 2, 3].filter((i) => !indices!.includes(i)).map(String);
      } else {
        assert.equal(indices!.length, 1);
        assert.equal(new Set(entry.options).size, 3);
        assert.equal(new Set(entry.vi.options).size, 3);
        correct = String(indices![0]);
        wrong = String((indices![0]! + 1) % entry.options.length);
      }
      assert.equal(scoreAttempt([entry], { [entry.id]: correct }), 10);
      assert.equal(scoreAttempt([entry], { [entry.id]: wrong }), 0);
    }
    const history: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(blueprint, pool, recent, (qs) => qs);
      assert(draw.every((q) => !recent.has(q.id) && q.vi));
      history.push(draw.map(({ id }) => id));
    }
  }
});

const url = process.env.LEARN_MINING_PRACTICE_DATABASE_URL;
test(
  "upgrading stock questions preserves custom copy, assessment policy, frozen grades and progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(intro_python_.*review|mining_.*review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Data Mining web evidence rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const versions = new Map(
              banks.flatMap((bank) =>
                canonicalBank(bank).questions.flatMap((stock) => {
                  const revised = miningWebEvidenceQuestion(stock);
                  return revised ? [[stock.id, revised] as const] : [];
                }),
              ),
            );
            const beforeLesson = await tx.session.findUniqueOrThrow({
              where: { id: miningWebLessonId },
            });
            await tx.session.update({
              where: { id: miningWebLessonId },
              data: { contentVi: "Ghi chú riêng của giảng viên." },
            });
            assert.equal(await provisionDataMiningWebPractice(tx), 0);
            await tx.session.update({
              where: { id: miningWebLessonId },
              data: { contentVi: beforeLesson.contentVi },
            });
            assert.equal(await provisionDataMiningWebPractice(tx), 1);
            assert.equal(await provisionDataMiningWebPractice(tx), 0);
            const afterLesson = await tx.session.findUniqueOrThrow({
              where: { id: miningWebLessonId },
            });
            assert.deepEqual(afterLesson, {
              ...beforeLesson,
              content:
                beforeLesson.content + "\n\n" + miningWebSourcePractice(0),
              contentVi:
                beforeLesson.contentVi + "\n\n" + miningWebSourcePractice(1),
            });
            const ownQuestion = [...versions.keys()].find((id) =>
              id.startsWith(finalId),
            )!;
            await tx.learnBankQuestion.update({
              where: { id: ownQuestion },
              data: { promptVi: "Câu hỏi do giảng viên sửa." },
            });
            const bankRows = () =>
              tx.learnTestBank.findMany({
                where: {
                  session: {
                    module: { courseId },
                    assessmentKind: { not: null },
                  },
                },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
                orderBy: { id: "asc" },
              });
            const before = await bankRows();
            assert.equal(before.length, 11);
            const exam = before.find(({ sessionId }) => sessionId === finalId)!;
            const changing = exam.questions.find(
              ({ id }) => id !== ownQuestion && versions.has(id),
            )!;
            const exercise = exam.session.learnExercise!;
            const example = frozen(
              changing as BankQuestion,
              exercise.blueprint as Rule[],
            );
            const student = await tx.user.create({
              data: {
                email: "mining-web-evidence@example.invalid",
                passwordHash: "fixture",
              },
            });
            const int = example.definition.correct![0]!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: exercise.id,
                questions: JSON.parse(JSON.stringify([example])),
                answers: { [example.id]: String(int) },
                score: 10,
                submittedAt: new Date("2026-10-01Z"),
                deadlineAt: new Date("2026-10-02Z"),
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId, progressPercentage: 34 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: miningWebLessonId,
                method: "READING_CHECK",
              },
            });
            assert.equal(await provisionDataMiningWebQuestions(tx), 41);
            assert.equal(await provisionDataMiningWebQuestions(tx), undefined);
            const after = await bankRows();
            for (const [i, { questions, ...details }] of after.entries()) {
              const { questions: prior, ...same } = before[i]!;
              assert.deepEqual(details, same);
              assert.deepEqual(
                questions,
                prior.map((q) =>
                  q.id === ownQuestion ? q : { ...q, ...versions.get(q.id) },
                ),
              );
            }
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
