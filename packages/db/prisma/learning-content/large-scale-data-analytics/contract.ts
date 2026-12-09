import { bilingual } from "../economics-sessions";
import { readingSection } from "../reading-structure";

export const b = (en: string, vi: string) => [en, vi] as const;
export const courseFiles =
  "/course-materials/practice/large-scale-data-analytics";
export const pythonFence = (code: string) => "```python\n" + code + "\n```";
export const outputFence = (output: string) => "```text\n" + output + "\n```";

export function sectionBrief(
  title: ReturnType<typeof b>,
  topics: readonly ReturnType<typeof b>[],
  context: ReturnType<typeof b>,
  outcome: ReturnType<typeof b>,
) {
  const body = bilingual((lang) =>
    [
      readingSection(
        b("Topics covered", "Nội dung chương"),
        topics.map((topic) => "- " + topic[lang]).join("\n"),
        lang,
      ),
      readingSection(b("Case", "Tình huống"), context[lang], lang),
      readingSection(
        b("What you will do", "Kết quả cần đạt"),
        outcome[lang],
        lang,
      ),
    ].join("\n\n"),
  );
  return {
    key: "introduction",
    type: "LESSON_INTRODUCTION" as const,
    title: title[0],
    titleVi: title[1],
    content: body[0],
    contentVi: body[1],
    estimatedMinutes: 8,
  };
}
