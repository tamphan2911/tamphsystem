import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";
import {
  economicsEasyCases,
  economicsHardCases,
  economicsMediumCases,
} from "./economics-review-cases";

export const economicsReview = analyticsPool(fintechCourseId + "-economics", {
  easy: [
    {
      key: "identify-the-right-measure",
      cases: [
        one(
          t(
            "A payment platform settles 360 million VND and is entitled to a 1% fee on it. What is the earned fee revenue under that rule?",
            "Nền tảng hoàn tất thanh toán 360 triệu đồng và được hưởng phí 1% trên số đó. Theo quy tắc này, doanh thu phí là bao nhiêu?",
          ),
          t("3.6 million VND.", "3,6 triệu đồng."),
          t("360 million VND.", "360 triệu đồng."),
          t("356.4 million VND.", "356,4 triệu đồng."),
          t(
            "Zero unless the provider has already paid every merchant.",
            "Bằng 0 trừ khi nhà cung cấp đã chuyển tiền cho tất cả chủ quầy.",
          ),
        ),
        one(
          t(
            "Which measure best fits the phrase 'monthly contribution per paid account'?",
            "Cách tính nào đúng nhất với ‘biên đóng góp tháng trên mỗi tài khoản trả phí’?",
          ),
          t(
            "Monthly earned revenue for the account less its variable service costs for that month.",
            "Doanh thu tháng của tài khoản trừ chi phí biến đổi để phục vụ tài khoản đó trong tháng.",
          ),
          t(
            "All payment volume across all accounts.",
            "Toàn bộ giá trị thanh toán của mọi tài khoản.",
          ),
          t(
            "The original acquisition campaign budget without dividing by any unit.",
            "Ngân sách chiến dịch tìm khách ban đầu chưa chia theo đơn vị.",
          ),
          t(
            "The account's cash balance after its own payroll.",
            "Số dư tiền mặt của khách sau khi trả lương cho nhân viên.",
          ),
        ),
        one(
          t(
            "A support plan costs the same from 70 to 95 accounts, then the monthly cost rises when the next shift opens. What kind of cost behavior is this?",
            "Chi hỗ trợ không đổi từ 70 đến 95 tài khoản, rồi tăng theo tháng khi mở ca mới. Đây là kiểu biến động chi phí nào?",
          ),
          t(
            "A step cost across capacity bands.",
            "Chi phí tăng theo nấc công suất.",
          ),
          t(
            "A cost that must rise evenly with each account.",
            "Chi phí bắt buộc tăng đều theo mỗi tài khoản.",
          ),
          t("An earned subscription fee.", "Phí thuê bao được hưởng."),
          t("A cash reserve.", "Mức dự phòng tiền mặt."),
        ),
        one(
          t(
            "A campaign acquired 20 first-time paying accounts for 1.8 million VND. What is the acquisition cost per first-time payer for that campaign?",
            "Chiến dịch chi 1,8 triệu đồng và có 20 tài khoản trả tiền lần đầu. Chi phí tìm mỗi khách trả lần đầu là bao nhiêu?",
          ),
          t("90,000 VND.", "90.000 đồng."),
          t(
            "1.8 million VND for each account.",
            "1,8 triệu đồng mỗi tài khoản.",
          ),
          t("20% of the campaign outlay.", "20% chi phí chiến dịch."),
          t(
            "Zero until a payment is renewed.",
            "Bằng 0 cho đến khi có gia hạn.",
          ),
        ),
        one(
          t(
            "A report includes first payments from new customers and payments from customers whose subscriptions were expiring. Which should be used when counting renewals?",
            "Báo cáo có tiền trả lần đầu của khách mới và tiền của khách đến kỳ hết thuê bao. Nên dùng khoản nào để đếm gia hạn?",
          ),
          t(
            "Payments for the next term from the eligible expiring group.",
            "Khoản trả cho kỳ tiếp theo từ nhóm đến kỳ gia hạn.",
          ),
          t("Every payment by any customer.", "Mọi khoản trả của mọi khách."),
          t(
            "Only payments from first-time customers.",
            "Chỉ tiền của khách lần đầu trả.",
          ),
          t(
            "Every invoice issued regardless of customer action.",
            "Mọi hóa đơn đã lập, bất kể khách có làm gì.",
          ),
        ),
      ],
    },
    ...economicsEasyCases,
  ],
  medium: [
    {
      key: "compare-business-results",
      cases: [
        both(
          t(
            "A campaign charges 160,000 VND and costs 95,000 VND per account-month before fixed costs. One month has 180 paid account-months and 10 million VND of fixed costs. Which two figures follow?",
            "Một gói thu 160.000 đồng và tốn 95.000 đồng mỗi tài khoản mỗi tháng trước chi phí cố định. Tháng có 180 tài khoản trả phí và chi phí cố định 10 triệu đồng. Hai số nào đúng?",
          ),
          t(
            "Total contribution is 11.7 million VND.",
            "Tổng đóng góp là 11,7 triệu đồng.",
          ),
          t(
            "Operating result under these assumptions is +1.7 million VND.",
            "Kết quả theo giả định là dương 1,7 triệu đồng.",
          ),
          t(
            "The total earned revenue is 11.7 million VND.",
            "Tổng doanh thu ghi nhận là 11,7 triệu đồng.",
          ),
          t(
            "The venture necessarily has exactly 1.7 million VND cash in its bank account.",
            "Tài khoản ngân hàng của dự án chắc chắn có đúng 1,7 triệu đồng.",
          ),
        ),
        both(
          t(
            "The venture has 55 paying accounts at the start, loses five, and adds nine first payers plus four reactivations. Which two counts are correct?",
            "Dự án có 55 tài khoản trả phí đầu kỳ, mất năm, thêm chín tài khoản trả lần đầu và bốn tài khoản cũ quay lại. Hai số nào đúng?",
          ),
          t(
            "There are 63 paid accounts at the end.",
            "Cuối kỳ có 63 tài khoản trả phí.",
          ),
          t(
            "The number of new first payers is nine, not the net increase.",
            "Có chín tài khoản trả lần đầu, khác mức tăng ròng.",
          ),
          t(
            "All thirteen additions are first-time payers.",
            "Cả mười ba tài khoản thêm vào đều trả lần đầu.",
          ),
          t(
            "The ending count is 55 + 9 + 4 = 68.",
            "Số cuối kỳ là 55 + 9 + 4 = 68.",
          ),
        ),
        both(
          t(
            "At the same fixed price, customers now send twice as many payment attempts. Attempt fees accrue even when payments fail. Which two observations help determine the impact?",
            "Giá giữ nguyên nhưng khách gửi số lượt thanh toán gấp đôi. Phí lượt thử vẫn phát sinh khi thất bại. Hai quan sát nào giúp xác định tác động?",
          ),
          t(
            "Separate failed attempts from completed value used to calculate earned fees.",
            "Tách lượt thất bại khỏi giá trị hoàn tất dùng để tính doanh thu phí.",
          ),
          t(
            "Measure provider attempt costs and amounts earned in the same period.",
            "Đo chi phí lượt trả nhà cung cấp và khoản được hưởng trong cùng kỳ.",
          ),
          t(
            "Assume fee revenue and contribution always double with attempts.",
            "Mặc định doanh thu phí và đóng góp luôn gấp đôi cùng lượt thử.",
          ),
          t(
            "Use the count of website visitors as settlement evidence.",
            "Dùng số lượt ghé trang làm bằng chứng tiền đã chuyển.",
          ),
        ),
        both(
          t(
            "An operating projection remains positive, but an invoice will be collected a week after payroll. Which two additions make the cash decision possible?",
            "Dự báo kết quả vận hành dương, nhưng hóa đơn sẽ thu sau ngày trả lương một tuần. Hai thông tin nào giúp quyết định thu chi?",
          ),
          t(
            "The opening balance that the venture is allowed to spend.",
            "Số dư đầu kỳ dự án được phép sử dụng.",
          ),
          t(
            "Dated collection and payroll amounts around the shortage.",
            "Số thu và tiền lương theo ngày quanh khoảng có thể thiếu.",
          ),
          t(
            "A bookings total with no collection dates.",
            "Tổng đơn đã đặt không có ngày thu.",
          ),
          t(
            "Whether the payroll file's name is under 40 characters.",
            "Tên tệp lương có dưới 40 ký tự không.",
          ),
        ),
      ],
    },
    ...economicsMediumCases,
  ],
  hard: [
    {
      key: "challenge-an-economics-conclusion",
      cases: [
        both(
          t(
            "Two plans each charge a flat monthly fee. The older mix had more of the plan contributing 80,000 VND than the plan contributing 30,000. The mix now shifts toward the lower contributor, with the same total subscriber count. Which two conclusions are justified?",
            "Hai gói đều tính phí tháng cố định. Cơ cấu cũ có nhiều khách ở gói đóng góp 80.000 đồng hơn gói 30.000. Nay cơ cấu dịch về gói biên thấp, tổng khách không đổi. Hai kết luận nào có căn cứ?",
          ),
          t(
            "Contribution before fixed costs falls.",
            "Tổng đóng góp trước chi phí cố định giảm.",
          ),
          t(
            "A break-even target based on the former mix needs recalculation.",
            "Mục tiêu hòa vốn theo cơ cấu cũ cần tính lại.",
          ),
          t(
            "Total contribution cannot change without a change in total subscribers.",
            "Tổng đóng góp không thể đổi nếu tổng khách không đổi.",
          ),
          t(
            "Both plans must now have the same unit cost.",
            "Cả hai gói chắc chắn có cùng chi phí mỗi khách.",
          ),
        ),
        both(
          t(
            "A campaign sold 50 units at 220,000 VND with variable cost 100,000 VND. A discount drops price to 185,000 VND on all sales and adds 205,000 VND in campaign cost. Which two statements hold?",
            "Chiến dịch bán 50 đơn vị giá 220.000 đồng, chi phí biến đổi 100.000 đồng. Giảm giá xuống 185.000 đồng cho mọi đơn và tốn thêm 205.000 đồng. Hai nhận định nào đúng?",
          ),
          t(
            "The baseline contribution is 6 million VND.",
            "Tổng đóng góp cơ sở là 6 triệu đồng.",
          ),
          t(
            "At least 73 discounted units are needed to match it after the extra cost.",
            "Cần ít nhất 73 đơn vị giảm giá để bù mức cũ sau chi phí thêm.",
          ),
          t(
            "Seventy-two units suffice even with the campaign charge.",
            "Bảy mươi hai đơn vị đủ dù có chi chiến dịch.",
          ),
          t(
            "Any volume above 50 guarantees a better result.",
            "Bán trên 50 đơn vị chắc chắn cho kết quả tốt hơn.",
          ),
        ),
        both(
          t(
            "A support band covers 1–100 accounts at 8 million VND fixed. At 101–160 it costs 12 million VND fixed. Unit contribution is 90,000 VND, and there are no other costs. Which two conclusions follow?",
            "Dải hỗ trợ 1–100 tài khoản có chi phí cố định 8 triệu đồng; 101–160 có chi phí cố định 12 triệu. Mỗi tài khoản đóng góp 90.000 đồng, không có chi phí khác. Hai kết luận nào đúng?",
          ),
          t(
            "The result is positive at 100 but negative immediately at 101.",
            "Kết quả dương ở 100 nhưng lập tức âm ở 101.",
          ),
          t(
            "The first break-even in the higher band is at 134 accounts.",
            "Số hòa vốn đầu tiên trong dải cao là 134 tài khoản.",
          ),
          t(
            "The first break-even in the higher band is still the lower band's threshold.",
            "Dải cao vẫn hòa vốn tại ngưỡng của dải thấp.",
          ),
          t(
            "The higher band can never break even under any volume it serves.",
            "Dải cao không bao giờ hòa vốn ở bất kỳ lượng nào nó phục vụ.",
          ),
        ),
        both(
          t(
            "A paid pilot is cheaper to acquire than the previous cohort, but only three of twelve accounts remain after two months and their contribution differs from the comparison group. Which two actions are needed before claiming faster payback?",
            "Chi phí tìm khách của đợt thử thấp hơn nhóm trước, nhưng chỉ ba trong mười hai tài khoản còn sau hai tháng và đóng góp khác nhóm so sánh. Hai việc nào cần làm trước khi nói thu hồi chi phí nhanh hơn?",
          ),
          t(
            "Track cumulative contribution from the original paid cohort.",
            "Theo dõi đóng góp lũy kế của chính nhóm trả phí ban đầu.",
          ),
          t(
            "Use the same duration and match cost and contribution to the cohort in each comparison.",
            "Dùng cùng thời gian và ghép đúng chi phí, đóng góp với từng nhóm khi so.",
          ),
          t(
            "Add unrelated customers from the next campaign to the first cohort.",
            "Cộng khách khác từ chiến dịch sau vào nhóm đầu.",
          ),
          t(
            "Conclude faster payback from acquisition cost alone.",
            "Chỉ dựa chi phí tìm khách để kết luận hoàn vốn nhanh.",
          ),
        ),
      ],
    },
    ...economicsHardCases,
  ],
  match: [
    [
      t(
        "Total completed value routed through a payment tool",
        "Tổng giá trị hoàn tất đi qua công cụ thanh toán",
      ),
      t("Processed volume", "Giá trị thanh toán xử lý"),
    ],
    [
      t(
        "Amount earned on each account after its variable costs",
        "Khoản còn lại trên mỗi tài khoản sau chi phí biến đổi",
      ),
      t("Unit contribution", "Biên đóng góp mỗi đơn vị"),
    ],
    [
      t(
        "The lowest dated balance before expected receipts arrive",
        "Số dư thấp nhất theo ngày trước khi khoản thu về",
      ),
      t("Cash trough", "Điểm tiền mặt thấp nhất"),
    ],
    [
      t(
        "The fraction of the original eligible accounts that stay",
        "Tỷ lệ trong nhóm đủ điều kiện ban đầu tiếp tục dùng",
      ),
      t("Cohort retention", "Giữ chân theo nhóm"),
    ],
    [
      t(
        "A staffing change makes full monthly fixed costs jump above 100 accounts",
        "Chi phí cố định tháng nhảy lên khi phải thêm nhân sự trên 100 tài khoản",
      ),
      t("Step cost", "Chi phí theo nấc"),
    ],
    [
      t(
        "The planned number of first-time paying shops brought in per month",
        "Số quầy mới trả tiền lần đầu dự kiến mỗi tháng",
      ),
      t("New-customer throughput", "Lượng khách mới đi qua bước trả tiền"),
    ],
  ],
  diagnose: [
    [
      t(
        "Adds a supplier staffing bill twice",
        "Tính trùng tiền nhân sự nhà cung cấp",
      ),
      t(
        "Use the full capacity-band amount once",
        "Dùng tổng chi phí dải công suất đúng một lần",
      ),
    ],
    [
      t(
        "Counts lapsed accounts that returned as first-time customers",
        "Tính khách quay lại là khách lần đầu",
      ),
      t(
        "Separate reactivations from first payments",
        "Tách khách quay lại khỏi khách trả lần đầu",
      ),
    ],
    [
      t(
        "Assumes the full processed volume belongs to the venture",
        "Mặc định toàn bộ giá trị xử lý thuộc dự án",
      ),
      t(
        "Calculate the venture's earned fee from the contract",
        "Tính phí dự án được hưởng theo hợp đồng",
      ),
    ],
    [
      t(
        "Uses the best revenue from one scenario with the cheapest staffing from another",
        "Ghép doanh thu tốt nhất của kịch bản này với nhân sự rẻ nhất của kịch bản khác",
      ),
      t(
        "Keep all inputs from the same scenario before comparing",
        "Giữ các đầu vào cùng một kịch bản trước khi so",
      ),
    ],
    [
      t(
        "Compares quarterly fixed cost with monthly margin",
        "So chi phí cố định quý với biên của một tháng",
      ),
      t(
        "Bring cost and contribution to the same period",
        "Đưa chi phí và đóng góp về cùng kỳ",
      ),
    ],
    [
      t(
        "Reports that higher revenue means a discount was worthwhile",
        "Báo rằng doanh thu cao hơn chứng minh giảm giá đáng làm",
      ),
      t(
        "Compare contribution after capacity and campaign costs with base",
        "So kết quả sau chi công suất và chiến dịch với cơ sở",
      ),
    ],
  ],
});
