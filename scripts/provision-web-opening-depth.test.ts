import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { webCourseId } from "../packages/db/prisma/learning-content/web-design-and-security/model";
import {
  webOpeningBody,
  webOpeningDepth,
  webOpeningId,
  webOpeningPdf,
  type WebOpeningKey,
} from "../packages/db/prisma/learning-content/web-design-and-security/opening-depth";

test("eight chapter openings use concept, verification trace, worked case and separate solution", () => {
  const keys = Object.keys(webOpeningDepth) as WebOpeningKey[];
  assert.equal(keys.length, 8);
  assert.equal(new Set(keys.map(webOpeningId)).size, 8);
  const group = courseReadingsWithNotes(
    webCourseId,
    keys.map((key) => webCourseId + "-" + key),
  ).groups.find(({ id }) => id === "web-original-study-notes");
  assert.equal(group?.items.length, 8);
  for (const key of keys)
    for (const lang of [0, 1] as const) {
      const body = webOpeningBody(key, lang);
      const path = webOpeningPdf(key, lang);
      const blocks = readingBlocks(body);
      const hidden = blocks.find(({ kind }) => kind === "answer");
      const visible = blocks
        .filter(({ kind }) => kind === "text")
        .map(({ content }) => content)
        .join("\n");
      assert.ok(visible.includes(webOpeningDepth[key].theory[lang]));
      assert.ok(visible.includes(webOpeningDepth[key].example[lang]));
      assert.match(visible, /\| --- \| --- \|/);
      assert.ok(hidden?.content.includes(webOpeningDepth[key].solution[lang]));
      assert.ok(!visible.includes(webOpeningDepth[key].solution[lang]));
      assert.ok(visible.includes(path));
      assert.ok(visible.includes(webOpeningDepth[key].source));
      assert.ok(group?.items.some(({ pdf }) => pdf?.[lang] === path));
      assert.equal(
        readFileSync("apps/web/public" + path)
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
    }
});
