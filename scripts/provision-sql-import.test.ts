import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  parseCodingTests,
  passesCodingTests,
} from "../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  importBatches,
  importCsv,
  importDownload,
  importFixtureSql,
  importHarness,
  importReconciliation,
  importReference,
  importSchema,
  importStarter,
  sqlImportLab,
} from "../packages/db/prisma/learning-content/sql/import-lab";
import { sqlImportUnit } from "../packages/db/prisma/learning-content/sql/import-unit";
import { sqlImportReview } from "../packages/db/prisma/learning-content/sql/import-review";
import { provisionSqlDraft, provisionSqlImportUnit } from "./provision-sql";

const publicRoot = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
const read = (path: string) =>
  readFileSync(new URL(path, publicRoot), "utf8").replaceAll("\r\n", "\n");
const tests = parseCodingTests(sqlImportLab.completionTests);
const errors = [
  importStarter,
  importReference.replace("WHEN code_count > 1 THEN 'reject_duplicate'", ""),
  importReference.replace(
    "NULLIF(TRIM(amount_text), '')",
    "NULLIF(TRIM(COALESCE(amount_text, '0')), '')",
  ),
  importReference.replace(
    "LENGTH(amount_clean) > 9",
    "LENGTH(amount_clean) > 10",
  ),
  importReference.replace("TRIM(amount_clean, '0123456789') <> ''", "FALSE"),
  importReference.replace(
    "SELECT line_no, payment_code,\n       CASE",
    "SELECT line_no, CAST(payment_code AS INTEGER),\n       CASE",
  ),
  importReference.replace(
    "FROM classified\nORDER BY",
    "FROM classified WHERE decision NOT LIKE 'reject_%'\nORDER BY",
  ),
];

test("downloads match the authored batch and the lesson discloses each solution separately", () => {
  assert.equal(read("import-batch.csv"), importCsv());
  assert.match(importCsv(), /"manual, checked"/);
  assert.match(importCsv(), /3,"0043","",""/);
  assert.match(importCsv(), /2,"0042",,/);
  for (const [index, lang] of (["en", "vi"] as const).entries()) {
    for (const mode of ["starter", "solution"] as const)
      assert.equal(
        read(`filter-import-${mode}-${lang}.sql`),
        importDownload(mode, index as 0 | 1),
      );
    const field = lang === "en" ? "content" : "contentVi";
    const lab = readingBlocks(sqlImportLab[field]);
    const question = lab.find(({ kind }) => kind === "text")!;
    const answer = lab.find(({ kind }) => kind === "answer")!;
    assert.match(question.content, new RegExp(`filter-import-starter-${lang}`));
    assert.ok(!question.content.includes("filter-import-solution"));
    assert.match(answer.content, new RegExp(`filter-import-solution-${lang}`));
    const workshop = sqlImportUnit.lessons.find(
      ({ key }) => key === "import-and-check-csv",
    )!;
    assert.equal(
      readingBlocks(workshop[field]).filter(({ kind }) => kind === "answer")
        .length,
      1,
    );
    assert.match(workshop[field], /HEADER MATCH/);
  }
});

test("the SQLite runner accepts the reference and distinguishes seven common errors", () => {
  const run = (query: string) => {
    const result = spawnSync(
      process.env.SQL_COURSE_PYTHON ?? "python",
      [
        "-X",
        "utf8",
        "-c",
        "import ast, asyncio, io, json, sys\n" +
          "script = compile(sys.argv[1], '<sql-import-lab>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)\n" +
          "batches = json.load(sys.stdin)\n" +
          "for batch in batches:\n sys.stdin = io.StringIO(batch); asyncio.run(eval(script, {})); print('===BATCH===')",
        importHarness(query),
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
      .split("===BATCH===\n")
      .slice(0, -1);
  };
  assert.ok(passesCodingTests(tests, run(importReference)));
  for (const query of errors)
    assert.ok(!passesCodingTests(tests, run(query)), query);
});

test("ten non-repeating bilingual review forms require no numeric short answers", () => {
  const { blueprint, questions } = sqlImportReview();
  const used = new Set<string>();
  for (let n = 0; n < 10; n++) {
    const draw = drawQuestions(blueprint, questions, used, (array) => array);
    assert.equal(draw.length, 10);
    for (const row of draw) {
      assert.ok(!used.has(row.id));
      assert.ok(row.vi?.prompt);
      assert.notEqual(row.kind, "SHORT_ANSWER");
      used.add(row.id);
    }
  }
});

const url = process.env.SQL_COURSE_DATABASE_URL;
test(
  "PostgreSQL agrees on all classifications and extending an existing draft preserves earlier sessions",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback SQL import fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            for (const { records, expected } of importBatches) {
              await tx.$executeRawUnsafe(importSchema);
              if (records.length)
                await tx.$executeRawUnsafe(importFixtureSql(records));
              const rows = await tx.$queryRawUnsafe<
                {
                  line_no: number;
                  payment_code: string | null;
                  amount_vnd: number | null;
                  decision: string;
                }[]
              >(importReference);
              assert.deepEqual(
                rows.map(({ line_no, payment_code, amount_vnd, decision }) =>
                  [
                    line_no,
                    payment_code ?? "?",
                    amount_vnd ?? "?",
                    decision,
                  ].join(","),
                ),
                expected,
              );
              const [audit] = await tx.$queryRawUnsafe<
                {
                  source_rows: bigint;
                  accepted_rows: bigint;
                  rejected_rows: bigint;
                  recorded_amount_rows: bigint;
                  accepted_missing_rows: bigint;
                  recorded_total_vnd: bigint | null;
                }[]
              >(importReconciliation);
              assert.ok(audit);
              assert.equal(audit.source_rows, BigInt(records.length));
              assert.equal(
                audit.accepted_rows + audit.rejected_rows,
                audit.source_rows,
              );
              assert.equal(
                audit.recorded_amount_rows + audit.accepted_missing_rows,
                audit.accepted_rows,
              );
              if (records === importBatches[0]!.records)
                assert.deepEqual(Object.values(audit), [
                  8n,
                  4n,
                  4n,
                  2n,
                  2n,
                  250000n,
                ]);
              if (!records.length) assert.equal(audit.recorded_total_vnd, null);
              await tx.$executeRaw`DROP TABLE pg_temp.batch_raw`;
            }
            const author = await tx.user.create({
              data: {
                email: "sql-import-fixture@example.test",
                passwordHash: "fixture-only",
              },
            });
            assert.equal(await provisionSqlImportUnit(tx), false);
            assert.equal(await provisionSqlDraft(tx, author.id), true);
            const edited = await tx.session.update({
              where: { id: "sql-query-foundations-introduction" },
              data: { contentVi: "Giới thiệu do giảng viên biên soạn." },
            });
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: true },
            });
            assert.equal(await provisionSqlImportUnit(tx), false);
            await tx.course.update({
              where: { id: "sql" },
              data: { isPublished: false },
            });
            assert.equal(await provisionSqlImportUnit(tx), true);
            assert.equal(await provisionSqlImportUnit(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: "sql" },
              include: {
                enrollmentCodes: true,
                modules: {
                  orderBy: { order: "asc" },
                  include: {
                    sessions: {
                      orderBy: { order: "asc" },
                      include: { learnExercise: true },
                    },
                  },
                },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(draft.enrollmentCodes.length, 0);
            assert.deepEqual(
              draft.modules.map(({ id }) => id),
              ["sql-query-foundations", sqlImportUnit.id],
            );
            const second = draft.modules[1]!;
            const expected = [
              ...sqlImportUnit.lessons.map(
                ({ key }) => `${sqlImportUnit.id}-${key}`,
              ),
              `${sqlImportUnit.id}-review`,
            ];
            assert.deepEqual(
              second.sessions.map(({ id }) => id),
              expected,
            );
            assert.ok(second.sessions.at(-1)!.learnExercise);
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
