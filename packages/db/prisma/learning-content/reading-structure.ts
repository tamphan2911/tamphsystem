import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";

export type Locale = 0 | 1;
export type ReadingPractice = readonly [
  question: Bilingual,
  solution: Bilingual,
];

export function readingSection(
  heading: Readonly<Bilingual>,
  text: string,
  lang: Locale,
) {
  return `## ${heading[lang]}\n\n${text}`;
}

export const readingHeadings = {
  concept: ["Concept and context", "Khái niệm và bối cảnh"],
  method: ["How it works", "Cơ chế và cách áp dụng"],
  worked: ["Worked example", "Ví dụ có lời giải"],
  variation: ["A different case", "Tình huống đối chiếu"],
  practice: ["Try it yourself", "Tự luyện tập"],
} satisfies Record<string, Bilingual>;

export const readingLimitsHeading: Bilingual = [
  "Limits and exceptions",
  "Giới hạn và ngoại lệ",
];

export const readingComparisonHeading: Bilingual = [
  "Comparing the scenarios",
  "So sánh các tình huống",
];

export const readingComparisonPrefix: Bilingual = [
  "Scenario comparison: ",
  "So sánh tình huống: ",
];

export function independentPractice(
  attempt: ReadingPractice,
  lang: Locale,
  heading: Readonly<Bilingual> = readingHeadings.practice,
) {
  return [
    readingSection(heading, attempt[0][lang], lang),
    "::reading-answer",
    attempt[1][lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export function readingBody(
  parts: {
    concept: string;
    method?: string;
    limits?: string;
    assignedReading?: string;
    worked: string;
    visual?: string;
    variation: string;
    variationHeading?: Bilingual;
    practice: ReadingPractice;
    further?: string;
  },
  lang: Locale,
) {
  return [
    readingSection(readingHeadings.concept, parts.concept, lang),
    parts.method && readingSection(readingHeadings.method, parts.method, lang),
    parts.limits && readingSection(readingLimitsHeading, parts.limits, lang),
    parts.assignedReading,
    readingSection(readingHeadings.worked, parts.worked, lang),
    parts.visual,
    readingSection(
      parts.variationHeading ?? readingHeadings.variation,
      parts.variation,
      lang,
    ),
    independentPractice(parts.practice, lang),
    parts.further,
  ]
    .filter(Boolean)
    .join("\n\n");
}
