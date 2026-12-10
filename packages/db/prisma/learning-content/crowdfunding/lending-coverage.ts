import { crowdLesson, t } from "./model";

export const readingLendingCoverage = crowdLesson({
  key: "compare-cash-for-debt-service-with-installments-by-month",
  title: t(
    "A good quarter can still contain a missed installment",
    "Cả quý có đủ tiền vẫn có thể thiếu ở một kỳ trả",
  ),
  concept: t(
    "The debt-service coverage ratio compares cash available for debt service with scheduled principal and interest for the same period. It is not sales divided by borrowing, and a quarterly ratio can hide a shortage at a specific due date. Carry-over cash or a committed reserve is a separate source of coverage.",
    "Hệ số khả năng trả nợ so tiền có thể dùng trả nợ với gốc và lãi đến hạn trong cùng kỳ. Không lấy doanh thu chia số tiền đã vay. Hệ số cả quý có thể che một khoản thiếu đúng ngày trả. Tiền dư từ kỳ trước hoặc khoản dự phòng đã cam kết là nguồn bù riêng.",
  ),
  method: t(
    "A fictional workshop reports cash collected of 30, 28 and 40 million VND before each of three monthly due dates. Essential cash costs before those dates are 20, 23 and 26. Scheduled principal plus interest is 8, 9 and 10. Exclude new borrowing, sales still unpaid and noncash accounting charges. Start with no usable reserve.",
    "Một xưởng giả định thực thu 30, 28 và 40 triệu đồng trước ba hạn trả hằng tháng. Chi tiền thiết yếu trước các hạn đó là 20, 23 và 26 triệu. Gốc cộng lãi đến hạn là 8, 9 và 10 triệu. Không tính khoản vay mới, doanh số chưa thu tiền và chi phí kế toán không làm chi tiền. Ban đầu không có dự phòng dùng được.",
  ),
  worked: t(
    "| Month | Cash minus essential costs (million VND) | Debt due (million VND) | Coverage | Balance carried after payment |\n| --- | ---: | ---: | ---: | ---: |\n| 1 | 10 | 8 | 1.25 | +2 |\n| 2 | 5 | 9 | 0.56 | −2 |\n| 3 | 14 | 10 | 1.40 | +2 |\n\nThe quarterly ratio is (10 + 5 + 14) / (8 + 9 + 10) = 29 / 27 ≈ 1.07. In month 2, the 4 million cash-flow shortfall is only partly covered by the 2 million carried. A negative planned cumulative balance means the schedule requires funding, not that a payment can somehow happen. The later surplus cannot be moved back in time.",
    "| Tháng | Tiền thu trừ chi thiết yếu (triệu đồng) | Nợ đến hạn (triệu đồng) | Hệ số | Số dư lũy kế sau trả |\n| --- | ---: | ---: | ---: | ---: |\n| 1 | 10 | 8 | 1,25 | +2 |\n| 2 | 5 | 9 | 0,56 | −2 |\n| 3 | 14 | 10 | 1,40 | +2 |\n\nHệ số quý là (10 + 5 + 14) / (8 + 9 + 10) = 29 / 27 ≈ 1,07. Tháng 2 thiếu 4 triệu nếu chỉ nhìn dòng tiền tháng; 2 triệu để lại từ tháng 1 chỉ bù được một phần. Số dư dự kiến âm cho thấy phải tìm tiền bù, không có nghĩa khoản trả vẫn tự diễn ra. Tiền dư tháng sau không thể dùng ngược về trước.",
  ),
  variationTitle: t(
    "A reserve can cover timing but not improve operating coverage",
    "Dự phòng có thể bù thiếu đúng lúc nhưng không cải thiện dòng tiền hoạt động",
  ),
  variation: t(
    "An unrestricted 3 million opening reserve changes the projected balances to 5, 1 and 5. It does not change any monthly ratio: the ratio tracks operating cash available before the reserve. Verify the reserve is actually available by month 2, and do not count the same reserve in every period's operating cash.",
    "Có 3 triệu dự phòng đầu kỳ dùng tự do thì số dư dự kiến thành 5, 1 và 5. Hệ số từng tháng không đổi vì đang đo dòng tiền hoạt động trước dự phòng. Kiểm tra tiền dự phòng thực sự dùng được trước tháng 2; không cộng cùng khoản đó vào dòng tiền hoạt động của mọi tháng.",
  ),
  practice: [
    t(
      "Return to zero opening reserve. If the lender agrees in advance to move 3 million of month 2 debt to month 3, with no extra interest in this exercise, recalculate monthly closing balances and say what happens to quarterly coverage.",
      "Quay lại dự phòng đầu kỳ bằng 0. Giả sử bên cho vay đồng ý từ trước cho chuyển 3 triệu nghĩa vụ tháng 2 sang tháng 3, không thêm lãi trong bài. Tính lại số dư cuối từng tháng và hệ số quý có đổi không.",
    ),
    t(
      "Debt due becomes 8, 6 and 13, totaling 27 as before. Closing balances are 2, 1 and 2. Quarterly coverage is still 29 / 27; moving the due date solves the timing problem under the stated assumptions.",
      "Nợ đến hạn thành 8, 6 và 13, tổng vẫn 27. Số dư cuối kỳ lần lượt 2, 1 và 2. Hệ số quý vẫn 29 / 27; đổi hạn trả giải quyết khoảng thiếu đúng lúc theo giả định của bài.",
    ),
  ],
  check: [
    t(
      "What must be checked before treating quarterly coverage above one as a sufficient lending condition?",
      "Trước khi coi hệ số quý trên một là đủ để cho vay, cần kiểm tra gì?",
    ),
    t(
      "Cash and committed reserves at each due date.",
      "Tiền và dự phòng đã cam kết tại từng hạn trả.",
    ),
    t(
      "Only the last month's invoiced revenue.",
      "Chỉ doanh thu đã xuất hóa đơn tháng cuối.",
    ),
    t(
      "The advertised platform interest rate by itself.",
      "Chỉ lãi suất nền tảng công bố.",
    ),
  ],
  minutes: 37,
});
