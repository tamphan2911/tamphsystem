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
  openingEvidence,
  openingQuestions,
  type OpeningPool,
} from "../packages/db/prisma/learning-content/macroeconomics/opening-bank";
import {
  openingWorkshop,
  openingWorkshops,
  type OpeningWorkshopKey,
} from "../packages/db/prisma/learning-content/macroeconomics/opening-workshops";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import { provisionMacroeconomicsReasoningBank } from "./provision-macroeconomics-reasoning-bank";
import { provisionMacroClinicSolutions } from "./provision-macroeconomics-clinic-solutions";

const courseId = "macroeconomics-1";
const id = (suffix: string) => `${courseId}-${suffix}`;
const units = ["overview", "measurement"];
const keys = Object.keys(openingWorkshops) as OpeningWorkshopKey[];
const added = (row: { id: string }) =>
  row.id.includes("-opening-reasoning-v1-");

test("opening activities disclose each answer after an independent task", () => {
  for (const key of keys) {
    const reading = openingWorkshop(key);
    for (const [lang, body] of [
      [0, reading.content],
      [1, reading.contentVi],
    ] as const) {
      const module = id(key.split("-")[0]!);
      const visible = withAuditedEconomicsReading(
        courseId,
        module,
        id(key),
        body,
        lang,
      )!;
      const parts = readingBlocks(visible);
      assert.deepEqual(
        parts.map(({ kind }) => kind),
        ["text", "answer", "text", "answer"],
      );
      assert.match(parts[0]!.content, lang ? /Nhiệm vụ 1/ : /Task 1/);
      assert.match(parts[2]!.content, lang ? /Nhiệm vụ 2/ : /Task 2/);
      const expected =
        key === "overview-diagnose-quarter"
          ? "macro-ad-as.pdf"
          : key === "measurement-basket-audit"
            ? "macro-prices.pdf"
            : "";
      if (expected) {
        assert.ok(parts[0]!.content.includes(expected));
        assert.equal(visible.split(expected).length, 2);
      } else assert.doesNotMatch(visible, /further-reading\//);
    }
  }
  const basket = (qty: number[], price: number[]) =>
    qty.reduce((s, q, i) => s + q * price[i]!, 0);
  for (const [q, base, current] of [
    [[10, 5], 250, 280],
    [[4, 8], 160, 184],
  ] as const) {
    assert.equal(basket([...q], [20, 10]), base);
    assert.equal(basket([...q], [22, 12]), current);
  }
  const gap = (actual: number, potential: number) =>
    ((100 * (actual - potential)) / potential).toFixed(2);
  assert.deepEqual(
    [1000, 975, 970, 1010].map((p) => gap(980, p)),
    ["-2.00", "0.51", "1.03", "-2.97"],
  );
  assert.deepEqual(
    [450 + 130 + 150 + 90 - 110, 450 + 175 + 150 + 90 - 150],
    [710, 715],
  );
  assert.deepEqual(
    [100 * 20 + 50 * 40, 110 * 22 + 55 * 44, 110 * 20 + 55 * 40],
    [4000, 4840, 4400],
  );
});

test("each timed scope samples all eight observation types in both languages", () => {
  for (const pool of Object.keys(openingEvidence) as OpeningPool[]) {
    const used = new Set<string>();
    for (const scope of ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const) {
      const covered = new Set<string>();
      for (const q of openingQuestions(scope, pool, scope)) {
        const signature = q.definition.pairs!.map(({ left }) => left).join("|");
        assert.ok(!used.has(signature));
        used.add(signature);
        q.definition.pairs!.forEach(({ left }) => covered.add(left));
        const [frozen] = drawQuestions(
          [
            {
              kind: "MATCHING",
              difficulty: q.difficulty,
              poolKey: pool,
              points: 2,
              count: 1,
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
      assert.equal(covered.size, 8);
    }
  }
});

const url = process.env.MACRO_OPENING_DATABASE_URL;
test(
  "the populated course keeps workshop progress and all exam rules while accepting the new items",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back opening audit");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sequence = await courseSequence(tx, courseId);
            const workshopIds = keys.map(id);
            const read = (id: string) =>
              tx.session.findUniqueOrThrow({ where: { id } });
            const checks = () =>
              tx.session.findMany({
                where: { id: { in: workshopIds } },
                orderBy: { id: "asc" },
                select: { id: true, completionCheck: true },
              });
            const initialChecks = await checks();
            const bankIds = [
              ...units.map((unit) => id(`${unit}-section-review-v1`)),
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
            const initial = await banks();
            const midterm = initial.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            )!;
            const rules = midterm.learnExercise!.blueprint;
            assert.ok(validRules(rules));
            const form = drawQuestions(
              rules,
              midterm.learnBank!.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const user = await tx.user.create({
              data: {
                email: "macro-opening@example.test",
                passwordHash: "not-a-login",
              },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: midterm.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify(form)),
                answers: { [form[0]!.id]: "1" },
              },
            });
            const progressKey = {
              userId: user.id,
              sessionId: id("measurement-basket-audit"),
            };
            const progress = await tx.learnSessionProgress.create({
              data: { ...progressKey, selfCheckAnswer: 0, readingSeconds: 100 },
            });
            const completed = await tx.sessionCompletion.create({
              data: { ...progressKey, courseId, method: "READING_CHECK" },
            });
            const editedId = id("overview-potential-revision");
            const custom = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi:
                  (await read(editedId)).contentVi +
                  "\n\nGhi chú riêng của giảng viên.",
              },
            });
            const changed = await provisionMacroeconomicsTheoryReadings(
              tx,
              units,
            );
            assert.deepEqual(
              changed.sort(),
              workshopIds.filter((w) => w !== editedId).sort(),
            );
            assert.deepEqual(await read(editedId), custom);
            assert.deepEqual(
              await provisionMacroeconomicsTheoryReadings(tx, units),
              [],
            );
            const guided = await tx.session.findMany({
              where: {
                module: { courseId },
                id: { contains: "guided-calculation-" },
              },
              orderBy: { id: "asc" },
              select: {
                id: true,
                content: true,
                contentVi: true,
                completionCheck: true,
              },
            });
            const capstone = id("open-regional-policy-synthesis-v1");
            assert.equal(guided.length, 16);
            assert.deepEqual(
              (await provisionMacroClinicSolutions(tx)).sort(),
              [...guided.map(({ id }) => id), capstone].sort(),
            );
            assert.deepEqual(await provisionMacroClinicSolutions(tx), []);
            for (const prior of guided) {
              const current = await read(prior.id);
              assert.deepEqual(current.completionCheck, prior.completionCheck);
              for (const field of ["content", "contentVi"] as const) {
                assert.ok(current[field]!.startsWith(prior[field]!));
                const answers = readingBlocks(current[field]).filter(
                  ({ kind }) => kind === "answer",
                );
                assert.equal(answers.length, 1);
                assert.equal(answers[0]!.content.match(/^### /gm)?.length, 3);
              }
            }
            const capstoneBody = await read(capstone);
            assert.equal(
              readingBlocks(capstoneBody.content).filter(
                ({ kind }) => kind === "answer",
              ).length,
              1,
            );
            assert.equal(
              readingBlocks(capstoneBody.contentVi).filter(
                ({ kind }) => kind === "answer",
              ).length,
              1,
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              90,
            );
            assert.equal(
              await provisionMacroeconomicsReasoningBank(tx, units),
              0,
            );
            for (const [i, bank] of (await banks()).entries()) {
              const prior = initial[i]!;
              const all = bank.learnBank!.questions;
              const newItems = all.filter(added);
              assert.deepEqual(bank.learnExercise, prior.learnExercise);
              assert.deepEqual(
                all.filter((q) => !added(q)),
                prior.learnBank!.questions,
              );
              assert.equal(
                newItems.length,
                bank.assessmentKind === "SECTION_REVIEW" ? 15 : 30,
              );
              const rules = bank.learnExercise!.blueprint;
              assert.ok(validRules(rules));
              const used = new Set<string>();
              const newSeen = new Set<string>();
              const pool = [
                ...newItems,
                ...all.filter((q) => !added(q)),
              ] as BankQuestion[];
              for (let i = 0; i < 10; i++)
                for (const q of drawQuestions(
                  rules,
                  pool,
                  used,
                  (rows) => rows,
                )) {
                  assert.ok(!used.has(q.id));
                  used.add(q.id);
                  if (added(q)) newSeen.add(q.id);
                }
              assert.ok(newSeen.size >= 10);
            }
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(await checks(), initialChecks);
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: progressKey },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completed.id },
              }),
              completed,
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
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
