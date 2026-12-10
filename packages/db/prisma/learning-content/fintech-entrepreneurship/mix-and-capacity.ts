import { fintechLesson, source, t } from "./model";

const costVolume =
  "https://openstax.org/books/principles-managerial-accounting/pages/3-4-perform-break-even-sensitivity-analysis-for-a-multi-product-environment-under-changing-business-situations";

export const mixAndCapacity = [
  fintechLesson({
    key: "weight-contribution-by-subscribers-not-sales-value",
    title: t(
      "Break-even moves when the customer mix changes",
      "Cơ cấu khách thay đổi thì điểm hòa vốn cũng đổi",
    ),
    concept: t(
      "A sales mix is the combination of products or customer plans sold. When evaluating a target expressed in subscribers, use subscriber counts to weight contribution per subscriber. A simple average only works if the plans have equal counts. If the ratio between plans must be met in whole groups, use a composite unit representing that ratio. That calculation holds only as long as fixed costs, prices, variable costs and the assumed mix remain applicable.",
      "Cơ cấu bán là tỷ lệ giữa các sản phẩm hoặc gói dịch vụ đã bán. Khi mục tiêu đo bằng số khách trả phí, dùng số khách để tính biên đóng góp bình quân theo khách. Chỉ lấy trung bình đơn giản khi các gói có cùng số khách. Nếu phải giữ đúng tỷ lệ giữa các gói theo nhóm khách nguyên, lập một nhóm quy ước thể hiện tỷ lệ đó. Kết quả chỉ dùng được khi chi phí cố định, giá, chi phí biến đổi và cơ cấu giả định còn đúng.",
    ),
    method: t(
      "Calculate contribution separately for each plan. Multiply each plan's amount by its count in the basket and add. Divide monthly fixed costs by contribution per basket and round up to whole baskets if the mix is exact. Multiply by the number of subscribers in each basket to get the total target. Then test a lower-margin mix rather than presenting one volume as a universal threshold.",
      "Tính biên riêng cho từng gói. Nhân biên từng gói với số khách của gói đó trong nhóm rồi cộng. Lấy chi phí cố định tháng chia biên của một nhóm, làm tròn lên nếu phải giữ đúng cơ cấu theo nhóm nguyên. Nhân với số khách mỗi nhóm để ra tổng mục tiêu. Sau đó thử một cơ cấu có nhiều gói biên thấp hơn thay vì trình bày một con số như ngưỡng chung.",
    ),
    worked: t(
      "Basic contributes 50,000 VND and Plus 130,000 per subscriber-month. Fixed costs are 11.5 million VND. At an exact 2 Basic to 1 Plus mix, a group of three contributes 230,000, so 50 groups or 150 subscribers cover fixed costs. At 4 Basic to 1 Plus, a group of five contributes 330,000. It takes 35 such groups, or 175 subscribers, even though neither plan's price or cost changed.",
      "Gói Cơ bản đóng góp 50.000 đồng và gói Nâng cao 130.000 đồng mỗi khách mỗi tháng. Chi phí cố định là 11,5 triệu đồng. Với đúng hai khách Cơ bản và một khách Nâng cao, nhóm ba người đóng góp 230.000 đồng, cần 50 nhóm tức 150 khách để bù chi phí. Với bốn Cơ bản và một Nâng cao, nhóm năm người đóng góp 330.000 đồng. Cần 35 nhóm tức 175 khách dù giá và chi phí từng gói không đổi.",
    ),
    variation: t(
      "If you project costs using revenue percentages, do not apply those weights directly to contribution in VND per subscriber. Revenue shares and subscriber shares differ when their plan prices differ. Choose a consistent basis or use total contribution from observed counts.",
      "Nếu dùng tỷ trọng doanh thu trong dự báo, không lấy các tỷ trọng đó nhân trực tiếp biên tính bằng đồng trên mỗi khách. Khi giá gói khác nhau, tỷ trọng doanh thu khác tỷ trọng số khách. Dùng cùng một cơ sở hoặc tính tổng đóng góp từ số khách quan sát.",
    ),
    practice: [
      t(
        "Plan L contributes 40,000 VND per subscriber-month and plan H contributes 100,000. Fixed costs are 7.6 million VND. Calculate the minimum number of subscribers at an exact one-L-to-one-H mix, then at a three-L-to-one-H mix. Report the plan counts, not only the total. Explain why the first threshold cannot guide the second case.",
        "Gói L đóng góp 40.000 đồng mỗi khách mỗi tháng, gói H đóng góp 100.000 đồng. Chi phí cố định 7,6 triệu. Tính số khách tối thiểu khi đúng một L và một H, rồi khi đúng ba L và một H. Ghi số khách mỗi gói, không chỉ tổng. Giải thích vì sao không dùng ngưỡng đầu cho trường hợp sau.",
      ),
      t(
        "At 1:1, one group contributes 140,000 VND; round 7.6 million ÷ 140,000 up to 55 groups: 55 L and 55 H, total 110. At 3:1, the group contributes 220,000 VND; round up to 35 groups: 105 L and 35 H, total 140. The latter group has lower contribution per subscriber, so fixed costs need more subscribers.",
        "Cơ cấu 1:1 đóng góp 140.000 đồng mỗi nhóm; lấy 7,6 triệu chia 140.000 rồi làm tròn lên 55 nhóm: 55 L và 55 H, tổng 110 khách. Cơ cấu 3:1 đóng góp 220.000 đồng mỗi nhóm; làm tròn lên 35 nhóm: 105 L và 35 H, tổng 140 khách. Cơ cấu sau có biên mỗi khách thấp hơn nên cần thêm khách để bù chi phí cố định.",
      ),
    ],
    reading: source(
      costVolume,
      "OpenStax Managerial Accounting, §3.4: composite units",
      t(
        "Trace which part of the break-even calculation changes when the mix changes but fixed costs do not.",
        "Chỉ ra phần nào của phép tính hòa vốn thay đổi khi đổi cơ cấu nhưng chi phí cố định giữ nguyên.",
      ),
    ),
    check: [
      t(
        "A service tracks subscribers, and a shift replaces some high-contribution subscribers with low-contribution subscribers without changing the total count. What follows?",
        "Dịch vụ theo dõi số khách. Một số khách ở gói biên cao chuyển sang gói biên thấp nhưng tổng số khách không đổi. Điều gì xảy ra?",
      ),
      t(
        "Total contribution falls if the amounts per subscriber stay the same.",
        "Tổng đóng góp giảm nếu biên mỗi khách của từng gói không đổi.",
      ),
      t(
        "Total contribution stays the same whenever total subscribers stay the same.",
        "Tổng đóng góp luôn giữ nguyên khi tổng khách không đổi.",
      ),
      t(
        "The new mix must reduce fixed rent.",
        "Cơ cấu mới chắc chắn làm giảm tiền thuê cố định.",
      ),
    ],
    explanation: t(
      "The total depends on the counts for each margin, not just the total count.",
      "Tổng phụ thuộc số khách ứng với từng mức biên, không chỉ tổng khách.",
    ),
    minutes: 23,
    workshop: true,
  }),
  fintechLesson({
    key: "find-a-volume-target-that-fits-step-costs",
    title: t(
      "Check whether break-even fits the next capacity band",
      "Kiểm mục tiêu hòa vốn có nằm trong dải công suất không",
    ),
    concept: t(
      "Step costs stay constant inside a relevant range but jump when capacity must expand. More accounts can increase total contribution while causing a one-time jump in the recurring cost of staffing or infrastructure. A break-even answer calculated inside one band is feasible only if the required activity lies inside that band. Accounting break-even, cash availability, and reliable capacity are separate checks.",
      "Chi phí tăng theo nấc giữ nguyên trong một khoảng hoạt động nhưng nhảy lên khi phải tăng công suất. Thêm tài khoản làm tăng tổng đóng góp, đồng thời có thể đẩy chi phí nhân sự hoặc hạ tầng định kỳ lên nấc mới. Số hòa vốn tính theo một dải chỉ áp dụng nếu mức hoạt động cần có nằm trong chính dải đó. Hòa vốn kế toán, đủ tiền để chi và đủ công suất phục vụ là ba phép kiểm khác nhau.",
    ),
    method: t(
      "Write nonoverlapping capacity intervals and their full monthly fixed costs. For each interval, calculate the rounded fixed-cost threshold. If it is below the interval start, use the start as the smallest feasible count in that interval; if above its end, the interval cannot break even. Test both sides of each capacity boundary and do not double-count the earlier team's cost when the higher band is already expressed as a full amount.",
      "Ghi các dải công suất không trùng nhau và toàn bộ chi phí cố định tháng tương ứng. Với từng dải, tính số khách tối thiểu và làm tròn lên. Nếu thấp hơn đầu dải, dùng đầu dải làm lượng nhỏ nhất có thể trong dải đó; nếu vượt cuối dải thì dải không hòa vốn được. Kiểm hai phía của mỗi mốc công suất; đừng cộng lại đội cũ nếu chi phí dải cao đã là tổng.",
    ),
    worked: t(
      "Contribution is 80,000 VND per active shop-month. Support capacity of 100 shops costs 9 million VND fixed per month. The formula gives 113, outside that band. Adding a support team raises fixed costs to 13 million and handles 101–180 shops. At 101, monthly contribution is 8.08 million and the result is −4.92 million. At 163, contribution is 13.04 million and the result is +40,000 VND, so 163 is the first feasible threshold in these bands.",
      "Biên đóng góp là 80.000 đồng mỗi quầy đang dùng mỗi tháng. Công suất hỗ trợ 100 quầy có chi phí cố định 9 triệu đồng/tháng. Công thức cho 113 quầy, ngoài dải này. Thêm đội hỗ trợ nâng chi phí cố định lên 13 triệu, đáp ứng 101–180 quầy. Với 101 quầy, đóng góp là 8,08 triệu, kết quả âm 4,92 triệu. Với 163 quầy, đóng góp 13,04 triệu, kết quả dương 40.000 đồng. Vậy 163 là ngưỡng khả thi đầu tiên trong các dải này.",
    ),
    variation: t(
      "Suppose the new team takes a month to train. Even with a forecast of 163 paying shops, serving them before training can violate a turnaround guardrail. Review the rollout date and incremental cash obligations instead of relying on the quantity alone.",
      "Giả sử đội mới cần một tháng đào tạo. Dù dự báo có 163 quầy trả tiền, nhận họ trước khi đào tạo xong có thể vi phạm thời hạn phục vụ. Rà ngày triển khai và nghĩa vụ chi thêm thay vì dựa vào số lượng.",
    ),
    practice: [
      t(
        "One active account contributes 95,000 VND monthly. Band A covers up to 90 accounts at 7.6 million VND fixed per month. Band B covers 91–160 at 11.4 million VND fixed per month in total. Find the smallest break-even count in each band. Compare the operating result at 90 and 91 and recommend what to verify before selling the 91st account.",
        "Mỗi tài khoản đang dùng đóng góp 95.000 đồng/tháng. Dải A tối đa 90 tài khoản, chi phí cố định tháng 7,6 triệu. Dải B từ 91 đến 160, tổng chi phí cố định tháng 11,4 triệu. Tìm số hòa vốn nhỏ nhất mỗi dải. So kết quả ở tài khoản thứ 90 và 91, rồi nêu điều cần kiểm trước khi bán cho tài khoản thứ 91.",
      ),
      t(
        "Band A breaks even at 7.6 million ÷ 95,000 = 80; B at 11.4 million ÷ 95,000 = 120. At 90 the operating result is +950,000 VND; at 91 it is −2,755,000 VND. Verify whether demand and actual support capacity can reach 120 soon enough and whether cash can absorb the transition. The additional account does not by itself pay the new fixed costs.",
        "Dải A hòa vốn ở 7,6 triệu ÷ 95.000 = 80; dải B ở 11,4 triệu ÷ 95.000 = 120. Với 90 tài khoản, kết quả dương 950.000 đồng; với 91, âm 2.755.000 đồng. Kiểm nhu cầu và năng lực hỗ trợ có giúp đạt 120 đủ sớm không, và còn đủ tiền trong giai đoạn chuyển tiếp không. Riêng tài khoản tăng thêm không bù được chi phí cố định mới.",
      ),
    ],
    check: [
      t(
        "A cost band covers 1–60 active subscriptions. Its formula gives a break-even of 75. What is the correct interpretation?",
        "Dải chi phí phục vụ từ 1 đến 60 thuê bao đang dùng. Công thức cho điểm hòa vốn 75. Hiểu thế nào cho đúng?",
      ),
      t(
        "This band cannot break even; calculate the threshold using the costs of the next feasible band.",
        "Dải này không hòa vốn được; tính lại bằng chi phí ở dải công suất phù hợp tiếp theo.",
      ),
      t(
        "Accept 75 as feasible because break-even can be rounded above capacity.",
        "Chấp nhận 75 vì hòa vốn có thể làm tròn vượt công suất.",
      ),
      t(
        "Use the 60-account ceiling as the break-even even though costs are not covered.",
        "Dùng trần 60 làm điểm hòa vốn dù chưa bù chi phí.",
      ),
    ],
    explanation: t(
      "The cost formula applies only at the stated volume. A larger volume needs a separate cost and capacity check.",
      "Công thức chi phí chỉ áp dụng trong dải đã nêu. Muốn xét lượng lớn hơn phải kiểm chi phí và công suất riêng.",
    ),
    minutes: 22,
  }),
];
