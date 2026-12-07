import assert from "node:assert/strict";
import test from "node:test";
import { readingBlocks } from "../../../../apps/web/sites/learn/lib/readingBlocks";
import baseline from "./reading-baseline.json";
import { readingSamples } from "./reading-samples";
import {
  readingKey,
  structuredReading,
  type ReadingRow,
} from "./structured-readings";
import { studyLabCatalog } from "./studios";
import { studioReading } from "./studios/model";
import { buildUelCourse, completedUELCourses } from "./uel";
import { structuredReadingFigures } from "./lesson-figures/structured-reading-figures";

function readingRow(
  courseId: string,
  module: string,
  key: string,
  content: string,
  contentVi: string,
): ReadingRow {
  const moduleId = `${courseId}-${module}`;
  return {
    id: `${moduleId}-${key}`,
    title: key,
    content,
    contentVi,
    module: {
      id: moduleId,
      order: 1,
      course: { id: courseId, title: courseId },
    },
  };
}

const disclosure = (body: string) =>
  readingBlocks(body).filter(({ kind }) => kind === "answer");

test("the deployed release is fingerprinted as 591 readings plus the three approved samples", () => {
  assert.equal(Object.keys(baseline).length, 591);
  assert(Object.values(baseline).every((hash) => /^[a-f0-9]{64}$/.test(hash)));
  for (const { id, courseId, body } of readingSamples) {
    assert.equal(
      readingKey({ ...readingRow(courseId, "sample", id, ...body), id }),
      null,
    );
    assert(!(id in baseline));
  }
});

test("all 18 ledger reading and trace keys work across different database section IDs", () => {
  const prefix = "python-finance-study-studios-v1-ledger-";
  const entries = Object.keys(baseline).filter((key) => key.startsWith(prefix));
  assert.equal(entries.length, 18);
  for (const key of entries) {
    const suffix = key.slice("python-finance-".length);
    for (const moduleId of [
      "11111111-1111-4111-8111-111111111111",
      "22222222-2222-4222-8222-222222222222",
    ]) {
      const row = {
        id: moduleId + "-" + suffix,
        title: "Illustration",
        content: "Worked example",
        contentVi: "Ví dụ",
        module: {
          id: moduleId,
          order: 1,
          course: {
            id: "introduction-to-python-in-finance",
            title: "Introduction to Python in Finance",
          },
        },
      };
      assert.equal(readingKey(row), key);
      assert(structuredReading(row, key));
      assert.equal(
        readingKey({
          ...row,
          module: {
            ...row.module,
            course: { id: "unrelated", title: "Unrelated" },
          },
        }),
        row.id,
      );
    }
  }
});

test("a legacy Python revision preserves fenced source, references and a distinct disclosure", () => {
  const code =
    "```python\nif True:\n    print('paid')\n# Worked example\n# Đọc thêm: this is literal code\n```";
  const source = "Further reading: [Python](https://docs.python.org/).";
  const sourceVi = "Đọc thêm: [Python](https://docs.python.org/).";
  const lesson = readingRow(
    "python-finance",
    "control",
    "boolean-tests",
    `${code}\n\n${source}`,
    `${code}\n\n${sourceVi}`,
  );
  const body = structuredReading(lesson, lesson.id)!;
  assert(body[0].includes(code) && body[1].includes(code));
  assert(body[0].endsWith(source) && body[1].endsWith(sourceVi));
  assert.match(disclosure(body[0])[0]!.content, /True, False, False/);
  assert.match(body[1], /## Tự luyện tập/);
});

test("a repeated in-reading slider becomes a companion link and a matching static theory figure", () => {
  const row = readingRow(
    "microeconomics",
    "monopoly",
    "optimal-price",
    "Definition.\n\n## Worked example\n\nQuantity is 16.\n\n## Explore the figure\n\nTry the slider.\n\n::economics-lab monopoly\n\nFurther reading: [Reference](/resource).",
    "Định nghĩa.\n\n## Ví dụ có lời giải\n\nSản lượng là 16.\n\n## Khám phá trên biểu đồ\n\nThử thanh chỉnh.\n\n::economics-lab monopoly\n\nĐọc thêm: [Tài liệu](/resource).",
  );
  const body = structuredReading(row, row.id)!;
  for (const text of body) {
    assert(!text.includes("::economics-lab"));
    assert.match(text, /^::reading-figure micro-monopoly-quantity-price$/m);
    assert(
      text.includes(
        "/courses/microeconomics/sessions/microeconomics-monopoly-lab-monopoly",
      ),
    );
    assert.match(text, /\]\(\/resource\)\.$/);
  }
});

test("an existing worked clinic hides its answer without hiding the problem", () => {
  const row = readingRow(
    "microeconomics",
    "foundations",
    "opportunity-workshop",
    "## Fully worked example\n\nOne example.\n\n## Solve a second case\n\nThe new problem.\n\n## Check your reasoning\n\n**Result:** 44.",
    "## Bài giải mẫu\n\nVí dụ.\n\n## Tự giải một trường hợp khác\n\nĐề bài mới.\n\n## Đối chiếu lời giải\n\n**Kết quả:** 44.",
  );
  const body = structuredReading(row, row.id)!;
  assert.match(disclosure(body[0])[0]!.content, /\*\*Result:\*\* 44\./);
  assert.match(disclosure(body[1])[0]!.content, /\*\*Kết quả:\*\* 44\./);
  assert(
    readingBlocks(body[0])
      .find(({ kind }) => kind === "text")
      ?.content.includes("The new problem."),
  );
});

test("the registered UEL readings use authored definitions, worked cases and evidence prompts", () => {
  for (const { id, materials } of completedUELCourses) {
    for (const module of buildUelCourse(id, materials).modules) {
      for (const session of module.sessions.filter(
        ({ key, type }) => type === "LESSON_TEXT" && key.endsWith("-concept"),
      )) {
        const row = readingRow(
          id,
          module.material.key,
          session.key,
          session.content,
          session.contentVi,
        );
        const revised = structuredReading(row, row.id)!;
        const topic = module.material.topics.find(
          ({ key }) => session.key === `${key}-concept`,
        )!;
        for (const lang of [0, 1] as const) {
          const text = revised[lang];
          assert(
            text.includes(topic.definition[lang]) &&
              text.includes(topic.example[lang]),
          );
          assert(text.includes(topic.boundary[lang]));
          assert(disclosure(text)[0]!.content.includes(topic.evidence[lang]));
        }
      }
    }
  }
});

test("studios show a numeric comparison and practice in both languages without forcing a chart", () => {
  for (const studio of studyLabCatalog) {
    for (const lang of [0, 1] as const) {
      const reading = studioReading(studio, lang);
      assert(reading.includes(studio.definition[lang]));
      assert(reading.includes(studio.examples[1][0][lang]));
      assert.equal(disclosure(reading).length, 1, studio.id);
      assert(!reading.includes("::study-lab"), studio.id);
      assert(
        !/\b(?:NaN|undefined|Infinity)\b/.test(
          disclosure(reading)[0]!.content.replaceAll("`NaN`", ""),
        ),
        studio.id,
      );
    }
  }
});

test("new quantitative figures use valid plot marks and match the lesson values", () => {
  const demand =
    structuredReadingFigures["macro-demand-shift-crossing"].panels[0]!;
  assert.deepEqual(
    demand.plot.frames[0]!.points?.map(({ at }) => at),
    [
      [100, 100],
      [120, 110],
    ],
  );
  const monopoly =
    structuredReadingFigures["micro-monopoly-quantity-price"].panels[0]!;
  assert.deepEqual(
    monopoly.plot.frames[0]!.points?.map(({ at }) => at),
    [
      [16, 8],
      [16, 24],
    ],
  );
  for (const { plot } of [
    demand,
    monopoly,
    ...structuredReadingFigures["research-balance-distribution"].panels,
  ]) {
    for (const mark of [
      ...(plot.frames[0]!.lines ?? []),
      ...(plot.frames[0]!.points ?? []),
    ])
      assert(mark.tone >= 0 && mark.tone <= 2);
  }
});
