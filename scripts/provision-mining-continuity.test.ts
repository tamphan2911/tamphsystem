import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { continuityBody } from "../packages/db/prisma/learning-content/mining-depth/continuity/rewrite";
import { sectionCases } from "../packages/db/prisma/learning-content/mining-depth/continuity/cases";
import { continuityFigures } from "../packages/db/prisma/learning-content/mining-depth/continuity/figures";
import { practiceExtensions } from "../packages/db/prisma/learning-content/mining-depth/continuity/practice";
import { busyCounts } from "../packages/db/prisma/learning-content/mining-depth/methods";
import {
  sections,
  type Session,
} from "../packages/db/prisma/learning-content/mining-depth/revision/rewrite";

const exercise =
  "## Your task\n\nTry the original comparison.\n\n::reading-answer\n\nOriginal solution.\n\n::end-reading-answer";
const session = (
  section: string,
  suffix: string,
  type = "LESSON_WORKSHOP",
): Session => ({
  id: "data-mining-" + section + "-" + suffix,
  moduleId: "data-mining-" + section,
  title: "Topic",
  titleVi: "Chủ đề",
  order: 1,
  type,
  assessmentKind: null,
  content: exercise,
  contentVi: exercise,
});

test("all nine reviews teach a case before assigning an unanswered variation", () => {
  assert.deepEqual(
    sectionCases.map(({ key }) => key),
    sections.map(({ key }) => key),
  );
  for (const item of sectionCases) {
    const row = session(
      item.key,
      "textbook-chapter-practice-v1",
      "LESSON_EXPLORATION",
    );
    for (const lang of [0, 1] as const) {
      const body = continuityBody(row, [row], lang);
      assert(body.indexOf(item.setup[lang]) < body.indexOf(item.task[lang]));
      const blocks = readingBlocks(body);
      assert.equal(blocks.filter((b) => b.kind === "answer").length, 2);
      assert(
        blocks.some(
          (b) =>
            b.kind === "answer" && b.content.trim() === item.solution[lang],
        ),
      );
      assert(
        !blocks.some(
          (b) => b.kind === "text" && b.content.includes(item.solution[lang]),
        ),
      );
    }
  }
});

test("every standalone subject's practice has a follow-through prompt and explained solution", () => {
  assert.equal(Object.keys(practiceExtensions).length, 36);
  for (const part of sections) {
    for (const topic of part.topics) {
      const row = session(part.key, topic.key + "-practice");
      const extension = practiceExtensions[part.key + "-" + topic.key]!;
      for (const lang of [0, 1] as const) {
        const blocks = readingBlocks(continuityBody(row, [row], lang));
        assert(
          blocks.some(
            (b) => b.kind === "text" && b.content.includes(extension[0][lang]),
          ),
        );
        assert(
          blocks.some(
            (b) =>
              b.kind === "answer" &&
              b.content.includes(extension[1][lang]) &&
              b.content.includes("Original solution."),
          ),
        );
      }
    }
  }
});

test("new visuals are assigned to specific sessions and real-data matrix counts agree", () => {
  assert.deepEqual(busyCounts, [141, 38, 38, 148]);
  for (const [key, figure] of Object.entries(continuityFigures)) {
    assert.equal(readingFigure(key), figure);
    assert("id" in figure.target);
    const [, , section, ...suffix] = figure.target.id.split("-");
    const row = session(section!, suffix.join("-"));
    const body = continuityBody(row, [row], 1);
    assert(body.includes("::reading-figure " + key), key);
  }
});
