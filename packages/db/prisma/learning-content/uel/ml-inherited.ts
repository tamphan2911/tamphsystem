import { independentPractice } from "../reading-structure";
import {
  mlInheritedLearning,
  type MlInheritedCase,
} from "./ml-inherited-learning";
import { mlFence } from "./machine-learning-remaster";

const tracks = ["concept", "worked", "practice"] as const;

export function mlInheritedUpdates() {
  return Object.entries(mlInheritedLearning).flatMap(([key, record]) => {
    const lesson: MlInheritedCase = record;
    return tracks.map((track) => {
      const title = (lang: 0 | 1) =>
        (track === "worked"
          ? lang
            ? "Ví dụ có lời giải: "
            : "Worked example: "
          : track === "practice"
            ? lang
              ? "Thực hành Python: "
              : "Python practice: "
            : "") + lesson.title[lang];

      const body = (lang: 0 | 1) => {
        if (track === "concept")
          return [
            lang ? "## Khái niệm" : "## Concept",
            lesson.concept[lang],
            lang ? "## Cách áp dụng" : "## How to apply it",
            lesson.method[lang],
            lang ? "## Khi nào cần thận trọng?" : "## Limits",
            lesson.limit[lang],
            ...(lesson.reading
              ? [
                  lang ? "## Đọc thêm (tiếng Anh)" : "## Related reading",
                  `[${lesson.reading.title}](${lesson.reading.url}). ${lesson.reading.use[lang]}`,
                ]
              : []),
          ].join("\n\n");
        if (track === "worked")
          return [
            lang ? "## Dữ liệu tình huống" : "## Case inputs",
            lesson.scenario[lang],
            lang ? "## Từ dữ liệu đến kết quả" : "## From inputs to result",
            lesson.walkthrough[lang],
            mlFence(`${lesson.code}\n\nprint(${lesson.sample})`),
            mlFence(lesson.sampleOutput, "text"),
          ].join("\n\n");
        return independentPractice(
          [
            [
              `Use the following function to do the work in Python.\n\n${mlFence(lesson.code)}\n\n${lesson.task[0]}`,
              `Dùng hàm sau để làm bài bằng Python.\n\n${mlFence(lesson.code)}\n\n${lesson.task[1]}`,
            ],
            [
              `${mlFence(lesson.expected, "text")}\n\n${lesson.answer[0]}`,
              `${mlFence(lesson.expected, "text")}\n\n${lesson.answer[1]}`,
            ],
          ],
          lang,
        );
      };
      const [prompt, correct, distractor] = lesson.checks;
      return {
        id: `machine-learning-learning-${key}-${track}`,
        title: title(0),
        titleVi: title(1),
        content: body(0),
        contentVi: body(1),
        estimatedMinutes:
          track === "concept" ? 9 : track === "worked" ? 13 : 17,
        completionCheck:
          track === "worked"
            ? {
                prompt: prompt[0],
                promptVi: prompt[1],
                options: [distractor[0], correct[0]],
                optionsVi: [distractor[1], correct[1]],
                correct: 1,
                explanation: lesson.walkthrough[0],
                explanationVi: lesson.walkthrough[1],
              }
            : undefined,
      };
    });
  });
}
