import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { courseAssessmentFinishes } from "../apps/web/sites/learn/lib/courseEnrollmentTime";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  publicQuestions,
  scoreAttempt,
  type Answers,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { recordSessionCompletion } from "../apps/web/sites/learn/lib/progress";
import {
  projectRubricFor,
  projectSlotsFor,
  requiresProjectInstructor,
} from "../apps/web/sites/learn/lib/projectRules";
import {
  gradeProject,
  submitProject,
} from "../apps/web/sites/learn/lib/projectStore";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  sqlExam,
  sqlExamScope,
  sqlMidtermScope,
} from "../packages/db/prisma/learning-content/sql/exams";
import {
  checkLedgerCoverage,
  closeInserts,
  closeRead,
  inputSchemas,
  projectBatch,
  reconciliationDownload,
  reconcileSql,
  sharedBounds,
  timeExceptions,
} from "../packages/db/prisma/learning-content/sql/reconciliation-data";
import { sqlReconciliationReview } from "../packages/db/prisma/learning-content/sql/reconciliation-review";
import {
  sqlCapstone,
  sqlCapstoneId,
  sqlReconciliationUnit,
} from "../packages/db/prisma/learning-content/sql/reconciliation-unit";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlPeriodUnit,
  provisionSqlReconciliationUnit,
  provisionSqlViewUnit,
  provisionSqlWindowUnit,
  releaseSqlCourse,
} from "./provision-sql";

const root = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const file = (name: string) =>
  readFileSync(new URL(name, root), "utf8").replaceAll("\r\n", "\n");
const statements = (sql: string) =>
  sql
    .split("\n")
    .filter((line) => !line.startsWith("--"))
    .join("\n")
    .split(";")
    .map((line) => line.trim())
    .filter((line) => line && line !== "BEGIN" && line !== "ROLLBACK");
const dbUrl = process.env.SQL_COURSE_DATABASE_URL;
const fixtures = [
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlAggregateUnit,
  provisionSqlPeriodUnit,
  provisionSqlWindowUnit,
  provisionSqlViewUnit,
  provisionSqlReconciliationUnit,
];

test("the localized calibration and graded starters stay separate, and all three assessment banks rotate", () => {
  const calibration = sqlReconciliationUnit.lessons.find(
    ({ key }) => key === "calibrate-the-reconciliation",
  )!;
  for (const [i, lang] of ["en", "vi"].entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const answer = readingBlocks(calibration[field]).find(
      ({ kind }) => kind === "answer",
    )!;
    assert.match(
      answer.content,
      new RegExp(`close-calibration-solution-${lang}\\.sql`),
    );
    assert.match(
      calibration[field],
      new RegExp(`close-calibration-starter-${lang}\\.sql`),
    );
    assert.match(
      sqlCapstone[field],
      new RegExp(`close-project-starter-${lang}\\.sql`),
    );
    assert.doesNotMatch(sqlCapstone[field], /-solution-[a-z]+\.sql/);
    for (const kind of [
      "calibration-starter",
      "calibration-solution",
      "project-starter",
    ] as const) {
      const name = `close-${kind}-${lang}.sql`;
      assert.ok(isLessonPracticeFile(`/course-materials/practice/sql/${name}`));
      assert.equal(file(name), reconciliationDownload(kind, i === 0 ? 0 : 1));
      if (kind === "project-starter")
        assert.doesNotMatch(file(name), /FULL OUTER JOIN/);
    }
  }
  assert.equal(requiresProjectInstructor(sqlCapstoneId), true);
  assert.deepEqual(
    projectSlotsFor(sqlCapstoneId).map(({ extension }) => extension),
    ["pdf", "pdf"],
  );
  assert.equal(projectRubricFor(sqlCapstoneId).length, 5);
  const midterm = sqlExam("MIDTERM");
  const final = sqlExam("FINAL");
  assert.deepEqual(
    [...new Set(midterm.blueprint.map(({ poolKey }) => poolKey))],
    sqlMidtermScope,
  );
  assert.deepEqual(
    [...new Set(final.blueprint.map(({ poolKey }) => poolKey))],
    sqlExamScope,
  );
  const ids = new Set<string>();
  for (const [bank, size] of [
    [sqlReconciliationReview(), 10],
    [midterm, 15],
    [final, 24],
  ] as const) {
    for (let i = 0; i < 10; i++) {
      const drawn = drawQuestions(
        bank.blueprint,
        bank.questions,
        ids,
        (items) => items,
      );
      assert.equal(drawn.length, size);
      const complete: Answers = {};
      for (const q of drawn) {
        assert.ok(!ids.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
        ids.add(q.id);
        assert.ok(
          ["MATCHING", "MULTIPLE_CHOICE", "SINGLE_CHOICE"].includes(q.kind),
        );
        complete[q.id] =
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((id, index) => [String(index), id]),
              )
            : q.kind === "MULTIPLE_CHOICE"
              ? q.definition.correct!.map(String)
              : String(q.definition.correct![0]);
      }
      assert.equal(scoreAttempt(drawn, complete), 10);
      assert.equal(scoreAttempt(drawn, {}), 0);
      assert.ok(
        publicQuestions(drawn).every(
          (q) =>
            !Object.hasOwn(q, "definition") && !Object.hasOwn(q, "matchIds"),
        ),
      );
    }
  }
});

async function localFixture(check: (db: PrismaClient) => Promise<void>) {
  assert.equal(new URL(dbUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: dbUrl });
  try {
    await check(db);
  } finally {
    await db.$disconnect();
  }
}

test(
  "PostgreSQL verifies calibration and the unseen capstone, reconciles populations and restores a savepoint",
  { skip: !dbUrl },
  async () => {
    await localFixture(async (db) => {
      const rollback = new Error("rollback SQL reconciliation fixtures");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const raw = async (sql: string) =>
              await tx.$queryRawUnsafe<Record<string, unknown>[]>(sql);
            const read = async (sql: string) =>
              (await raw(sql)).map((row) =>
                Object.values(row)
                  .map((v) =>
                    v instanceof Date
                      ? v.toISOString().slice(0, 10)
                      : (v ?? "?"),
                  )
                  .join(","),
              );
            const drop = async () => {
              for (const query of [
                "DROP VIEW close_report, close_period",
                "DROP TABLE close_ledger, close_bank, close_branches",
              ])
                await tx.$executeRawUnsafe(query);
            };
            for (const locale of ["en", "vi"]) {
              const result: string[][] = [];
              for (const sql of statements(
                file(`close-calibration-solution-${locale}.sql`),
              )) {
                if (sql.startsWith("SELECT")) result.push(await read(sql));
                else await tx.$executeRawUnsafe(sql);
              }
              assert.deepEqual(result.slice(1), [
                [
                  "N,01,2024-02-01,1,1,0,1,0,matched,0",
                  "N,01,2024-02-02,1,0,?,?,?,ledger_only,?",
                  "N,01,2024-02-03,?,?,?,1,12000,bank_only,?",
                  "S,01,2024-02-01,1,1,50000,1,51000,mismatch,1000",
                ],
                ["5,3,1,1"],
                ["4,S,01"],
              ]);
              await drop();
            }
            for (const sql of [
              ...inputSchemas,
              ...closeInserts(projectBatch),
              sharedBounds,
              reconcileSql,
            ])
              await tx.$executeRawUnsafe(sql);
            const baseline = await read(closeRead);
            assert.deepEqual(baseline, [
              "C,05,2024-02-14,2,2,100000,1,100000,mismatch,0",
              "C,05,2024-02-21,?,?,?,1,30000,bank_only,?",
              "N,01,2024-02-01,2,2,100000,2,100000,matched,0",
              "N,03,2024-02-12,2,1,130000,2,160000,incomplete_amounts,?",
              "S,01,2024-02-01,2,2,110000,2,114000,mismatch,4000",
              "S,01,2024-02-29,1,1,0,1,0,matched,0",
              "S,02,2024-02-25,1,0,?,1,25000,incomplete_amounts,?",
              "S,02,2024-02-26,1,1,22000,?,?,ledger_only,?",
              "S,02,2024-02-28,?,?,?,1,18000,bank_only,?",
            ]);
            assert.deepEqual(await read(checkLedgerCoverage), ["14,11,2,1"]);
            assert.deepEqual(await read(timeExceptions), ["140,N,03"]);
            assert.deepEqual(
              await read(
                "SELECT SUM(ledger_rows) AS ledger_entries, COUNT(bank_rows) AS bank_keys, COUNT(*) AS report_keys FROM close_report",
              ),
              ["11,8,9"],
            );
            await tx.$executeRaw`SET LOCAL TIME ZONE 'America/New_York'`;
            assert.deepEqual(await read(closeRead), baseline);
            await tx.$executeRaw`SAVEPOINT changed`;
            assert.equal(
              await tx.$executeRaw`UPDATE close_ledger SET amount_vnd = 55000 WHERE entry_id = 104`,
              1,
            );
            const changed = await read(closeRead);
            assert.deepEqual(
              changed.filter((row, i) => row !== baseline[i]),
              ["N,01,2024-02-01,2,2,105000,2,100000,mismatch,-5000"],
            );
            await tx.$executeRaw`ROLLBACK TO SAVEPOINT changed`;
            assert.deepEqual(await read(closeRead), baseline);
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    });
  },
);

test(
  "release validates the full sequence, preserves draft edits, and provides enrollment, timed completion and instructor grading",
  { skip: !dbUrl },
  async () => {
    await localFixture(async (db) => {
      const rollback = new Error("rollback SQL release");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-release-author@example.test",
                passwordHash: "test-only",
                canManageLearn: true,
              },
            });
            const learner = await tx.user.create({
              data: {
                email: "sql-release-student@example.test",
                passwordHash: "test-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await releaseSqlCourse(tx), false);
            for (const add of fixtures) assert.equal(await add(tx), true);
            const original = await courseSequence(tx, "sql");
            assert.equal(original.length, 8);
            const edited = await tx.session.update({
              where: { id: original[0]!.sessions[0]!.id },
              data: { contentVi: "Giữ phần do giảng viên viết." },
            });
            await tx.$executeRaw`SAVEPOINT missing_required`;
            await tx.session.delete({
              where: { id: original[0]!.sessions[1]!.id },
            });
            await assert.rejects(
              releaseSqlCourse(tx),
              /missing or has reordered required sessions/,
            );
            await tx.$executeRaw`ROLLBACK TO SAVEPOINT missing_required`;
            assert.equal(await releaseSqlCourse(tx), true);
            assert.equal(await releaseSqlCourse(tx), false);
            await validateCourseAssessments(tx, "sql");
            const after = await courseSequence(tx, "sql");
            assert.deepEqual(
              after.map(({ sessions }) =>
                sessions.filter(
                  ({ id }) =>
                    !["sql-midterm", "sql-final", sqlCapstoneId].includes(id),
                ),
              ),
              original.map(({ sessions }) => sessions),
            );
            const placement = assessmentPlacement(after)!;
            assert.deepEqual(placement.midtermScope, sqlMidtermScope);
            assert.deepEqual(
              after
                .at(-1)!
                .sessions.slice(-2)
                .map(({ id }) => id),
              ["sql-final", sqlCapstoneId],
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id: "sql" },
              include: { enrollmentCodes: true },
            });
            assert.equal(course.isPublished, true);
            assert.equal(course.enrollmentCodes.length, 1);
            const { code } = course.enrollmentCodes[0]!;
            await redeemEnrollmentCode(tx, learner.id, "sql", code);
            await redeemEnrollmentCode(tx, learner.id, "sql", code);
            assert.equal(
              (
                await tx.learnEnrollmentCode.findUniqueOrThrow({
                  where: { code },
                })
              ).usedCount,
              1,
            );
            const enrollment = () =>
              tx.enrollment.findUniqueOrThrow({
                where: {
                  userId_courseId: { userId: learner.id, courseId: "sql" },
                },
              });
            const date = new Date("2024-03-15T10:00:00Z");
            const capstone = await submitProject(
              tx,
              sqlCapstoneId,
              learner.id,
              [
                {
                  kind: "PROPOSAL",
                  filename: "decision.pdf",
                  data: Buffer.from("%PDF-1.7\n%%EOF"),
                },
                {
                  kind: "LITERATURE_REVIEW",
                  filename: "appendix.pdf",
                  data: Buffer.from("%PDF-1.7\n%%EOF"),
                },
              ],
            );
            assert.equal(
              await tx.learnGradingJob.count({
                where: { projectId: capstone.id },
              }),
              0,
            );
            for (const lesson of after.flatMap(({ sessions }) => sessions)) {
              if (
                lesson.id === sqlCapstoneId ||
                lesson.type === "LESSON_EXPLORATION"
              )
                continue;
              if (lesson.assessmentKind) {
                const exercise = await tx.learnExercise.findUniqueOrThrow({
                  where: { sessionId: lesson.id },
                });
                const bank = await tx.learnTestBank.findUniqueOrThrow({
                  where: { sessionId: lesson.id },
                  include: { questions: true },
                });
                const questions = drawQuestions(
                  exercise.blueprint as Rule[],
                  bank.questions as unknown as BankQuestion[],
                  new Set(),
                  (values) => values,
                );
                await tx.learnExerciseAttempt.create({
                  data: {
                    exerciseId: exercise.id,
                    userId: learner.id,
                    questions,
                    deadlineAt: date,
                    submittedAt: date,
                    score: 10,
                  },
                });
              }
              await recordSessionCompletion(
                tx,
                learner.id,
                "sql",
                lesson.id,
                lesson.assessmentKind ? "TIMED_EXERCISE" : "LEGACY",
                date,
              );
            }
            assert.equal(
              (await courseAssessmentFinishes(tx, learner.id, ["sql"]))
                .get("sql")
                ?.toISOString(),
              date.toISOString(),
            );
            assert.ok((await enrollment()).progressPercentage < 100);
            await gradeProject(
              tx,
              capstone.id,
              author.id,
              {
                question: 2,
                literature: 2,
                methods: 2,
                search: 2,
                references: 2,
              },
              "Verified the test submission.",
            );
            assert.equal((await enrollment()).progressPercentage, 100);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            const saved = await enrollment();
            assert.equal(await releaseSqlCourse(tx), false);
            assert.deepEqual(await enrollment(), saved);
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    });
  },
);
