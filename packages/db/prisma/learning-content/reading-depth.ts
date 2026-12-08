import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";
import {
  readingBody,
  readingComparisonHeading,
  readingComparisonPrefix,
  readingHeadings,
  readingLimitsHeading,
  type Locale,
  type ReadingPractice,
} from "./reading-structure";
import { readingVariationLabels } from "./reading-variation-labels";

export type ReadingExpansion = {
  concept: Bilingual;
  method: Bilingual;
  worked: Bilingual;
  variation: Bilingual;
  practice: ReadingPractice;
};

export const readingDepthVersion = "reading-depth-v2:";

export const p = (en: string, vi: string): Bilingual => [en, vi];

export function deepen(
  concept: Bilingual,
  method: Bilingual,
  worked: Bilingual,
  variation: Bilingual,
  question: Bilingual,
  solution: Bilingual,
): ReadingExpansion {
  return { concept, method, worked, variation, practice: [question, solution] };
}

const sections = ["concept", "method", "worked", "variation"] as const;
const headings = [
  [/^## Concept and context$/, /^## Khái niệm và bối cảnh$/],
  [/^## How it works$/, /^## Cơ chế và cách áp dụng$/],
  [
    /^## (?:Worked example|Step 1: One calculation)$/,
    /^## (?:Ví dụ (?:có lời giải|từng bước|áp dụng)|Bước 1: Một phép tính)$/,
  ],
  [
    /^## (?:What changes\?|Try a variation|Try it before checking)$/,
    /^## (?:Điều gì thay đổi\?|Tự áp dụng|Tự làm trước khi xem kết quả)$/,
  ],
  [/^## Try it yourself$/, /^## Tự luyện tập$/],
] as const;

const variationTitles = ([0, 1] as const).map(
  (lang) =>
    new Set([
      readingComparisonHeading[lang],
      readingHeadings.variation[lang],
      readingLimitsHeading[lang],
      ...Object.values(readingVariationLabels).map((label) => label[lang]),
    ]),
);

function isVariationHeading(line: string, lang: Locale, heading: Bilingual) {
  if (!line.startsWith("## ")) return false;
  const title = line.slice(3);
  return (
    headings[3][lang].test(line) ||
    variationTitles[lang]!.has(title) ||
    title === heading[lang] ||
    title.startsWith(readingComparisonPrefix[lang])
  );
}

export function readingProseLines(markdown: string) {
  let fence: string | undefined;
  let answer = false;
  return markdown.split(/\r?\n/).map((line) => {
    const delimiter = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (delimiter?.[1]?.startsWith(fence) && !delimiter[2]?.trim())
        fence = undefined;
      return "";
    }
    if (delimiter) {
      fence = delimiter[1];
      return "";
    }
    if (line === "::reading-answer") answer = true;
    if (line === "::end-reading-answer") {
      answer = false;
      return "";
    }
    return answer ? "" : line;
  });
}

export function readingProseWordCount(markdown: string | null) {
  return (
    readingProseLines(markdown ?? "")
      .filter((line) => !/^(?:#|::|!\[|[ \t]{4})/.test(line))
      .join("\n")
      .replace(/\]\([^)]+\)/g, "]")
      .match(/\p{L}[\p{L}'’-]*/gu)?.length ?? 0
  );
}

function appendExistingPractice(
  markdown: string,
  addition: ReadingPractice,
  lang: Locale,
) {
  const text = readingProseLines(markdown);
  const practiceIndex = text.findIndex((line) => headings[4][lang].test(line));
  if (practiceIndex < 0) return null;
  const references = text.findIndex(
    (line, index) =>
      index > practiceIndex &&
      /^(?:## )?(?:Further reading|Đọc thêm|References|Tài liệu tham khảo)(?:\s|:|$)/i.test(
        line,
      ),
  );
  const exercise = [
    lang ? "### Bài vận dụng" : "### Transfer exercise",
    addition[0][lang],
    "::reading-answer",
    addition[1][lang],
    "::end-reading-answer",
  ].join("\n\n");
  return {
    practiceIndex,
    insertAt: references < 0 ? text.length : references,
    exercise,
  };
}

export function expandReading(
  markdown: string,
  content: ReadingExpansion,
  lang: Locale,
  preserveAs: "notes" | "worked" = "notes",
  variationHeading: Bilingual = readingHeadings.variation,
) {
  const text = readingProseLines(markdown);
  const original = markdown.split("\n");
  const indices = headings.map((labels, section) =>
    text.findIndex((line) =>
      section === 3
        ? isVariationHeading(line, lang, variationHeading)
        : labels[lang].test(line),
    ),
  );
  const present = indices.filter((index) => index >= 0);
  const practice = appendExistingPractice(markdown, content.practice, lang);
  const coherent =
    practice &&
    indices[0] !== -1 &&
    indices[2] !== -1 &&
    present.every((index, i) => i === 0 || index > present[i - 1]!);
  if (!coherent || !practice) {
    return readingBody(
      {
        concept: content.concept[lang],
        method: content.method[lang],
        worked:
          preserveAs === "worked" && markdown.trim()
            ? markdown + "\n\n" + content.worked[lang]
            : content.worked[lang],
        variation: content.variation[lang],
        variationHeading,
        practice: content.practice,
        further:
          preserveAs === "notes" && markdown.trim()
            ? (lang
                ? "## Nội dung gốc của buổi học\n\n"
                : "## Original lesson notes\n\n") + markdown
            : undefined,
      },
      lang,
    );
  }

  const insertions = new Map<number, string[]>();
  for (const [i, section] of sections.entries()) {
    const end =
      indices.slice(i + 1).find((index) => index >= 0) ??
      practice.practiceIndex;
    let insertAt = end;
    if (indices[i]! >= 0) {
      const figure = text.findIndex(
        (line, index) =>
          index > indices[i]! &&
          index < end &&
          /^::(?:reading-figure |economics-lab |research-mix|study-lab )/.test(
            line,
          ),
      );
      if (figure >= 0) insertAt = figure;
    }
    const passage =
      indices[i]! >= 0
        ? content[section][lang]
        : "## " +
          (section === "variation"
            ? variationHeading
            : readingHeadings[section])[lang] +
          "\n\n" +
          content[section][lang];
    insertions.set(insertAt, [...(insertions.get(insertAt) ?? []), passage]);
  }
  insertions.set(practice.insertAt, [
    ...(insertions.get(practice.insertAt) ?? []),
    practice.exercise,
  ]);
  // Splice new paragraphs around the source lines without rewriting the saved prose or fences.
  for (const [index, passages] of [...insertions.entries()].sort(
    ([a], [b]) => b - a,
  )) {
    original.splice(index, 0, "", passages.join("\n\n"), "");
  }
  return original.join("\n");
}
