import { fintechLesson, source, sources, t } from "./model";

export const economicsDrivers = [
  fintechLesson({
    key: "reconcile-list-price-discounts-and-refunds-before-measuring-margin",
    title: t(
      "Start with the price the venture actually earns",
      "Tính biên từ số tiền doanh nghiệp thực sự được hưởng",
    ),
    concept: t(
      "List price is the advertised amount. Net service revenue in this simplified example is the amount billed for delivered service after discounts and refunds. Contribution subtracts the costs that vary with delivery. A fee returned to the buyer and a fee paid to a processor affect contribution in different places.",
      "Giá niêm yết là mức công bố. Trong bài giản lược này, doanh thu dịch vụ thuần là tiền tính cho dịch vụ đã cung cấp sau giảm giá và hoàn tiền. Mức đóng góp lấy doanh thu đó trừ chi phí thay đổi theo lượng phục vụ. Tiền hoàn cho khách và phí trả bên xử lý làm giảm mức đóng góp ở hai dòng khác nhau.",
    ),
    method: t(
      "Check whether the billing total already reflects the discount. Subtract each recorded amount once. Use the direct cost for every unit actually served, including refunded subscriptions when their servicing cost has not been returned. Record collection dates separately from the service period.",
      "Kiểm số tính tiền đã trừ giảm giá chưa. Mỗi khoản chỉ trừ một lần. Tính chi trực tiếp cho mọi đơn vị đã phục vụ, cả gói đã hoàn nếu chi phí phục vụ không được hoàn lại. Ghi ngày thu riêng với kỳ cung cấp dịch vụ.",
    ),
    worked: t(
      "Ten shops buy at a 200,000 VND list price; two get a 50,000 discount each. The venture later refunds one full-price order after delivering the work. Net service revenue is 2,000,000 − 100,000 − 200,000 = 1,700,000. The venture spent 60,000 on each of the ten deliveries and recovered none of that cost. Contribution is 1,100,000 VND, not 1,160,000.",
      "Mười quầy mua ở giá niêm yết 200.000 đồng; hai quầy được giảm mỗi quầy 50.000. Sau khi làm xong, doanh nghiệp hoàn toàn bộ một đơn đủ giá. Doanh thu dịch vụ thuần là 2.000.000 − 100.000 − 200.000 = 1.700.000. Đã chi 60.000 cho mỗi lượt phục vụ và không thu lại được phần đó. Mức đóng góp là 1.100.000 đồng, không phải 1.160.000.",
    ),
    variation: t(
      "When a billed amount already includes promotions, start with that amount rather than subtracting the discounts a second time. If a refund becomes payable in a later week, also date its payment correctly in the cash plan.",
      "Nếu số lập hóa đơn đã phản ánh khuyến mại, dùng luôn số đó, không trừ lại. Nếu phải trả tiền hoàn ở tuần sau, đặt đúng ngày chi trong lịch tiền mặt.",
    ),
    practice: [
      t(
        "Eight shops bought a 250,000 VND service. Three got a 20,000 discount. One full-price purchase is refunded after service. Direct service cost of 90,000 per shop is nonrecoverable. Compute net revenue and contribution. What would you subtract if given a billing total of 1,940,000 instead of the list-price total?",
        "Tám quầy mua dịch vụ giá 250.000 đồng. Ba quầy được giảm 20.000. Một đơn đủ giá được hoàn sau khi đã phục vụ. Chi trực tiếp là 90.000 mỗi quầy, không thu lại được. Tính doanh thu thuần và mức đóng góp. Nếu dùng số hóa đơn 1.940.000 thay tổng theo giá niêm yết, còn trừ gì?",
      ),
      t(
        "Net revenue is 2,000,000 − 60,000 − 250,000 = 1,690,000 VND. Contribution is 1,690,000 − 720,000 = 970,000. If starting at 1,940,000, subtract the refund only before applying delivery costs; the discounts are already in that figure.",
        "Doanh thu thuần là 2.000.000 − 60.000 − 250.000 = 1.690.000 đồng. Mức đóng góp là 1.690.000 − 720.000 = 970.000. Nếu bắt đầu ở 1.940.000, chỉ trừ khoản hoàn trước khi trừ chi phí phục vụ; giảm giá đã nằm trong số đó.",
      ),
    ],
    check: [
      t(
        "A subscription was fully refunded, but the completed delivery cost is not recoverable. What remains in the contribution calculation?",
        "Đã hoàn toàn bộ một gói, nhưng chi phí phục vụ xong không lấy lại được. Phép tính mức đóng góp còn ghi gì?",
      ),
      t(
        "Zero net revenue on that sale and the unrecovered direct delivery cost.",
        "Doanh thu thuần của đơn bằng 0 và vẫn tính chi trực tiếp không thu hồi được.",
      ),
      t(
        "Zero net revenue and zero cost automatically.",
        "Mặc nhiên doanh thu thuần và chi phí đều bằng 0.",
      ),
      t(
        "Full list-price revenue because the service was delivered.",
        "Đủ doanh thu theo giá niêm yết vì đã làm xong.",
      ),
    ],
    explanation: t(
      "The refund reverses the receipt in this classroom model, not the resources already used to deliver the work.",
      "Trong mô hình bài học, hoàn tiền làm giảm khoản thu chứ không lấy lại nguồn lực đã dùng để phục vụ.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "distinguish-marginal-tiers-from-all-unit-repricing",
    title: t(
      "Read the fee tier before pricing more volume",
      "Đọc cách tính bậc phí trước khi tăng sản lượng",
    ),
    concept: t(
      "In a marginal price tier, a new rate applies only to units within its band. In an all-unit tier, crossing a threshold reprices every unit on the stated basis. The same posted threshold and two rates can produce different bills, average costs and incentives to grow.",
      "Nếu tính lũy tiến, mức giá mới chỉ áp cho phần sản lượng trong bậc đó. Nếu tính chung một mức, qua ngưỡng sẽ tính lại toàn bộ lượng theo mức đã nêu. Cùng ngưỡng và hai đơn giá nhưng hóa đơn, chi bình quân và động cơ tăng lượng có thể khác hẳn.",
    ),
    method: t(
      "Translate the offer into a separate bill formula for each interpretation. Check one point below, at, and above the threshold. Find the incremental bill for the next unit as well as the average per unit. Use the convention in the actual contract, not the one that gives the more attractive forecast.",
      "Viết công thức hóa đơn riêng cho từng cách hiểu. Kiểm một điểm dưới, đúng và trên ngưỡng. Tính cả hóa đơn đổi bao nhiêu khi thêm một đơn vị và chi bình quân. Dùng đúng cách ghi trong thỏa thuận, không chọn cách làm dự báo đẹp hơn.",
    ),
    worked: t(
      "Up to 100 batches the price is 10,000 VND per batch; above 100, the lower rate is 7,000. At 120, a marginal schedule costs 100 × 10,000 + 20 × 7,000 = 1,140,000. An all-unit rate costs 120 × 7,000 = 840,000. At 100 both cost 1,000,000. The 300,000 difference at 120 depends on the wording, not on how often the system runs.",
      "Đến 100 lô, giá 10.000 đồng/lô; trên 100 áp mức thấp hơn 7.000. Với 120 lô, tính lũy tiến là 100 × 10.000 + 20 × 7.000 = 1.140.000. Nếu đổi giá cho mọi lô thì 120 × 7.000 = 840.000. Đúng 100 lô, hai cách đều 1.000.000. Chênh 300.000 ở 120 lô do điều khoản, không do hệ thống chạy mấy lần.",
    ),
    variation: t(
      "A reduction in the total bill immediately above a threshold can occur under a real all-unit structure. Before relying on it, verify measurement period, eligible units, exclusions and minimum spend.",
      "Hóa đơn có thể giảm ngay khi vừa qua ngưỡng nếu hợp đồng đổi giá cho cả lượng. Trước khi dựa vào mức đó, kiểm kỳ tính, lô được tính, phần loại trừ và mức chi tối thiểu.",
    ),
    practice: [
      t(
        "A vendor charges 18,000 VND per job through job 80 and quotes 12,000 above that. At 95 jobs, compute both bills and their difference. Under the marginal wording, how much does job 96 add?",
        "Nhà cung cấp tính 18.000 đồng mỗi lượt đến lượt 80, và báo 12.000 cho mức trên. Với 95 lượt, tính hai hóa đơn và chênh lệch. Nếu tính lũy tiến, lượt 96 làm tăng bao nhiêu?",
      ),
      t(
        "Marginal: 80 × 18,000 + 15 × 12,000 = 1,620,000 VND. All-unit: 95 × 12,000 = 1,140,000. Difference is 480,000. Job 96 adds 12,000 under the marginal contract.",
        "Lũy tiến: 80 × 18.000 + 15 × 12.000 = 1.620.000 đồng. Đổi giá cho mọi lượt: 95 × 12.000 = 1.140.000. Chênh 480.000. Theo hợp đồng lũy tiến, lượt 96 tăng 12.000.",
      ),
    ],
    check: [
      t(
        "The contract says that only units beyond the threshold get the lower rate. Which units should be discounted?",
        "Hợp đồng ghi chỉ phần vượt ngưỡng hưởng mức thấp. Đơn vị nào được giảm?",
      ),
      t("Only the units above the threshold.", "Chỉ phần vượt ngưỡng."),
      t(
        "All units including those in the first band.",
        "Mọi đơn vị, kể cả bậc đầu.",
      ),
      t(
        "Exactly one unit regardless of volume.",
        "Chỉ một đơn vị bất kể lượng.",
      ),
    ],
    explanation: t(
      "A marginal rate applies to the band itself, so earlier units retain their previous rate.",
      "Đơn giá lũy tiến chỉ áp trong bậc của nó; lượng ở bậc trước vẫn giữ giá cũ.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "allocate-variable-support-by-measured-work",
    title: t(
      "Find which plan actually uses paid support time",
      "Tìm gói nào thực sự tốn công hỗ trợ",
    ),
    concept: t(
      "A cost driver is an activity measurably associated with using resources. When support time differs materially by plan, a flat allocation can hide which customers require the work. Shared fixed overhead and directly attributable variable support should be reported separately; a convenient allocation is not proof that total expense falls when one plan closes.",
      "Yếu tố tạo chi phí là hoạt động làm phát sinh việc dùng nguồn lực và đo được. Nếu giờ hỗ trợ chênh nhiều theo gói, chia đều sẽ che gói nào cần công. Ghi riêng chi cố định dùng chung và chi hỗ trợ biến đổi quy được về từng gói; cách phân bổ thuận tiện chưa chứng minh bỏ gói đó sẽ làm tổng chi giảm.",
    ),
    method: t(
      "For a defined period, multiply measured support minutes by the incremental cost per minute, then add plan-specific provider charges. Compare per active account on the same period. Trace outliers rather than moving all costs to the nearest account. Separate work executed by fixed salaried staff from cash outlays paid by time.",
      "Trong cùng kỳ, lấy phút hỗ trợ đo được nhân chi tăng thêm mỗi phút, rồi cộng khoản nhà cung cấp tính riêng cho gói. So trên mỗi tài khoản đang dùng trong cùng kỳ. Tra ca bất thường thay vì dồn chi phí vào tài khoản gần nhất. Phân biệt công nhân viên lương cố định với tiền chi thực tế theo giờ.",
    ),
    worked: t(
      "At 2,000 VND per outsourced support minute, ten basic shops consume 30 minutes and five premium shops consume 75. Support costs 60,000 and 150,000, or 6,000 versus 30,000 per shop. A flat 210,000/15 = 14,000 per shop would overstate basic cost and understate premium cost. It does not reduce either bill.",
      "Thuê hỗ trợ 2.000 đồng/phút. Mười quầy gói cơ bản dùng 30 phút, năm quầy gói cao dùng 75. Chi hỗ trợ lần lượt 60.000 và 150.000, tức 6.000 so với 30.000 mỗi quầy. Nếu chia đều 210.000/15 = 14.000 mỗi quầy, sẽ tính quá cho gói cơ bản và thiếu cho gói cao. Không vì chia lại mà hóa đơn giảm.",
    ),
    variation: t(
      "A salary that does not change within the volume range can still matter for capacity. Measure its minutes to check workload but do not automatically treat the whole salary as avoided cash per lost customer.",
      "Lương không đổi trong khoảng sản lượng vẫn ảnh hưởng công suất. Đo thời gian để xem quá tải hay không, nhưng không mặc định mất một khách sẽ tiết kiệm một phần lương bằng tiền.",
    ),
    practice: [
      t(
        "A contractor charges 3,000 VND per support minute. Eight self-service shops use 24 minutes; four assisted shops use 52. Compute each group's support cost per shop and compare it to a flat allocation of the total. If a salaried supervisor must review both groups anyway, is removing one assisted shop enough to book an equal cash saving on that salary?",
        "Nhà thầu thu 3.000 đồng/phút hỗ trợ. Tám quầy tự thao tác dùng 24 phút; bốn quầy có hỗ trợ dùng 52 phút. Tính chi trên mỗi quầy trong từng nhóm rồi so với chia đều tổng. Nếu quản lý hưởng lương vẫn phải rà cả hai nhóm, bỏ một quầy có hỗ trợ có đủ căn cứ ghi tiết kiệm tương ứng từ tiền lương không?",
      ),
      t(
        "Self-service: 72,000/8 = 9,000 VND per shop. Assisted: 156,000/4 = 39,000. Across all shops the flat amount is 228,000/12 = 19,000. Removing one shop may save contractor minutes, but the unchanged supervisor salary is not an equivalent cash saving.",
        "Tự thao tác: 72.000/8 = 9.000 đồng mỗi quầy. Có hỗ trợ: 156.000/4 = 39.000. Chia đều mọi quầy là 228.000/12 = 19.000. Bỏ một quầy có thể bớt phút thuê ngoài, nhưng lương quản lý không đổi thì không có khoản tiết kiệm tiền tương ứng.",
      ),
    ],
    check: [
      t(
        "Premium shops use more contractor time per customer than basic shops under the same fee per minute. What makes per-plan costs comparable?",
        "Quầy gói cao dùng nhiều phút thuê ngoài hơn mỗi khách, cùng giá phút với gói cơ bản. Tính sao để so chi phí từng gói?",
      ),
      t(
        "Use measured minutes for each plan and the same fee basis.",
        "Dùng số phút đo được từng gói và cùng cách tính phí.",
      ),
      t(
        "Apply a flat average and assume both plans need equal effort.",
        "Chia bình quân rồi mặc định công như nhau.",
      ),
      t(
        "Use the advertised subscription price as the minutes used.",
        "Dùng giá thuê bao công bố thay số phút đã dùng.",
      ),
    ],
    explanation: t(
      "The comparison should follow actual use of the paid resource rather than revenue or headcount alone.",
      "Nên so theo mức dùng thực tế của nguồn lực phải trả tiền, không chỉ nhìn doanh thu hay số khách.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "bridge-a-contribution-change-between-volume-and-unit-margin",
    title: t(
      "Explain why total contribution changed",
      "Giải thích vì sao tổng mức đóng góp thay đổi",
    ),
    concept: t(
      "Total contribution can rise because more units are served or because each unit contributes more. A bridge is an ordered set of comparisons that reconciles the old total to the new one. When both volume and unit contribution change, the order affects how their interaction is assigned, not the overall change.",
      "Tổng mức đóng góp có thể tăng vì phục vụ nhiều hơn hoặc mỗi đơn vị đóng góp cao hơn. Bảng phân tích chênh lệch đi theo một thứ tự để nối tổng cũ với tổng mới. Nếu cả lượng và đóng góp mỗi đơn vị đổi, thứ tự làm đổi cách phân phần tương tác, nhưng không làm đổi tổng chênh lệch.",
    ),
    method: t(
      "Start with old volume times old contribution per unit. Replace volume first while holding unit contribution fixed, then replace unit contribution at new volume. Keep units and dates comparable. If price, refunds and cost all changed, use records to break down the unit contribution instead of treating the entire change as price.",
      "Bắt đầu từ lượng cũ nhân đóng góp mỗi đơn vị cũ. Đổi lượng trước nhưng giữ đóng góp đơn vị, rồi đổi đóng góp đơn vị ở lượng mới. Giữ đơn vị và kỳ đo so được. Nếu giá, hoàn tiền và chi cùng đổi, dùng chứng từ để tách đóng góp trên mỗi đơn vị thay vì quy mọi chênh lệch cho giá.",
    ),
    worked: t(
      "Eighty active accounts at 55,000 VND contribution give 4.4 million. A later month has 100 accounts at 44,000, still 4.4 million. Holding 55,000, the 20 extra accounts add 1.1 million. Lower unit contribution at the new volume removes 1.1 million. An unchanged total hides two material changes.",
      "Tám mươi tài khoản đang dùng, mỗi tài khoản đóng góp 55.000 đồng, tổng 4,4 triệu. Tháng sau có 100 tài khoản với 44.000 mỗi tài khoản, tổng vẫn 4,4 triệu. Nếu giữ 55.000, thêm 20 tài khoản làm tăng 1,1 triệu. Đóng góp đơn vị thấp đi ở lượng mới làm hụt 1,1 triệu. Tổng không đổi che hai thay đổi đáng kể.",
    ),
    variation: t(
      "When the mix of plans also changes, compute price and cost within each plan before interpreting a blended figure. An apparent change in unit margin can be a movement toward a lower-margin plan.",
      "Nếu cơ cấu gói cũng đổi, tính giá và chi trong từng gói trước khi đọc bình quân chung. Mức đóng góp đơn vị có thể đổi vì nhiều người chuyển sang gói biên thấp hơn.",
    ),
    practice: [
      t(
        "Start with 60 paying accounts at 70,000 VND contribution. The next month has 75 accounts at 62,000. Calculate old and new totals, then reconcile using the volume-first bridge. Does this by itself identify why unit contribution fell?",
        "Tháng đầu có 60 tài khoản trả phí, đóng góp 70.000 đồng mỗi tài khoản. Tháng sau có 75 tài khoản với 62.000. Tính tổng cũ và mới rồi phân tích chênh lệch theo thứ tự đổi lượng trước. Chỉ vậy có biết vì sao đóng góp mỗi đơn vị giảm không?",
      ),
      t(
        "Old 4.2 million; new 4.65 million VND. More accounts contribute (75 − 60) × 70,000 = 1.05 million; lower contribution removes 75 × 8,000 = 600,000. Net change is +450,000. Check price, refunds, support and mix before assigning a cause.",
        "Cũ 4,2 triệu, mới 4,65 triệu đồng. Tăng số tài khoản góp (75 − 60) × 70.000 = 1,05 triệu; mức mỗi đơn vị giảm làm hụt 75 × 8.000 = 600.000. Ròng tăng 450.000. Kiểm giá, hoàn tiền, hỗ trợ và cơ cấu trước khi kết luận nguyên nhân.",
      ),
    ],
    reading: source(
      sources.viability,
      "Running Lean, chapter 3: Stress Test Your Idea for Viability",
      t(
        "Name a volume assumption and a margin assumption that the bridge keeps separate.",
        "Chỉ ra giả định về lượng và về mức đóng góp được giữ riêng trong phép phân tích.",
      ),
    ),
    check: [
      t(
        "Total contribution is flat but customer count rises. What should the analyst check?",
        "Tổng đóng góp đi ngang nhưng số khách tăng. Nên kiểm gì?",
      ),
      t(
        "Whether contribution per unit fell or the customer mix changed.",
        "Đóng góp mỗi đơn vị có giảm hoặc cơ cấu khách có đổi không.",
      ),
      t(
        "That all unit costs necessarily stayed unchanged.",
        "Mặc định mọi chi phí đơn vị giữ nguyên.",
      ),
      t(
        "That increasing volume always raises profit.",
        "Mặc định tăng lượng luôn làm tăng lợi nhuận.",
      ),
    ],
    explanation: t(
      "A flat aggregate can hide opposite movements. Reconcile the units and the rate before assigning a cause.",
      "Tổng đi ngang có thể che hai biến động ngược chiều. Kiểm cả lượng lẫn mức trên mỗi đơn vị trước khi nói nguyên nhân.",
    ),
    minutes: 24,
  }),
];
