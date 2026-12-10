import { fintechLesson, source, sources, t } from "./model";

export const pricing = [
  fintechLesson({
    key: "separate-payment-volume-from-revenue-and-contribution",
    title: t(
      "Follow a processed payment to revenue and contribution",
      "Từ giá trị thanh toán qua hệ thống đến doanh thu và biên đóng góp",
    ),
    concept: t(
      "Processed payment volume measures the value that passes through a service. It is not the venture's revenue. A take rate is revenue divided by the defined volume; say which fees and event states enter that ratio. Contribution subtracts the costs that vary with the chosen unit. Money owed to a merchant is not available to spend on the venture, even when the payment and payout pass through the same provider.",
      "Giá trị thanh toán xử lý qua hệ thống là tổng giá trị đi qua dịch vụ, không phải doanh thu của dự án. Tỷ lệ thu phí lấy doanh thu chia cho giá trị thanh toán đã xác định; cần nêu phí nào và giao dịch ở trạng thái nào được tính. Biên đóng góp là phần còn lại sau chi phí biến đổi theo đơn vị đang xét. Tiền phải chuyển cho chủ quầy không phải tiền dự án được dùng, kể cả khi cùng một nhà cung cấp xử lý cả thanh toán lẫn chi trả.",
    ),
    method: t(
      "First reconcile eligible payment volume for one period. Calculate earned fees using the contractual base and any cap or fixed element stated in the case. Calculate provider and support costs separately, then compare contribution in currency and as a share of earned revenue. Keep volume, venture revenue, merchant money, and cash settlement timing in separate columns.",
      "Trước hết đối chiếu tổng giá trị thanh toán đủ điều kiện trong cùng kỳ. Tính phí được hưởng theo căn cứ trong thỏa thuận, kể cả phần cố định hay mức trần nếu có. Tính riêng chi phí nhà cung cấp và hỗ trợ rồi báo biên đóng góp bằng tiền và theo tỷ lệ doanh thu. Để riêng các cột giá trị giao dịch, doanh thu dự án, tiền phải trả chủ quầy và thời điểm thực nhận.",
    ),
    worked: t(
      "In a fictional payment-tool contract, 800 million VND clears and another 40 million reverses before any fee is earned. The venture charges 0.9% on cleared volume: 7.2 million VND. A provider charges the venture 0.55% of cleared volume plus 600,000 VND of usage-dependent support. Variable cost is 5 million, leaving 2.2 million VND contribution. Contribution is about 30.6% of earned fees, not 30.6% of all payments. Recognizing the 7.2 million does not say when it reaches the venture's bank.",
      "Hợp đồng công cụ thanh toán giả định có 800 triệu đồng đã xử lý hoàn tất và 40 triệu bị đảo trước khi phát sinh phí. Dự án thu 0,9% trên số hoàn tất: 7,2 triệu đồng. Nhà cung cấp tính 0,55% trên số hoàn tất, cộng 600.000 đồng hỗ trợ phát sinh theo mức dùng. Chi phí biến đổi là 5 triệu, còn 2,2 triệu đồng đóng góp. Biên đóng góp bằng khoảng 30,6% phí được hưởng, không phải 30,6% tổng giá trị thanh toán. Ghi nhận 7,2 triệu chưa cho biết khi nào tiền về tài khoản dự án.",
    ),
    variation: t(
      "If the provider charges per attempted payment but the venture earns fees only on completed payments, failed attempts can add cost without adding revenue. A dashboard with only completed volume will miss the cause. Distinguish counts of attempts from the value of completed payments.",
      "Nếu nhà cung cấp tính phí theo lượt thử còn dự án chỉ thu phí khi hoàn tất, lượt thất bại có thể làm tăng chi phí mà không tạo doanh thu. Bảng theo dõi chỉ có giá trị hoàn tất sẽ không thấy nguyên nhân. Phân biệt số lượt thử với giá trị thanh toán hoàn tất.",
    ),
    practice: [
      t(
        "In one month, completed payments total 500 million VND and reversed payments total 25 million. The venture earns 0.8% only on completed value. The provider charges 0.44% of completed value plus 900 VND on each of 500 failed attempts. Apart from these costs, assume no variable cost in the exercise. Calculate revenue, variable cost and contribution. Explain why a bank statement is still needed to confirm cash collection.",
        "Trong tháng có 500 triệu đồng thanh toán hoàn tất và 25 triệu bị đảo. Dự án hưởng 0,8% chỉ trên giá trị hoàn tất. Nhà cung cấp thu 0,44% giá trị hoàn tất và 900 đồng cho mỗi lượt thất bại, tổng cộng 500 lượt. Ngoài hai khoản đó, giả sử không có chi phí biến đổi khác. Tính doanh thu, chi phí biến đổi và biên đóng góp. Giải thích vì sao vẫn cần sao kê để xác nhận thực thu.",
      ),
      t(
        "Revenue is 4 million VND. Proportional cost is 2.2 million and failed-attempt cost is 450,000 VND, totaling 2.65 million. Contribution is 1.35 million VND. The fee rule establishes what is earned; dated merchant and venture statements, payout records and deductions establish what reached each account.",
        "Doanh thu là 4 triệu đồng. Chi phí theo tỷ lệ là 2,2 triệu, chi phí lượt thất bại 450.000 đồng, tổng 2,65 triệu. Biên đóng góp còn 1,35 triệu đồng. Quy tắc thu phí cho biết khoản được hưởng; sao kê có ngày, bảng kê chi trả và khoản khấu trừ mới cho biết tiền đã vào tài khoản bên nào.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Revenue Streams and Cost Structure",
      t(
        "Identify which receipts belong to the merchant rather than the venture and which trial events generate cost without revenue.",
        "Chỉ ra khoản nào thuộc chủ quầy chứ không phải dự án, và lượt nào làm phát sinh chi phí nhưng không tạo doanh thu.",
      ),
    ),
    check: [
      t(
        "A report records 1 billion VND completed and the contract pays the venture 0.6% before costs. What can be called earned revenue under this simple contract?",
        "Báo cáo ghi 1 tỷ đồng thanh toán hoàn tất, hợp đồng cho dự án hưởng 0,6% trước chi phí. Theo hợp đồng đơn giản này, doanh thu được hưởng là bao nhiêu?",
      ),
      t(
        "6 million VND, separate from merchant payments and from the date of collection.",
        "6 triệu đồng, tách riêng tiền của chủ quầy và ngày thực thu.",
      ),
      t(
        "The full 1 billion VND because the service processed it.",
        "Cả 1 tỷ đồng vì tiền đi qua dịch vụ.",
      ),
      t(
        "994 million VND, the volume less the fee.",
        "994 triệu đồng, bằng tổng giá trị trừ phí.",
      ),
    ],
    explanation: t(
      "The agreed revenue is the fee: 0.006 × 1 billion. The remaining payment volume is not earned by the venture.",
      "Doanh thu là phí đã thỏa thuận: 0,006 × 1 tỷ. Phần giá trị thanh toán còn lại không phải khoản dự án được hưởng.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "calculate-the-growth-a-discount-must-earn",
    title: t(
      "How much extra demand must a discount earn?",
      "Giảm giá cần thêm bao nhiêu khách để không mất phần đóng góp?",
    ),
    concept: t(
      "A discount reduces contribution on each affected sale unless a cost falls as well. Higher unit sales do not guarantee a higher total. Incremental contribution compares the change in revenue with the change in variable and newly incurred fixed costs for the same decision period. A break-even response is a required increase under assumptions, not a forecast that customers will in fact buy.",
      "Giảm giá làm giảm phần đóng góp của mỗi đơn chịu giảm, trừ khi chi phí cũng giảm. Bán nhiều hơn chưa chắc tổng đóng góp cao hơn. Để xét thay đổi, so phần doanh thu tăng giảm với phần chi phí biến đổi và chi phí cố định phát sinh thêm trong cùng kỳ. Số khách cần tăng để bù là ngưỡng theo giả định, không phải dự báo khách chắc chắn sẽ mua.",
    ),
    method: t(
      "Estimate baseline volume times baseline contribution per unit. Subtract variable cost from the discounted selling price to get the new unit contribution. If every unit in the treatment period gets the new price, divide the baseline total plus new campaign costs by the new unit contribution and round up. When only some sales qualify, separate those units. If the discounted contribution is nonpositive, raising volume alone cannot replace a positive baseline.",
      "Ước tổng đóng góp cơ sở bằng lượng bán cơ sở nhân biên mỗi đơn vị. Lấy giá sau giảm trừ mọi chi phí biến đổi. Nếu mọi đơn trong kỳ thử đều mua giá mới, lấy tổng cơ sở cộng chi phí chiến dịch phát sinh rồi chia biên mới và làm tròn lên. Nếu chỉ một số đơn được giảm, tách riêng số đó. Khi biên giá giảm không dương, chỉ bán thêm không bù được tổng đóng góp dương ban đầu.",
    ),
    worked: t(
      "A monthly plan sells 100 units at 180,000 VND with variable cost 75,000 VND each. Baseline contribution is 10.5 million. The new price is 150,000 VND, so the new unit contribution is 75,000. An extra campaign costs 600,000 VND. The required volume is (10.5 million + 600,000) ÷ 75,000 = 148 units. At 145 units, contribution after the campaign is 10.275 million, still 225,000 VND below the baseline.",
      "Một gói tháng bán 100 đơn vị giá 180.000 đồng, chi phí biến đổi 75.000 đồng mỗi đơn vị. Tổng đóng góp cơ sở là 10,5 triệu. Giá mới 150.000 đồng, còn đóng góp 75.000 đồng mỗi đơn vị. Chiến dịch tốn thêm 600.000 đồng. Lượng cần bán là (10,5 triệu + 600.000) ÷ 75.000 = 148 đơn vị. Nếu chỉ bán 145, đóng góp sau chi chiến dịch là 10,275 triệu, vẫn thấp hơn cơ sở 225.000 đồng.",
    ),
    variation: t(
      "Some promotional buyers would have paid full price. That discount is a cost of the policy even if the sales dashboard labels every purchase a campaign win. Compare similar cohorts and track whether renewal after the discount remains acceptable.",
      "Có người mua theo khuyến mãi vốn vẫn sẽ trả đủ giá. Mức giảm cho họ là chi phí của chính sách dù bảng theo dõi gọi mọi đơn là thành công của chiến dịch. So các nhóm tương đương và theo dõi tỷ lệ gia hạn khi hết giảm giá.",
    ),
    practice: [
      t(
        "A venture sold 80 shop-months at 210,000 VND, with 90,000 VND variable cost per shop-month. A treatment offers all units at 180,000 VND and costs 450,000 VND to administer. Find the minimum volume to match the original contribution after the extra charge. Would 108 units match it? Name a comparison that would help establish whether the extra volume came from the offer.",
        "Dự án bán 80 tháng sử dụng của quầy với giá 210.000 đồng mỗi tháng, chi phí biến đổi 90.000 đồng mỗi đơn vị. Đợt thử bán mọi đơn vị với giá 180.000 đồng và tốn thêm 450.000 đồng vận hành chương trình. Tìm lượng bán tối thiểu để sau chi phí thêm vẫn có tổng đóng góp như trước. Bán 108 đơn vị có đủ không? Nêu phép so giúp biết lượng tăng có do đề nghị mới không.",
      ),
      t(
        "Baseline is 80 × 120,000 = 9.6 million VND. Discounted contribution is 90,000 per unit, so the threshold is (9.6 million + 450,000) ÷ 90,000 = 111.67 units, rounded up to 112. At 108 the result is 9.27 million, short by 330,000 VND. Compare comparable eligible audiences invited at the same time, under the same measurement window, with and without the offer.",
        "Cơ sở là 80 × 120.000 = 9,6 triệu đồng. Biên sau giảm là 90.000 đồng mỗi đơn vị, nên cần (9,6 triệu + 450.000) ÷ 90.000 = 111,67 đơn vị; làm tròn lên 112. Bán 108 cho 9,27 triệu, thiếu 330.000 đồng. So các nhóm đủ điều kiện tương đương, được mời cùng thời điểm và đo trong cùng thời gian, một bên có đề nghị giảm và bên kia không.",
      ),
    ],
    reading: source(
      "https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections",
      "OpenStax Entrepreneurship, §9.4: Break-Even Analysis",
      t(
        "Adapt the contribution comparison to a baseline target, rather than treating extra campaign costs as the only amount to recover.",
        "Điều chỉnh phép tính để bù cả mức đóng góp cơ sở, không chỉ bù khoản chi chiến dịch phát sinh.",
      ),
    ),
    check: [
      t(
        "Why can a promotion sell more units but lower contribution even when variable cost per unit does not change?",
        "Vì sao khuyến mãi có thể bán thêm nhưng tổng đóng góp giảm dù chi phí biến đổi mỗi đơn vị không đổi?",
      ),
      t(
        "Contribution lost on discounted sales and new campaign costs can exceed the gains from extra sales.",
        "Phần mất trên các đơn được giảm và chi phí chiến dịch có thể lớn hơn phần đóng góp từ đơn tăng thêm.",
      ),
      t(
        "The revenue per unit must be higher whenever the number of sales rises.",
        "Doanh thu mỗi đơn vị luôn tăng khi số đơn tăng.",
      ),
      t(
        "Contribution is always calculated from unit counts alone.",
        "Tổng đóng góp luôn chỉ tính theo số đơn.",
      ),
    ],
    explanation: t(
      "The lower price applies to more than just incremental buyers in this example. Compare totals after variable and additional campaign costs.",
      "Trong bài, giá thấp áp dụng cho cả khách vốn đã mua, không chỉ số tăng thêm. So tổng sau chi phí biến đổi và chi phí chiến dịch phát sinh.",
    ),
    minutes: 23,
  }),
];
