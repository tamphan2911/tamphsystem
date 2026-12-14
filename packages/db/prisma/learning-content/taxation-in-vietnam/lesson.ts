import { independentPractice, readingSection } from "../reading-structure";
import {
  p,
  taxBook,
  taxNote,
  taxSources,
  type Locale,
  type SourceKey,
  type Text,
} from "./sources";

export type Topic = {
  key: string;
  title: Text;
  concept: Text;
  method: Text;
  example: Text;
  task: Text;
  answer: Text;
  morePractice?: readonly { title: Text; task: Text; answer: Text }[];
};
export type Unit = {
  key: string;
  title: Text;
  outcome: Text;
  framing: Text;
  map: Text;
  sources: readonly SourceKey[];
  topics: readonly [Topic, Topic];
  workshop: { prompt: Text; task: Text; answer: Text };
};

export const topic = (
  key: string,
  title: Text,
  concept: Text,
  method: Text,
  example: Text,
  task: Text,
  answer: Text,
): Topic => ({ key, title, concept, method, example, task, answer });

export const table = (
  head: readonly string[],
  rows: readonly (readonly string[])[],
) =>
  [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.join(" | ")} |`)
    .join("\n");
export const panels = (
  head: readonly Text[],
  rows: readonly (readonly Text[])[],
): Text => {
  const render = (lang: Locale) =>
    table(
      head.map((c) => c[lang]),
      rows.map((row) => row.map((c) => c[lang])),
    );
  return p(render(0), render(1));
};

const h = (en: string, vi: string, text: string, lang: Locale) =>
  readingSection(p(en, vi), text, lang);
const link = (title: Text, url: string, lang: Locale) =>
  `[${title[lang]}](${url})`;
const official = (unit: Unit, lang: Locale) =>
  unit.sources
    .map((key) => {
      const { number, topic, url } = taxSources[key];
      return `- ${link(p(`${number} · ${topic[0]} (Vietnamese)`, `${number} · ${topic[1]}`), url, lang)}`;
    })
    .join("\n");
const guide = (unit: Unit, lang: Locale) =>
  link(
    p(
      "Download the original course notes (PDF)",
      "Tải tài liệu do khóa học biên soạn (PDF)",
    ),
    taxNote(unit.key, lang),
    lang,
  );
const reviewed = p(
  "Legal snapshot checked 14 December 2026. Cases use the stated dates and assumptions. They are instructional scenarios, not filing advice. The Vietnamese legal texts control; a consolidation helps locate provisions but does not give every provision the same effective date.",
  "Văn bản được đối chiếu đến ngày 14/12/2026. Ví dụ chỉ áp dụng cho ngày và giả định đã nêu, không thay cho tư vấn kê khai. Khi đối chiếu, dùng văn bản tiếng Việt; ngày công bố văn bản hợp nhất không phải ngày có hiệu lực của mọi quy định trong đó.",
);

export function opening(
  unit: Unit,
  lang: Locale,
  downloads = true,
  supplement = unit.key === "reconciliation",
  sequence: readonly Topic[] = unit.topics,
) {
  return [
    h(
      "What you will learn",
      "Học xong phần này, bạn làm được gì?",
      unit.outcome[lang],
      lang,
    ),
    h("The organizing idea", "Ý chính của phần này", unit.framing[lang], lang),
    h(
      "Reading and practice sequence",
      "Trình tự học và thực hành",
      unit.map[lang] +
        "\n\n" +
        sequence.map((item, i) => `- ${i + 1}. ${item.title[lang]}`).join("\n"),
      lang,
    ),
    h(
      "Required notes and source texts",
      "Tài liệu học và văn bản đối chiếu",
      [
        downloads ? guide(unit, lang) : undefined,
        supplement
          ? p(
              "This is a course supplement, not an assigned chapter of the textbook.",
              "Phần này do khóa học bổ sung, không phải chương được giao trong giáo trình.",
            )[lang]
          : p(
              "Main textbook: Giáo trình Thuế 1 (2023). If you have access, read the topic with the same title; no page numbers are assigned. The original notes below cover the material needed for the activities.",
              "Giáo trình chính: Giáo trình Thuế 1 (2023). Nếu có sách, đọc theo chủ đề tương ứng; không giao theo số trang. Tài liệu do khóa học biên soạn đủ để làm các bài tập.",
            )[lang] +
            " " +
            link(p("Publisher listing", "Thông tin từ UEH"), taxBook.url, lang),
        reviewed[lang],
        official(unit, lang),
      ]
        .filter(Boolean)
        .join("\n\n"),
      lang,
    ),
  ].join("\n\n");
}

export function theoryLesson(unit: Unit, item: Topic, lang: Locale) {
  return [
    h("Concept and context", "Khái niệm và bối cảnh", item.concept[lang], lang),
    h("How it works", "Cơ chế và cách áp dụng", item.method[lang], lang),
    h("Worked example", "Ví dụ có lời giải", item.example[lang], lang),
    independentPractice([item.task, item.answer], lang),
    ...(item.morePractice ?? []).map(({ title, task, answer }) =>
      independentPractice([task, answer], lang, title),
    ),
    ...(unit.sources.length
      ? [
          h(
            "Rules to verify",
            "Văn bản cần đối chiếu",
            official(unit, lang),
            lang,
          ),
        ]
      : []),
  ].join("\n\n");
}

export function workshop(unit: Unit, lang: Locale) {
  return [
    h(
      "Evidence and method",
      "Chứng từ và cách làm",
      unit.workshop.prompt[lang],
      lang,
    ),
    independentPractice([unit.workshop.task, unit.workshop.answer], lang),
    ...(unit.sources.length
      ? [
          h(
            "References for this case",
            "Nguồn đối chiếu cho tình huống",
            official(unit, lang),
            lang,
          ),
        ]
      : []),
  ].join("\n\n");
}
