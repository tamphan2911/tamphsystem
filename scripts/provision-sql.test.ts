import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  parseCodingTests,
  passesCodingTests,
} from "../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  queryDownload,
  queryFixtureSql,
  queryHarness,
  queryReference,
  querySamples,
  queryStarter,
  sqlQueryLab,
} from "../packages/db/prisma/learning-content/sql/query-lab";
import { sqlQueryFoundations } from "../packages/db/prisma/learning-content/sql/query-foundations";
import { sqlQueryReview } from "../packages/db/prisma/learning-content/sql/query-review";
import { provisionSqlDraft } from "./provision-sql";

const publicRoot = new URL("../apps/web/public", import.meta.url);
const rowsText = (
  rows: { payment_id: number; branch: string; amount_kvnd: number | null }[],
) =>
  rows
    .map((row) => `${row.payment_id},${row.branch},${row.amount_kvnd ?? "?"}`)
    .join("\n") || "NO ROWS";
const variants = [
  queryStarter,
  queryReference.replace(
    "AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)",
    "AND amount_kvnd >= 500 OR amount_kvnd IS NULL",
  ),
  queryReference.replace(">= 500", "> 500"),
  queryReference.replace(" IS NULL", " = NULL"),
  queryReference.replace("payment_id ASC", "payment_id DESC"),
  queryReference.replace(" DESC NULLS LAST", " ASC NULLS LAST"),
  queryReference.replace(
    "  AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)",
    "",
  ),
];
function readDownload(mode: "starter" | "solution", lang: "en" | "vi") {
  return readFileSync(
    new URL(
      `./public/course-materials/practice/sql/filter-posted-${mode}-${lang}.sql`,
      publicRoot,
    ),
    "utf8",
  ).replaceAll("\r\n", "\n");
}

test("language paths have equivalent PostgreSQL files and the solution is disclosed only in its own block", () => {
  for (const [index, lang] of (["en", "vi"] as const).entries()) {
    const field = lang === "en" ? "content" : "contentVi";
    const blocks = readingBlocks(sqlQueryLab[field]);
    assert.equal(blocks.filter((b) => b.kind === "answer").length, 1);
    assert.ok(
      blocks
        .find((b) => b.kind === "text")!
        .content.includes(`filter-posted-starter-${lang}.sql`),
    );
    assert.ok(
      !blocks.find((b) => b.kind === "text")!.content.includes("solution"),
    );
    assert.ok(
      blocks
        .find((b) => b.kind === "answer")!
        .content.includes(`filter-posted-solution-${lang}.sql`),
    );
    for (const mode of ["starter", "solution"] as const) {
      assert.equal(
        readDownload(mode, lang),
        queryDownload(mode, index === 0 ? 0 : 1),
      );
      const executable = (body: string) =>
        body
          .split("\n")
          .filter((line) => !line.startsWith("--"))
          .join("\n");
      assert.equal(
        executable(readDownload(mode, lang)),
        executable(readDownload(mode, "en")),
      );
    }
  }
  assert.notDeepEqual(
    readDownload("solution", "en"),
    readDownload("solution", "vi"),
  );
  assert.ok(!sqlQueryLab.initialCode.includes(queryReference));
  const practice = sqlQueryFoundations.lessons.at(-1)!;
  assert.match(practice.contentVi, /Try It Yourself/);
  assert.equal(
    readingBlocks(practice.contentVi).filter((b) => b.kind === "answer").length,
    3,
  );
});

test("the SQLite harness runs the solution and rejects likely mistakes", () => {
  const cases = parseCodingTests(sqlQueryLab.completionTests);
  const run = (query: string, input: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, sys\n" +
          "asyncio.run(eval(compile(sys.argv[1], '<sql-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)))",
        queryHarness(query),
      ],
      { input, encoding: "utf8", timeout: 15_000 },
    );
    assert.equal(result.status, 0, String(result.error ?? result.stderr));
    return result.stdout.replaceAll("\r\n", "\n").trimEnd();
  };
  assert.equal(run(queryReference, ""), querySamples[0]!.expected.join("\n"));
  assert.ok(
    passesCodingTests(
      cases,
      cases.map(({ input }) => run(queryReference, input)),
    ),
  );
  for (const query of variants)
    assert.ok(
      !passesCodingTests(
        cases,
        cases.map(({ input }) => run(query, input)),
      ),
      query,
    );
});

test("the bank draws ten complete non-repeating forms without numerical short answers", () => {
  const { blueprint, questions } = sqlQueryReview();
  const seen = new Set<string>();
  for (let attempt = 0; attempt < 10; attempt++) {
    const items = drawQuestions(
      blueprint,
      questions as BankQuestion[],
      seen,
      (q) => q,
    );
    assert.equal(items.length, 10);
    for (const item of items) {
      assert.ok(!seen.has(item.id));
      assert.ok(item.vi?.prompt);
      assert.notEqual(item.kind, "SHORT_ANSWER");
      seen.add(item.id);
    }
  }
});

const url = process.env.SQL_COURSE_DATABASE_URL;
test(
  "PostgreSQL agrees on every fixture and can load the private draft without publishing it",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback SQL course fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            for (const { records, expected } of querySamples) {
              for (const statement of queryFixtureSql(records)
                .split(";")
                .map((s) => s.trim())
                .filter(Boolean))
                await tx.$executeRawUnsafe(statement);
              const reference =
                await tx.$queryRawUnsafe<Parameters<typeof rowsText>[0]>(
                  queryReference,
                );
              assert.deepEqual(
                rowsText(reference),
                expected.join("\n") || "NO ROWS",
              );
              await tx.$executeRaw`DROP TABLE pg_temp.payments`;
            }
            for (const locale of ["en", "vi"] as const) {
              for (const mode of ["starter", "solution"] as const) {
                const commands = readDownload(mode, locale)
                  .split("\n")
                  .filter((line) => !line.startsWith("--"))
                  .join("\n");
                const statements = commands
                  .split(";")
                  .map((s) => s.trim())
                  .filter((s) => s && s !== "BEGIN" && s !== "ROLLBACK");
                assert.equal(statements.length, 3);
                await tx.$executeRawUnsafe(statements[0]!);
                await tx.$executeRawUnsafe(statements[1]!);
                const rows = await tx.$queryRawUnsafe<
                  Parameters<typeof rowsText>[0]
                >(statements[2]!);
                assert.equal(rows.length, mode === "solution" ? 4 : 7);
                if (mode === "solution")
                  assert.equal(
                    rowsText(rows),
                    querySamples[0]!.expected.join("\n"),
                  );
                await tx.$executeRaw`DROP TABLE pg_temp.payments`;
              }
            }
            const author = await tx.user.create({
              data: {
                email: "sql-draft-fixture@example.test",
                passwordHash: "fixture-not-for-login",
              },
            });
            assert.equal(await provisionSqlDraft(tx), false);
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            assert.equal(await provisionSqlDraft(tx, author.id), false);
            const saved = await tx.course.findUniqueOrThrow({
              where: { id: "sql" },
              include: {
                modules: {
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
                enrollmentCodes: true,
              },
            });
            assert.equal(saved.isPublished, false);
            assert.equal(saved.level, "INTERMEDIATE");
            assert.deepEqual(saved.enrollmentCodes, []);
            assert.equal(saved.modules.length, 1);
            assert.deepEqual(
              saved.modules[0]!.sessions.map(({ id }) => id),
              [
                ...sqlQueryFoundations.lessons.map(
                  ({ key }) => `${sqlQueryFoundations.id}-${key}`,
                ),
                `${sqlQueryFoundations.id}-review`,
              ],
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
