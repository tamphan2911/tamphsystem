import type { Bilingual as Text } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { readingLink, type ReadingFile } from "../reading-guides";

export const p = (en: string, vi: string): Text => [en, vi];
export type Opening = {
  title: Text;
  objective: Text;
  theory: readonly (readonly [Text, Text])[];
  comparison: readonly (readonly [Text, Text])[];
  example: Text;
  practice: ReadingPractice;
  next: Text;
  readings?: readonly (
    ReadingFile | { label: Text; path: string; focus: Text }
  )[];
  readingFocus?: Text;
  reference?: { name: string; url: string };
  lab?: string;
};

export const openingId = (course: string, key: string) =>
  `${course}-${key}-${course === "macroeconomics-1" ? "policy-introduction-v1" : "introduction"}`;

export const openingNotesPath = (course: string, key: string, lang: 0 | 1) =>
  `/course-materials/further-reading/opening-${course}-${key}-${lang ? "vi" : "en"}.pdf`;

export function openingBody(
  course: string,
  key: string,
  plan: Opening,
  lang: 0 | 1,
) {
  const downloads =
    plan.readings?.map((part) =>
      typeof part === "string"
        ? `- ${readingLink(part, lang)}`
        : `- [${part.label[lang]}](${part.path}) ${part.focus[lang]}`,
    ) ?? [];
  if (!downloads.length) {
    downloads.push(
      `- [${lang ? "Tải bài đọc do khóa học biên soạn (PDF tiếng Việt)" : "Download the original course reading (English PDF)"}](${openingNotesPath(course, key, lang)})`,
    );
    if (plan.reference)
      downloads.push(
        lang
          ? `Tài liệu tham khảo, không bắt buộc: [${plan.reference.name}](${plan.reference.url}) (tiếng Anh). Bản PDF ở trên là bài đọc của khóa học, không phải bản sao giáo trình.`
          : `Optional reference: [${plan.reference.name}](${plan.reference.url}) (English). The PDF above is the course reading, not a textbook extract.`,
      );
  }
  return [
    readingSection(
      p("Learning objective", "Mục tiêu học tập"),
      plan.objective[lang],
      lang,
    ),
    ...plan.theory.map(([label, prose]) =>
      readingSection(label, prose[lang], lang),
    ),
    `::reading-figure opening-${course}-${key}`,
    readingSection(
      p("Worked example", "Ví dụ có lời giải"),
      plan.example[lang],
      lang,
    ),
    plan.lab ? `::economics-lab ${plan.lab}` : null,
    independentPractice(plan.practice, lang),
    readingSection(
      p("Reading downloads", "Tải tài liệu đọc"),
      [
        ...(plan.readingFocus ? [plan.readingFocus[lang]] : []),
        ...downloads,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p("Where to go next", "Trình tự học tiếp theo"),
      plan.next[lang],
      lang,
    ),
  ]
    .filter(Boolean)
    .join("\n\n");
}
