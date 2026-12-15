import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { sqlAuditCase, sqlAuditColumns, sqlAuditDownload, sqlAuditEntries, sqlAuditQuery } from "../packages/db/prisma/learning-content/sql/audit-cases";
import { sqlAuditExcerpt, sqlAuditUnits } from "../packages/db/prisma/learning-content/sql/audit-readings";
import { sqlExamScope, sqlMidtermScope } from "../packages/db/prisma/learning-content/sql/exams";
import { sqlAuditAdditions } from "./provision-sql-manual-audit";

test("SQL reference excerpts, practice downloads and assessments link to their own scopes", () => {
  const additions = sqlAuditAdditions();
  const traces = sqlAuditEntries();
  assert.equal(traces.length, 27);
  assert.equal(additions.size, 45);
  const group = courseReadingsWithNotes("sql", sqlExamScope).groups.find(({ id }) => id === "sql-postgresql-reference");
  assert.equal(group?.items.length, 8);
  for (const unit of sqlAuditUnits) {
    const { pdf, source } = sqlAuditExcerpt(unit);
    assert.ok(existsSync("apps/web/public" + pdf));
    const opening = additions.get(`sql-${unit}-introduction`)!;
    assert.ok("before" in opening && opening.before.every((body) => body.includes(pdf) && body.includes(source)));
  }
  for (const [key, item] of traces) {
    for (const lang of [0, 1] as const) {
      const body = sqlAuditCase(key, item, lang);
      const answer = readingBlocks(body).find(({ kind }) => kind === "answer")!;
      const starter = sqlAuditDownload(key, lang, false);
      const solved = sqlAuditDownload(key, lang, true);
      assert.ok(answer.content.includes(solved) && !body.slice(0, body.indexOf(answer.content)).includes(solved), key);
      assert.ok(body.includes(starter) && !answer.content.includes(starter), key);
      for (const [path, solution] of [[starter, false], [solved, true]] as const) {
        assert.ok(isLessonPracticeFile(path), path);
        const statement = readFileSync("apps/web/public" + path, "utf8").replaceAll("\r\n", "\n").split("\n").filter((line) => !line.startsWith("--")).join("\n").trim();
        assert.equal(statement, sqlAuditQuery(item, solution), path);
      }
    }
  }
  for (const [kind, scope] of [["midterm", sqlMidtermScope], ["final", sqlExamScope]] as const) {
    const entry = additions.get(`sql-${kind}`)!;
    assert.ok("after" in entry);
    for (const body of entry.after) {
      assert.deepEqual([...body.matchAll(/\/sessions\/([^\)]+)-textbook-chapter-practice-v1/g)].map((m) => m[1]), scope);
      assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 0);
    }
  }
});

test("every starter and solution reproduces its published result in PostgreSQL", {
  skip: !process.env.SQL_COURSE_DATABASE_URL,
}, async () => {
  const db = new PrismaClient({ datasources: { db: { url: process.env.SQL_COURSE_DATABASE_URL } } });
  try {
    for (const [key, item] of sqlAuditEntries()) {
      for (const solved of [false, true]) {
        const stmt = sqlAuditQuery(item, solved).replace(/;$/, "");
        const expected = item[solved ? 6 : 4];
        // Positional aliases preserve duplicate column names; casting preserves numeric scale.
        const cols = sqlAuditColumns(key, solved).map((_, i) => `c${i}`);
        const args = cols.map((col) => `${col}::text`).join(",");
        const result = await db.$queryRawUnsafe<{ row: string }[]>(
          `select json_build_array(${args})::text as row from (${stmt}) trace(${cols.join(",")})`,
        );
        const fields = result.map(({ row }) => JSON.parse(row) as (string | null)[]);
        assert.deepEqual(fields.map((row, i) => row.map((value, j) => {
          return typeof expected[i]?.[j] === "number" && value !== null ? Number(value) : value;
        })), expected, `${key} (${solved ? "solution" : "starter"})`);
      }
    }
  } finally {
    await db.$disconnect();
  }
});
