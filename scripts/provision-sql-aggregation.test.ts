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
  aggregateDownload,
  aggregateHarness,
  aggregateInsert,
  aggregateReference,
  aggregateSamples,
  aggregateSchema,
  aggregateStarter,
  sqlAggregateLab,
} from "../packages/db/prisma/learning-content/sql/aggregate-lab";
import { sqlAggregateReview } from "../packages/db/prisma/learning-content/sql/aggregate-review";
import {
  aggregateWorkshopSql,
  sqlAggregateUnit,
} from "../packages/db/prisma/learning-content/sql/aggregate-unit";
import {
  provisionSqlAggregateUnit,
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
} from "./provision-sql";

const locales = ["en", "vi"] as const;
const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const download = (mode: string, lang: string) =>
  readFileSync(
    new URL(`payment-coverage-${mode}-${lang}.sql`, publicRoot),
    "utf8",
  ).replaceAll("\r\n", "\n");
const mistakes = {
  starter: aggregateStarter,
  "no row filter": aggregateReference.replace("WHERE status = 'posted'\n", ""),
  "no group filter": aggregateReference.replace("HAVING COUNT(*) >= 3\n", ""),
  "exclusive threshold": aggregateReference.replace(">= 3", "> 3"),
  "threshold on known values": aggregateReference.replace(
    "HAVING COUNT(*)",
    "HAVING COUNT(amount_vnd)",
  ),
  "one key": aggregateReference.replace(
    "GROUP BY region, channel",
    "GROUP BY channel",
  ),
  "counts false condition": aggregateReference.replace(
    "THEN 1 END",
    "THEN 1 ELSE 0 END",
  ),
  "coalesces missing totals": aggregateReference.replace(
    "SUM(amount_vnd)",
    "COALESCE(SUM(amount_vnd), 0)",
  ),
  "deduplicates distinct payments": aggregateReference.replace(
    "SUM(amount_vnd)",
    "SUM(DISTINCT amount_vnd)",
  ),
  "divides before scaling": aggregateReference.replace(
    "COUNT(amount_vnd) * 10000 / COUNT(*)",
    "COUNT(amount_vnd) / COUNT(*) * 10000",
  ),
  "rounds instead of truncating": aggregateReference.replace(
    "COUNT(amount_vnd) * 10000 / COUNT(*)",
    "ROUND(COUNT(amount_vnd) * 10000.0 / COUNT(*))",
  ),
};

test("SQLite executes five batches and rejects common incorrect queries", () => {
  const tests = parseCodingTests(sqlAggregateLab.completionTests);
  const run = (sql: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "program = compile(sys.argv[1], '<sql-coverage-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "for case in json.load(sys.stdin):\n sys.stdin = io.StringIO(case); asyncio.run(eval(program, {})); print('===RESULT===')",
        aggregateHarness(sql),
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
  assert.ok(passesCodingTests(tests, run(aggregateReference)));
  for (const [name, sql] of Object.entries(mistakes)) {
    assert.notEqual(sql, aggregateReference, name);
    assert.ok(!passesCodingTests(tests, run(sql)), name);
  }
});

test("the bilingual lab and workshop have collapsed solutions and the timed review has ten distinct forms", () => {
  for (const [index, lang] of locales.entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlAggregateLab[field]);
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert.match(
      blocks.find(({ kind }) => kind === "text")!.content,
      new RegExp(`payment-coverage-starter-${lang}\\.sql`),
    );
    assert.ok(
      !blocks
        .find(({ kind }) => kind === "text")!
        .content.includes("payment-coverage-solution"),
    );
    assert.match(
      blocks.find(({ kind }) => kind === "answer")!.content,
      new RegExp(`payment-coverage-solution-${lang}\\.sql`),
    );
    for (const mode of ["starter", "solution"] as const)
      assert.equal(
        download(mode, lang),
        aggregateDownload(mode, index === 0 ? 0 : 1),
      );
    const workshop = sqlAggregateUnit.lessons.find(
      ({ key }) => key === "compare-observed-statistics",
    )!;
    assert.ok(workshop[field].includes(aggregateWorkshopSql));
    assert.equal(
      readingBlocks(workshop[field]).filter(({ kind }) => kind === "answer")
        .length,
      1,
    );
    assert.equal(
      readingBlocks(sqlAggregateUnit.lessons.at(-1)![field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      4,
    );
  }
  const stripComments = (sql: string) =>
    sql
      .split("\n")
      .filter((line) => !line.startsWith("--"))
      .join("\n");
  for (const mode of ["starter", "solution"])
    assert.equal(
      stripComments(download(mode, "en")),
      stripComments(download(mode, "vi")),
    );

  const { blueprint, questions } = sqlAggregateReview();
  const used = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const form = drawQuestions(blueprint, questions, used, (items) => items);
    assert.equal(form.length, 10);
    for (const row of form) {
      assert.ok(!used.has(row.id));
      assert.ok(row.vi?.prompt && row.vi.prompt !== row.prompt);
      assert.notEqual(row.kind, "SHORT_ANSWER");
      used.add(row.id);
    }
  }
});

const url = process.env.SQL_COURSE_DATABASE_URL;
const fixture = async (check: (db: PrismaClient) => Promise<void>) => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  try {
    await check(db);
  } finally {
    await db.$disconnect();
  }
};

test(
  "PostgreSQL reproduces the five reports, both downloads, and the workshop",
  { skip: !url },
  async () => {
    await fixture(async (db) => {
      const rollback = new Error("rollback aggregate exercise");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const read = async (query: string) =>
              (await tx.$queryRawUnsafe<Record<string, unknown>[]>(query)).map(
                (row) =>
                  Object.values(row)
                    .map((value) => value ?? "?")
                    .join(","),
              );
            const drop = () =>
              tx.$executeRaw`DROP TABLE pg_temp.quality_payments`;
            for (const sample of aggregateSamples) {
              for (const statement of [
                aggregateSchema,
                ...aggregateInsert(sample.rows),
              ])
                await tx.$executeRawUnsafe(statement);
              assert.deepEqual(await read(aggregateReference), sample.expected);
              await drop();
            }
            for (const lang of locales) {
              const statements = download("solution", lang)
                .split("\n")
                .filter((line) => !line.startsWith("--"))
                .join("\n")
                .split(";")
                .map((s) => s.trim())
                .filter((s) => s && s !== "BEGIN" && s !== "ROLLBACK");
              for (const statement of statements.slice(0, -1))
                await tx.$executeRawUnsafe(statement);
              assert.deepEqual(
                await read(statements.at(-1)!),
                aggregateSamples[0]!.expected,
              );
              await drop();
            }
            assert.deepEqual(await read(aggregateWorkshopSql), [
              "before,5,4,600000,150000,150000",
              "after,5,4,1600000,400000,150000",
            ]);
            assert.deepEqual(
              await read(aggregateWorkshopSql.replaceAll(", NULL)", ", 0)")),
              [
                "before,5,5,600000,120000,140000",
                "after,5,5,1600000,320000,140000",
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

test(
  "the fourth unit only appends to the expected draft, preserving earlier progress and edits",
  { skip: !url },
  async () => {
    await fixture(async (db) => {
      const rollback = new Error("rollback SQL draft");
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-aggregation-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await provisionSqlImportUnit(tx), true);
            assert.equal(await provisionSqlAggregateUnit(tx), false);
            assert.equal(await provisionSqlJoinUnit(tx), true);
            const edited = await tx.session.update({
              where: { id: "sql-keys-and-joins-introduction" },
              data: { contentVi: "Bài này đã được giảng viên sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: "sql",
                userId: author.id,
                progressPercentage: 11,
              },
            });
            const completed = await tx.sessionCompletion.create({
              data: {
                courseId: "sql",
                userId: author.id,
                sessionId: edited.id,
              },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlAggregateUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlAggregateUnit(tx), true);
            assert.equal(await provisionSqlAggregateUnit(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completed.id },
              }),
              completed,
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
                sqlAggregateUnit.id,
              ],
            );
            assert.deepEqual(
              course.modules[3]!.sessions.map(({ id }) => id),
              [
                ...sqlAggregateUnit.lessons.map(
                  ({ key }) => `${sqlAggregateUnit.id}-${key}`,
                ),
                `${sqlAggregateUnit.id}-review`,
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
