import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { workedTables } from "../packages/db/prisma/learning-content/mining-depth/revision/examples";
import { revisionFigures } from "../packages/db/prisma/learning-content/mining-depth/revision/figures";
import {
  revisedMiningBody,
  sections,
  type Session,
} from "../packages/db/prisma/learning-content/mining-depth/revision/rewrite";

function session(
  section: string,
  suffix: string,
  opts: Partial<Session> = {},
): Session {
  return {
    id: "data-mining-" + section + "-" + suffix,
    moduleId: "data-mining-" + section,
    order: 1,
    title: "English title",
    titleVi: "Tên tiếng Việt",
    type: "LESSON_TEXT",
    assessmentKind: null,
    content: "## Opening\n\nAn original preview.",
    contentVi: "## Mở đầu\n\nGiới thiệu cũ.",
    ...opts,
  };
}

test("the nine ordered chapters have bilingual explanations for every core topic", () => {
  assert.deepEqual(
    sections.map(({ key }) => key),
    [
      "workflow",
      "preparation",
      "visualization",
      "features",
      "similarity",
      "generalization",
      "evaluation",
      "web",
      "text",
    ],
  );
  for (const section of sections) {
    assert.equal(section.topics.length, 4);
    for (const topic of section.topics) {
      for (const lang of [0, 1] as const) {
        const row = session(section.key, topic.key + "-concept");
        const output = revisedMiningBody(row, [row], lang);
        assert(output.startsWith("## " + topic.title[lang]));
        assert(topic.explanation[lang].split(/\s+/).length >= 65);
        assert(output.includes(topic.explanation[lang]));
        assert(output.includes(topic.check[lang]));
      }
    }
  }
});

test("an expanded theory reading integrates its example, figure, resources and collapsed check", () => {
  const core = session("visualization", "distribution-concept", {
    content:
      "## Theory in practice: Header\n\n### Bars\n\nExplain these bins.\n\n::mining-viz histogram\n\n### Practice and discussion\n\nRead one bar.\n\n::reading-answer\nFirst read area.\n::end-reading-answer\n\n### Assigned reading and data\n\n[Data](/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv)\n\n## Additional examples and notes\n\n### Duplicated introduction\n\nDo not repeat this preview.\n\n### Concept\n\nDo not repeat this definition.\n\n### Worked comparison\n\nKeep this different case.",
  });
  const example = session("visualization", "distribution-worked");
  const output = revisedMiningBody(core, [core, example], 0);
  assert(!output.includes("Do not repeat this"));
  assert(!output.includes("## Additional examples and notes"));
  assert(output.includes("Keep this different case."));
  assert(output.includes(example.id));
  assert(
    output.includes(
      "/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv",
    ),
  );
  assert.deepEqual(
    readingBlocks(output).filter(({ kind }) => kind !== "text"),
    [
      { kind: "directive", content: "::mining-viz histogram" },
      { kind: "answer", content: "First read area." },
    ],
  );
});

test("worked visuals target exactly the lesson that teaches them and explain the comparison", () => {
  for (const [key, figure] of Object.entries(revisionFigures)) {
    assert.deepEqual(readingFigure(key), figure);
    assert("id" in figure.target);
    const [, , section, ...rest] = figure.target.id.split("-");
    const row = session(section!, rest.join("-"));
    for (const lang of [0, 1] as const)
      assert(
        revisedMiningBody(row, [row], lang).includes("::reading-figure " + key),
        key,
      );
  }
  const densities = workedTables["visualization-distribution"]!.rows;
  assert.equal(
    densities.reduce(
      (a, row) => a + Number(row[1]![0]) * Number(row[4]![0]),
      0,
    ),
    1,
  );
  assert.equal(workedTables["evaluation-matrix"]!.rows[2]![3]![0], "40");
});

test("practice restates assumptions, and guides point students to the correct next step", () => {
  const practice = session("evaluation", "regression-practice", {
    content:
      "## Try it yourself\n\nAdd observation four.\n\n::reading-answer\nRead the new residual.\n::end-reading-answer",
  });
  assert(revisedMiningBody(practice, [practice], 0).includes("20, 30 and 40"));
  const intro = session("evaluation", "evaluation-brief", {
    type: "LESSON_INTRODUCTION",
  });
  const theory = session("evaluation", "matrix-concept", {
    titleVi: "Ma trận nhầm lẫn",
  });
  const workshop = session("evaluation", "uel-mining-evaluation-code", {
    type: "LESSON_WORKSHOP",
  });
  const review = session("evaluation", "textbook-chapter-practice-v1");
  const output = revisedMiningBody(intro, [intro, theory, workshop, review], 1);
  assert(output.includes("Ma trận nhầm lẫn]("));
  assert(output.indexOf(theory.id) < output.indexOf(workshop.id));
  assert(output.indexOf(workshop.id) < output.indexOf(review.id));
  const midterm = session("generalization", "midterm-v1", {
    assessmentKind: "MIDTERM",
  });
  const plan = revisedMiningBody(midterm, [midterm], 0);
  assert(plan.includes(sections[5]!.question[0]));
  assert(!plan.includes(sections[6]!.question[0]));
});
