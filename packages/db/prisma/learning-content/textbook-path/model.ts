import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection } from "../reading-structure";

export type Passage = readonly [label: string, url: string];
export type Concept = {
  key: string;
  after: string;
  title: Bilingual;
  passage: Passage;
  passageHeading?: Bilingual;
  focus: Bilingual;
  companion?: { passage: Passage; focus: Bilingual };
  theory: readonly (readonly [heading: Bilingual, text: Bilingual])[];
};
export type ReviewItem = readonly [question: Bilingual, solution: Bilingual];
export type TextbookSection = {
  moduleId: string;
  introKey: string;
  inheritedBriefAsApplication?: boolean;
  coreKeys: readonly string[];
  concepts: readonly Concept[];
  bookRange: Bilingual;
  map: Bilingual;
  review: readonly ReviewItem[];
  reviewLinks: readonly Passage[];
  practiceSource?: Bilingual;
};

export const p = (en: string, vi: string): Bilingual => [en, vi];
export const link = (passage: Passage) => `[${passage[0]}](${passage[1]})`;
export function openStax(
  subject: "macro" | "micro",
  section: string,
  label: string,
): Passage {
  return [
    label,
    `https://openstax.org/books/principles-${subject}economics-3e/pages/${section}`,
  ];
}
export function chapterExercises(
  subject: "macro" | "micro",
  ...chapters: number[]
) {
  return chapters.flatMap((chapter) => {
    const pages = [
      ["self-check-questions", "Self-checks"],
      ["review-questions", "Review questions"],
    ];
    // These two chapters end with review questions, without a separate Problems page.
    if (
      !(subject === "macro" && chapter === 12) &&
      !(subject === "micro" && chapter === 14)
    )
      pages.push(["problems", "Problems"]);
    return pages.map(([slug, label]) =>
      openStax(subject, `${chapter}-${slug}`, `Ch. ${chapter}: ${label}`),
    );
  });
}

export function lessonRows(section: TextbookSection) {
  const texts = section.concepts.map((concept) => {
    const body = (lang: 0 | 1) =>
      [
        ...concept.theory.map(([heading, text]) =>
          readingSection(heading, text[lang], lang),
        ),
        readingSection(
          concept.passageHeading ??
            p("Read in the textbook", "Đọc trong giáo trình"),
          `${link(concept.passage)}${lang ? " (tiếng Anh)" : ""}. ${concept.focus[lang]}`,
          lang,
        ),
        ...(concept.companion
          ? [
              readingSection(
                p("Open companion reading", "Tài liệu đọc bổ sung miễn phí"),
                `${link(concept.companion.passage)}${lang ? " (tiếng Anh)" : ""}. ${concept.companion.focus[lang]}`,
                lang,
              ),
            ]
          : []),
      ].join("\n\n");
    return {
      key: `textbook-${concept.key}-v1`,
      after: concept.after,
      title: concept.title[0],
      titleVi: concept.title[1],
      content: body(0),
      contentVi: body(1),
      estimatedMinutes: 12,
    };
  });
  const practice = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Check the theory before the section review",
          "Tự kiểm tra kiến thức trước bài ôn tập",
        ),
        lang
          ? "Tự trả lời từng câu trước khi mở lời giải. Khi giải thích một kết quả, hãy nêu giả định đang dùng. Các câu dưới đây không tính điểm."
          : "Answer each question before opening its solution. When explaining a result, state the assumptions it needs. This set is untimed and ungraded.",
        lang,
      ),
      ...section.review.flatMap(([question, solution], index) => [
        `### ${index + 1}. ${question[lang]}`,
        "::reading-answer",
        solution[lang],
        "::end-reading-answer",
      ]),
      readingSection(
        section.practiceSource
          ? p("Further practice and review", "Bài tập và tài liệu ôn thêm")
          : p(
              "More chapter-end practice",
              "Bài tự kiểm tra và bài tập trong giáo trình",
            ),
        `${section.practiceSource?.[lang] ?? (lang ? "Bài tập gốc bằng tiếng Anh:" : "Original English-language practice pages:")}\n\n${section.reviewLinks.map((passage) => "- " + link(passage)).join("\n")}`,
        lang,
      ),
    ].join("\n\n");
  return {
    texts,
    review: {
      key: "textbook-chapter-practice-v1",
      title: "Chapter practice: concepts and reasoning",
      titleVi: "Luyện tập cuối chương: khái niệm và lập luận",
      content: practice(0),
      contentVi: practice(1),
      estimatedMinutes: 16,
    },
  };
}

export function textbookMap(section: TextbookSection, lang: 0 | 1) {
  return [
    `**${lang ? "Mạch giáo trình" : "Textbook sequence"}:** ${section.bookRange[lang]}`,
    readingSection(
      p("Topics and prerequisites", "Nội dung và kiến thức cần nắm trước"),
      section.map[lang],
      lang,
    ),
    readingSection(
      p(
        "From theory to chapter practice",
        "Từ lý thuyết đến bài tập cuối chương",
      ),
      lang
        ? "Đọc các bài lý thuyết theo thứ tự trên trước khi làm ví dụ, bài tính hoặc tình huống. Cuối chương, thử tự trả lời bộ câu hỏi luyện tập có lời giải riêng trước khi làm bài ôn tập tính điểm."
        : "Read the foundations in this order before moving to worked examples, calculations, or case studies. At the end, try the untimed chapter questions with separate solutions before taking the graded review.",
      lang,
    ),
  ].join("\n\n");
}
