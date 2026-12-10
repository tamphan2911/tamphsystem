import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import { readingBody, readingSection } from "../reading-structure";

export const baCourseId = "business-analysis";
export const baPractice = "/course-materials/practice/" + baCourseId;
export const t = (en: string, vi: string): Bilingual => [en, vi];
export const baTextbook = {
  author:
    "Debra Paul, James Cadle, Malcolm Eva, Craig Rollason, and Jonathan Hunsley",
  title: "Business Analysis",
  edition: ["Fourth edition, BCS, 2020", "Ấn bản thứ tư, BCS, 2020"],
  url: "https://www.oreilly.com/library/view/business-analysis-4th/9781780175126/",
} as const;

export function reading(title: string, url: string, focus: Bilingual) {
  const source = `[Source](${url})`;
  return t(
    `**${title}**. ${source}. ${focus[0]}`,
    `**${title}** (tiếng Anh). ${source}. ${focus[1]}`,
  );
}

export function chapter(
  number: number,
  section: string,
  focus: Bilingual,
  companion: readonly [page: number, task: string, focus: Bilingual],
) {
  const [page, task, question] = companion;
  const open = reading(
    `IIBA, The Business Analysis Standard, v2.0: ${task}`,
    "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf#page=" +
      page,
    question,
  );
  const citation = `Paul et al., Business Analysis, 4e, ch. ${number}: ${section}`;
  return t(
    `**Textbook (optional): ${citation}.** ${focus[0]}\n\n${open[0]}`,
    `**Giáo trình (tham khảo): ${citation}.** ${focus[1]}\n\n${open[1]}`,
  );
}

export function baIntroduction(
  title: Bilingual,
  topics: readonly Bilingual[],
  context: Bilingual,
  outcome: Bilingual,
) {
  const [content, contentVi] = bilingual((lang) =>
    [
      readingSection(
        t("Topics covered", "Nội dung chương"),
        topics.map((topic) => "- " + topic[lang]).join("\n"),
        lang,
      ),
      readingSection(t("Case", "Tình huống"), context[lang], lang),
      readingSection(
        t("What you will do", "Kết quả cần đạt"),
        outcome[lang],
        lang,
      ),
    ].join("\n\n"),
  );
  return {
    key: "introduction",
    title: title[0],
    titleVi: title[1],
    type: "LESSON_INTRODUCTION" as const,
    content,
    contentVi,
    estimatedMinutes: 8,
  };
}

export function baLesson(input: {
  key: string;
  title: Bilingual;
  concept: Bilingual;
  method: Bilingual;
  reading?: Bilingual;
  worked: Bilingual;
  variation: Bilingual;
  practice: readonly [Bilingual, Bilingual];
  check: readonly [Bilingual, Bilingual, Bilingual, Bilingual];
  minutes: number;
  workshop?: boolean;
}) {
  const [prompt, ...options] = input.check;
  const position = Array.from(input.key).reduce(
    (sum, character) => (sum * 31 + character.charCodeAt(0)) % options.length,
    0,
  );
  const orderedOptions = [
    ...options.slice(options.length - position),
    ...options.slice(0, options.length - position),
  ];
  return note(
    input.key,
    input.title,
    bilingual((lang) =>
      readingBody(
        {
          concept: input.concept[lang],
          method: input.method[lang],
          assignedReading: input.reading?.[lang],
          worked: input.worked[lang],
          variation: input.variation[lang],
          practice: input.practice,
        },
        lang,
      ),
    ),
    prompt,
    orderedOptions,
    { minutes: input.minutes, workshop: input.workshop, correct: position },
  );
}
