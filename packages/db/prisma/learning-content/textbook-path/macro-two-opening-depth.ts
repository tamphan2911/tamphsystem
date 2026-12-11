import {
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
} from "./model";
import { chapter, macroTwoFoundations } from "./macro-two-foundations";

const borrowing = [
  "CORE Econ, Economy, Society, and Public Policy §9.3",
  "https://books.core-econ.org/espp/book/text/09.html#93-borrowing-bringing-consumption-forward-in-time",
] as const;

const markup: Concept = {
  key: "markup-denominators",
  after: "wage-setting",
  title: p(
    "Two markup conventions, one price",
    "Hai cách tính tỷ lệ cộng giá, cùng một mức giá",
  ),
  passage: chapter(
    "§1.7, the markup and the price-setting curve",
    "01-supply-side-macroeconomy-07-price-setting.html",
  ),
  focus: p(
    "Compare the textbook's denominator with the one used in the course lab. The textbook extension also allows marginal cost to exceed wage cost per unit.",
    "Đối chiếu mẫu số trong giáo trình với mẫu số của bài thực hành. Phần mở rộng của sách còn xét trường hợp chi phí cận biên lớn hơn chi phí tiền lương trên mỗi đơn vị sản phẩm.",
  ),
  theory: [
    [
      p("Read the denominator", "Trước hết, đọc mẫu số"),
      p(
        "Let P be the selling price and K the marginal cost per unit. The textbook uses μ = (P − K)/P, the difference as a share of price. The course lab uses m = (P − K)/K, the same difference as a share of cost. At K = 80 and P = 100, μ is 20% and m is 25%. The descriptions are consistent because they use different denominators.",
        "Gọi P là giá bán và K là chi phí cận biên trên mỗi đơn vị. Giáo trình dùng μ = (P − K)/P, tức lấy phần chênh lệch chia cho giá bán. Bài thực hành dùng m = (P − K)/K, tức lấy cùng phần chênh lệch chia cho chi phí. Nếu K = 80 và P = 100, μ bằng 20% còn m bằng 25%. Hai kết quả không mâu thuẫn vì mẫu số khác nhau.",
      ),
    ],
    [
      p(
        "Convert before using the formula",
        "Quy đổi trước khi thế vào công thức",
      ),
      p(
        "Since P = K(1 + m), the price share is μ = m/(1 + m). Going the other way gives m = μ/(1 − μ). In the lab, marginal cost equals wage cost per unit, W/A, where W is the money wage and A is output per worker. The price-setting real wage is therefore A/(1 + m), also equal to A(1 − μ) under these assumptions. Use the same real wage regardless of which convention was used to report the markup.",
        "Vì P = K(1 + m), tỷ lệ tính trên giá là μ = m/(1 + m). Đổi ngược lại được m = μ/(1 − μ). Trong bài thực hành, chi phí cận biên bằng chi phí tiền lương trên mỗi đơn vị, W/A, với W là lương danh nghĩa và A là sản lượng mỗi lao động. Lương thực theo phía định giá vì vậy bằng A/(1 + m), cũng bằng A(1 − μ) dưới các giả định này. Dù báo cáo tỷ lệ theo cách nào, kết quả lương thực phải giống nhau.",
      ),
    ],
    [
      p(
        "When the simplified formula is not enough",
        "Khi không thể dùng nguyên công thức đơn giản",
      ),
      p(
        "CORE Econ's extension distinguishes product-market markup from a labor-market markdown: hiring one more worker may require a higher wage for existing workers too. If that raises marginal cost to (1 + η)W/A, with η denoting that effect, price setting gives W/P = A(1 − μ)/(1 + η). The same product markup can then be consistent with a lower real wage than in the lab. The lab assumes η = 0 and no other marginal costs; it isolates the product-market channel.",
        "Phần mở rộng của CORE Econ tách phần cộng giá trên thị trường sản phẩm khỏi mức chênh do quyền lực của doanh nghiệp trên thị trường lao động: để tuyển thêm người, doanh nghiệp có thể phải tăng lương cả cho người đang làm. Nếu tác động đó làm chi phí cận biên bằng (1 + η)W/A, thì W/P = A(1 − μ)/(1 + η). Khi đó, cùng một tỷ lệ cộng giá vẫn có thể đi kèm lương thực thấp hơn trong bài thực hành. Bài thực hành đặt η = 0 và bỏ qua chi phí cận biên khác để xét riêng kênh thị trường sản phẩm.",
      ),
    ],
  ],
};

const positiveInterest: Concept = {
  key: "intertemporal-budget-at-interest",
  after: "income-news",
  title: p(
    "The two-period budget at positive interest",
    "Ràng buộc ngân sách hai kỳ khi lãi suất dương",
  ),
  passage: chapter(
    "§3.9, consumption smoothing",
    "03-aggregate-demand-09-smooth-consumption.html",
  ),
  focus: p(
    "Separate the aim of smoothing spending from the borrowing and saving that make it possible.",
    "Phân biệt mục tiêu giữ tiêu dùng ổn định với việc vay hoặc tiết kiệm để đạt mục tiêu đó.",
  ),
  companion: {
    passage: borrowing,
    focus: p(
      "Read the feasible frontier as a trade-off between one unit now and 1 + r units later.",
      "Đọc đường giới hạn ngân sách: thêm một đơn vị hôm nay phải bớt 1 + r đơn vị ở kỳ sau.",
    ),
  },
  theory: [
    [
      p(
        "Write repayment before choosing consumption",
        "Viết nghĩa vụ trả nợ trước khi chọn mức tiêu dùng",
      ),
      p(
        "Let Y₁ and Y₂ be real income, C₁ and C₂ real consumption, and r the real rate over one period. Assume no starting assets or ending debt and a common borrowing or saving rate. If C₁ exceeds Y₁, borrowing B = C₁ − Y₁ today uses (1 + r)B of next-period income. If C₁ is below Y₁, savings earn the same rate. Both give C₂ = Y₂ + (1 + r)(Y₁ − C₁), or C₁ + C₂/(1 + r) = Y₁ + Y₂/(1 + r) when all resources are used.",
        "Gọi Y₁ và Y₂ là thu nhập thực, C₁ và C₂ là tiêu dùng thực, còn r là lãi suất thực trong một kỳ. Giả sử không có tài sản ban đầu, không để lại nợ cuối kỳ hai và lãi suất đi vay bằng lãi suất tiết kiệm. Nếu C₁ lớn hơn Y₁, hộ vay B = C₁ − Y₁ hôm nay và dùng (1 + r)B từ thu nhập kỳ sau để trả. Nếu C₁ nhỏ hơn Y₁, tiền tiết kiệm sinh lãi theo cùng mức. Khi dùng hết nguồn lực, cả hai trường hợp đều cho C₂ = Y₂ + (1 + r)(Y₁ − C₁), hay C₁ + C₂/(1 + r) = Y₁ + Y₂/(1 + r).",
      ),
    ],
    [
      p(
        "What the rate does, and what it cannot decide",
        "Lãi suất thay đổi điều gì, và chưa quyết định điều gì?",
      ),
      p(
        "With incomes 40 now and 96 later, borrowing 20 brings current consumption to 60. At r = 20%, repayment is 24 and later consumption is 72. At zero interest the same borrowing leaves 76 later. The budget line pivots around the no-borrowing point (40, 96), which remains attainable. The rate changes the cost of moving consumption across time, not the income endowment. To predict the chosen bundle, also specify preferences and access to credit.",
        "Với thu nhập 40 kỳ này và 96 kỳ sau, vay 20 giúp tiêu dùng hiện tại lên 60. Nếu r = 20%, hộ trả 24 và còn 72 để tiêu kỳ sau. Khi không có lãi, vay cùng số tiền thì kỳ sau còn 76. Đường ngân sách xoay quanh điểm không vay (40, 96), là điểm vẫn luôn đạt được. Lãi suất làm đổi chi phí chuyển tiêu dùng giữa các kỳ, không làm đổi thu nhập sẵn có. Muốn dự đoán hộ chọn điểm nào, còn cần biết sở thích và khả năng vay.",
      ),
    ],
    [
      p(
        "A higher rate is not the same as a lower limit",
        "Lãi suất cao hơn không giống hạn mức thấp hơn",
      ),
      p(
        "At a given rate, a borrowing limit cuts off previously feasible high-current-spending points without changing the slope of the remaining budget line. A higher rate changes the trade-off itself. The following lab holds the real rate at zero so only the borrowing constraint changes; its equal-spending target is an assumption, not a general response to rising rates.",
        "Khi lãi suất giữ nguyên, hạn mức vay loại bỏ các điểm có tiêu dùng hiện tại quá cao nhưng không đổi độ dốc của phần đường ngân sách còn lại. Lãi suất cao hơn lại làm thay đổi chính tỷ lệ đánh đổi. Bài thực hành sau giữ lãi suất thực bằng không để chỉ thay đổi giới hạn vay. Mục tiêu chi đều hai kỳ là giả định của bài, không phải phản ứng chung khi lãi suất tăng.",
      ),
    ],
  ],
};

const investment: Concept = {
  key: "investment-and-spending-schedules",
  after: "binding-credit-constraint",
  title: p(
    "How investment decisions change planned expenditure",
    "Quyết định đầu tư làm chi tiêu dự kiến đổi ra sao?",
  ),
  passage: chapter(
    "§3.12, investment in the multiplier model",
    "03-aggregate-demand-12-investment-spending.html#investment-in-the-multiplier-model",
  ),
  focus: p(
    "Read Figure 3.24 before the expenditure diagram. Name the horizontal axis of each graph.",
    "Đọc Hình 3.24 trước khi xem đồ thị chi tiêu. Ghi rõ trục ngang của từng đồ thị.",
  ),
  theory: [
    [
      p(
        "Separate expected receipts from their present value",
        "Tách khoản thu kỳ vọng khỏi giá trị hiện tại",
      ),
      p(
        "Investment is spending on productive assets, not the purchase of existing financial claims. A project has a cost today and uncertain future receipts. A one-period receipt R is worth R/(1 + r) now at discount rate r. The net present value subtracts today's cost from that value. Stronger expected sales can increase the receipt, while a lower discount rate raises its present value even if sales are unchanged.",
        "Đầu tư ở đây là chi mua tài sản phục vụ sản xuất, không phải mua lại quyền đòi nợ hay cổ phiếu đã phát hành. Dự án có chi phí hôm nay và khoản thu tương lai chưa chắc chắn. Khoản thu R sau một kỳ có giá trị hiện tại R/(1 + r) tại tỷ lệ chiết khấu r. Giá trị hiện tại ròng bằng giá trị đó trừ chi phí hôm nay. Kỳ vọng bán được nhiều hơn có thể làm khoản thu tăng, còn giảm tỷ lệ chiết khấu làm giá trị hiện tại tăng ngay cả khi doanh số không đổi.",
      ),
    ],
    [
      p(
        "A movement on one graph can shift another",
        "Di chuyển trên đồ thị này có thể làm đường ở đồ thị khác dịch chuyển",
      ),
      p(
        "On an investment schedule plotted against the interest rate, a lower rate moves the economy along the given schedule. Higher expected post-tax returns make more projects worthwhile at the same rate, so the schedule shifts. In the fixed-price expenditure cross, the horizontal axis instead shows real output. A lower rate and stronger expected returns can each raise planned investment at every given output, shifting the spending line up. State which graph you mean before calling a change a movement or a shift.",
        "Trên đồ thị đầu tư theo lãi suất, hạ lãi suất làm điểm di chuyển dọc đường đầu tư đang xét. Nếu lợi nhuận kỳ vọng sau thuế cao hơn, có thêm dự án đáng làm tại cùng lãi suất, nên cả đường đầu tư dịch chuyển. Trên đồ thị chi tiêu với giá cố định, trục ngang lại là sản lượng thực. Hạ lãi suất hoặc tăng lợi nhuận kỳ vọng đều có thể làm đầu tư dự kiến tăng ở mỗi mức sản lượng, nên đường chi tiêu dịch lên. Hãy nói rõ đồ thị nào trước khi kết luận đó là di chuyển dọc đường hay dịch chuyển cả đường.",
      ),
    ],
    [
      p(
        "Why a stronger plan need not become spending",
        "Vì sao có kế hoạch tốt hơn mà chi tiêu chưa chắc tăng?",
      ),
      p(
        "A firm may still lack financing, face uncertainty about whether demand will last, or need time to install capacity. The simple schedule holds those other determinants constant. A joint rise in business confidence and investment is consistent with stronger expectations, but can also reflect demand news or easier financing affecting both.",
        "Doanh nghiệp vẫn có thể thiếu vốn, chưa chắc nhu cầu sẽ kéo dài hoặc cần thời gian để lắp đặt thêm công suất. Hàm đầu tư đơn giản giữ các yếu tố đó không đổi. Niềm tin kinh doanh và đầu tư cùng tăng phù hợp với giả thuyết kỳ vọng cải thiện, nhưng cũng có thể do tin mới về nhu cầu hoặc do điều kiện vay thuận lợi hơn tác động lên cả hai.",
      ),
    ],
  ],
};

const laborReview: readonly ReviewItem[] = [
  [
    p(
      "A firm reports a 25% markup on cost. A classmate enters 25% where CORE Econ asks for the markup as a share of price. What goes wrong?",
      "Doanh nghiệp báo cộng giá 25% trên chi phí. Một bạn điền 25% vào ô CORE Econ hỏi tỷ lệ trên giá bán. Sai ở đâu?",
    ),
    p(
      "The price share is 0.25/1.25 = 20%. Using 25% of price overstates the price–cost wedge and understates the price-setting real wage in the simplified model.",
      "Tỷ lệ trên giá bán là 0,25/1,25 = 20%. Dùng 25% trên giá bán làm chênh lệch giá–chi phí bị tính quá cao, còn lương thực theo mô hình định giá đơn giản bị tính quá thấp.",
    ),
  ],
  [
    p(
      "The price-setting wage rises, but the real wage on the wage-setting curve also rises at each employment level. What can you infer about employment without knowing the shift sizes?",
      "Lương theo phía định giá tăng, nhưng lương trên đường xác lập lương cũng tăng ở mọi mức việc làm. Nếu chưa biết độ dịch của từng đường thì suy ra gì về việc làm?",
    ),
    p(
      "The employment change is ambiguous. A higher PS line raises employment along an unchanged upward-sloping WS curve; a higher WS schedule lowers it at unchanged PS. Compare both schedules or estimate both shift sizes.",
      "Chưa biết việc làm tăng hay giảm. Nếu WS dốc lên và không đổi, PS cao hơn làm việc làm tăng. Nếu PS không đổi, WS dịch lên lại làm việc làm giảm. Cần xét cả hai đường hoặc ước tính mức dịch chuyển của từng đường.",
    ),
  ],
  [
    p(
      "A report shows the real wage per worker rose and total wages paid fell. Does that establish that income inequality increased?",
      "Báo cáo cho thấy lương thực mỗi lao động tăng còn tổng quỹ lương giảm. Có thể từ đó kết luận bất bình đẳng thu nhập tăng không?",
    ),
    p(
      "No. The wage bill combines the wage and employment changes. Inequality needs information on who gained or lost employment, wages across workers, hours, transfers, and income outside work.",
      "Không. Quỹ lương gộp tác động của thay đổi lương và việc làm. Để đánh giá bất bình đẳng, cần biết ai có hay mất việc, lương khác nhau ra sao, số giờ làm, trợ cấp và thu nhập ngoài việc làm.",
    ),
  ],
];

const demandReview: readonly ReviewItem[] = [
  [
    p(
      "Income is 40 now and 96 later. The household borrows 20 at a real rate of 20%. What can it consume later? Would this same bundle be feasible at zero interest?",
      "Thu nhập là 40 kỳ này và 96 kỳ sau. Hộ vay 20 với lãi suất thực 20%. Kỳ sau hộ còn bao nhiêu để tiêu dùng? Nếu lãi suất bằng không thì có mua được cùng giỏ tiêu dùng hai kỳ không?",
    ),
    p(
      "Repayment is 24, leaving 72 later. At zero interest the household has 76 after repaying; the original 60-now, 72-later bundle is still feasible, but now lies inside the budget set if four units can be left unspent.",
      "Hộ trả 24 nên kỳ sau còn 72. Khi không có lãi, hộ còn 76 sau khi trả gốc. Phương án chi 60 kỳ này và 72 kỳ sau vẫn thực hiện được nếu có thể không chi hết 4 đơn vị còn lại; nó không còn nằm trên đường dùng hết ngân sách.",
    ),
  ],
  [
    p(
      "A household earns 30 now and 90 next period, has no assets, and aims to smooth equally at zero interest. A transfer of 40 arrives today. With a borrowing cap of 10, is the cap still binding?",
      "Hộ có thu nhập 30 kỳ này, 90 kỳ sau, không có tài sản, muốn chi đều khi lãi suất bằng không. Kỳ này hộ nhận trợ cấp 40. Với hạn mức vay 10, giới hạn vay còn ràng buộc không?",
    ),
    p(
      "After the transfer the equal-spending target is 80. Current income plus the transfer and cap is also 80. The limit is just reached, but it no longer reduces spending below the unconstrained target. A slightly larger transfer makes the cap slack.",
      "Sau trợ cấp, mục tiêu chi đều là 80. Thu nhập hiện tại cộng trợ cấp và hạn mức vay cũng bằng 80. Hộ dùng hết hạn mức nhưng không phải chi thấp hơn mục tiêu. Nếu trợ cấp tăng thêm một chút thì hộ không còn cần dùng hết hạn mức.",
    ),
  ],
  [
    p(
      "A lower interest rate raises planned investment. Why is this movement along one curve but a shift of the spending line?",
      "Lãi suất giảm làm đầu tư dự kiến tăng. Vì sao đó là di chuyển dọc một đường nhưng lại dịch chuyển đường chi tiêu?",
    ),
    p(
      "The investment schedule varies the interest rate on an axis while holding other determinants fixed. The expenditure diagram varies output, taking the rate as given. A rate cut raises planned spending even at the same output, shifting that line.",
      "Đường đầu tư xem lãi suất thay đổi trên một trục, còn các yếu tố khác giữ nguyên. Đồ thị chi tiêu cho sản lượng thay đổi và coi lãi suất là cho trước. Hạ lãi suất làm chi tiêu dự kiến tăng ngay tại cùng sản lượng, nên đường chi tiêu dịch chuyển.",
    ),
  ],
];

const [labor, demand] = macroTwoFoundations;
const creditLimits = demand!.concepts.find(
  ({ key }) => key === "binding-credit-constraint",
)!;
export const macroTwoOpeningDepth = [
  {
    ...labor!,
    concepts: [labor!.concepts[0]!, markup, ...labor!.concepts.slice(1)],
    review: [...labor!.review, ...laborReview],
    reviewLinks: [
      ...labor!.reviewLinks,
      chapter(
        "Exercise 1.4: Price-setting shifts",
        "01-supply-side-macroeconomy-07-price-setting.html#exercise-14-shifts-in-the-price-setting-curve",
      ),
    ],
  },
  {
    ...demand!,
    map: p(
      "Trace the multiplier, then compare news about income across periods. An optional reading derives the positive-interest budget before the required reading on borrowing limits. Distinguish the investment schedule from the planned-spending line before the lab and transfer brief.",
      "Theo dõi cơ chế số nhân, rồi so sánh tin mới về thu nhập qua các kỳ. Bài đọc mở rộng giải thích ràng buộc ngân sách khi có lãi, trước bài bắt buộc về giới hạn vay. Phân biệt đường đầu tư với đường chi tiêu dự kiến trước khi làm bài thực hành và phân tích trợ cấp.",
    ),
    concepts: [
      ...demand!.concepts.map((concept) =>
        concept.key === creditLimits.key
          ? {
              ...creditLimits,
              theory: [
                ...creditLimits.theory,
                [
                  p(
                    "The price of credit and access to credit",
                    "Chi phí vay và khả năng vay",
                  ),
                  p(
                    "Borrowing B at real rate r uses (1 + r)B of next-period income. At a higher rate, the feasible budget line gets steeper around the unchanged no-borrowing point. Reducing a loan cap at the same rate instead removes some feasible points without changing the slope. The lab fixes r at zero to isolate the cap.",
                    "Vay B ở lãi suất thực r cần dùng (1 + r)B từ thu nhập kỳ sau để trả nợ. Lãi suất tăng làm đường ngân sách dốc hơn quanh điểm không vay vẫn giữ nguyên. Nếu giữ lãi suất mà hạ hạn mức, một số phương án không còn thực hiện được nhưng độ dốc không đổi. Bài thực hành giữ r bằng không để xét riêng hạn mức.",
                  ),
                ] as const,
              ],
            }
          : concept,
      ),
      positiveInterest,
      investment,
    ],
    review: [...demand!.review, ...demandReview],
    reviewLinks: [
      ...demand!.reviewLinks,
      chapter(
        "Question 3.15: Investment shifts",
        "03-aggregate-demand-12-investment-spending.html#question-315-choose-the-correct-answers",
      ),
    ],
  },
] satisfies readonly TextbookSection[];
