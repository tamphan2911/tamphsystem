import { modelNote as n, sectionDepth } from "./model";

export const capstoneTheory = [
  ...sectionDepth("macroeconomics-2", "growth", [
    ["policy-memo", n("Use evidence to choose a model before proposing policy", "Chọn mô hình từ bằng chứng trước khi đề xuất chính sách",
      "Treat output capacity, inflation persistence, funding stress and the debt path as distinct parts of a diagnosis. A plausible policy argument names the problems a tool addresses, the channels through which it works, and what outcome would invalidate the recommendation.",
      "Xem năng lực sản xuất, độ dai dẳng của lạm phát, căng thẳng nguồn vốn và quỹ đạo nợ là các phần riêng của chẩn đoán. Lập luận chính sách cần nêu vấn đề công cụ xử lý, kênh truyền dẫn và quan sát nào sẽ khiến phải đổi đề xuất.",
      "Use the course's policy memo practice to review the framework without using its results as answers for this case.", "Dùng bài luyện viết bản ghi nhớ để ôn khung phân tích, không dùng kết quả bài luyện làm đáp án cho tình huống này."), {type: "PROJECT", id: "macroeconomics-2-policy-memo"}],
  ]),
  ...sectionDepth("econometrics", "binary", [
    ["branch-study-capstone", n("Separate description, prediction, and causal identification", "Tách mô tả, dự báo và nhận dạng nhân quả",
      "A branch comparison can describe differences in the sample and support a conditional prediction. To claim that changing training would change outcomes, specify the source of variation that makes assignment comparable and what unobserved factors might remain.",
      "So chi nhánh có thể mô tả khác biệt trong mẫu và hỗ trợ dự báo có điều kiện. Muốn nói đổi đào tạo sẽ làm đổi kết quả, phải nêu nguồn biến động giúp các nhóm so sánh được và yếu tố chưa đo nào có thể vẫn còn.",
      "Keep the outcome, population, sample restrictions and sources of uncertainty explicit.", "Nêu rõ kết quả, tổng thể, điều kiện giữ mẫu và nguồn độ bất định."), {type: "PROJECT", id: "econometrics-branch-study-capstone"}],
  ]),
  ...sectionDepth("econometrics-2", "applied-time-series", [
    ["policy-replication", n("Audit the design behind the baseline result", "Kiểm tra thiết kế đứng sau kết quả mốc",
      "A phased rollout creates cohort-specific comparisons. Construct controls that are not treated at the relevant date, then defend why their untreated trend is a valid comparison. State separately what your replication reproduces and what your design audit changes.",
      "Triển khai lệch thời tạo các phép so riêng theo đợt. Lập nhóm đối chứng chưa can thiệp tại kỳ phù hợp rồi giải thích vì sao xu hướng của họ dùng được cho phép so. Nêu riêng phần tái lập được và phần thay đổi khi kiểm tra thiết kế.",
      "Report how adoption timing, anticipation and shared shocks could undermine the inference.", "Báo thời điểm triển khai, phản ứng đón trước và cú sốc chung có thể làm suy luận sai thế nào."), {type: "PROJECT", id: "econometrics-2-policy-replication"}],
  ]),
  ...sectionDepth("principles-of-accounting", "cash-flow", [
    ["capstone", n("Follow the accounting cycle from evidence through the close", "Theo chu trình kế toán từ chứng từ đến khóa sổ",
      "Trace transaction evidence to journals and ledgers, adjust by reporting period, then reconcile the statements before closing temporary accounts. Use the cash-flow statement to explain changes in cash separately from accounting profit.",
      "Lần từ chứng từ đến nhật ký và sổ cái, điều chỉnh theo kỳ rồi đối chiếu các báo cáo trước khi kết chuyển tài khoản tạm thời. Dùng báo cáo lưu chuyển để giải thích biến động tiền riêng với lợi nhuận kế toán.",
      "Show the reconciliations that support your result, not just balanced totals.", "Trình bày phép đối chiếu làm căn cứ cho kết quả, không chỉ tổng hai bên đã cân."), {type: "PROJECT", id: "principles-of-accounting-capstone"}],
  ]),
  ...sectionDepth("corporate-finance", "liquidity", [
    ["capstone", n("Separate whether the investment adds value from how it can be funded", "Tách câu hỏi dự án tạo giá trị khỏi câu hỏi lấy tiền ở đâu",
      "Compare incremental operating cash flows with the baseline to evaluate the investment. Separately build a payment calendar to find the timing and size of external financing. Value and liquidity can support different conclusions.",
      "So dòng tiền hoạt động gia tăng với phương án gốc để đánh giá đầu tư. Lập lịch thu chi riêng để tìm thời điểm và mức tài trợ bên ngoài. Tạo giá trị và đủ thanh khoản là hai kết luận khác nhau.",
      "Stress the assumptions that could reverse the recommendation and state the condition for reconsidering.", "Kiểm tra giả định bất lợi có thể đảo ngược đề xuất và nêu điều kiện cần xem lại."), {type: "PROJECT", id: "corporate-finance-capstone"}],
  ]),
];
