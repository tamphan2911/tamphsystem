import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  sqlSectionWorkshops,
  sqlWorkshopBody,
  sqlWorkshopPdf,
  type SqlSectionWorkshop,
} from "../packages/db/prisma/learning-content/sql/section-workshops";

const units = Object.keys(sqlSectionWorkshops) as SqlSectionWorkshop[];

test("eight section guides have both local downloads, a source and a separate runnable solution", () => {
  assert.equal(units.length, 8);
  const items = courseReadingsWithNotes(
    "sql",
    units.map((key) => "sql-" + key),
  ).groups.find(({ id }) => id === "sql-original-study-notes")?.items;
  assert.equal(items?.length, 8);
  for (const key of units) {
    const lesson = sqlSectionWorkshops[key];
    for (const lang of [0, 1] as const) {
      const body = sqlWorkshopBody(lesson, lang);
      const blocks = readingBlocks(body);
      const pdf = sqlWorkshopPdf(key, lang);
      assert.equal(
        readFileSync("apps/web/public" + pdf)
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
      assert.ok(items?.some(({ pdf: paths }) => paths?.[lang] === pdf));
      assert.ok(body.includes(lesson.source));
      const solutions = blocks.filter(({ kind }) => kind === "answer");
      assert.equal(solutions.length, 1);
      assert.ok(solutions[0]!.content.includes(lesson.solution));
      assert.ok(
        blocks.some(
          ({ kind, content }) =>
            kind === "text" && content.includes(lesson.query),
        ),
      );
      assert.ok(
        !blocks.some(
          ({ kind, content }) =>
            kind === "text" && content.includes(lesson.solution),
        ),
      );
    }
  }
});

test("portable worked and independent queries reproduce their outputs in SQLite", () => {
  const payload = Object.values(sqlSectionWorkshops).filter(
    (lesson) => !("postgresOnly" in lesson),
  );
  assert.equal(payload.length, 6);
  const check = spawnSync(
    "python",
    [
      "-c",
      `
import json, sqlite3, sys
db = sqlite3.connect(':memory:')
for row in json.load(sys.stdin):
    for script, result in [('query', 'expected'), ('solution', 'changed')]:
        actual = [x[0] for x in db.execute(row[script])]
        assert actual == row[result], (row['title'][0], script, actual, row[result])
`,
    ],
    { input: JSON.stringify(payload), encoding: "utf8" },
  );
  assert.equal(check.status, 0, check.stderr);
});
