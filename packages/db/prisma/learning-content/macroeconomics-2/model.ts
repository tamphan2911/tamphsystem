import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import { readingBody, type ReadingPractice } from "../reading-structure";
import { macroTwoModelLimits } from "./model-limits";
import type { MacroTwoKey } from "./review";

export const t = (en: string, vi: string): Bilingual => [en, vi];
export const macroTwoId = "macroeconomics-2";
export const core = "https://books.core-econ.org/the-economy/macroeconomics/";
export const macroTwoPractice = "/course-materials/practice/" + macroTwoId;

type Check = readonly [
  prompt: Bilingual,
  correct: number,
  ...answers: Bilingual[],
];

export function macroTwoLesson(input: {
  key: string;
  title: Bilingual;
  concept: Bilingual;
  method: Bilingual;
  worked: Bilingual;
  variation: Bilingual;
  variationTitle: Bilingual;
  practice: ReadingPractice;
  check: Check;
  reading?: ({ path: string } | { url: string }) & {
    label: string;
    task: Bilingual;
  };
  lab?: NonNullable<Parameters<typeof note>[5]>["lab"];
  workshop?: boolean;
  minutes: number;
}) {
  const {
    key,
    title,
    concept,
    method,
    worked,
    variation,
    variationTitle,
    practice,
    check,
    reading,
    lab,
    workshop,
    minutes,
  } = input;
  const [question, correct, ...answers] = check;
  return note(
    key,
    title,
    bilingual((lang) =>
      readingBody(
        {
          concept: concept[lang],
          method: method[lang],
          limits: macroTwoModelLimits[key]?.[lang],
          worked: worked[lang],
          variation: variation[lang],
          variationHeading: variationTitle,
          practice,
          visual: lab ? `::economics-lab ${lab}` : undefined,
          assignedReading:
            reading &&
            `${lang ? "Bài đọc (tiếng Anh)" : "Assigned reading"}: [${"path" in reading ? "CORE Econ, " : ""}${reading.label}](${"path" in reading ? core + reading.path : reading.url}). ${reading.task[lang]}`,
        },
        lang,
      ),
    ),
    question,
    answers,
    { lab, workshop, minutes, correct },
  );
}

export type MacroTwoModule = {
  key: MacroTwoKey;
  title: Bilingual;
  lessons: ReturnType<typeof macroTwoLesson>[];
};
