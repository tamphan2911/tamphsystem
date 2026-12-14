import { readingBody } from "../reading-structure";
import { sources, t } from "./model";

export function fintechCanvasOpeningDepth(lang: 0 | 1) {
  const concept = t(
    "A Lean Canvas records unverified business-model claims and helps choose what to test next. **Desirability** asks whether customers value the outcome enough to change what they do. **Viability** asks whether revenue can cover the cost of delivering and supporting the service. **Feasibility** asks whether the team and its partners can deliver the promised outcome reliably. Good evidence for one claim does not settle the others. For a finance product, an accuracy or reconciliation condition can block a rollout even when adoption is strong.",
    "Lean Canvas ghi các giả định chưa kiểm chứng về mô hình kinh doanh và giúp chọn điều cần thử tiếp theo. **Mức độ khách hàng mong muốn** trả lời liệu kết quả có đủ giá trị để khách đổi cách làm không. **Khả năng đứng vững về kinh tế** xét doanh thu có bù được chi phí cung cấp và hỗ trợ dịch vụ hay không. **Tính khả thi** xét đội ngũ và đối tác có cung cấp kết quả đã hứa một cách đáng tin cậy không. Bằng chứng tốt cho một giả định không đủ để kết luận về hai giả định còn lại. Với sản phẩm tài chính, không đạt yêu cầu về độ chính xác hoặc đối soát có thể buộc dừng triển khai dù nhiều khách muốn dùng.",
  );
  const reading = t(
    `[Download the English textbook introduction (PDF)](${sources.introductionPdf}#page=8). Focus on PDF pages 8–11: choosing assumptions to test, then reviewing the results before committing more resources. [Chapter 1 at O’Reilly](${sources.canvas}) explains the full Canvas. The classroom records below are original and simulated.`,
    `[Tải phần giới thiệu của giáo trình (PDF tiếng Anh)](${sources.introductionPdf}#page=8). Đọc trang 8–11 của tệp PDF: chọn giả định cần kiểm chứng, rồi xem lại kết quả trước khi đầu tư thêm nguồn lực. [Chương 1 trên O’Reilly](${sources.canvas}) trình bày đầy đủ các ô trong Canvas. Số liệu bên dưới do khóa học xây dựng để mô phỏng.`,
  );
  const worked = t(
    "A team tests a tool that reconciles merchant payouts. Before a two-week pilot, it sets two rules: at least 60% of all 20 eligible merchants must submit one real, authorized batch, and no more than 5% of submitted batches may still have unresolved discrepancies at the deadline. Each submitting merchant contributes exactly one batch. Fourteen merchants submit, but two batches remain unresolved. The team should keep testing with manual review and resolve the discrepancy mechanism before scaling.",
    "Một nhóm thử công cụ đối soát tiền chi trả cho cửa hàng. Trước đợt thử hai tuần, nhóm đặt hai điều kiện: ít nhất 60% trong 20 cửa hàng đủ điều kiện phải gửi một lô giao dịch thật được phép sử dụng, và tối đa 5% số lô đã gửi được phép còn chênh lệch chưa xử lý khi hết hạn. Mỗi cửa hàng tham gia chỉ gửi một lô. Có 14 cửa hàng gửi, nhưng 2 lô vẫn chưa xử lý xong. Nhóm nên tiếp tục thử với bước rà soát thủ công và xử lý nguyên nhân chênh lệch trước khi mở rộng.",
  );
  const visual = t(
    "| Question | Calculation | What it supports |\n| --- | --- | --- |\n| Did merchants try it? | 14/20 = 70% | Participation condition met; no proof of paid or repeat use |\n| Can it reconcile reliably? | 2/14 ≈ 14.3% unresolved | Accuracy condition failed |\n| Can the service pay for itself? | No price or service-cost data | Not tested |",
    "| Câu hỏi | Cách tính | Kết luận có thể rút ra |\n| --- | --- | --- |\n| Cửa hàng có dùng thử không? | 14/20 = 70% | Đạt điều kiện tham gia; chưa biết có trả tiền hay dùng lại không |\n| Có đối soát đáng tin cậy không? | 2/14 ≈ 14,3% chưa xử lý | Không đạt điều kiện về độ chính xác |\n| Dịch vụ có tự trang trải được không? | Chưa có giá bán và chi phí phục vụ | Chưa kiểm chứng |",
  );
  const variation = t(
    "The participation denominator is everyone eligible at the start. The reconciliation denominator is submitted batches, because only those batches could exhibit this discrepancy. Taking two unresolved batches over 20 merchants understates the observed failure rate. Compare the same units and deadline in every pilot.",
    "Mẫu số của tỷ lệ tham gia là toàn bộ cửa hàng đủ điều kiện lúc đầu. Mẫu số của tỷ lệ chênh lệch là số lô đã gửi, vì chỉ các lô đó mới có thể phát sinh chênh lệch cần xử lý. Chia hai lô chưa xử lý cho 20 cửa hàng sẽ làm tỷ lệ lỗi quan sát được thấp đi. Dùng cùng đơn vị và thời hạn khi so các đợt thử.",
  );
  return readingBody({
    concept: concept[lang],
    assignedReading: reading[lang],
    worked: worked[lang],
    visual: visual[lang],
    variation: variation[lang],
    variationHeading: t("Why the denominators differ", "Vì sao hai mẫu số khác nhau?"),
    practice: [
      t(
        "In a fresh pilot with the same rules, 15 of 24 eligible merchants submit one batch each. One batch is unresolved at the deadline. Calculate both rates, say whether to widen the pilot, and identify one measurement needed to assess viability.",
        "Trong đợt thử mới dùng cùng điều kiện, 15 trong 24 cửa hàng đủ điều kiện gửi một lô mỗi cửa hàng. Đến hạn, một lô chưa xử lý xong. Tính hai tỷ lệ, cho biết có nên mở rộng đợt thử không và nêu một đại lượng cần đo để xét khả năng đứng vững về kinh tế.",
      ),
      t(
        "Participation is 15/24 = 62.5%, above the 60% minimum. Unresolved batches are 1/15 ≈ 6.7%, above the 5% ceiling, so do not expand under these rules. For viability, measure the contribution per reconciled batch: revenue for that batch minus its variable processing and support costs. Passing the participation metric alone does not establish a profitable service.",
        "Tỷ lệ tham gia là 15/24 = 62,5%, vượt ngưỡng tối thiểu 60%. Tỷ lệ lô chưa xử lý là 1/15 ≈ 6,7%, vượt mức tối đa 5%, nên chưa mở rộng theo các điều kiện đã đặt. Để xét khả năng đứng vững về kinh tế, đo phần đóng góp của mỗi lô đã đối soát: doanh thu từ lô đó trừ chi phí xử lý và hỗ trợ biến đổi. Đạt chỉ tiêu tham gia chưa chứng minh dịch vụ có lãi.",
      ),
    ],
  }, lang);
}
