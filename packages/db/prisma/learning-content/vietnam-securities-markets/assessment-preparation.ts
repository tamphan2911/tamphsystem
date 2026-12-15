import type { ExamKind } from "../objective-exams";
import { p } from "../textbook-path/model";
import { vietnamMarketCourseId as id } from "./reference";

const preparation = {
  foundations: p("Trace who receives the cash in a new issue and a later resale.", "Xác định ai nhận tiền khi phát hành mới và khi bán lại."),
  exchanges: p("Choose the right source for a venue rule, industry statistic, or order record.", "Chọn đúng nguồn để tra quy chế thị trường, số liệu chung hoặc lịch sử lệnh."),
  scale: p("Calculate capitalization and traded value separately, then interpret liquidity and index weight.", "Tính riêng vốn hóa và giá trị giao dịch, rồi diễn giải thanh khoản và trọng số chỉ số."),
  issuance: p("Distinguish an offering from admission to trading; read the entitlement and payment dates.", "Phân biệt chào bán với đưa chứng khoán vào giao dịch; đọc đúng ngày chốt quyền và ngày trả tiền."),
  trading: p("Work through LO, ATO, ATC and PLO to determine price, fill quantity and the remainder. Separate execution from settlement.", "Thử LO, ATO, ATC và PLO để xác định giá khớp, lượng khớp và phần còn lại. Tách khớp lệnh khỏi thanh toán."),
  regulation: p("Verify the source, effective date, investor eligibility and market scope before using a rule.", "Kiểm tra nguồn, hiệu lực, tư cách nhà đầu tư và phạm vi thị trường trước khi áp dụng quy định."),
  products: p("Separate what bond, fund and futures records show from what they do not establish.", "Phân biệt điều có thể kết luận và điều chưa biết từ hồ sơ trái phiếu, quỹ và hợp đồng tương lai."),
} as const;

type Unit = keyof typeof preparation;
export const marketAssessmentUnits = Object.keys(preparation) as Unit[];

export function marketAssessmentPrep(kind: ExamKind, unit?: Unit) {
  const scope = kind === "SECTION_REVIEW"
    ? unit ? [unit] : []
    : kind === "MIDTERM" ? marketAssessmentUnits.slice(0, 5) : marketAssessmentUnits;
  if (!scope.length) throw new Error("Missing Securities Markets assessment preparation scope.");
  const body = (lang: 0 | 1) => [
    lang ? "## Luyện tập trước khi bắt đầu" : "## Practice before starting",
    (lang
      ? "Các bài dưới đây không tính điểm và có lời giải riêng. Làm lại phần em chưa giải thích được trước khi mở bài tính giờ."
      : "The workshops below are ungraded and have separate solutions. Revisit any task you cannot explain before opening the timed assessment."),
    scope.map((key) =>
      `- [${preparation[key][lang]}](/courses/${id}/sessions/${id}-${key}-application)`,
    ).join("\n"),
  ].join("\n\n");
  return p(body(0), body(1));
}

export function marketAssessmentUpdates() {
  return Object.fromEntries([
    ...marketAssessmentUnits.map((unit) => [id + "-" + unit + "-review", marketAssessmentPrep("SECTION_REVIEW", unit)] as const),
    [id + "-midterm", marketAssessmentPrep("MIDTERM")],
    [id + "-final", marketAssessmentPrep("FINAL")],
  ] as const);
}
