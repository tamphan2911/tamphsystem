import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import {
  independentPractice,
  readingBody,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

export const webCourseId = "web-design-and-security";
export const webPractice = `/course-materials/practice/${webCourseId}`;
export const p = (en: string, vi: string): Bilingual => [en, vi];

const mdn = "https://developer.mozilla.org/en-US/docs/";
const publisher =
  "https://www.oreilly.com/library/view/learning-web-design/9781098137670/";
export const webTextbook = {
  title: "Learning Web Design",
  author: "Jennifer Niederst Robbins",
  edition: p("Sixth edition, O’Reilly, 2025", "Ấn bản thứ sáu, O’Reilly, 2025"),
  url: publisher,
};
export const webSources = {
  bookWeb: publisher + "LWD6_ch02_How_the_Web_Works.xhtml",
  web:
    mdn +
    "Learn_web_development/Getting_started/Web_standards/How_the_web_works",
  url: mdn + "Learn_web_development/Howto/Web_mechanics/What_is_a_URL",
  http: mdn + "Web/HTTP/Guides/Overview",
  methods: mdn + "Web/HTTP/Reference/Methods",
  status: mdn + "Web/HTTP/Reference/Status",
  origin: mdn + "Web/Security/Same-origin_policy",
  media: mdn + "Web/HTTP/Guides/MIME_types",
  localServer:
    mdn +
    "Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server",
  network: "https://developer.chrome.com/docs/devtools/network/",
} as const;

type Check = readonly [
  prompt: Bilingual,
  correct: Bilingual,
  other1: Bilingual,
  other2: Bilingual,
];
type WebReading = {
  key: string;
  title: Bilingual;
  theory: readonly [
    definition: Bilingual,
    mechanism: Bilingual,
    limits: Bilingual,
  ];
  source: readonly [url: string, focus: Bilingual];
  worked: Bilingual;
  contrast: Bilingual;
  practice: ReadingPractice;
  check: Check;
  explanation: Bilingual;
  workshop?: boolean;
};

export function webLesson(input: WebReading) {
  const [question, ...choices] = input.check;
  const correct =
    [...input.key].reduce((n, char) => n + char.charCodeAt(0), 0) %
    choices.length;
  [choices[0], choices[correct]] = [choices[correct]!, choices[0]!];
  return note(
    input.key,
    input.title,
    bilingual((lang) =>
      readingBody(
        {
          concept: input.theory[0][lang],
          method: input.theory[1][lang],
          limits: input.theory[2][lang],
          assignedReading: readingSection(
            p("Read alongside the textbook", "Đọc đối chiếu với giáo trình"),
            `[Source](${input.source[0]})${lang ? " (tiếng Anh)" : ""}. ${input.source[1][lang]}`,
            lang,
          ),
          worked: input.worked[lang],
          variation: input.contrast[lang],
          practice: input.practice,
        },
        lang,
      ),
    ),
    question,
    choices,
    {
      correct,
      explanation: input.explanation,
      workshop: input.workshop,
      minutes: input.workshop ? 24 : 13,
    },
  );
}

export function chapterPractice(
  key: string,
  title: Bilingual,
  questions: readonly ReadingPractice[],
  source: string,
) {
  const [content, contentVi] = bilingual((lang) =>
    [
      lang
        ? "Tự trả lời trước khi mở lời giải. Bộ câu hỏi này không tính điểm."
        : "Answer each question before opening its solution. This practice is ungraded.",
      ...questions.map((entry) => independentPractice(entry, lang)),
      lang
        ? `Đọc lại chương 2 và phần tự kiểm tra của giáo trình: [Source](${source}) (tiếng Anh).`
        : `Revisit Chapter 2 and its self-check in the textbook: [Source](${source}).`,
    ].join("\n\n"),
  );
  return {
    key,
    title: title[0],
    titleVi: title[1],
    content,
    contentVi,
    type: "LESSON_EXPLORATION" as const,
    estimatedMinutes: 14,
  };
}
