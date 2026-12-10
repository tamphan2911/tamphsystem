import { crowdLesson, t } from "./model";

export const readingFundingTrigger = crowdLesson({
  key: "test-the-funding-trigger-before-collection",
  title: t(
    "Check the funding threshold before counting cash",
    "Kiểm tra ngưỡng huy động trước khi tính tiền thu",
  ),
  concept: t(
    "The funding rule and the payment outcome are two events. In the all-or-nothing rule here, pledges at the deadline must reach the stated goal before the platform attempts collection. Under the keep-it-all rule in this example it attempts collection even below the goal. Neither rule tells you which payments will actually settle.",
    "Quy tắc huy động và kết quả thanh toán là hai việc khác nhau. Trong bài này, nếu chỉ thu khi đạt mục tiêu, tổng cam kết lúc chốt phải đạt ngưỡng rồi nền tảng mới thu. Nếu được giữ khoản huy động, nền tảng vẫn thu dù chưa đạt. Cả hai quy tắc đều không cho biết khoản nào sẽ thực thu.",
  ),
  method: t(
    "The repair workshop advertises a 100 million VND goal. It has 96 million still pledged at the deadline; 4 million of that would fail if collection were attempted. Keep payment behavior fixed across the two hypothetical rules. Assume no money has been charged yet, and no fees apply before collection. For each rule, report whether collection is attempted and gross cash collected before fees.",
    "Xưởng đặt mục tiêu 100 triệu đồng. Khi chốt còn 96 triệu cam kết; nếu thu, sẽ có 4 triệu không thu được. Giữ nguyên giả định thanh toán khi so hai quy tắc. Trước khi chốt chưa thu tiền và chưa tính phí. Với mỗi quy tắc, ghi có tiến hành thu không và thực thu bao nhiêu trước phí.",
  ),
  worked: t(
    "| Rule | Deadline decision | Actual collections before fees |\n| --- | --- | ---: |\n| Only collect at or above the goal | 96 < 100; no attempt | 0 million VND |\n| Collect regardless of the goal | Make the attempt | 96 − 4 = 92 million VND |\n\nThe 4 million failure is hypothetical under the first rule because no charges are attempted. Under the second, 92 million is the cash received, not the amount left for tooling: fees and reward costs still have to be deducted.",
    "| Quy tắc | Xử lý lúc chốt | Thực thu trước phí |\n| --- | --- | ---: |\n| Chỉ thu khi đạt mục tiêu | 96 < 100; không thu | 0 triệu đồng |\n| Thu dù chưa đạt mục tiêu | Tiến hành thu | 96 − 4 = 92 triệu đồng |\n\nTheo quy tắc đầu, khoản 4 triệu không thu được chỉ là giả định vì nền tảng không tiến hành thu. Theo quy tắc sau, 92 triệu là tiền về, chưa phải tiền còn lại để làm khuôn: vẫn phải trừ phí và chi phí giao phần thưởng.",
  ),
  variationTitle: t(
    "Name the exact threshold and its measurement time",
    "Nêu rõ ngưỡng được xét và thời điểm xét",
  ),
  variation: t(
    "If the workshop finishes at exactly 100, the all-or-nothing rule in this case permits collection. If 4 then fails, settled cash is 96, but the pledge threshold was met. A different platform could instead require a minimum settled amount or handle refunds differently. Never assume one platform's rule applies to every offer.",
    "Nếu lúc chốt vừa đúng 100 triệu, quy tắc chỉ thu khi đạt mục tiêu trong bài vẫn cho thu. Nếu sau đó hụt 4 triệu thì thực thu 96 triệu, nhưng ngưỡng cam kết đã đạt. Nền tảng khác có thể đòi số tiền thực thu tối thiểu hoặc quy định hoàn tiền khác. Không áp điều khoản của một nơi cho mọi chiến dịch.",
  ),
  practice: [
    t(
      "At noon the dashboard shows 104 million; by closing, withdrawals reduce active pledges to 98 million. Under the stated all-or-nothing rule, does the campaign collect? How would a 5 million VND failed-payment assumption affect that answer?",
      "Buổi trưa bảng hiển thị 104 triệu; đến lúc chốt có người rút cam kết nên còn 98 triệu. Theo quy tắc chỉ thu khi đạt mục tiêu, chiến dịch có thu không? Giả định 5 triệu thanh toán thất bại có đổi kết luận không?",
    ),
    t(
      "No. Only the 98 million active at closing counts; it is below the 100 million goal. The 5 million failure would matter only if collections were attempted.",
      "Không. Chỉ xét 98 triệu còn cam kết lúc chốt, thấp hơn mục tiêu 100 triệu. Khoản 5 triệu chỉ ảnh hưởng nếu có tiến hành thu.",
    ),
  ],
  check: [
    t(
      "Which value should the workshop use to test the stated pledge threshold?",
      "Xưởng dùng số nào để kiểm tra ngưỡng cam kết đã nêu?",
    ),
    t(
      "Active pledges at the specified deadline.",
      "Tổng cam kết còn hiệu lực tại thời điểm chốt.",
    ),
    t(
      "The greatest amount shown at any time before closing.",
      "Số tiền cao nhất từng hiện trước khi chốt.",
    ),
    t(
      "The cash remaining after fulfillment.",
      "Tiền còn lại sau khi giao phần thưởng.",
    ),
  ],
  minutes: 26,
});
