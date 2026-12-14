import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  bigDataCourseId,
  bigDataOpeningBody,
  bigDataOpeningPdf,
  bigDataOpenings,
  type BigDataOpeningKey,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/opening-depth";

test("each Big Data section has bilingual notes, contract checks and a separate solution", () => {
  const keys = Object.keys(bigDataOpenings) as BigDataOpeningKey[];
  const sidebar = courseReadingsWithNotes(
    bigDataCourseId,
    keys.map((key) => bigDataCourseId + "-" + key),
  );
  const items = sidebar.groups.find(
    ({ id }) => id === "big-data-original-study-notes",
  )?.items;
  assert.equal(items?.length, 6);
  for (const key of keys)
    for (const lang of [0, 1] as const) {
      const lesson = bigDataOpenings[key];
      const pdf = bigDataOpeningPdf(key, lang);
      const blocks = readingBlocks(bigDataOpeningBody(key, lang));
      const solution = blocks.filter(({ kind }) => kind === "answer");
      assert.equal(solution.length, 1);
      assert.equal(solution[0]!.content.trim(), lesson.solution[lang]);
      assert.ok(
        blocks.some(
          ({ kind, content }) => kind === "text" && content.includes(pdf),
        ),
      );
      assert.ok(
        blocks.some(
          ({ kind, content }) =>
            kind === "text" &&
            content.includes(lesson.example[lang]) &&
            content.includes("| --- | --- |"),
        ),
      );
      assert.ok(items?.some(({ pdf: path }) => path?.[lang] === pdf));
      assert.equal(
        readFileSync("apps/web/public" + pdf)
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
    }
});
