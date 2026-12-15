import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { replicationCapstoneId } from "../econometrics-2/capstone-data";
import { econometricsCapstoneId } from "./capstone";

const plans = [
  {
    id: econometricsCapstoneId,
    plan: { course: "econometrics", stem: "branch-study", base: "r" },
    flag: "/econometrics/branch-study",
    steps: [
      p("Validate branch-year keys and freeze the training sample", "Kiểm tra khóa chi nhánh–năm và cố định mẫu huấn luyện"),
      p("Fit pooled and indicator models on identical rows", "Ước lượng mô hình gộp và mô hình có biến chỉ báo trên cùng các dòng"),
      p("Score the separate 2024 sample and compare probability contrasts", "Đánh giá trên mẫu 2024 riêng rồi so sánh chênh lệch xác suất"),
    ],
    notes: p("The reference compares associations and conditional predictions, not effects of training. Use it to check your own estimates, sample counts, and units.", "Mã tham khảo so sánh mối liên hệ và dự báo có điều kiện, không đo tác động của đào tạo. Dùng để đối chiếu hệ số, số dòng và đơn vị trong bài làm."),
  },
  {
    id: replicationCapstoneId,
    plan: { course: "econometrics-2", stem: "replication", base: "r" },
    flag: "replication-starter-",
    steps: [
      p("Check adoption dates, exposure and eligible controls", "Kiểm tra kỳ triển khai, thời điểm chịu lan tỏa và đối chứng đủ điều kiện"),
      p("Estimate six contrasts and combine the same cohorts at each horizon", "Ước lượng sáu chênh lệch và gộp cùng hai nhóm ở mỗi mốc"),
      p("Rerun with an exposed control and with no clean support", "Chạy lại khi đưa đối chứng bị lan tỏa vào và khi không còn đối chứng sạch"),
    ],
    notes: p("Check which contrasts change when N1 is admitted. Its manual queue is a diagnostic for spillovers, not a correction for the timely outcome.", "Kiểm tra ô nào thay đổi khi đưa N1 vào. Luồng thủ công giúp nhận biết khả năng lan tỏa, không dùng để hiệu chỉnh trực tiếp kết quả giao đúng hẹn."),
  },
] as const;

const figureKey = (id: string) => id + "-structure";
export const econometricsCapstoneFigures = Object.fromEntries(plans.map((item): [string, ReadingFigure] => [
  figureKey(item.id), {
    kind: "flow",
    title: p("Structure of the R analysis", "Cấu trúc mã phân tích trong R"),
    caption: item.notes,
    steps: item.steps.map((step, i) => node([p("Prepare", "Chuẩn bị"), p("Estimate", "Ước lượng"), p("Verify", "Đối chiếu")][i]!, step)),
    inline: true,
    target: { id: item.id },
  },
]));

export function renderEconometricsCapstone(id: string, body: string, lang: 0 | 1) {
  const item = plans.find((project) => project.id === id);
  if (!item || !body.includes(item.flag) || body.includes(item.plan.stem + "-solution-")) return body;
  if (id === econometricsCapstoneId) {
    const route = "/courses/econometrics/sessions/econometrics-";
    const practice = [
      lang ? "## Luyện trước bằng dữ liệu khác" : "## Rehearse on different data",
      lang ? `- [Hồi quy nhiều biến](${route}multiple-multiple-regression-r-lab)\n- [Mô hình dữ liệu bảng](${route}panel-panel-effects-r-lab)\n- [So sánh xác suất](${route}binary-binary-probability-r-lab)` : `- [Multiple regression](${route}multiple-multiple-regression-r-lab)\n- [Panel models](${route}panel-panel-effects-r-lab)\n- [Comparing probabilities](${route}binary-binary-probability-r-lab)`,
    ].join("\n\n");
    return ["::reading-figure " + figureKey(item.id), body, practice].join("\n\n");
  }
  const route = "/courses/econometrics-2/sessions/econometrics-2-";
  const content = body.replace(/\n\n::reading-answer\n(?:Use these checkpoints|Chỉ dùng các mốc đối chiếu)[\s\S]*?\n::end-reading-answer/, "");
  const practice = lang
    ? `## Luyện trước bằng dữ liệu khác\n\nDùng [bài thực hành chênh lệch trong chênh lệch](${route}difference-in-differences-audit-dispatch-rollout) và [bài triển khai theo đợt](${route}staggered-adoption-audit-route-rollout) để kiểm tra quy tắc chọn đối chứng và nhóm đóng góp.`
    : `## Rehearse on different data\n\nUse the [difference-in-differences workshop](${route}difference-in-differences-audit-dispatch-rollout) and the [staggered adoption workshop](${route}staggered-adoption-audit-route-rollout) to rehearse selecting controls and tracking contributing cohorts.`;
  return ["::reading-figure " + figureKey(item.id), content, practice].join("\n\n");
}
