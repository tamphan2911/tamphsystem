import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import { readingBody, type ReadingPractice } from "../reading-structure";

export const t = (en: string, vi: string): Bilingual => [en, vi];
export const crowdCourseId = "crowdfunding-and-crowd-markets";
export const crowdPractice = "/course-materials/practice/" + crowdCourseId;
export const crowdModelsSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_2";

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
