import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import { macroMeasurementReading } from "../packages/db/prisma/learning-content/macroeconomics/measurement-readings";
import {
  macroDetailedMeasurement,
  macroOverviewDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-measurement-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";

const measurementUnits = ["overview", "measurement"];

const courseId = "macroeconomics-1";
const idFor = (key: string) => `${courseId}-${key}`;
const keys = [
  "overview-potential",
  "overview-aggregate-curves",
  "measurement-gdp",
  "measurement-accounts",
  "measurement-jobs",
  "measurement-prices",
] as const;
const practiceIds = ["overview", "measurement"].map((module) =>
  idFor(`${module}-textbook-chapter-practice-v1`),
);

test("the readings stand alone and retain the relevant figures, labs and sources", () => {
  const expected = [
    ["11-2-building-a-model", "0.83", "0,83"],
    ["macro-demand-shift-crossing", "overview-lab-ad-as", "(120, 110)"],
    ["macro-output.pdf", "90", "120"],
    ["worldbank.org", "635", "580"],
    ["macro-jobs.pdf", "macro-labor-denominators", "5/95"],
    ["measurement-lab-deflator", "4%", "125"],
  ];
  for (const [i, key] of keys.entries()) {
    const reading = macroMeasurementReading(key);
    assert.notEqual(reading.content, reading.contentVi);
    for (const [lang, body] of [
      [0, reading.content],
      [1, reading.contentVi],
    ] as const) {
      const storedLinks = [...body.matchAll(/\]\(([^)]+)\)/g)].map(
        (match) => match[1],
      );
      assert.equal(new Set(storedLinks).size, storedLinks.length);
      assert.ok(body.startsWith("## "));
      assert.doesNotMatch(
        body,
        /^## (Worked example|Ví dụ có lời giải|Try it yourself|Tự luyện tập)/m,
      );
      for (const phrase of expected[i]!) {
        if (key === "overview-potential" && phrase === (lang ? "0.83" : "0,83"))
          continue;
        assert.ok(body.includes(phrase), `${key}: ${phrase}`);
      }
      const module = idFor(key.split("-")[0]!);
      const visible = withAuditedEconomicsReading(
        courseId,
        module,
        idFor(key),
        body,
        lang,
      )!;
      if (key === "overview-aggregate-curves" || key === "measurement-prices")
        assert.doesNotMatch(
          visible,
          /\/further-reading\/macro-(ad-as|prices)\.pdf/,
        );
    }
  }
  const growth = (100 * (970 - 950)) / 950;
  const gap1 = (100 * (950 - 1000)) / 1000;
  const gap2 = (100 * (970 - 1030)) / 1030;
  assert.deepEqual(
    [growth, gap1, gap2, gap1 - gap2].map((v) => v.toFixed(2)),
    ["2.11", "-5.00", "-5.83", "0.83"],
  );
  const equilibria = [150, 170].map((a) => {
    const y = (a - 50) / (0.5 + 0.5);
    return [y, 50 + 0.5 * y];
  });
  assert.deepEqual(equilibria, [
    [100, 100],
    [120, 110],
  ]);
});

test("chapter practice is separate from the readings and each answer can be disclosed independently", () => {
  for (const section of [macroOverviewDepth, macroDetailedMeasurement]) {
    const { review } = lessonRows(section);
    for (const text of [review.content, review.contentVi]) {
      const parts = readingBlocks(text);
      assert.equal(parts.filter(({ kind }) => kind === "answer").length, 8);
      assert.match(text, section === macroOverviewDepth ? /26–31/ : /8–13/);
      assert.doesNotMatch(text, /::reading-answer\s+::end-reading-answer/);
    }
    assert.equal(
      section.reviewLinks.length,
      section === macroOverviewDepth ? 2 : 4,
    );
  }
});

const url = process.env.MACRO_MEASUREMENT_DATABASE_URL;
test(
  "upgrade leaves course order, graded checks, progress and instructor text intact",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back measurement upgrade");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const read = (id: string) =>
              tx.session.findUniqueOrThrow({ where: { id } });
            const sequence = await courseSequence(tx, courseId);
            const snapshotBanks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
                include: { questions: { orderBy: { id: "asc" } } },
              });
            const banks = await snapshotBanks();
            const exam = await tx.session.findFirstOrThrow({
              where: { module: { courseId }, assessmentKind: "MIDTERM" },
              include: {
                learnExercise: true,
                learnBank: { include: { questions: true } },
              },
            });
            const user = await tx.user.create({
              data: {
                email: "macro-measurement@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: user.id, courseId, progressPercentage: 42 },
            });
            const targetIds = [...keys.map(idFor), ...practiceIds];
            const before = new Map<string, Awaited<ReturnType<typeof read>>>();
            for (const id of targetIds) before.set(id, await read(id));
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: idFor("measurement-gdp"),
                readingSeconds: 91,
                selfCheckAnswer: 2,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId: progress.sessionId,
                method: "READING_CHECK",
              },
            });
            const question = exam.learnBank!.questions[0]!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T00:00:00Z"),
                questions: JSON.parse(JSON.stringify([question])),
                answers: { [question.id]: "1" },
              },
            });
            const editedId = idFor("measurement-accounts");
            const edited = await tx.session.update({
              where: { id: editedId },
              data: {
                contentVi:
                  before.get(editedId)!.contentVi +
                  "\n\nGhi chú của giảng viên.",
              },
            });
            const titled = idFor("overview-potential");
            await tx.session.update({
              where: { id: titled },
              data: { title: "Instructor title" },
            });
            const changed = await provisionMacroeconomicsTheoryReadings(
              tx,
              measurementUnits,
              false,
            );
            assert.deepEqual(
              changed.sort(),
              targetIds.filter((id) => id !== editedId).sort(),
            );
            assert.deepEqual(await read(editedId), edited);
            assert.equal((await read(titled)).title, "Instructor title");
            assert.match(
              (await read(titled)).content!,
              /What makes output sustainable/,
            );
            assert.deepEqual(
              await provisionMacroeconomicsTheoryReadings(
                tx,
                measurementUnits,
                false,
              ),
              [],
            );
            await tx.session.update({
              where: { id: editedId },
              data: { contentVi: before.get(editedId)!.contentVi },
            });
            assert.deepEqual(
              await provisionMacroeconomicsTheoryReadings(
                tx,
                measurementUnits,
                false,
              ),
              [editedId],
            );
            for (const [id, row] of before) {
              const { content, contentVi, title, titleVi, ...original } = row;
              const {
                content: en,
                contentVi: vi,
                title: _,
                titleVi: __,
                ...current
              } = await read(id);
              assert.notEqual(en, content, title);
              assert.notEqual(vi, contentVi, titleVi ?? title);
              assert.deepEqual(current, original, id);
            }
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(await snapshotBanks(), banks);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: user.id,
                    sessionId: progress.sessionId,
                  },
                },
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
