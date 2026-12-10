import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import {
  readingBody,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

export const t = (en: string, vi: string): Bilingual => [en, vi];
export const crowdCourseId = "crowdfunding-and-crowd-markets";
export const crowdPractice = "/course-materials/practice/" + crowdCourseId;
export const crowdModelsSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_2";

export function crowdIntroduction(input: {
  title: Bilingual;
  topics: readonly Bilingual[];
  context: Bilingual;
  outcome: Bilingual;
}) {
  const body = bilingual((lang) =>
    [
      readingSection(
        t("Topics covered", "Nội dung chương"),
        input.topics.map((topic) => "- " + topic[lang]).join("\n"),
        lang,
      ),
      readingSection(t("Case", "Tình huống"), input.context[lang], lang),
      readingSection(
        t("What you will do", "Kết quả cần đạt"),
        input.outcome[lang],
        lang,
      ),
    ].join("\n\n"),
  );
  return {
    key: "introduction",
    type: "LESSON_INTRODUCTION" as const,
    title: input.title[0],
    titleVi: input.title[1],
    content: body[0],
    contentVi: body[1],
    estimatedMinutes: 8,
  };
}

export function crowdLesson(input: {
  key: string;
  title: Bilingual;
  concept: Bilingual;
  method: Bilingual;
  worked: Bilingual;
  variationTitle: Bilingual;
  variation: Bilingual;
  practice: ReadingPractice;
  check: readonly [Bilingual, Bilingual, Bilingual, Bilingual];
  assignedReading?: Bilingual;
  further?: Bilingual;
  minutes: number;
  workshop?: boolean;
}) {
  const [question, ...answers] = input.check;
  return note(
    input.key,
    input.title,
    bilingual((lang) =>
      readingBody(
        {
          concept: input.concept[lang],
          method: input.method[lang],
          assignedReading: input.assignedReading?.[lang],
          worked: input.worked[lang],
          variationHeading: input.variationTitle,
          variation: input.variation[lang],
          practice: input.practice,
          further: input.further?.[lang],
        },
        lang,
      ),
    ),
    question,
    answers,
    { minutes: input.minutes, workshop: input.workshop },
  );
}
