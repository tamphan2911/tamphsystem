import {
  readingBody,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

export const scarcity = {
  concept: [
    "**Scarcity** means that available resources cannot meet every desired use at once. Time, income and production capacity are all limited. Scarcity is not the same as a **shortage**: a shortage occurs when buyers want more than sellers offer at a particular price. Scarcity still requires choices even when a market has no shortage.",
    "**Khan hiếm** nghĩa là nguồn lực hiện có không đủ để đáp ứng mọi mục đích sử dụng cùng lúc. Thời gian, thu nhập và năng lực sản xuất đều có giới hạn. Khan hiếm khác với **thiếu hụt trên thị trường**: thiếu hụt xảy ra khi tại một mức giá cụ thể, người mua muốn mua nhiều hơn lượng người bán đưa ra. Ngay cả khi thị trường không thiếu hàng, nguồn lực có hạn vẫn buộc ta phải lựa chọn.",
  ],
  method: [
    "A choice is **feasible** if it fits the same time, budget and other constraints as your chosen option. The **opportunity cost** of a choice is the value of the best feasible alternative you give up. First remove options you cannot take. Then compare the remaining alternatives by their net value: relevant benefits less costs you would incur to take them. If activities cannot both fit into the same hour, you give up the better one, not their combined earnings.",
    "Một phương án **khả thi** là phương án thực hiện được trong cùng giới hạn về thời gian, ngân sách và các điều kiện khác. **Chi phí cơ hội** của một lựa chọn là giá trị của phương án khả thi tốt nhất mà bạn phải từ bỏ. Trước hết, loại các phương án không thực hiện được. Sau đó, so sánh lợi ích ròng của các phương án còn lại: lấy lợi ích trừ chi phí phát sinh nếu chọn phương án đó. Nếu hai việc không thể làm trong cùng một giờ, khoản thu nhập bị bỏ qua là của công việc tốt hơn chứ không phải tổng thu nhập từ cả hai việc.",
  ],
  limits: [
    "A zero price does not mean a zero opportunity cost: an activity can use time even if no money changes hands. Some alternatives matter for reasons other than earnings. The examples below report forgone net income and assume no differences in other benefits unless stated.",
    "Không mất tiền không có nghĩa là không có chi phí cơ hội: một hoạt động miễn phí vẫn có thể lấy mất thời gian làm việc khác. Một số phương án còn đem lại lợi ích ngoài thu nhập. Các ví dụ dưới đây chỉ tính phần thu nhập ròng bị bỏ qua, trừ khi đề bài nêu thêm lợi ích khác.",
  ],
  worked: [
    "One student has a free hour. Tutoring pays 100 thousand VND, translation pays 75 thousand VND, and a workshop in the same hour has no fee. Each activity takes the full hour; the paid options have no other costs. If the student attends the workshop, tutoring is the best feasible alternative. The forgone income is **100 thousand VND**, not the sum of tutoring and translation.",
    "Một sinh viên có một giờ rảnh. Trong giờ đó, bạn có thể dạy kèm để nhận 100 nghìn đồng, dịch tài liệu để nhận 75 nghìn đồng, hoặc dự một buổi hội thảo miễn phí. Mỗi việc cần trọn một giờ và hai công việc có thu nhập không phát sinh thêm chi phí. Nếu chọn dự hội thảo, phương án thay thế tốt nhất là dạy kèm. Khoản thu nhập bị bỏ qua là **100 nghìn đồng**, không phải tổng tiền dạy kèm và dịch tài liệu.",
  ],
  variation: [
    "If tutoring is cancelled, it is no longer feasible. Translation is now the best alternative and forgone income drops to 75 thousand VND. If the workshop saves preparation time later, that saving is a benefit of the workshop, not part of the earnings forgone now.",
    "Nếu buổi dạy kèm bị hủy, bạn không còn chọn được phương án đó. Dịch tài liệu trở thành phương án tốt nhất bị bỏ qua, nên khoản thu nhập bị bỏ qua giảm còn 75 nghìn đồng. Nếu hội thảo giúp tiết kiệm thời gian chuẩn bị sau này, đó là lợi ích của hội thảo chứ không phải phần thu nhập bị bỏ qua lúc này.",
  ],
  practice: [
    [
      "For another hour, paid work yields 120 thousand VND and requires travel costing 20 thousand VND. Free training occupies the same hour and has no travel cost. The two activities cannot be combined and have no other monetary costs or earnings. Calculate the net earnings forgone if the student chooses training.",
      "Trong một giờ khác, sinh viên có thể đi làm để nhận 120 nghìn đồng, nhưng phải tốn 20 nghìn đồng đi lại. Buổi tập huấn miễn phí diễn ra cùng giờ và không tốn tiền đi lại. Không thể làm cả hai việc và không có khoản thu, chi nào khác. Tính phần thu nhập ròng bị bỏ qua nếu sinh viên chọn đi tập huấn.",
    ],
    [
      "The forgone net earnings are 120 − 20 = **100 thousand VND**. The relevant value is what the student would keep by taking the job, not its gross pay.",
      "Phần thu nhập ròng bị bỏ qua là 120 − 20 = **100 nghìn đồng**. Điều cần so sánh là số tiền còn lại nếu đi làm, không phải toàn bộ tiền công.",
    ],
  ] satisfies ReadingPractice,
} as const;

export function scarcityBody(lang: 0 | 1) {
  return readingBody(
    {
      concept: scarcity.concept[lang],
      method: scarcity.method[lang],
      limits: scarcity.limits[lang],
      assignedReading: readingSection(
        ["Textbook reading", "Đọc trong giáo trình"],
        `OpenStax, *Principles of Microeconomics 3e*, §2.1 ([Source](https://openstax.org/books/principles-microeconomics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint)). ${
          lang
            ? "Bài đọc tiếng Anh: tìm cách giới hạn ngân sách xác định các phương án khả thi."
            : "Identify how the budget constraint determines which alternatives are feasible."
        }`,
        lang,
      ),
      worked: scarcity.worked[lang],
      variation: scarcity.variation[lang],
      practice: scarcity.practice,
    },
    lang,
  );
}
