import { independentPractice } from "../reading-structure";
import { mlTeachingFirst } from "./ml-teaching-first";
import { mlTeachingSecond } from "./ml-teaching-second";
import type { TeachingUnit } from "./ml-teaching-types";

export const mlTeaching = { ...mlTeachingFirst, ...mlTeachingSecond };
export type MlTeachingKey = keyof typeof mlTeaching;
const locales = [0, 1] as const;
const machineLearningCourse = "machine-learning";

function table(unit: TeachingUnit, lang: 0 | 1) {
  const rows = unit.table.rows.map((row) =>
    row.map((cell) =>
      typeof cell !== "string"
        ? cell[lang]
        : lang
          ? cell.replace(/(-?\d+)\.(\d+)/g, "$1,$2")
          : cell,
    ),
  );
  return [
    unit.table.headers.map((header) => header[lang]),
    unit.table.headers.map(() => "---"),
    ...rows,
  ]
    .map((row) => "| " + row.join(" | ") + " |")
    .join("\n");
}

export function mlTeachingUpdates() {
  return Object.entries(mlTeaching).flatMap(([key, record]) => {
    const unit: TeachingUnit = record;
    const sectionId = machineLearningCourse + "-" + key;
    const evidence = locales.map(
      (lang) => unit.problem[lang] + "\n\n" + table(unit, lang),
    );
    const walk = locales.map((lang) =>
      unit.steps.map((step, i) => i + 1 + ". " + step[lang]).join("\n\n"),
    );
    const check = {
      prompt: "Use the figures in the lesson above. " + unit.exercise[0],
      promptVi: "Dựa vào số liệu ở phần trên. " + unit.exercise[1],
      options: unit.choices.map(([en]) => en),
      optionsVi: unit.choices.map(([, vi]) => vi),
      correct: 0,
      explanation: unit.answer[0],
      explanationVi: unit.answer[1],
    };
    const caseHeading = [
      "## Case and variables",
      "## Tình huống và các biến",
    ] as const;
    const path = (suffix: string) =>
      sectionId + "-" + unit.concept + "-" + suffix;
    const sections = (lang: 0 | 1) =>
      [
        caseHeading[lang],
        evidence[lang],
        lang ? "## Bắt đầu từ đâu?" : "## Where to start",
        unit.steps[0][lang],
        lang
          ? "## Khi nào kết luận thay đổi?"
          : "## Where the conclusion can change",
        unit.boundary[lang],
        ...(unit.source
          ? [
              lang
                ? "## Đọc thêm đúng phần đang học"
                : "## Reading for this lesson",
              "[" +
                unit.source[0] +
                "](" +
                unit.source[1] +
                ") (" +
                (lang ? "tiếng Anh" : "English") +
                "). " +
                unit.source[2][lang],
            ]
          : []),
      ].join("\n\n");
    const worked = (lang: 0 | 1) =>
      [
        caseHeading[lang],
        evidence[lang],
        lang ? "## Đối chiếu phép tính" : "## Check the calculation",
        walk[lang],
        independentPractice([unit.exercise, unit.answer], lang),
        unit.boundary[lang],
      ].join("\n\n");
    const practice = (lang: 0 | 1) =>
      [
        lang
          ? "## Bài thực hành trên bộ số mới"
          : "## Work a fresh set of inputs",
        unit.worksheet.setup[lang],
        lang ? "## Việc cần làm" : "## Tasks",
        unit.worksheet.tasks
          .map((task, i) => i + 1 + ". " + task[lang])
          .join("\n\n"),
        (lang
          ? "[Tải phiếu thực hành và đáp án (PDF tiếng Việt)]"
          : "[Download the worksheet and answer key (English PDF)]") +
          "(/course-materials/further-reading/machine-learning-" +
          key +
          "-" +
          (lang ? "vi" : "en") +
          ".pdf)",
        lang
          ? "## Tự kiểm tra trước khi xem lời giải"
          : "## Check your work before looking at the answer",
        "::reading-answer",
        unit.worksheet.checks.map((answer) => answer[lang]).join("\n\n"),
        "::end-reading-answer",
      ].join("\n\n");
    return [
      {
        id: path("concept"),
        title: unit.title[0],
        titleVi: unit.title[1],
        content: sections(0),
        contentVi: sections(1),
        estimatedMinutes: 12,
      },
      {
        id: path("worked"),
        title: "Worked example: " + unit.title[0],
        titleVi: "Ví dụ có lời giải: " + unit.title[1],
        content: worked(0),
        contentVi: worked(1),
        completionCheck: check,
        estimatedMinutes: 15,
      },
      {
        id: path("practice"),
        title: unit.worksheet.title[0],
        titleVi: unit.worksheet.title[1],
        content: practice(0),
        contentVi: practice(1),
        estimatedMinutes: 19,
      },
    ];
  });
}

export function mlWorksheetData() {
  return Object.entries(mlTeaching).flatMap(([key, record]) =>
    locales.map((lang) => ({
      file: "machine-learning-" + key + "-" + (lang ? "vi" : "en"),
      language: lang ? "vi" : "en",
      title: record.worksheet.title[lang],
      setup: record.worksheet.setup[lang],
      course: lang ? "Học máy" : "Machine Learning",
      model: record.title[lang],
      method: record.steps.map((step) => step[lang]),
      source: "source" in record ? [record.source[0], record.source[1]] : null,
      tasks: record.worksheet.tasks.map((task) => task[lang]),
      checks: record.worksheet.checks.map((answer) => answer[lang]),
      connections: record.boundary[lang],
    })),
  );
}
