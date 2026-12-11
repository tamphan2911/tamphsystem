import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  parseCodingTests,
  passesCodingTests,
} from "../apps/web/sites/learn/lib/completionRules";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  periodDownload,
  periodHarness,
  periodPostgresSetup,
  periodReference,
  periodSamples,
  periodStarter,
  sqlPeriodLab,
} from "../packages/db/prisma/learning-content/sql/period-lab";
import { sqlPeriodReview } from "../packages/db/prisma/learning-content/sql/period-review";
import {
  periodWorkshopSql,
  sqlPeriodUnit,
} from "../packages/db/prisma/learning-content/sql/period-unit";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlPeriodUnit,
} from "./provision-sql";

const locales = ["en", "vi"] as const;
const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const download = (mode: string, lang: string) =>
  readFileSync(
    new URL(`reporting-month-${mode}-${lang}.sql`, publicRoot),
    "utf8",
  ).replaceAll("\r\n", "\n");
const commands = (file: string) =>
  file.split("\n").filter((line) => !line.startsWith("--"));
const mistakes = {
  starter: periodStarter,
  "counts shared end twice": periodReference.replace(
    "< b.end_at",
    "<= b.end_at",
  ),
  "misses exact start": periodReference.replace(
    ">= b.start_at",
    "> b.start_at",
  ),
  "includes pending and void rows": periodReference.replace(
    "p.status = 'posted'",
    "1 = 1",
  ),
  "treats missing timestamp as at start": periodReference
    .replaceAll("p.posted_at >=", "COALESCE(p.posted_at, b.start_at) >=")
    .replace("p.posted_at <", "COALESCE(p.posted_at, b.start_at) <"),
  "removes unknown amounts": periodReference.replace(
    "AND p.posted_at >=",
    "AND p.amount_vnd IS NOT NULL\n  AND p.posted_at >=",
  ),
  "removes known zero amounts": periodReference.replace(
    "AND p.posted_at >=",
    "AND (p.amount_vnd IS NULL OR p.amount_vnd > 0)\n  AND p.posted_at >=",
  ),
  "assumes visible month": periodReference
    .replace("b.start_at", "'2024-01-31T17:00:00.000000Z'")
    .replace("b.end_at", "'2024-02-29T17:00:00.000000Z'"),
  "ends at the last whole second": periodReference.replace(
    "p.posted_at < b.end_at",
    "p.posted_at <= strftime('%Y-%m-%dT%H:%M:%S', b.end_at, '-1 second') || '.000000Z'",
  ),
  "orders by ID only": periodReference.replace(
    "p.posted_at, p.payment_id",
    "p.payment_id",
  ),
  "orders equal times incorrectly": periodReference.replace(
    "p.posted_at, p.payment_id;",
    "p.posted_at, p.payment_id DESC;",
  ),
};

test("SQLite matches five months and rejects common reporting errors", () => {
  const tests = parseCodingTests(sqlPeriodLab.completionTests);
  const run = (query: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "program = compile(sys.argv[1], '<sql-period-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "for case in json.load(sys.stdin):\n sys.stdin = io.StringIO(case); asyncio.run(eval(program, {})); print('===RESULT===')",
        periodHarness(query),
      ],
      {
        input: JSON.stringify(tests.map(({ input }) => input)),
        encoding: "utf8",
        timeout: 15_000,
      },
    );
    assert.equal(result.status, 0, String(result.error ?? result.stderr));
    return result.stdout
      .replaceAll("\r\n", "\n")
      .split("===RESULT===\n")
      .slice(0, -1);
  };
  assert.equal(tests.length, 5);
  assert.ok(passesCodingTests(tests, run(periodReference)));
  for (const [reason, query] of Object.entries(mistakes)) {
    assert.notEqual(query, periodReference, reason);
    assert.equal(passesCodingTests(tests, run(query)), false, reason);
  }
});

test("localized scripts match, solutions are separate, and the review has ten distinct bilingual forms", () => {
  for (const [index, lang] of locales.entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlPeriodLab[field]);
    const visible = blocks.find(({ kind }) => kind === "text")!.content;
    const solution = blocks.find(({ kind }) => kind === "answer")!.content;
    assert.ok(visible.includes(`reporting-month-starter-${lang}.sql`));
    assert.ok(!visible.includes("reporting-month-solution"));
    assert.ok(solution.includes(`reporting-month-solution-${lang}.sql`));
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    const workshop = sqlPeriodUnit.lessons.find(
      ({ key }) => key === "verify-timezone-boundaries",
    )!;
    assert.ok(workshop[field].includes(periodWorkshopSql));
    assert.equal(
      readingBlocks(workshop[field]).filter(({ kind }) => kind === "answer")
        .length,
      1,
    );
    assert.equal(
      readingBlocks(sqlPeriodUnit.lessons.at(-1)![field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      4,
    );
    for (const mode of ["starter", "solution"] as const)
      assert.equal(
        download(mode, lang),
        periodDownload(mode, index === 0 ? 0 : 1),
      );
  }
  for (const mode of ["starter", "solution"])
    assert.deepEqual(
      commands(download(mode, "en")),
      commands(download(mode, "vi")),
    );

  const { blueprint, questions } = sqlPeriodReview();
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    for (const row of form) {
      assert.ok(!seen.has(row.id));
      assert.ok(row.vi?.prompt && row.vi.prompt !== row.prompt);
      assert.notEqual(row.kind, "SHORT_ANSWER");
      seen.add(row.id);
    }
  }
});

const url = process.env.SQL_COURSE_DATABASE_URL;
async function withFixture(check: (db: PrismaClient) => Promise<void>) {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  try {
    await check(db);
  } finally {
    await db.$disconnect();
  }
}

test(
  "PostgreSQL reproduces exact UTC bounds, reports, and the workshop independently of session timezone",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback period practice fixture");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const result = async (sql: string) =>
              (await tx.$queryRawUnsafe<Record<string, unknown>[]>(sql)).map(
                (row) =>
                  Object.values(row)
                    .map((v) => v ?? "?")
                    .join(","),
              );
            const drop = async () => {
              await tx.$executeRaw`DROP TABLE pg_temp.month_payments`;
              await tx.$executeRaw`DROP TABLE pg_temp.period_bounds`;
            };
            const boundaryQuery = `SELECT to_char(start_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS start,
        to_char(end_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS end FROM period_bounds`;
            const workshop = periodWorkshopSql
              .replace(
                "start_at AT TIME ZONE 'UTC' AS start_utc",
                "to_char(start_at AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI') AS start_utc",
              )
              .replace(
                "end_at AT TIME ZONE 'UTC' AS end_utc",
                "to_char(end_at AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI') AS end_utc",
              );
            for (const zoneCommand of [
              "SET LOCAL TIME ZONE 'UTC'",
              "SET LOCAL TIME ZONE 'Asia/Tokyo'",
            ]) {
              await tx.$executeRawUnsafe(zoneCommand);
              for (const sample of periodSamples) {
                for (const sql of periodPostgresSetup(sample))
                  await tx.$executeRawUnsafe(sql);
                assert.deepEqual(await result(boundaryQuery), [
                  sample.bounds.join(","),
                ]);
                assert.deepEqual(
                  await result(periodReference),
                  sample.expected,
                );
                await drop();
              }
              assert.deepEqual(await result(workshop), [
                "America/New_York,2024-03-01,2024-03-01 05:00,2024-04-01 04:00,743",
                "Asia/Ho_Chi_Minh,2024-03-01,2024-02-29 17:00,2024-03-31 17:00,744",
                "America/New_York,2024-11-01,2024-11-01 04:00,2024-12-01 05:00,721",
              ]);
            }
            for (const lang of locales) {
              const statements = commands(download("solution", lang))
                .join("\n")
                .split(";")
                .map((s) => s.trim())
                .filter((s) => s && s !== "BEGIN" && s !== "ROLLBACK");
              for (const sql of statements.slice(0, -1))
                await tx.$executeRawUnsafe(sql);
              assert.deepEqual(
                await result(statements.at(-1)!),
                periodSamples[0]!.expected,
              );
              await drop();
            }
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
  "the fifth unit appends only to the complete unpublished draft and keeps earlier work",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback SQL period draft fixture");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-period-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await provisionSqlImportUnit(tx), true);
            assert.equal(await provisionSqlJoinUnit(tx), true);
            assert.equal(await provisionSqlPeriodUnit(tx), false);
            assert.equal(await provisionSqlAggregateUnit(tx), true);
            const edit = await tx.session.update({
              where: { id: "sql-aggregation-and-quality-introduction" },
              data: { contentVi: "Giảng viên đã chỉnh sửa bài này." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: "sql",
                userId: author.id,
                progressPercentage: 16,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId: "sql", userId: author.id, sessionId: edit.id },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlPeriodUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlPeriodUnit(tx), true);
            assert.equal(await provisionSqlPeriodUnit(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edit.id } }),
              edit,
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
            const course = await tx.course.findUniqueOrThrow({
              where: { id: "sql" },
              include: {
                enrollmentCodes: true,
                modules: {
                  orderBy: { order: "asc" },
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.enrollmentCodes.length, 0);
            assert.deepEqual(
              course.modules.map(({ id }) => id),
              [
                "sql-query-foundations",
                "sql-types-and-import",
                "sql-keys-and-joins",
                "sql-aggregation-and-quality",
                sqlPeriodUnit.id,
              ],
            );
            assert.deepEqual(
              course.modules[4]!.sessions.map(({ id }) => id),
              [
                ...sqlPeriodUnit.lessons.map(
                  ({ key }) => `${sqlPeriodUnit.id}-${key}`,
                ),
                `${sqlPeriodUnit.id}-review`,
              ],
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    });
  },
);
