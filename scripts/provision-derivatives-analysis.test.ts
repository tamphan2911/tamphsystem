import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeMechanicsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics-review";
import {
  forwardWorkshop,
  marginPractice,
} from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics-workshops";
import { derivativeMechanics } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics";
import {
  derivativeMechanicsId as unit,
  derivativeMechanicsReadings as readings,
  derivativesAnalysisId as id,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeMechanics,
  provisionDerivativesAnalysisDraft,
} from "./provision-derivatives-analysis";

test("contract theory precedes the workshops and companion reading assignment is exact", () => {
  const module = buildDerivativeMechanics();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 1);
  assert.deepEqual(
    sessions.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const urls = Object.values(readings).map(([, url]) => url);
  const catalog = courseReadings(id, [unit]);
  assert.equal(catalog.book?.title, "Options, Futures, and Other Derivatives");
  assert.deepEqual(
    catalog.groups.find(({ id }) => id === "derivative-mechanics-readings")?.items.map((x) => x.source),
    urls,
  );
  for (const [i, lesson] of derivativeMechanics.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 5 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((x) => x.kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

function ledger(marks: number[]) {
  const cashPerPoint = 2 * 100000;
  let balance = 12000000;
  let cumulative = 0,
    totalPosted = balance;
  const entries = [];
  for (const [i, price] of marks.slice(1).entries()) {
    const pnl = (price - marks[i]!) * cashPerPoint;
    cumulative += pnl;
    const before = balance + pnl;
    const call = before < 9000000 ? 12000000 - before : 0;
    totalPosted += call;
    balance = before + call;
    entries.push({ pnl, before, call, balance });
  }
  return { entries, cumulative, released: balance, totalPosted };
}
test("physical forward and both daily margin paths reconcile to independently computed cash", () => {
  for (const [i, spot] of [25500, 24500].entries()) {
    const spotAlternative = (spot * 150000) / 1e6;
    const physicallySettled = (25050 * 100000 + 50000 * spot) / 1e6;
    const advantage = spotAlternative - physicallySettled;
    assert.equal(advantage, [45, -55][i]);
    assert.equal(physicallySettled, [3780, 3730][i]);
    assert.match(
      forwardWorkshop[0],
      new RegExp(physicallySettled.toLocaleString("en-US")),
    );
    assert.ok(
      forwardWorkshop[1].includes(physicallySettled.toLocaleString("de-DE")),
    );
  }
  const a = ledger([1240, 1225, 1219.5, 1248]),
    b = ledger([1240, 1236, 1240, 1248]);
  assert.equal(a.entries[0]?.before, 9000000);
  assert.equal(a.entries[0]?.call, 0);
  assert.equal(a.entries[1]?.call, 4100000);
  assert.equal(a.entries[1]!.call - 4000000, 100000);
  assert.ok(b.entries.every((x) => x.call === 0));
  for (const path of [a, b]) {
    assert.equal(path.cumulative, 1600000);
    assert.equal(path.released - path.totalPosted, path.cumulative);
  }
  const early = ledger([1240, 1225, 1219.5]);
  assert.equal(early.cumulative, -4100000);
  assert.match(marginPractice[0], /−4\.1 million VND/);
  assert.match(marginPractice[1], /lỗ thực hiện 4,1 triệu đồng/);
});

test("all 100 bilingual questions rotate and signs, calls and realized exits grade correctly", () => {
  const { questions, blueprint, seconds } = derivativeMechanicsReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const cases = {
    calls: 0,
    noCall: 0,
    exact: 0,
    positive: 0,
    negative: 0,
    early: 0,
  };
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.prompt !== q.promptVi && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const list of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const check = (label: string, amount: number) =>
      assert.ok(keys.includes(label + ": " + amount.toFixed(2)), q.prompt);
    const call = q.prompt.match(/Two long contracts lose (\d+) points/);
    const fx = q.prompt.match(/balance at (\d+) VND\/USD/);
    const exit = q.prompt.match(/broker closes at (\d+) points/);
    if (call) {
      const [{ before, call: posted }] = ledger([
        1000,
        1000 - Number(call[1]),
      ]).entries;
      cases[posted ? "calls" : "noCall"]++;
      if (before === 9e6) cases.exact++;
      check("Balance before top-up (million VND)", before / 1e6);
      check("Required top-up (million VND)", posted / 1e6);
    }
    if (fx) {
      const spot = Number(fx[1]),
        finalCost = (25000 * 80000 + spot * 40000) / 1e6;
      const advantage = (spot * 120000) / 1e6 - finalCost;
      cases[advantage > 0 ? "positive" : "negative"]++;
      check("Long advantage versus spot (million VND)", advantage);
      check("Total VND paid (million VND)", finalCost);
    }
    if (exit) {
      const price = Number(exit[1]);
      cases.early++;
      check(
        "Realized P&L (million VND)",
        ledger([1000, price]).cumulative / 1e6,
      );
      check(
        "P&L if held to planned exit (million VND)",
        ledger([1000, 1008]).cumulative / 1e6,
      );
    }
  }
  assert.deepEqual(cases, {
    calls: 7,
    noCall: 3,
    exact: 1,
    positive: 5,
    negative: 5,
    early: 10,
  });
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (x) => x);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((sum, q) => sum + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "opening provision creates only the private standalone course and preserves existing work on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback derivatives rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativesAnalysisDraft(tx), false);
            const user = await tx.user.create({
              data: {
                email: "derivatives-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            const before = await tx.course.findUnique({
              where: { id: "financial-software-r" },
              select: { id: true, updatedAt: true },
            });
            assert.equal(
              await provisionDerivativesAnalysisDraft(tx, user.id),
              true,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id },
              include: { modules: { select: { id: true, order: true } } },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.level, "ADVANCED");
            assert.deepEqual(course.modules, [{ id: unit, order: 1 }]);
            const lesson = await tx.session.update({
              where: { id: unit + "-introduction" },
              data: { contentVi: "Giảng viên đã chỉnh." },
            });
            const e = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 19 },
            });
            const c = await tx.sessionCompletion.create({
              data: { courseId: id, userId: user.id, sessionId: lesson.id },
            });
            const x = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: unit + "-review" },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: x.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const a = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: x.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(
              await provisionDerivativesAnalysisDraft(tx, user.id),
              false,
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: x.sessionId } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.course.findUnique({
                where: { id: "financial-software-r" },
                select: { id: true, updatedAt: true },
              }),
              before,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: lesson.id } }),
              lesson,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({ where: { id: q.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: e.id } }),
              e,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: c.id } }),
              c,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({ where: { id: a.id } }),
              a,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
