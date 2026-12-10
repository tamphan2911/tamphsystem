import { fintechLesson, source, sources, t } from "./model";

const cashReading =
  "https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections";

export const economicsCohorts = [
  fintechLesson({
    key: "reconcile-active-customers-through-churn-and-reactivation",
    title: t(
      "Track acquisition, churn and returns without mixing cohorts",
      "Theo dõi khách mới, khách rời và khách quay lại theo đúng nhóm",
    ),
    concept: t(
      "A customer roll-forward links opening to closing active accounts. New customers are first-time activations; reactivated accounts return after inactivity. Churn measures exits from the eligible opening cohort here. Closing active counts can grow while retention in that original cohort falls.",
      "Bảng biến động nối số tài khoản đang dùng đầu kỳ với cuối kỳ. Khách mới là người bắt đầu lần đầu; khách quay lại từng ngừng dùng. Trong bài, tỷ lệ rời tính số rời trong nhóm đầu kỳ đủ điều kiện. Số đang dùng cuối kỳ có thể tăng dù nhóm gốc giữ được ít người hơn.",
    ),
    method: t(
      "Reconcile opening active minus churn plus first-time and reactivated accounts. Match by stable customer ID and define the time cutoff. Keep retention on the opening eligible denominator, before additions. Do not classify a customer already in the opening group as a new acquisition.",
      "Lấy số đang dùng đầu kỳ trừ số rời, cộng khách lần đầu và khách quay lại. Ghép theo mã ổn định và chốt thời điểm. Giữ tỷ lệ duy trì trên mẫu số đầu kỳ đủ điều kiện, chưa cộng lượt thêm. Không gọi người đã có đầu kỳ là khách mới.",
    ),
    worked: t(
      "Opening active is 50; nine opening users leave. Seven first-time users join and four previously inactive users return. Closing active is 52, but retention is 41/50 = 82%; the two-person growth is not evidence that losses fell. Only seven customers enter a first-acquisition cost denominator.",
      "Đầu kỳ 50 tài khoản đang dùng, chín trong số đó rời đi. Bảy khách bắt đầu lần đầu và bốn khách đã ngừng quay lại. Cuối kỳ có 52, nhưng tỷ lệ duy trì là 41/50 = 82%; tăng hai tài khoản không chứng minh số rời đã giảm. Chỉ bảy người thuộc mẫu số chi phí tìm khách lần đầu.",
    ),
    variation: t(
      "For a cohort metric, define how a customer who leaves and returns within the same period is treated. An end-of-month active count cannot reveal every transition without event dates.",
      "Khi đo theo nhóm, quy định người rời rồi quay lại trong cùng kỳ được tính thế nào. Chỉ nhìn số đang dùng cuối tháng không thấy mọi biến động nếu thiếu ngày sự kiện.",
    ),
    practice: [
      t(
        "There are 60 active shops at opening. Twelve do not renew, eight are first-time buyers, and five inactive shops return. Calculate closing active, the opening-cohort retention rate and how many are in the new buyer count. Explain why closing active divided by opening active is not retention.",
        "Đầu kỳ có 60 quầy đang dùng. Mười hai quầy không gia hạn, tám quầy mua lần đầu và năm quầy đã ngừng quay lại. Tính số dùng cuối kỳ, tỷ lệ duy trì nhóm đầu kỳ và số người mua mới. Vì sao lấy số cuối chia số đầu không phải tỷ lệ duy trì?",
      ),
      t(
        "Closing active is 60 − 12 + 8 + 5 = 61. Retention is 48/60 = 80%, and first-time new buyers are eight. Closing includes additions outside the opening cohort.",
        "Cuối kỳ có 60 − 12 + 8 + 5 = 61. Duy trì là 48/60 = 80%, người mua mới lần đầu là tám. Số cuối kỳ có cộng người không thuộc nhóm đầu.",
      ),
    ],
    reading: source(
      sources.viability,
      "Running Lean, chapter 3: customer throughput",
      t(
        "Identify why a throughput target needs both inflow and loss assumptions.",
        "Giải thích vì sao mục tiêu số khách cần giả định cả người vào và người rời.",
      ),
    ),
    check: [
      t(
        "Closing active rises even though more of the starting accounts left. What can explain both?",
        "Số đang dùng cuối kỳ tăng dù nhiều tài khoản đầu kỳ rời hơn. Điều gì giải thích được cả hai?",
      ),
      t(
        "First-time and returning additions can offset exits without improving retention.",
        "Khách lần đầu và quay lại có thể bù người rời mà không cải thiện duy trì.",
      ),
      t(
        "Retention must equal closing active divided by opening active.",
        "Duy trì bắt buộc bằng số cuối chia số đầu.",
      ),
      t(
        "All returning customers were retained continuously.",
        "Mọi người quay lại đều đã dùng liên tục.",
      ),
    ],
    explanation: t(
      "Retention follows the original accounts. Closing volume also includes people added from elsewhere.",
      "Tỷ lệ duy trì theo nhóm gốc. Số cuối kỳ còn có người thêm từ ngoài nhóm.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "separate-cash-payback-from-cohort-contribution-payback",
    title: t(
      "Calculate two payback dates for the same cohort",
      "Tính hai mốc thu hồi cho cùng một nhóm khách",
    ),
    concept: t(
      "Contribution payback compares earned net service contribution with acquisition spending. Cash payback compares the actual received cash less dated delivery outflows with that same earlier spend. When customers pay later or refunds settle on a different date, the dates need not agree.",
      "Thu hồi theo mức đóng góp so phần đóng góp đã tạo ra từ dịch vụ với chi tìm khách. Thu hồi theo tiền lấy tiền thực nhận trừ khoản phục vụ đã chi đúng ngày, rồi so với cùng khoản đã chi trước đó. Khách trả sau hoặc tiền hoàn về khác kỳ thì hai mốc có thể khác.",
    ),
    method: t(
      "Fix one cohort and a paid acquisition invoice at time zero. Make one schedule of earned service net of its related delivery costs and another of collections less paid delivery costs. Accumulate each separately from the initial outflow. Exclude unrelated financing or another cohort's payments from the payback test.",
      "Chốt một nhóm và khoản tìm khách đã chi ở mốc đầu. Lập một lịch thuần của dịch vụ đã cung cấp sau chi liên quan, và một lịch tiền thực thu trừ chi đã trả. Tính lũy kế riêng và đều bắt đầu từ khoản chi tìm khách. Không cộng vốn huy động hay tiền của nhóm khác để kết luận thu hồi.",
    ),
    worked: t(
      "A campaign costs 1.2 million VND. Service contribution is 800,000 in each of the first two months, covering the cost in month two. The same months generate only 100,000 and 500,000 of net cash after actual delivery outlays because invoices are delayed. Month three brings another 750,000 net cash. Cash payback comes in month three (1.35 million cumulative), not month two.",
      "Chiến dịch tốn 1,2 triệu đồng. Mỗi tháng trong hai tháng đầu, dịch vụ đóng góp 800.000, đủ bù ở tháng hai. Hai tháng đó chỉ tạo 100.000 và 500.000 tiền ròng sau các khoản chi thật vì khách trả chậm. Tháng ba thu ròng thêm 750.000. Thu hồi tiền vào tháng ba (lũy kế 1,35 triệu), không phải tháng hai.",
    ),
    variation: t(
      "A prepayment can bring cash recovery forward even when the associated service is earned later. Check whether it is refundable and whether later delivery obligations still consume cash. Do not call early cash all earned revenue.",
      "Khách trả trước có thể rút ngắn thời điểm bù tiền dù dịch vụ cung cấp sau. Cần kiểm có được hoàn lại không và các kỳ phục vụ sau còn tốn tiền gì. Không gọi toàn bộ tiền nhận sớm là doanh thu đã tạo ra.",
    ),
    practice: [
      t(
        "Acquisition is 900,000 VND. Earned contributions by month are 400,000, 550,000 and 350,000. Actual receipts less paid delivery cost are −100,000, 450,000 and 500,000. Find both payback dates within the observation window and state any gap at month three.",
        "Chi tìm khách 900.000 đồng. Đóng góp từ dịch vụ mỗi tháng là 400.000, 550.000 và 350.000. Tiền thực thu trừ chi phục vụ đã trả là −100.000, 450.000 và 500.000. Tìm hai mốc thu hồi trong thời gian quan sát và phần thiếu nếu có cuối tháng ba.",
      ),
      t(
        "Contribution first reaches 950,000 by month two. Net cash accumulates to 850,000 by month three, so cash payback is not yet observed; 50,000 VND is still missing. Do not declare the next month will clear it without evidence.",
        "Đóng góp lần đầu đạt 950.000 vào tháng hai. Tiền ròng lũy kế đến tháng ba là 850.000, nên chưa thấy thu hồi theo tiền; còn thiếu 50.000 đồng. Chưa có bằng chứng thì không khẳng định tháng sau bù được.",
      ),
    ],
    reading: source(
      cashReading,
      "OpenStax Entrepreneurship, section 9.4: The Statement of Cash Flows",
      t(
        "Locate why completing a service and receiving its cash can occur in different periods.",
        "Tìm phần giải thích vì sao cung cấp xong dịch vụ và nhận tiền có thể khác kỳ.",
      ),
    ),
    check: [
      t(
        "Contribution has covered the campaign, but the buyers have not yet paid their invoices. What is still unknown?",
        "Đóng góp đủ bù chiến dịch nhưng khách chưa trả hóa đơn. Điều gì vẫn chưa rõ?",
      ),
      t(
        "Whether and when actual net collections recover the cash outlay.",
        "Tiền thực thu ròng có bù khoản đã chi không và khi nào.",
      ),
      t(
        "Nothing, because earning contribution proves the cash arrived.",
        "Không còn gì vì có đóng góp là tiền đã về.",
      ),
      t(
        "Only the number of customers in unrelated campaigns.",
        "Chỉ còn thiếu số khách từ chiến dịch khác.",
      ),
    ],
    explanation: t(
      "Cash payback is a different calculation because invoice timing and delivery payments matter.",
      "Thu hồi theo tiền là phép tính khác vì phụ thuộc ngày khách trả và ngày chi phục vụ.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "bound-a-lifetime-value-claim-with-observed-and-assumed-periods",
    title: t(
      "Do not call three observed months lifetime value",
      "Đừng gọi ba tháng quan sát là giá trị trọn đời",
    ),
    concept: t(
      "Lifetime value estimates the future contribution attributable to a customer or cohort over its relationship. Observed contribution to date is evidence; a later tail requires assumptions about retention, price, support and sometimes discounting. The comparison here uses finite undiscounted scenarios for teaching, not a claim of true lifetime value.",
      "Giá trị trọn đời ước tính phần đóng góp của khách hoặc nhóm khách trong thời gian còn quan hệ. Đóng góp tới nay là điều đã quan sát; phần về sau cần giả định về duy trì, giá, hỗ trợ và đôi khi phải chiết khấu. Bài này chỉ so các kịch bản hữu hạn chưa chiết khấu, không khẳng định đã biết giá trị trọn đời thật.",
    ),
    method: t(
      "Keep the original acquired cohort and report observed contribution first. For later periods list remaining active buyers and contribution per active buyer under each scenario. Add the tail separately and divide by the original acquisition count for a per-acquired-customer figure. Keep the horizon visible; do not add another cohort's successes.",
      "Giữ nhóm khách mua lần đầu ban đầu và báo đóng góp đã quan sát trước. Với kỳ sau, ghi số còn dùng và đóng góp mỗi người còn dùng theo từng kịch bản. Cộng riêng phần dự báo rồi chia số khách lần đầu ban đầu nếu cần tính mỗi khách mới. Ghi rõ đến kỳ nào, không cộng khách từ nhóm khác.",
    ),
    worked: t(
      "Twelve acquired shops have contributed 2.4 million VND in three months. For months four and five, the downside assumes three remaining active each month at 80,000 contribution per shop; the base assumes five then four at 100,000. Tails are 480,000 and 900,000. Per original shop through month five the scenarios are 240,000 and 275,000. Only the first 200,000 per original shop was observed.",
      "Mười hai quầy mới đã đóng góp 2,4 triệu đồng trong ba tháng. Tháng bốn và năm, kịch bản bất lợi giả định còn ba quầy mỗi tháng, đóng góp 80.000 mỗi quầy; cơ sở còn năm rồi bốn, mỗi quầy 100.000. Phần dự báo là 480.000 và 900.000. Tính mỗi quầy ban đầu tới tháng năm là 240.000 và 275.000. Chỉ 200.000 đầu trên mỗi quầy ban đầu đã quan sát.",
    ),
    variation: t(
      "If no customers have reached month four yet, do not infer the future retention rate from zero month-four renewals. The outcome is not yet observable. A mature cohort may be a better comparator if acquisition and pricing are comparable.",
      "Chưa khách nào tới tháng bốn thì không suy tỷ lệ duy trì tương lai từ không lượt gia hạn tháng bốn. Chưa đến lúc quan sát. Nhóm đã tới kỳ có thể làm đối chiếu tốt hơn nếu cách tìm khách và giá tương đương.",
    ),
    practice: [
      t(
        "Ten new shops contribute 1.6 million VND over the first two observed months. For months three and four, use base counts of four then three and downside counts of two then one. In both cases use 90,000 VND contribution per active shop. Report observed value per acquired shop and each four-month scenario estimate.",
        "Mười quầy mới đã đóng góp 1,6 triệu đồng sau hai tháng quan sát. Tháng ba và bốn, cơ sở còn bốn rồi ba quầy, bất lợi còn hai rồi một. Cả hai dùng đóng góp 90.000 đồng mỗi quầy còn dùng. Báo giá trị đã thấy trên mỗi quầy mới và số dự báo tới tháng bốn cho từng kịch bản.",
      ),
      t(
        "Observed per acquired shop is 160,000 VND. Base adds 7 × 90,000 = 630,000, taking the four-month estimate to 223,000 per original shop. Downside adds 270,000, taking it to 187,000. These are four-month scenarios, not lifetime claims.",
        "Đã quan sát 160.000 đồng mỗi quầy mới. Cơ sở cộng 7 × 90.000 = 630.000, đưa dự báo bốn tháng lên 223.000 mỗi quầy ban đầu. Bất lợi cộng 270.000, lên 187.000. Đây là dự báo bốn tháng, không phải giá trị trọn đời.",
      ),
    ],
    check: [
      t(
        "A forecast assumes every buyer is retained forever. What should the analyst show before comparing it to acquisition cost?",
        "Dự báo giả định giữ được mọi khách mãi mãi. Trước khi so với chi tìm khách, nên trình bày gì?",
      ),
      t(
        "Observed contribution and a clearly bounded, sensitivity-tested future scenario.",
        "Đóng góp đã quan sát và kịch bản tương lai có thời hạn, đã thử độ nhạy.",
      ),
      t(
        "A single lifetime number without showing the retention assumption.",
        "Một con số trọn đời không ghi giả định duy trì.",
      ),
      t(
        "Only the year-one list price without costs.",
        "Chỉ giá niêm yết năm đầu, bỏ chi phí.",
      ),
    ],
    explanation: t(
      "A tail depends on unverified future inputs. Separating it lets the reader judge which part has evidence.",
      "Phần dự báo phụ thuộc đầu vào chưa xác minh. Tách ra giúp người đọc biết phần nào đã có bằng chứng.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "stress-the-cash-floor-with-combined-cost-and-timing-shocks",
    title: t(
      "Find which downside assumptions break the reserve",
      "Tìm giả định bất lợi nào làm thiếu tiền dự phòng",
    ),
    concept: t(
      "Sensitivity analysis changes one assumption to show how it affects a decision. A combined downside changes several plausible inputs together. A cash floor is the minimum balance the team plans to maintain, not the same as zero. The smallest modeled balance and its date matter more than an average burn rate for this test.",
      "Phân tích độ nhạy đổi một giả định để xem quyết định đổi thế nào. Kịch bản bất lợi kết hợp đổi vài đầu vào hợp lý cùng lúc. Mức dự phòng là số dư tối thiểu nhóm muốn giữ, không phải bằng 0. Với phép thử này, số dư thấp nhất và thời điểm của nó quan trọng hơn mức chi ròng trung bình.",
    ),
    method: t(
      "Start from the same dated base schedule. Move a receipt only once from its base date to the later date, add incremental costs at their payment dates, and rerun the closing balance. Compare the base, each single change and both changes together, without changing the reserve. State assumptions and report which payments need earlier verification.",
      "Bắt đầu từ cùng lịch thu chi cơ sở. Chuyển khoản thu đúng một lần từ ngày cũ sang ngày mới; ghi chi tăng thêm theo ngày phải trả rồi tính lại số dư. So cơ sở, từng thay đổi riêng và hai thay đổi cùng lúc, giữ nguyên dự phòng. Nêu giả định và khoản nào cần xác minh ngày sớm hơn.",
    ),
    worked: t(
      "Base closings for three weeks are 18, 14 and 20 million VND, with a 10 million reserve. Move 3 million of receipts from week two to three: closings become 18, 11 and 20. Add a separate 2 million cost in week two: cost-only closings are 18, 12 and 18. Together they are 18, 9 and 18, so the reserve fails by 1 million in week two even though neither isolated change fails.",
      "Số dư cuối ba tuần cơ sở là 18, 14 và 20 triệu đồng, dự phòng 10 triệu. Chuyển 3 triệu tiền thu từ tuần hai sang ba: số dư thành 18, 11 và 20. Nếu chỉ thêm 2 triệu chi ở tuần hai thì còn 18, 12 và 18. Cùng xảy ra thì còn 18, 9 và 18, thiếu dự phòng 1 triệu ở tuần hai dù từng thay đổi riêng không làm thiếu.",
    ),
    variation: t(
      "If the receipt is no longer collectible rather than delayed, it does not return in the later week. Model a lost receipt separately from a timing shift, and check whether it also changes reported revenue under the exercise assumptions.",
      "Nếu khoản thu không còn thu được chứ không chỉ trễ, tuần sau không cộng lại. Lập kịch bản mất khoản thu riêng với dời lịch và kiểm nó có làm đổi doanh thu theo giả định bài không.",
    ),
    practice: [
      t(
        "Three base closing balances are 15, 12 and 19 million VND with an 8 million reserve. A 2 million receipt could move from week two to three; an unrelated repair of 3 million could be paid in week two. Compute each single downside and the combined closings, and say how much earlier unrestricted cash the combined case needs.",
        "Ba số dư cơ sở là 15, 12 và 19 triệu đồng, cần giữ 8 triệu dự phòng. Khoản thu 2 triệu có thể dời từ tuần hai sang ba; ngoài ra có thể phải trả sửa chữa 3 triệu tuần hai. Tính số dư từng kịch bản một và kịch bản gộp, rồi nói trường hợp gộp cần bao nhiêu tiền dùng được về sớm.",
      ),
      t(
        "Delay only: 15, 10, 19. Cost only: 15, 9, 16. Combined: 15, 7, 16 million VND. Only the combined case breaches the reserve, by 1 million in week two. Ensure a confirmed earlier receipt, defer a genuinely optional outlay, or adjust the plan before making the commitment.",
        "Chỉ trễ thu: 15, 10, 19. Chỉ thêm chi: 15, 9, 16. Gộp: 15, 7, 16 triệu đồng. Chỉ kịch bản gộp vi phạm dự phòng, thiếu 1 triệu tuần hai. Trước khi cam kết, cần xác nhận thu sớm, hoãn khoản thật sự có thể hoãn hoặc chỉnh kế hoạch.",
      ),
    ],
    check: [
      t(
        "Both single-input downside tests stay above the reserve. Can the venture skip the combined case?",
        "Cả hai kịch bản đổi một đầu vào đều đủ dự phòng. Có thể bỏ qua kịch bản gộp không?",
      ),
      t(
        "No, if the changes can occur together and jointly reduce the same balance.",
        "Không nếu chúng có thể cùng xảy ra và cùng làm giảm một số dư.",
      ),
      t(
        "Yes, since passing each one mathematically guarantees a combined pass.",
        "Có vì đạt từng trường hợp bảo đảm gộp cũng đạt.",
      ),
      t(
        "Yes, if the final balance looks strong regardless of earlier gaps.",
        "Có nếu số cuối kỳ trông tốt, không cần xem thiếu trước đó.",
      ),
    ],
    explanation: t(
      "Each shock can consume part of the same cash cushion. They can cross the floor only when combined.",
      "Mỗi bất lợi có thể làm hụt một phần cùng khoản dự phòng. Khi gộp mới có thể vượt mức chịu được.",
    ),
    minutes: 24,
  }),
];
