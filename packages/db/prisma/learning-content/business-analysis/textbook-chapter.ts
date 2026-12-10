import type {
  Concept,
  ReviewItem,
  TextbookSection,
} from "../textbook-path/model";
import { baCourseId, baTextbook, t } from "./model";

type Pair = ReturnType<typeof t>;
const standard =
  "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf";

export function concept(
  key: string,
  title: Pair,
  [chapter, section, focus]: readonly [number, string, Pair],
  [pdfPage, task, readFor]: readonly [number, string, Pair],
  definition: Pair,
  mechanism: Pair,
  limits: Pair,
): Concept {
  const n = String(chapter).padStart(2, "0");
  return {
    key,
    title,
    after: "introduction",
    passage: [
      `BCS 4e, Ch. ${chapter}: ${section}`,
      `${baTextbook.url}html/${chapter + 9}_chapter${n}.xhtml`,
    ],
    passageHeading: t(
      "Textbook reference (may require access)",
      "Tham khảo giáo trình (có thể cần quyền truy cập)",
    ),
    focus,
    companion: {
      passage: [
        `IIBA Business Analysis Standard: ${task}`,
        `${standard}#page=${pdfPage}`,
      ],
      focus: readFor,
    },
    theory: [
      [t("Definition and scope", "Khái niệm và phạm vi"), definition],
      [t("How it works", "Cách áp dụng"), mechanism],
      [t("Limits and common confusion", "Giới hạn và điểm dễ nhầm"), limits],
    ],
  };
}

export function baTextbookSection(
  key: string,
  title: Pair,
  map: Pair,
  concepts: readonly Concept[],
  review: readonly ReviewItem[],
): TextbookSection & { introTitle: Pair } {
  return {
    moduleId: `${baCourseId}-${key}`,
    introKey: "introduction",
    introTitle: title,
    coreKeys: [],
    bookRange: t(
      "Paul et al., *Business Analysis*, 4th ed. (BCS, 2020).",
      "Paul và cộng sự, *Business Analysis*, ấn bản 4 (BCS, 2020).",
    ),
    map,
    concepts,
    review,
    reviewLinks: concepts.flatMap(({ companion }) =>
      companion ? [companion.passage] : [],
    ),
    practiceSource: t(
      "After checking your answers, revisit the IIBA tasks below. For each, identify the input, the decision or action, and the evidence that the output is ready. The questions above are original practice, not a copy of an assessment bank.",
      "Sau khi đối chiếu lời giải, xem lại các nhiệm vụ của IIBA bên dưới. Với mỗi nhiệm vụ, nêu đầu vào, quyết định hoặc hành động, và căn cứ cho thấy đầu ra đã sẵn sàng. Các câu trên do khóa học biên soạn, không lấy từ ngân hàng đề.",
    ),
  };
}
