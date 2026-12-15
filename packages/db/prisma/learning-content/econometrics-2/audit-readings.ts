import { p } from "../textbook-path/model";

export const mixtapeArchive = "https://jwmason.org/wp-content/uploads/2021/08/Cunningham-Cuasal-Inference-the-Mixtape.pdf";
const readings = {
  "potential-outcomes-and-randomization": p("pp. 86–88: Potential outcomes and target effects", "Tr. 86–88: Kết quả tiềm năng và tác động cần ước lượng"),
  "causal-graphs": p("pp. 68–71: DAG notation and backdoor paths", "Tr. 68–71: Ký hiệu DAG và đường cửa sau"),
  "unconfoundedness-and-overlap": p("pp. 110–112: Subgroup comparability and balance", "Tr. 110–112: Khả năng so sánh và cân bằng giữa các nhóm"),
  "regression-discontinuity": p("pp. 154–156: Eligibility thresholds and local comparisons", "Tr. 154–156: Ngưỡng đủ điều kiện và so sánh cục bộ"),
  "instrumental-variables": p("pp. 212–214: The first stage and the exclusion restriction", "Tr. 212–214: Giai đoạn một và điều kiện loại trừ"),
  "causal-panel-data": p("pp. 247–249: Time-invariant differences and within variation", "Tr. 247–249: Khác biệt bất biến theo thời gian và biến thiên nội nhóm"),
  "difference-in-differences": p("pp. 268–269: Changes and the interaction coefficient", "Tr. 268–269: So mức thay đổi và đọc hệ số tương tác"),
  "synthetic-control": p("pp. 288–291: Donor weights and pre-intervention fit", "Tr. 288–291: Trọng số đối chứng và độ khớp trước can thiệp"),
} as const;

export const mixtapeExcerptUnits = Object.keys(readings) as (keyof typeof readings)[];
export const staggeredGuide = "https://bcallaway11.github.io/did/articles/multi-period-did.html";

export function mixtapeExcerpt(unit: keyof typeof readings) {
  return { label: readings[unit], pdf: `/course-materials/further-reading/econometrics-ii-mixtape-${unit}.pdf`, source: mixtapeArchive };
}

export function advancedAuditReading(unit: string, lang: 0 | 1) {
  const heading = lang ? "## Đọc đối chiếu cùng giáo trình chính" : "## Companion reading alongside the primary text";
  if (unit === "staggered-adoption") return [heading, lang
    ? `[Callaway và Sant’Anna: phần giới thiệu và hiệu ứng nhóm–kỳ](${staggeredGuide}). Đọc định nghĩa nhóm lần đầu áp dụng, quy tắc chọn đối chứng và cách gộp. Đối chiếu với chương 10 của giáo trình; không dùng phần DiD hai kỳ để thay thế nội dung này.`
    : `[Callaway and Sant’Anna: introduction and group-time effects](${staggeredGuide}). Read the definitions of adoption cohort, eligible comparisons, and aggregation. Compare with Chapter 10; a two-period excerpt cannot replace this reading.`].join("\n\n");
  if (unit === "applied-time-series") return [heading, lang
    ? "[Hanck và cộng sự, mục 14.2, tr. 310–313 (PDF tiếng Anh)](/course-materials/further-reading/econometrics-hanck-time.pdf). Đối chiếu cách lập biến trễ và tự tương quan; đọc thêm tài liệu về kiểm định theo gốc dự báo đã dẫn phía trên."
    : "[Hanck et al., §14.2, pp. 310–313 (English PDF)](/course-materials/further-reading/econometrics-hanck-time.pdf). Check lag construction and serial correlation; use the rolling-origin reading assigned above for out-of-sample evaluation."].join("\n\n");
  const item = mixtapeExcerpt(unit as keyof typeof readings);
  return [heading, `[${item.label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${item.pdf}). ${lang
    ? "Đây là bản Mixtape v1.7 (2018), dùng để đối chiếu phần nền tảng. Yêu cầu đọc và thuật ngữ chính của khóa học theo bản Remix 2026 đã dẫn trong bài."
    : "This older Mixtape v1.7 passage (2018) supplies methodological background. Use the assigned 2026 Remix chapter for the course's primary reading and terminology."}`].join("\n\n");
}
