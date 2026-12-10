import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import { auditedMacroBody } from "../packages/db/prisma/learning-content/macroeconomics/resource-plan";
import {
  macroWorkshopCaseHeading,
  macroWorkshopFoundations,
  withMacroWorkshopFoundation,
} from "../packages/db/prisma/learning-content/macroeconomics/workshop-foundations";
import { provisionMacroeconomicsFoundations } from "./provision-macroeconomics-foundations";

const courseId = "macroeconomics-1";
const idFor = (topic: string) => `${courseId}-${topic}`;
const targets = Object.keys(macroWorkshopFoundations).map(idFor).sort();
const sourceMap = [
  ["overview", "diagnose-quarter", "aggregate-curves", "macro-ad-as.pdf"],
  ["measurement", "basket-audit", "prices", "macro-prices.pdf"],
  ["expenditure", "inventory-forecast", "inventories", "macro-expenditure.pdf"],
  ["fiscal", "budget-brief", "stabilizers", "macro-fiscal.pdf"],
  ["money", "bank-ledger", "banks", "macro-banks.pdf"],
  ["islm", "policy-coordination", "joint", "lec03.pdf#page=11"],
  ["inflation", "guided-calculation-a", "expectations", "macro-phillips.pdf"],
  ["open", "contract-exposure", "exchange-rates", "macro-rates.pdf"],
] as const;

test("moved readings appear once before the first case and leave other links intact", () => {
  for (const lang of [0, 1] as const) {
    const caseHeading = lang ? "## Dữ kiện giả định" : "## Illustrative case";
    const original = `Foundation\n\n${caseHeading}\n\nInputs\n\n[Instructor notes](https://example.org/notes)`;
    for (const [section, first, later, expected] of sourceMap) {
      const stored = auditedMacroBody(original, section, later, lang);
      assert(stored.includes(expected));
      assert.equal(
        auditedMacroBody(stored, section, later, lang, "learner"),
        original,
      );
      const visible = auditedMacroBody(
        original,
        section,
        first,
        lang,
        "learner",
      );
      assert(visible.includes(expected));
      assert(visible.indexOf(expected) < visible.indexOf(caseHeading));
      assert(visible.endsWith("[Instructor notes](https://example.org/notes)"));
      assert.equal(
        auditedMacroBody(visible, section, first, lang, "learner"),
        visible,
      );
    }
  }
});

const url = process.env.LEARN_MACRO_I_FOUNDATIONS_DATABASE_URL;
test(
  "the populated learner sequence preserves assessments, saved work and instructor text",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const snapshot = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await snapshot();
            const locate = (key: string) =>
              before.find((s) => s.id === idFor(key))!;
            const edited = locate("money-bank-ledger");
            const completed = locate("measurement-accounts");
            const exam = before.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            );
            const rules = exam?.learnExercise?.blueprint;
            assert(
              edited.contentVi &&
                completed &&
                exam?.learnExercise &&
                exam.learnBank &&
                validRules(rules),
            );
            const draw = drawQuestions(
              rules,
              exam.learnBank.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const question = draw.find((q) => q.kind === "SINGLE_CHOICE");
            assert(question);
            const user = await tx.user.create({
              data: {
                email: "macro-i-foundations@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: user.id, courseId, progressPercentage: 30 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId: completed.id,
                method: "READING_TIME",
              },
            });
            const activity = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: edited.id,
                readingSeconds: 80,
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.learnExercise.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [question.id]: "1" },
              },
            });
            const setTranslation = (contentVi: string) =>
              tx.session.update({
                where: { id: edited.id },
                data: { contentVi },
              });
            const custom =
              edited.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await setTranslation(custom);
            assert.equal(
              await provisionMacroeconomicsFoundations(tx),
              targets.length - 1,
            );
            assert.equal(await provisionMacroeconomicsFoundations(tx), 0);
            const kept = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(kept.content, edited.content);
            assert.equal(kept.contentVi, custom);
            await setTranslation(edited.contentVi);
            assert.equal(await provisionMacroeconomicsFoundations(tx), 1);
            assert.equal(await provisionMacroeconomicsFoundations(tx), 0);

            const after = await snapshot();
            assert.equal(after.length, before.length);
            assert.equal(
              after.filter(
                ({ learnExercise, learnBank }) => learnExercise && learnBank,
              ).length,
              26,
            );
            const seen = [
              new Map<string, string[]>(),
              new Map<string, string[]>(),
            ] as const;
            const changed = [];
            for (const [i, original] of before.entries()) {
              const { content: en, contentVi: vi, ...unchanged } = original;
              const { content, contentVi, ...rest } = after[i]!;
              assert.deepEqual(rest, unchanged, original.id);
              if (en !== content || vi !== contentVi) {
                changed.push(original.id);
                assert(en && vi && content && contentVi);
                const theory =
                  macroWorkshopFoundations[
                    original.id.slice(
                      courseId.length + 1,
                    ) as keyof typeof macroWorkshopFoundations
                  ];
                for (const [lang, oldBody, newBody] of [
                  [0, en, content],
                  [1, vi, contentVi],
                ] as const) {
                  const prior = macroWorkshopCaseHeading[lang].exec(oldBody);
                  assert(
                    prior && newBody.endsWith(oldBody.slice(prior.index)),
                    original.id,
                  );
                  assert.equal(
                    newBody,
                    withMacroWorkshopFoundation(theory, oldBody, lang),
                  );
                }
              }
              for (const [lang, body] of [
                [0, content],
                [1, contentVi],
              ] as const) {
                if (!body) continue;
                const visible = withAuditedEconomicsReading(
                  courseId,
                  original.moduleId,
                  original.id,
                  body,
                  lang,
                )!;
                const links = [
                  ...visible.matchAll(
                    /\/further-reading\/(macro-[\w-]+\.pdf)|lec03\.pdf#page=11/g,
                  ),
                ];
                if (
                  original.assessmentKind ||
                  original.type === "LESSON_INTRODUCTION"
                )
                  assert.equal(links.length, 0, original.id);
                for (const link of links) {
                  const key = link[1] ?? link[0];
                  seen[lang].set(key, [
                    ...(seen[lang].get(key) ?? []),
                    original.id,
                  ]);
                  if (sourceMap.some((row) => row[3] === key)) {
                    const example =
                      macroWorkshopCaseHeading[lang].exec(visible);
                    assert(example && example.index > link.index!, original.id);
                  }
                }
              }
            }
            assert.deepEqual(changed.sort(), targets);
            for (const map of seen) {
              assert.equal(map.size, 14);
              for (const ids of map.values())
                assert.equal(ids.length, 1, ids.join(", "));
              for (const [section, first, later, file] of sourceMap) {
                const id = idFor(section + "-" + first);
                assert.deepEqual(map.get(file), [id]);
                assert(
                  locate(section + "-" + first).order <
                    locate(section + "-" + later).order,
                );
              }
            }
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
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: user.id, sessionId: edited.id },
                },
              }),
              activity,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
