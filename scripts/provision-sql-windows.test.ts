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
  sqlWindowLab,
  windowDownload,
  windowHarness,
  windowInserts,
  windowReference,
  windowSamples,
  windowSchema,
  windowStarter,
} from "../packages/db/prisma/learning-content/sql/window-lab";
import { sqlWindowReview } from "../packages/db/prisma/learning-content/sql/window-review";
import {
  existsWorkshopSql,
  groupedWorkshopSelect,
  joinWorkshopSql,
  sqlWindowUnit,
  windowWorkshopSql,
} from "../packages/db/prisma/learning-content/sql/window-unit";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
  provisionSqlPeriodUnit,
  provisionSqlWindowUnit,
} from "./provision-sql";

const locales = ["en", "vi"] as const;
const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const download = (mode: string, lang: string) =>
  readFileSync(
    new URL(`ledger-window-${mode}-${lang}.sql`, publicRoot),
    "utf8",
  ).replaceAll("\r\n", "\n");
const withoutComments = (sql: string) =>
  sql
    .split("\n")
    .filter((line) => !line.startsWith("--"))
    .join("\n");
const mistakes = {
  starter: windowStarter,
  "drops unflagged history": windowReference.replace(
    "WHERE status = 'posted'",
    "WHERE status = 'posted' AND needs_review = 1",
  ),
  "keeps all statuses in history": windowReference.replace(
    "WHERE status = 'posted'",
    "WHERE 1 = 1",
  ),
  "forgets the display flag": windowReference.replace(
    "WHERE needs_review = 1\n",
    "",
  ),
  "uses next entry instead of previous": windowReference.replace(
    "LAG(entry_id)",
    "LEAD(entry_id)",
  ),
  "fails to partition accounts": windowReference.replace(
    "PARTITION BY account_code ",
    "",
  ),
  "adds the entire account": windowReference.replace(
    "CURRENT ROW",
    "UNBOUNDED FOLLOWING",
  ),
  "sorts the window by ID only": windowReference.replace(
    "ORDER BY booked_on, entry_id",
    "ORDER BY entry_id",
  ),
  "treats tied dates as end-of-day totals": windowReference
    .replace("ROWS BETWEEN", "RANGE BETWEEN")
    .replace("ORDER BY booked_on, entry_id", "ORDER BY booked_on"),
  "converts unknown to zero": windowReference.replace(
    "SUM(change_vnd) OVER history",
    "COALESCE(SUM(change_vnd) OVER history, 0)",
  ),
  "counts known amounts as missing": windowReference.replace(
    "COUNT(*) OVER history - COUNT(change_vnd) OVER history",
    "COUNT(change_vnd) OVER history",
  ),
  "counts missing across all history": windowReference.replace(
    "COUNT(*) OVER history - COUNT(change_vnd) OVER history",
    "COUNT(*) OVER (PARTITION BY account_code) - COUNT(change_vnd) OVER (PARTITION BY account_code)",
  ),
};

test("SQLite executes five ledgers and rejects wrong populations, partitions, ordering and frames", () => {
  const tests = parseCodingTests(sqlWindowLab.completionTests);
  const run = (query: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "program = compile(sys.argv[1], '<sql-window-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "for case in json.load(sys.stdin):\n sys.stdin = io.StringIO(case); asyncio.run(eval(program, {})); print('===RESULT===')",
        windowHarness(query),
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
  assert.ok(passesCodingTests(tests, run(windowReference)));
  for (const [reason, query] of Object.entries(mistakes)) {
    assert.notEqual(query, windowReference, reason);
    assert.ok(!passesCodingTests(tests, run(query)), reason);
  }
});

test("localized files, collapsed solutions and ten non-repeating bilingual review forms", () => {
  for (const [index, lang] of locales.entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlWindowLab[field]);
    const visible = blocks.find(({ kind }) => kind === "text")!.content;
    const solution = blocks.find(({ kind }) => kind === "answer")!.content;
    assert.ok(visible.includes(`ledger-window-starter-${lang}.sql`));
    assert.ok(!visible.includes("ledger-window-solution"));
    assert.ok(solution.includes(`ledger-window-solution-${lang}.sql`));
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    const workshop = sqlWindowUnit.lessons.find(
      ({ key }) => key === "compare-window-frames",
    )!;
    assert.ok(workshop[field].includes(windowWorkshopSql));
    const existence = sqlWindowUnit.lessons.find(
      ({ key }) => key === "compare-exists-and-joins",
    )!;
    assert.ok(
      existence[field].includes(existsWorkshopSql) &&
        existence[field].includes(joinWorkshopSql),
    );
    assert.equal(
      readingBlocks(existence[field]).filter(({ kind }) => kind === "answer")
        .length,
      1,
    );
    assert.ok(
      readingBlocks(workshop[field])
        .find(({ kind }) => kind === "answer")!
        .content.includes(groupedWorkshopSelect),
    );
    assert.equal(
      readingBlocks(sqlWindowUnit.lessons.at(-1)![field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      4,
    );
    for (const mode of ["starter", "solution"] as const)
      assert.equal(
        download(mode, lang),
        windowDownload(mode, index === 0 ? 0 : 1),
      );
  }
  for (const mode of ["starter", "solution"])
    assert.equal(
      withoutComments(download(mode, "en")),
      withoutComments(download(mode, "vi")),
    );

  const { blueprint, questions } = sqlWindowReview();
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
  "PostgreSQL reproduces the ledger reports, workshop totals, and existence comparisons",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback SQL window exercises");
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
            const drop = () =>
              tx.$executeRaw`DROP TABLE pg_temp.ledger_entries`;
            for (const sample of windowSamples) {
              for (const sql of [windowSchema, ...windowInserts(sample.rows)])
                await tx.$executeRawUnsafe(sql);
              assert.deepEqual(await result(windowReference), sample.expected);
              await drop();
            }
            for (const lang of locales) {
              const statements = withoutComments(download("solution", lang))
                .split(";")
                .map((s) => s.trim())
                .filter((s) => s && s !== "BEGIN" && s !== "ROLLBACK");
              for (const sql of statements.slice(0, -1))
                await tx.$executeRawUnsafe(sql);
              assert.deepEqual(
                await result(statements.at(-1)!),
                windowSamples[0]!.expected,
              );
              await drop();
            }
            assert.deepEqual(await result(windowWorkshopSql), [
              "A,10,100000,115000,75000,100000",
              "A,12,-25000,115000,75000,75000",
              "A,20,40000,115000,115000,115000",
              "B,21,?,0,?,?",
              "B,26,0,0,0,0",
            ]);
            assert.deepEqual(await result(existsWorkshopSql), ["A"]);
            assert.deepEqual(await result(joinWorkshopSql), ["A", "A"]);
            assert.deepEqual(
              await result(
                existsWorkshopSql.replace("WHERE EXISTS", "WHERE NOT EXISTS"),
              ),
              ["B", "C"],
            );
            assert.deepEqual(
              await result(
                existsWorkshopSql.replace(
                  /WHERE EXISTS \([\s\S]*?\)\nORDER BY/,
                  "WHERE a.code NOT IN (SELECT e.code FROM entries e WHERE e.status = 'posted')\nORDER BY",
                ),
              ),
              [],
            );
            assert.deepEqual(
              await result(
                windowWorkshopSql.replace(
                  /SELECT account_code, entry_id,[\s\S]+$/,
                  groupedWorkshopSelect,
                ),
              ),
              ["A,115000", "B,0"],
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

test(
  "the sixth unit appends in order to the unpublished draft and preserves existing learner data",
  { skip: !url },
  async () => {
    await withFixture(async (db) => {
      const rollback = new Error("rollback SQL windows draft fixture");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-window-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await provisionSqlImportUnit(tx), true);
            assert.equal(await provisionSqlJoinUnit(tx), true);
            assert.equal(await provisionSqlAggregateUnit(tx), true);
            assert.equal(await provisionSqlWindowUnit(tx), false);
            assert.equal(await provisionSqlPeriodUnit(tx), true);
            const edit = await tx.session.update({
              where: { id: "sql-reporting-periods-introduction" },
              data: { contentVi: "Bài đã được giảng viên chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: "sql",
                userId: author.id,
                progressPercentage: 19,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId: "sql", userId: author.id, sessionId: edit.id },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlWindowUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlWindowUnit(tx), true);
            assert.equal(await provisionSqlWindowUnit(tx), false);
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
                sqlWindowUnit.id,
              ],
            );
            assert.deepEqual(
              course.modules[5]!.sessions.map(({ id }) => id),
              [
                ...sqlWindowUnit.lessons.map(
                  ({ key }) => `${sqlWindowUnit.id}-${key}`,
                ),
                `${sqlWindowUnit.id}-review`,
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
