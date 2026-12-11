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
  joinDownload,
  joinHarness,
  joinInserts,
  joinReference,
  joinSamples,
  joinSchemas,
  joinStarter,
  sqlJoinLab,
} from "../packages/db/prisma/learning-content/sql/join-lab";
import { sqlJoinReview } from "../packages/db/prisma/learning-content/sql/join-review";
import { sqlJoinUnit } from "../packages/db/prisma/learning-content/sql/join-unit";
import {
  provisionSqlDraft,
  provisionSqlImportUnit,
  provisionSqlJoinUnit,
} from "./provision-sql";

const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const script = (name: string) =>
  readFileSync(new URL(name, publicRoot), "utf8").replaceAll("\r\n", "\n");
const mistakes = [
  joinStarter,
  joinReference.replace("LEFT JOIN", "INNER JOIN"),
  joinReference.replace("p.region = b.region\n AND ", ""),
  joinReference.replace(
    " AND p.status = 'posted'",
    "WHERE p.status = 'posted'",
  ),
  joinReference.replace("COUNT(p.payment_id)", "COUNT(*)"),
  joinReference.replace("SUM(p.amount_vnd)", "COALESCE(SUM(p.amount_vnd), 0)"),
  joinReference.replace("SUM(p.amount_vnd)", "SUM(DISTINCT p.amount_vnd)"),
  joinReference.replace(" AND p.status = 'posted'", ""),
];

test("the first visible and four additional SQLite cases distinguish eight wrong queries", () => {
  const tests = parseCodingTests(sqlJoinLab.completionTests);
  const run = (sql: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "program = compile(sys.argv[1], '<sql-join-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "cases = json.load(sys.stdin)\n" +
          "for case in cases:\n sys.stdin = io.StringIO(case); asyncio.run(eval(program, {})); print('===RESULT===')",
        joinHarness(sql),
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
  assert.ok(passesCodingTests(tests, run(joinReference)));
  for (const query of mistakes)
    assert.ok(!passesCodingTests(tests, run(query)), query);
});

test("each language has its own starter and disclosed solution, and the bank has ten distinct forms", () => {
  for (const [i, lang] of (["en", "vi"] as const).entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlJoinLab[field]);
    const task = blocks.find(({ kind }) => kind === "text")!.content;
    const answer = blocks.find(({ kind }) => kind === "answer")!.content;
    for (const mode of ["starter", "solution"] as const) {
      const file = `branch-join-${mode}-${lang}.sql`;
      assert.equal(script(file), joinDownload(mode, i === 0 ? 0 : 1));
      assert.ok((mode === "starter" ? task : answer).includes(file));
    }
    assert.ok(!task.includes("branch-join-solution"));
    assert.equal(
      readingBlocks(sqlJoinUnit.lessons.at(-1)![field]).filter(
        ({ kind }) => kind === "answer",
      ).length,
      3,
    );
  }
  const { blueprint, questions } = sqlJoinReview();
  const used = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const form = drawQuestions(blueprint, questions, used, (q) => q);
    assert.equal(form.length, 10);
    for (const row of form) {
      assert.ok(!used.has(row.id));
      assert.ok(row.vi?.prompt);
      assert.notEqual(row.kind, "SHORT_ANSWER");
      used.add(row.id);
    }
  }
});

const url = process.env.SQL_COURSE_DATABASE_URL;
test(
  "PostgreSQL reproduces the branch reports and rejects the three constraint violations",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback SQL join fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const result = async (query: string) =>
              (
                await tx.$queryRawUnsafe<
                  Record<string, string | bigint | number | null>[]
                >(query)
              ).map((row) =>
                Object.values(row)
                  .map((v) => v ?? "?")
                  .join(","),
              );
            const drop = async () => {
              await tx.$executeRaw`DROP TABLE pg_temp.branch_payments`;
              await tx.$executeRaw`DROP TABLE pg_temp.branches`;
            };
            for (const sample of joinSamples) {
              for (const query of [...joinSchemas, ...joinInserts(sample)])
                await tx.$executeRawUnsafe(query);
              assert.deepEqual(await result(joinReference), sample.expected);
              await drop();
            }
            for (const lang of ["en", "vi"] as const) {
              const chunks = script(`branch-join-solution-${lang}.sql`)
                .split("\n")
                .filter((line) => !line.startsWith("--"))
                .join("\n")
                .split(";")
                .map((item) => item.trim())
                .filter(
                  (item) => item && item !== "BEGIN" && item !== "ROLLBACK",
                );
              for (const statement of chunks.slice(0, -1))
                await tx.$executeRawUnsafe(statement);
              assert.deepEqual(
                await result(chunks.at(-1)!),
                joinSamples[0]!.expected,
              );
              await drop();
            }
            const workshop = sqlJoinUnit.lessons.find(
              ({ key }) => key === "test-database-constraints",
            )!;
            const [setup, lab] = Array.from(
              workshop.content.matchAll(
                /\x60\x60\x60sql\n([\s\S]*?)\n\x60\x60\x60/g,
              ),
              (m) => m[1]!,
            );
            const statements = (s: string) =>
              s
                .split(";")
                .map((x) => x.trim())
                .filter(Boolean);
            for (const statement of statements(setup!))
              await tx.$executeRawUnsafe(statement);
            const attempts = statements(lab!);
            for (const [index, code] of ["23505", "23503", "23514"].entries()) {
              await tx.$executeRaw`SAVEPOINT attempt`;
              await assert.rejects(
                tx.$executeRawUnsafe(attempts[index]!),
                (err: unknown) =>
                  !!err &&
                  typeof err === "object" &&
                  "meta" in err &&
                  (err.meta as { code?: string }).code === code,
              );
              await tx.$executeRaw`ROLLBACK TO SAVEPOINT attempt`;
              await tx.$executeRaw`RELEASE SAVEPOINT attempt`;
            }
            await tx.$executeRawUnsafe(attempts[3]!);
            assert.deepEqual(await result(attempts[4]!), ["13,?"]);
            await drop();
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);

test(
  "joins append only to the expected unpublished draft and preserve prior sessions",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback SQL joins draft");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "sql-joins-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await provisionSqlJoinUnit(tx), false);
            assert.equal(await provisionSqlImportUnit(tx), true);
            const edited = await tx.session.update({
              where: { id: "sql-types-and-import-introduction" },
              data: { contentVi: "Giới thiệu đã được giảng viên sửa." },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlJoinUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlJoinUnit(tx), true);
            assert.equal(await provisionSqlJoinUnit(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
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
              ["sql-query-foundations", "sql-types-and-import", sqlJoinUnit.id],
            );
            assert.deepEqual(
              course.modules[2]!.sessions.map(({ id }) => id),
              [
                ...sqlJoinUnit.lessons.map(
                  ({ key }) => sqlJoinUnit.id + "-" + key,
                ),
                sqlJoinUnit.id + "-review",
              ],
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
