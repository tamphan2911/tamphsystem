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
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  planBroad,
  planDifference,
  planDownload,
  planEquivalent,
  planIndex,
  planLoad,
  planSelective,
  sqlPlanWorkshop,
} from "../packages/db/prisma/learning-content/sql/plan-workshop";
import {
  readSettlementView,
  reportSchema,
  settlementInserts,
  sqlViewLab,
  viewDownload,
  viewHarness,
  viewReference,
  viewSamples,
  viewStarter,
} from "../packages/db/prisma/learning-content/sql/view-lab";
import { sqlViewReview } from "../packages/db/prisma/learning-content/sql/view-review";
import { sqlViewUnit } from "../packages/db/prisma/learning-content/sql/view-unit";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlPeriodUnit,
  provisionSqlViewUnit,
  provisionSqlWindowUnit,
} from "./provision-sql";

const locales = ["en", "vi"] as const;
const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const download = (name: string) =>
  readFileSync(new URL(name, publicRoot), "utf8").replaceAll("\r\n", "\n");
const uncomment = (sql: string) =>
  sql
    .split("\n")
    .filter((line) => !line.startsWith("--"))
    .join("\n");
const rowText = (row: Record<string, unknown>) =>
  Object.values(row)
    .map((value) =>
      value instanceof Date ? value.toISOString().slice(0, 10) : (value ?? "?"),
    )
    .join(",");
const statements = (sql: string) =>
  uncomment(sql)
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s && s !== "BEGIN" && s !== "ROLLBACK");
const mistakes = {
  "placeholder view": viewStarter,
  "includes nonposted rows": viewReference.replace(
    "WHERE status = 'posted'\n",
    "",
  ),
  "groups only by branch": viewReference.replace(
    "GROUP BY branch_code, posted_on",
    "GROUP BY branch_code",
  ),
  "groups only by date": viewReference.replace(
    "GROUP BY branch_code, posted_on",
    "GROUP BY posted_on",
  ),
  "does not group": viewReference.replace(
    "\nGROUP BY branch_code, posted_on",
    "",
  ),
  "identical counts": viewReference.replace("COUNT(amount_vnd)", "COUNT(*)"),
  "counts known as all posted": viewReference.replace(
    "COUNT(*)",
    "COUNT(amount_vnd)",
  ),
  "unknown replaced by zero": viewReference.replace(
    "SUM(amount_vnd)",
    "COALESCE(SUM(amount_vnd), 0)",
  ),
  "drops legitimate equal amounts": viewReference.replace(
    "SUM(amount_vnd)",
    "SUM(DISTINCT amount_vnd)",
  ),
  "creates a snapshot table": viewReference.replace(
    "CREATE TEMP VIEW",
    "CREATE TEMP TABLE",
  ),
};

test("SQLite checks five settlement batches before and after inserts and rejects incorrect reports", () => {
  const tests = parseCodingTests(sqlViewLab.completionTests);
  const run = (query: string, rejected = false) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "program = compile(sys.argv[1], '<sql-view-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "for case in json.load(sys.stdin):\n sys.stdin = io.StringIO(case); asyncio.run(eval(program, {})); print('===RESULT===')",
        viewHarness(query),
      ],
      {
        input: JSON.stringify(tests.map(({ input }) => input)),
        encoding: "utf8",
        timeout: 15_000,
      },
    );
    if (rejected) {
      assert.equal(result.status, 1, String(result.error ?? result.stderr));
      assert.match(
        result.stderr,
        /Create a temporary view named daily_settlement/,
      );
      return [];
    }
    assert.equal(result.status, 0, String(result.error ?? result.stderr));
    return result.stdout
      .replaceAll("\r\n", "\n")
      .split("===RESULT===\n")
      .slice(0, -1);
  };
  assert.equal(tests.length, 5);
  assert.ok(passesCodingTests(tests, run(viewReference)));
  for (const [name, query] of Object.entries(mistakes)) {
    assert.notEqual(query, viewReference, name);
    assert.ok(
      !passesCodingTests(
        tests,
        run(query, name === "creates a snapshot table"),
      ),
      name,
    );
  }
});

test("localized starter, solution and performance worksheet match authored code and the bank draws ten distinct forms", () => {
  for (const [i, lang] of locales.entries()) {
    const language = i === 0 ? 0 : 1;
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlViewLab[field]);
    const task = blocks.find(({ kind }) => kind === "text")!.content;
    const answer = blocks.find(({ kind }) => kind === "answer")!.content;
    assert.ok(task.includes(`daily-settlement-starter-${lang}.sql`));
    assert.ok(!task.includes("daily-settlement-solution"));
    assert.ok(answer.includes(`daily-settlement-solution-${lang}.sql`));
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    for (const mode of ["starter", "solution"] as const)
      assert.equal(
        download(`daily-settlement-${mode}-${lang}.sql`),
        viewDownload(mode, language),
      );
    const worksheet = `settlement-plans-${lang}.sql`;
    assert.ok(
      isLessonPracticeFile(`/course-materials/practice/sql/${worksheet}`),
    );
    assert.equal(download(worksheet), planDownload(language));
    assert.ok(sqlPlanWorkshop[field].includes(worksheet));
    assert.equal(
      readingBlocks(sqlPlanWorkshop[field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      1,
    );
    assert.equal(
      readingBlocks(sqlViewUnit.lessons.at(-1)![field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      4,
    );
  }
  for (const prefix of [
    "daily-settlement-starter",
    "daily-settlement-solution",
    "settlement-plans",
  ])
    assert.equal(
      uncomment(download(`${prefix}-en.sql`)),
      uncomment(download(`${prefix}-vi.sql`)),
    );
  const { blueprint, questions } = sqlViewReview();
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
  "PostgreSQL agrees on all regular-view results, including both solution downloads",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback daily settlement tests");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const result = async (sql: string) => {
              const rows =
                await tx.$queryRawUnsafe<Record<string, unknown>[]>(sql);
              return rows.length ? rows.map(rowText) : ["NO ROWS"];
            };
            const drop = async () => {
              await tx.$executeRaw`DROP VIEW pg_temp.daily_settlement`;
              await tx.$executeRaw`DROP TABLE pg_temp.settlement_entries`;
            };
            for (const sample of viewSamples) {
              for (const sql of [
                reportSchema,
                ...settlementInserts(sample.rows),
                viewReference,
              ])
                await tx.$executeRawUnsafe(sql);
              const before = await result(readSettlementView);
              for (const sql of settlementInserts(sample.added))
                await tx.$executeRawUnsafe(sql);
              assert.deepEqual(
                [
                  ...before,
                  "AFTER INSERT",
                  ...(await result(readSettlementView)),
                ],
                sample.expected,
              );
              await drop();
            }
            for (const lang of locales) {
              const file = statements(
                download(`daily-settlement-solution-${lang}.sql`),
              );
              const rows: string[][] = [];
              for (const sql of file) {
                if (sql.startsWith("SELECT")) rows.push(await result(sql));
                else await tx.$executeRawUnsafe(sql);
              }
              assert.deepEqual(
                [...rows[0]!, "AFTER INSERT", ...rows[1]!],
                viewSamples[0]!.expected,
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

type PlanNode = {
  "Node Type": string;
  "Index Cond"?: string;
  Filter?: string;
  "Index Name"?: string;
  "Actual Rows": number;
  "Actual Loops": number;
  Plans?: PlanNode[];
};
const flatten = (node: PlanNode): PlanNode[] => [
  node,
  ...(node.Plans ?? []).flatMap(flatten),
];

test(
  "the PostgreSQL worksheet compares equal results, index conditions, and the broad scan",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback plan worksheet");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const read = async (sql: string) =>
              (await tx.$queryRawUnsafe<Record<string, unknown>[]>(sql)).map(
                rowText,
              );
            const plans: PlanNode[][] = [];
            const reports: string[][] = [];
            for (const sql of statements(download("settlement-plans-en.sql"))) {
              if (sql.startsWith("EXPLAIN")) {
                const encoded = sql.replace(
                  "ANALYZE, BUFFERS",
                  "ANALYZE, BUFFERS, FORMAT JSON",
                );
                const [row] =
                  await tx.$queryRawUnsafe<
                    { "QUERY PLAN": [{ Plan: PlanNode }] }[]
                  >(encoded);
                plans.push(flatten(row!["QUERY PLAN"][0].Plan));
              } else if (/^(SELECT|WITH)/.test(sql))
                reports.push(await read(sql));
              else await tx.$executeRawUnsafe(sql);
            }
            assert.deepEqual(reports, [
              ["B07,2024-01-10,16,12,120000"],
              ["B07,2024-01-10,16,12,120000"],
              ["B07,2024-01-10,16,12,120000"],
              ["0"],
              ["96000,720000000"],
            ]);
            assert.equal(plans.length, 4);
            assert.ok(
              plans[0]!.some((node) => node["Node Type"] === "Seq Scan"),
            );
            const indexed = plans[1]!.find(
              (node) => node["Index Name"] === "settlement_branch_day_idx",
            );
            assert.match(
              indexed?.["Index Cond"] ?? "",
              /branch_code.*posted_on.*posted_on/,
            );
            const wrapped = plans[2]!.find(
              (node) => node["Index Name"] === "settlement_branch_day_idx",
            );
            assert.match(wrapped?.["Index Cond"] ?? "", /branch_code/);
            assert.doesNotMatch(wrapped?.["Index Cond"] ?? "", /posted_on/);
            assert.ok(
              plans[2]!.some((node) => node.Filter?.includes("posted_on + 0")),
            );
            assert.ok(
              plans[3]!.some(
                (node) =>
                  node["Node Type"] === "Seq Scan" &&
                  node["Actual Rows"] === 96000,
              ),
            );
            for (const expected of [
              planLoad,
              planSelective,
              planIndex,
              planEquivalent,
              planDifference,
              planBroad,
            ])
              assert.ok(download("settlement-plans-vi.sql").includes(expected));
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
  "the seventh unit appends only to the expected unpublished draft and preserves prior work",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback SQL views draft fixture");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-views-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            for (const provision of [
              provisionSqlImportUnit,
              provisionSqlJoinUnit,
              provisionSqlAggregateUnit,
              provisionSqlPeriodUnit,
            ])
              assert.equal(await provision(tx), true);
            assert.equal(await provisionSqlViewUnit(tx), false);
            assert.equal(await provisionSqlWindowUnit(tx), true);
            const edit = await tx.session.update({
              where: { id: "sql-subqueries-and-windows-introduction" },
              data: { contentVi: "Bài đã được chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: "sql",
                userId: author.id,
                progressPercentage: 20,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId: "sql", userId: author.id, sessionId: edit.id },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlViewUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlViewUnit(tx), true);
            assert.equal(await provisionSqlViewUnit(tx), false);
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
                "sql-reporting-periods",
                "sql-subqueries-and-windows",
                sqlViewUnit.id,
              ],
            );
            assert.deepEqual(
              course.modules[6]!.sessions.map(({ id }) => id),
              [
                ...sqlViewUnit.lessons.map(
                  ({ key }) => `${sqlViewUnit.id}-${key}`,
                ),
                `${sqlViewUnit.id}-review`,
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
