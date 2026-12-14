import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import { readingBody, type ReadingPractice } from "../reading-structure";

export const fintechCourseId = "fintech-entrepreneurship";
export const fintechPractice = `/course-materials/practice/${fintechCourseId}`;
export const fintechExitReading =
  "https://www.bis.org/publications/202512-guidelines-principles-sound-management-third-party-risk.pdf#page=20";
export const t = (en: string, vi: string): Bilingual => [en, vi];

const book =
  "https://www.oreilly.com/library/view/running-lean-3rd/9781098108762/";
export const fintechTextbook = {
  author: "Ash Maurya",
  title: "Running Lean",
  edition: t("Third edition, O’Reilly, 2022", "Ấn bản thứ ba, O’Reilly, 2022"),
  url: book + "titlepage01.html",
} as const;

export const sources = {
  alternatives: book + "ch02.html",
  canvas: book + "ch01.html",
  introductionPdf:
    "https://s3.amazonaws.com/leancanvas_production/cms/RL3E_INTRODUCTION.pdf",
  validation: book + "ch06.html",
  viability: book + "ch03.html",
  interview: book + "ch08.html",
  switchDesign: book + "ch09.html",
  feasibility: book + "ch04.html",
  pitch: book + "ch05.html",
  payments: "https://www.bis.org/committees/cpmi/glossary",
  finance:
    "https://openstax.org/books/entrepreneurship/pages/9-1-overview-of-entrepreneurial-finance-and-accounting-strategies",
  credit:
    "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cri/10",
} as const;

export function source(url: string, label: string, task: Bilingual) {
  return t(
    `${label}. [Source](${url}). ${task[0]}`,
    `${label} (tiếng Anh). [Source](${url}). ${task[1]}`,
  );
}

export function fintechLesson(input: {
  key: string;
  title: Bilingual;
  concept: Bilingual;
  method: Bilingual;
  worked: Bilingual;
  variation: Bilingual;
  reading?: Bilingual;
  readingBeforeExample?: boolean;
  limits?: Bilingual;
  practice: ReadingPractice;
  check: readonly [
    prompt: Bilingual,
    correct: Bilingual,
    ...distractors: [Bilingual, Bilingual],
  ];
  explanation: Bilingual;
  minutes: number;
  workshop?: boolean;
}) {
  const [prompt, ...options] = input.check;
  const correct = Array.from(input.key).reduce(
    (value, char) => (value * 31 + char.charCodeAt(0)) % options.length,
    0,
  );
  const ordered = [
    ...options.slice(options.length - correct),
    ...options.slice(0, options.length - correct),
  ];
  return note(
    input.key,
    input.title,
    bilingual((lang) =>
      readingBody(
        {
          concept: input.concept[lang],
          method: input.method[lang],
          limits: input.limits?.[lang],
          assignedReading: input.readingBeforeExample
            ? input.reading?.[lang]
            : undefined,
          worked: input.worked[lang],
          variation: input.variation[lang],
          practice: input.practice,
          further: input.readingBeforeExample
            ? undefined
            : input.reading?.[lang],
        },
        lang,
      ),
    ),
    prompt,
    ordered,
    {
      correct,
      explanation: input.explanation,
      minutes: input.minutes,
      workshop: input.workshop,
    },
  );
}
