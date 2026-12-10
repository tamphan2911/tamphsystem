import { fintechLesson, source, t } from "./model";

export const economics = [
  fintechLesson({
    key: "separate-positive-contribution-from-break-even",
    title: t(
      "A positive contribution is not yet break-even",
      "Biên đóng góp dương chưa có nghĩa đã hòa vốn",
    ),
    concept: t(
      "Contribution is what revenue leaves after subtracting the costs that vary with the counted activity. Name the unit and period before using it. An additional active merchant can contribute toward monthly fixed costs while the venture as a whole still loses money. Contribution is not cash received, and expenses that are fixed at a small scale may jump when another support team is needed.",
      "Biên đóng góp là phần doanh thu còn lại sau khi trừ các chi phí thay đổi theo hoạt động đang đếm. Hãy nêu rõ đơn vị và kỳ tính. Thêm một chủ quầy đang sử dụng dịch vụ có thể giúp bù chi phí cố định tháng, trong khi cả dự án vẫn lỗ. Biên đóng góp không phải tiền đã thu. Chi phí cố định ở quy mô nhỏ cũng có thể tăng theo nấc khi cần thêm một nhóm hỗ trợ.",
    ),
    method: t(
      "For a single plan with constant monthly contribution per active merchant, break-even merchants equal fixed monthly cost divided by contribution per merchant-month, rounded up. Check that both amounts use the same currency and period. If contribution is zero or negative, adding merchants alone cannot cover a positive fixed cost under these assumptions.",
      "Với một gói dịch vụ có biên đóng góp tháng không đổi trên mỗi chủ quầy đang dùng, lấy chi phí cố định tháng chia biên đóng góp của một chủ quầy trong một tháng, rồi làm tròn lên. Kiểm tra hai số dùng cùng đơn vị tiền và cùng kỳ. Nếu biên bằng hoặc nhỏ hơn 0, chỉ tăng số chủ quầy không thể bù chi phí cố định dương trong các giả định này.",
    ),
    worked: t(
      "Sổ Quầy charges 150,000 VND per active merchant per month. Monthly hosting and support attributable to each active merchant average 50,000 VND. Contribution is 100,000 VND per merchant-month. With 12 million VND monthly fixed costs, break-even requires 120 active merchants. With 100 active merchants the monthly result is still 2 million VND below break-even, even if all revenue has been earned.",
      "Sổ Quầy thu 150.000 đồng mỗi tháng cho một chủ quầy đang dùng. Chi phí lưu trữ và hỗ trợ phát sinh theo mỗi chủ quầy trung bình 50.000 đồng/tháng. Biên đóng góp là 100.000 đồng mỗi chủ quầy mỗi tháng. Chi phí cố định tháng là 12 triệu đồng, nên cần 120 chủ quầy đang dùng để hòa vốn. Nếu chỉ có 100 chủ quầy, kết quả tháng còn thiếu 2 triệu đồng so với điểm hòa vốn, kể cả khi doanh thu đã được ghi nhận đầy đủ.",
    ),
    variation: t(
      "Suppose the subscription is earned this month but collected next month. That leaves the contribution calculation unchanged under the stated recognition assumptions, while the cash available this month is lower. Compare the monthly profit model with a dated collection-and-payment schedule before committing to expenses.",
      "Giả sử doanh thu dịch vụ được ghi nhận tháng này nhưng sang tháng sau mới thu tiền. Theo giả định ghi nhận trong bài, biên đóng góp không đổi nhưng tiền có thể sử dụng trong tháng này ít hơn. Trước khi cam kết khoản chi, hãy đối chiếu kết quả kinh doanh tháng với lịch thu và chi theo ngày.",
    ),
    practice: [
      t(
        "Use a spreadsheet with three inputs: price 180,000 VND per merchant-month, variable cost 60,000 VND per merchant-month, and fixed cost 13 million VND per month. Compute contribution and the smallest whole number of active merchants that covers fixed cost. Check the result for that count and for one fewer merchant.",
        "Dùng bảng tính với ba đầu vào: giá 180.000 đồng/chủ quầy/tháng, chi phí biến đổi 60.000 đồng/chủ quầy/tháng và chi phí cố định 13 triệu đồng/tháng. Tính biên đóng góp và số chủ quầy nguyên nhỏ nhất đủ bù chi phí cố định. Kiểm lại kết quả ở mức đó và ở mức ít hơn một chủ quầy.",
      ),
      t(
        "Contribution is 120,000 VND. The quotient is 108.33…, so round up to 109. At 109, contribution is 13,080,000 VND, exceeding fixed cost by 80,000 VND; at 108, contribution is 12,960,000 VND, short by 40,000 VND.",
        "Biên đóng góp là 120.000 đồng. Thương số 108,33… nên làm tròn lên 109. Với 109 chủ quầy, tổng đóng góp là 13.080.000 đồng, dư 80.000 đồng; với 108 chủ quầy, tổng là 12.960.000 đồng, thiếu 40.000 đồng.",
      ),
    ],
    reading: source(
      "https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections",
      "OpenStax Entrepreneurship, §9.4: cash-flow projections",
      t(
        "Find where the collection timing in the variation belongs in a cash projection.",
        "Tìm chỗ ghi thời điểm thu tiền trong tình huống đối chiếu vào bảng dự kiến dòng tiền.",
      ),
    ),
    check: [
      t(
        "Fixed cost is 9 million VND per month and contribution is 80,000 VND per active merchant-month. What is the minimum whole number of active merchants to cover that fixed cost?",
        "Chi phí cố định là 9 triệu đồng/tháng, biên đóng góp 80.000 đồng/chủ quầy đang dùng/tháng. Cần ít nhất bao nhiêu chủ quầy đang dùng để bù khoản chi phí cố định?",
      ),
      t("113 merchants", "113 chủ quầy"),
      t("112 merchants", "112 chủ quầy"),
      t("114 merchants", "114 chủ quầy"),
    ],
    explanation: t(
      "9,000,000 ÷ 80,000 = 112.5. A fraction of a merchant cannot contribute a full subscription; round up. At 112, contribution is 8,960,000 VND, still short.",
      "9.000.000 ÷ 80.000 = 112,5. Không thể tính nửa chủ quầy như một gói đầy đủ nên phải làm tròn lên. Với 112 chủ quầy, tổng đóng góp 8.960.000 đồng, vẫn còn thiếu.",
    ),
    minutes: 19,
    workshop: true,
  }),
];
