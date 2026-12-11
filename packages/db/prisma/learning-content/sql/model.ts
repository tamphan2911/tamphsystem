import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type Passage,
  type ReviewItem,
  type TextbookSection,
} from "../textbook-path/model";
import { readingSection } from "../reading-structure";

export const sqlCourse = {
  id: "sql",
  title: "SQL",
  titleVi: "SQL",
  level: "INTERMEDIATE",
  description:
    "Use PostgreSQL to build and verify reports from relational data. Follow Practical SQL, 2nd edition, from table queries and joins to aggregates, dates, CTEs and window functions. Practice in English or Vietnamese with synthetic records. Basic spreadsheet or tabular-data experience is helpful; Python is not required.",
  descriptionVi:
    "Dùng PostgreSQL để lập và kiểm tra báo cáo từ dữ liệu quan hệ. Theo giáo trình Practical SQL, ấn bản thứ hai, từ truy vấn và nối bảng đến tổng hợp, xử lý thời gian, CTE và hàm cửa sổ. Khóa học có tiếng Việt và tiếng Anh, dùng dữ liệu giả lập. Nên biết đọc dữ liệu dạng bảng; không cần biết Python.",
} as const;

export const sqlBook = {
  page: "https://nostarch.com/practical-sql-2nd-edition/",
  chapter3:
    "https://nostarch.com/download/samples/PracticalSQL2E_SampleCh3.pdf",
};
export const pgDocs = (slug: string) =>
  `https://www.postgresql.org/docs/16/${slug}.html`;
export const sqlMaterials = "/course-materials/practice/sql";
export const sqlFence = (query: string) =>
  "\x60\x60\x60sql\n" + query + "\n\x60\x60\x60";
type Text = ReturnType<typeof p>;

export function sqlChapter(input: {
  key: string;
  title: Text;
  bookRange: Text;
  map: Text;
  outcomes: readonly Text[];
  concepts: readonly Concept[];
  checks: readonly ReviewItem[];
  reviewLinks: readonly Passage[];
}) {
  const section = {
    moduleId: `${sqlCourse.id}-${input.key}`,
    introKey: "introduction",
    coreKeys: [],
    bookRange: input.bookRange,
    map: input.map,
    concepts: input.concepts,
    review: input.checks,
    reviewLinks: input.reviewLinks,
    practiceSource: p(
      "After you try the independent checks, the optional reading supplies additional exercises in English.",
      "Sau khi tự làm các câu trên, em có thể luyện thêm với bài tập tiếng Anh trong tài liệu.",
    ),
  } satisfies TextbookSection;
  const { texts, review } = lessonRows(section);
  const introduction = (lang: 0 | 1) =>
    [
      textbookMap(section, lang),
      readingSection(
        p("What you will be able to do", "Kết quả cần đạt"),
        input.outcomes.map((outcome) => "- " + outcome[lang]).join("\n"),
        lang,
      ),
    ].join("\n\n");
  return {
    id: section.moduleId,
    title: input.title[0],
    titleVi: input.title[1],
    opening: {
      key: section.introKey,
      title: input.title[0],
      titleVi: input.title[1],
      content: introduction(0),
      contentVi: introduction(1),
      estimatedMinutes: 5,
      type: "LESSON_INTRODUCTION" as const,
    },
    concepts: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
