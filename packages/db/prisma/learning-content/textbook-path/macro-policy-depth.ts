import {
  openStax,
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
} from "./model";
import { macroPolicy } from "./macro-policy";
import { macroOutcomes } from "./macro-outcomes";

const [expenditure, fiscal, money, islm] = macroPolicy as readonly [
  TextbookSection,
  TextbookSection,
  TextbookSection,
  TextbookSection,
];
const [inflation, open] = macroOutcomes as readonly [
  TextbookSection,
  TextbookSection,
];
const appendix = openStax(
  "macro",
  "b-the-expenditure-output-model",
  "OpenStax, Appendix B",
);
const mit =
  "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/";
const extend = (
  section: TextbookSection,
  concepts: readonly Concept[],
  review: readonly ReviewItem[],
  practiceSource: NonNullable<TextbookSection["practiceSource"]>,
  reviewLinks = section.reviewLinks,
): TextbookSection => ({
  ...section,
  concepts: [...section.concepts, ...concepts],
  review: [...section.review, ...review],
  practiceSource,
  reviewLinks,
});

export const macroPolicyDepth = [
  extend(
    expenditure,
    [
      {
        key: "slope-and-intercept-of-spending",
        after: expenditure.introKey,
        title: p(
          "Autonomous and induced spending",
          "Chi tiêu tự định và chi tiêu phụ thuộc thu nhập",
        ),
        passage: appendix,
        focus: p(
          "Compare Figure B2 with the aggregate expenditure schedule in Figure B7. Which axes and which slopes change?",
          "So sánh Hình B2 với đường chi tiêu dự kiến ở Hình B7. Hai hình khác nhau ở các trục và độ dốc nào?",
        ),
        theory: [
          [
            p("Income available to spend", "Thu nhập có thể dùng để chi tiêu"),
            p(
              "Disposable income is household income after taxes plus transfers, using taxes and transfers not already included in the income measure. Households divide it between consumption and saving. The marginal propensity to consume is the extra consumption from an extra unit of disposable income. It is not the share of all income spent.",
              "Thu nhập khả dụng là thu nhập của hộ sau khi trừ thuế và cộng khoản chuyển giao, nếu các khoản này chưa được tính. Hộ dùng thu nhập khả dụng để tiêu dùng hoặc tiết kiệm. Xu hướng tiêu dùng cận biên cho biết hộ chi thêm bao nhiêu khi thu nhập khả dụng tăng một đơn vị. Nó khác tỷ lệ tiêu dùng trên tổng thu nhập.",
            ),
          ],
          [
            p(
              "The intercept and slope have different meanings",
              "Tung độ gốc và độ dốc có ý nghĩa khác nhau",
            ),
            p(
              "In a linear spending model, autonomous expenditure is the amount that does not vary with current output. The slope instead tells us how much additional planned spending on domestic production follows an extra unit of output. With proportional taxes and imports, that slope is not just the household propensity to consume: only some new income reaches households after tax, and some spending buys imports.",
              "Trong mô hình tuyến tính, chi tiêu tự định không đổi khi sản lượng hiện tại thay đổi. Độ dốc cho biết chi tiêu dự kiến dành cho sản phẩm trong nước tăng bao nhiêu khi sản lượng tăng một đơn vị. Nếu có thuế theo thu nhập và có nhập khẩu, độ dốc không chỉ do xu hướng tiêu dùng của hộ quyết định: một phần thu nhập tăng thêm được nộp thuế, và một phần chi tiêu dùng để mua hàng nhập khẩu.",
            ),
          ],
          [
            p("Why distinguish the two?", "Vì sao cần phân biệt?"),
            p(
              "Higher government purchases at every output level raise the intercept. A change in the share spent on imports out of each extra unit of income changes the slope instead. This distinction tells you whether to draw a parallel shift or a rotation before performing any calculation.",
              "Nếu chi mua của chính phủ tăng ở mọi mức sản lượng, tung độ gốc tăng. Nếu tỷ lệ chi cho nhập khẩu trên mỗi đơn vị thu nhập tăng thêm thay đổi, độ dốc thay đổi. Phân biệt hai trường hợp này giúp biết nên dịch đường song song hay làm đường xoay trước khi tính.",
            ),
          ],
        ],
      },
      {
        key: "spending-rounds-and-thrift",
        after: "multiplier",
        title: p(
          "Spending rounds and the paradox of thrift",
          "Các vòng chi tiêu và nghịch lý tiết kiệm",
        ),
        passage: appendix,
        focus: p(
          "In Figure B10 and Table B6, follow the new spending in each round. Explain why the increments shrink.",
          "Theo dõi chi tiêu phát sinh ở từng vòng trong Hình B10 và Bảng B6. Giải thích vì sao các khoản tăng thêm nhỏ dần.",
        ),
        theory: [
          [
            p(
              "One person's spending is another's income",
              "Chi tiêu của người này là thu nhập của người khác",
            ),
            p(
              "An initial purchase of domestic output raises the recipient's income. The recipient spends some of that income on domestic output, creating a smaller second round. In the usual classroom case, each new round is a fixed fraction between zero and one of the previous round. Saving, taxes and imports reduce that fraction; the multiplier compares the total change in equilibrium output with the initial extra spending.",
              "Khoản chi ban đầu cho sản phẩm trong nước làm thu nhập của bên nhận tăng. Bên nhận dùng một phần số tiền đó để mua sản phẩm trong nước, tạo thêm một vòng chi tiêu nhỏ hơn. Trong mô hình cơ bản, mỗi vòng bằng một tỷ lệ cố định, từ 0 đến 1, của vòng trước. Tiết kiệm, thuế và nhập khẩu làm tỷ lệ đó nhỏ đi. Số nhân so mức thay đổi tổng cộng của sản lượng cân bằng với khoản chi tăng thêm ban đầu.",
            ),
          ],
          [
            p(
              "A plan to save is not the saving outcome",
              "Muốn tiết kiệm thêm không có nghĩa tiết kiệm thực tế tăng",
            ),
            p(
              "If households cut consumption at every income level while investment stays fixed, firms face lower sales and reduce output. Lower income can undo the intended rise in saving. In a closed economy with no government and fixed investment, realized aggregate saving remains equal to investment at the new equilibrium. An individual household can still save more if its own income stays constant.",
              "Nếu các hộ cùng giảm tiêu dùng ở mọi mức thu nhập trong khi đầu tư không đổi, doanh nghiệp bán ít hơn và giảm sản lượng. Thu nhập giảm có thể triệt tiêu phần tiết kiệm các hộ muốn tăng. Trong nền kinh tế đóng không có chính phủ, với đầu tư cố định, tổng tiết kiệm thực tế vẫn bằng đầu tư ở cân bằng mới. Điều này không ngăn một hộ tiết kiệm thêm nếu thu nhập riêng của họ không đổi.",
            ),
          ],
          [
            p(
              "When this result does not carry over",
              "Khi nào không thể áp dụng kết luận này?",
            ),
            p(
              "The argument holds prices, interest rates and investment behavior fixed. If lower current consumption is matched by higher investment, total planned spending need not fall. Do not turn a short-run demand result into a claim that saving harms long-run growth.",
              "Lập luận giữ nguyên giá, lãi suất và quyết định đầu tư. Nếu đầu tư tăng đủ bù phần tiêu dùng giảm thì tổng chi tiêu dự kiến không nhất thiết giảm. Không thể dùng kết quả về cầu trong ngắn hạn để kết luận tiết kiệm làm hại tăng trưởng dài hạn.",
            ),
          ],
        ],
      },
    ],
    [
      [
        p(
          "At unchanged disposable income, households decide to consume less at every income level. Is that by itself evidence that their marginal propensity to consume fell?",
          "Hộ gia đình quyết định tiêu dùng ít hơn ở mọi mức thu nhập khả dụng. Chỉ dựa vào đó có biết xu hướng tiêu dùng cận biên đã giảm không?",
        ),
        p(
          "No. The schedule may have shifted downward by the same amount everywhere, leaving its slope unchanged. The marginal propensity measures a change between two income levels.",
          "Không. Đường tiêu dùng có thể dịch xuống cùng một khoảng ở mọi mức thu nhập, còn độ dốc vẫn giữ nguyên. Xu hướng tiêu dùng cận biên đo phần tiêu dùng thay đổi giữa hai mức thu nhập.",
        ),
      ],
      [
        p(
          "Can equilibrium output lie below potential even when inventories are changing exactly as planned?",
          "Sản lượng cân bằng có thể thấp hơn sản lượng tiềm năng dù tồn kho biến động đúng kế hoạch không?",
        ),
        p(
          "Yes. Planned expenditure equals production at equilibrium; neither schedule requires production to use all sustainable capacity.",
          "Có. Tại cân bằng, chi tiêu dự kiến bằng sản lượng. Điều kiện này không đòi hỏi nền kinh tế phải sử dụng hết công suất có thể duy trì.",
        ),
      ],
      [
        p(
          "Why does the paradox of thrift depend on how investment responds?",
          "Vì sao nghịch lý tiết kiệm phụ thuộc vào phản ứng của đầu tư?",
        ),
        p(
          "It depends on whether lower consumption reduces total planned spending. If investment rises to replace the lost consumption, the drop in output no longer follows from this model.",
          "Điều quan trọng là tiêu dùng giảm có làm tổng chi tiêu dự kiến giảm hay không. Nếu đầu tư tăng vừa đủ bù phần tiêu dùng giảm, mô hình không còn cho kết quả sản lượng giảm.",
        ),
      ],
      [
        p(
          "A factory adds exactly the stock it intended to add. Does the rise in inventory prove that planned total spending fell short of output?",
          "Nhà máy tăng lượng hàng tồn kho đúng bằng mức đã định. Chỉ thấy tồn kho tăng thì có thể kết luận chi tiêu dự kiến thấp hơn sản lượng không?",
        ),
        p(
          "No. Planned inventory investment belongs to planned spending. It is the change relative to plan, not the rise itself, that shows whether sales missed the production plan.",
          "Không. Phần tăng tồn kho theo kế hoạch đã nằm trong chi tiêu dự kiến. Phải so mức tăng thực tế với kế hoạch mới biết lượng bán có thấp hơn dự kiến hay không.",
        ),
      ],
      [
        p(
          "An analyst reads a multiplier of 4 as 'output takes four quarters to adjust.' What does the number actually measure?",
          "Một người đọc số nhân bằng 4 và cho rằng sản lượng cần bốn quý để điều chỉnh. Con số đó thực ra đo điều gì?",
        ),
        p(
          "It says that a one-unit increase in autonomous spending raises equilibrium output by four units under the model's assumptions. It does not measure time.",
          "Theo giả định của mô hình, chi tiêu tự định tăng một đơn vị thì sản lượng cân bằng tăng bốn đơn vị. Số nhân không đo thời gian.",
        ),
      ],
    ],
    p(
      "In Appendix B, try B6–B9 for the axes, 45-degree line, and consumption slope. Use B13–B16 to explain equilibrium and the multiplier; draw B1–B2 if you want to practice finding the output gap.",
      "Trong phụ lục B, làm B6–B9 về các trục, đường 45 độ và độ dốc hàm tiêu dùng. Dùng B13–B16 để giải thích cân bằng và số nhân; vẽ B1–B2 nếu cần luyện cách xác định khoảng cách sản lượng. Các bài gốc bằng tiếng Anh.",
    ),
  ),

  extend(
    fiscal,
    [
      {
        key: "fiscal-instruments-and-demand",
        after: fiscal.introKey,
        title: p(
          "Government purchases, taxes, and transfers",
          "Chi mua của chính phủ, thuế và chuyển giao",
        ),
        passage: openStax(
          "macro",
          "17-1-government-spending",
          "OpenStax §17.1",
        ),
        focus: p(
          "Distinguish purchases of goods and services from transfers in the spending categories. Read §17.4 later for policy direction.",
          "Trong các khoản chi, phân biệt mua hàng hóa và dịch vụ với chuyển giao. Đọc tiếp §17.4 khi học về hướng tác động của chính sách.",
        ),
        theory: [
          [
            p("Define the instruments", "Phân biệt các công cụ"),
            p(
              "Fiscal policy changes taxes or government spending. Government purchases pay for current goods and services, such as a public agency buying maintenance. A transfer increases someone else's resources without acquiring current output. A tax changes what households or firms retain after meeting their tax obligations.",
              "Chính sách tài khóa sử dụng thuế và chi ngân sách. Chi mua là khoản chính phủ trả để mua hàng hóa hoặc dịch vụ, chẳng hạn thuê bảo trì. Khoản chuyển giao bổ sung nguồn lực cho bên nhận nhưng chính phủ không mua sản phẩm hiện tại. Thuế làm thay đổi phần thu nhập hộ gia đình hoặc doanh nghiệp giữ lại sau khi nộp thuế.",
            ),
          ],
          [
            p("Different first-round effects", "Tác động ở vòng đầu khác nhau"),
            p(
              "Purchases of domestic output enter planned expenditure directly. A transfer or tax cut works through recipients' decisions: part of the extra disposable income may go to saving, debt repayment or imports. Equal budget costs therefore do not imply equal first-round demand for domestic output.",
              "Chi mua sản phẩm trong nước đi thẳng vào chi tiêu dự kiến. Trợ cấp hoặc giảm thuế tác động thông qua quyết định của bên hưởng lợi: họ có thể dùng một phần thu nhập khả dụng tăng thêm để tiết kiệm, trả nợ hoặc mua hàng nhập khẩu. Vì vậy, cùng một chi phí ngân sách không đồng nghĩa với cùng mức cầu đối với sản phẩm trong nước ở vòng đầu.",
            ),
          ],
          [
            p(
              "Demand is not the only criterion",
              "Không chỉ xét tác động lên tổng cầu",
            ),
            p(
              "An expansion can support demand during a shortfall, but its effect on output and prices depends on capacity and the response of monetary policy. A transfer may still be preferred for income protection even when direct purchases would raise measured demand sooner. Distinguish the policy objective from the transmission channel.",
              "Mở rộng tài khóa có thể đỡ tổng cầu khi chi tiêu yếu. Tác động lên sản lượng và giá còn tùy công suất và phản ứng của chính sách tiền tệ. Trợ cấp vẫn có thể phù hợp hơn nếu mục tiêu là bảo vệ thu nhập, dù chi mua trực tiếp có thể làm cầu tăng sớm hơn. Đừng nhầm mục tiêu chính sách với cách chính sách phát huy tác dụng.",
            ),
          ],
        ],
      },
      {
        key: "discretionary-fiscal-timing",
        after: "stabilizers",
        title: p(
          "Discretionary fiscal policy and policy lags",
          "Chính sách tài khóa chủ động và các độ trễ",
        ),
        passage: openStax(
          "macro",
          "17-6-practical-problems-with-discretionary-fiscal-policy",
          "OpenStax §17.6",
        ),
        focus: p(
          "Separate the lag in recognizing a downturn from the time needed to approve and carry out a response.",
          "Tách thời gian nhận ra suy giảm khỏi thời gian cần để thông qua và triển khai biện pháp.",
        ),
        theory: [
          [
            p("Automatic versus discretionary", "Tự động và chủ động"),
            p(
              "An automatic stabilizer changes taxes collected or benefits paid as incomes or eligibility change under existing rules. Discretionary policy changes the rules or authorizes new action. A falling tax take during recession can occur without a tax cut; the change in receipts alone cannot distinguish the two.",
              "Cơ chế ổn định tự động làm số thuế thu được hoặc số trợ cấp chi ra thay đổi khi thu nhập hay điều kiện hưởng thay đổi theo quy định hiện hành. Chính sách chủ động thay đổi quy định hoặc phê duyệt biện pháp mới. Thu thuế có thể giảm trong suy thoái dù thuế suất không giảm. Chỉ nhìn số thu không phân biệt được hai trường hợp.",
            ),
          ],
          [
            p(
              "Three points where a response can be delayed",
              "Ba khâu có thể làm phản ứng chậm đi",
            ),
            p(
              "Recognition takes time because early data are noisy and revised. A decision takes time to design and approve. Implementation takes time to deliver purchases or payments, and output may respond later still. An instrument that operates automatically bypasses new approval, but it can still take time to reach recipients.",
              "Khâu nhận diện cần thời gian vì số liệu ban đầu chưa ổn định và có thể được sửa. Khâu quyết định cần thời gian để thiết kế và phê duyệt. Khâu triển khai cần thời gian để mua hàng hoặc chi tiền; sản lượng còn có thể phản ứng muộn hơn. Cơ chế tự động không phải chờ phê duyệt lại, nhưng vẫn có thể mất thời gian để khoản hỗ trợ đến tay người nhận.",
            ),
          ],
          [
            p(
              "Assess conditions at delivery",
              "Xét tình hình lúc biện pháp đi vào thực tế",
            ),
            p(
              "A measure planned for weak demand may arrive after demand recovers. Its effect then need not match the estimate made during the downturn. Compare the remaining output gap, spending timetable, who receives the funds and whether monetary policy is likely to offset the demand impulse.",
              "Một biện pháp thiết kế lúc cầu yếu có thể được thực hiện khi cầu đã phục hồi. Khi đó, tác động không nhất thiết giống ước tính ban đầu. Cần xem khoảng cách sản lượng còn bao nhiêu, lịch chi, ai nhận tiền và liệu chính sách tiền tệ có làm giảm tác động lên cầu hay không.",
            ),
          ],
        ],
      },
    ],
    [
      [
        p(
          "If two policies cost the same, must a transfer and a domestic purchase raise demand by the same amount in the first round?",
          "Nếu hai biện pháp tốn ngân sách bằng nhau, trợ cấp và chi mua trong nước có làm cầu tăng bằng nhau ngay vòng đầu không?",
        ),
        p(
          "No. The domestic purchase itself is demand for output. The transfer raises the recipient's resources, and the resulting domestic demand depends on how much the recipient spends domestically.",
          "Không. Chi mua trong nước trực tiếp tạo cầu đối với sản phẩm. Trợ cấp làm tăng nguồn lực của bên nhận; cầu trong nước tăng bao nhiêu còn tùy họ dùng bao nhiêu để mua hàng trong nước.",
        ),
      ],
      [
        p(
          "Why can a road project approved during a recession have little effect on that recession?",
          "Vì sao dự án đường được duyệt trong suy thoái vẫn có thể tác động rất ít đến đợt suy thoái đó?",
        ),
        p(
          "Design, procurement and construction can delay actual purchases until the economy has recovered. Approval and expenditure occur at different times.",
          "Thiết kế, đấu thầu và thi công có thể làm việc mua hàng, thuê dịch vụ diễn ra khi kinh tế đã phục hồi. Phê duyệt và chi thực tế không diễn ra cùng lúc.",
        ),
      ],
      [
        p(
          "Why can a larger deficit be consistent with unchanged discretionary policy?",
          "Vì sao bội chi có thể tăng dù chính phủ không ban hành biện pháp tài khóa mới?",
        ),
        p(
          "Under existing rules, lower incomes reduce tax receipts and more households may qualify for benefits. The budget balance responds to the cycle even when spending and tax rules stay fixed.",
          "Theo quy định có sẵn, thu nhập thấp đi làm thu thuế giảm, còn số hộ đủ điều kiện nhận trợ cấp có thể tăng. Cán cân ngân sách phản ứng với chu kỳ dù quy định về thuế và chi không đổi.",
        ),
      ],
      [
        p(
          "At the same price level and tax rules, households spend more of each additional unit of income on imports. What happens to the domestic purchases multiplier in the model?",
          "Giữ nguyên mức giá và quy định thuế. Hộ dành nhiều hơn trong mỗi đồng thu nhập tăng thêm để mua hàng nhập khẩu. Trong mô hình, số nhân của chi mua trong nước thay đổi thế nào?",
        ),
        p(
          "It is smaller, other things equal. A larger share of the extra spending buys foreign output, so each subsequent round adds less demand for domestic output.",
          "Số nhân nhỏ đi khi các yếu tố khác giữ nguyên. Phần chi mua sản phẩm nước ngoài tăng lên, nên mỗi vòng chi tiêu sau tạo thêm ít cầu hơn đối với sản phẩm trong nước.",
        ),
      ],
      [
        p(
          "A model sizes a spending increase for a recession. Before the money is spent, new data show that the output gap has closed. Why should the team revise the recommendation even if the formula is correct?",
          "Dựa vào mô hình, nhóm phân tích tính được mức tăng chi mua để đối phó với suy thoái. Trước khi giải ngân, số liệu mới cho thấy khoảng cách sản lượng đã khép lại. Vì sao nhóm cần xem lại đề xuất dù công thức đúng?",
        ),
        p(
          "The target and likely price response have changed. A formula calibrated for idle capacity is not evidence that the same spending will raise real output by that amount near potential.",
          "Mục tiêu và phản ứng có thể có của giá cả đã thay đổi. Phép tính khi còn công suất dư không chứng minh rằng cùng khoản chi sẽ làm GDP thực tăng như vậy lúc nền kinh tế đã gần mức tiềm năng.",
        ),
      ],
    ],
    p(
      "Start with Chapter 17 review questions 20, 23, 28, and 31–34. Return to Appendix B, B15–B16, to explain why taxes and imports change the spending multiplier.",
      "Bắt đầu với câu ôn tập 20, 23, 28 và 31–34 trong chương 17. Xem lại B15–B16 ở phụ lục B để giải thích vì sao thuế và nhập khẩu làm số nhân chi tiêu thay đổi. Các bài gốc bằng tiếng Anh.",
    ),
    [
      openStax("macro", "17-review-questions", "Ch. 17: Review questions"),
      appendix,
    ],
  ),

  extend(
    money,
    [
      {
        key: "money-measures-and-liquidity",
        after: "definitions",
        title: p(
          "Liquidity, monetary aggregates, and payment instruments",
          "Tính thanh khoản, các khối tiền và phương tiện thanh toán",
        ),
        passage: openStax(
          "macro",
          "14-2-measuring-money-currency-m1-and-m2",
          "OpenStax §14.2",
        ),
        focus: p(
          "Use Figure 14.3 to see the nested categories; note the change in the US definition rather than applying it to Vietnam.",
          "Xem Hình 14.3 để thấy khối tiền hẹp nằm trong khối tiền rộng; lưu ý cách đo của Mỹ đã đổi, không lấy định nghĩa đó áp cho Việt Nam.",
        ),
        theory: [
          [
            p(
              "Liquidity is not wealth",
              "Thanh khoản không đồng nghĩa với giàu có",
            ),
            p(
              "An asset is liquid if its owner can use it to pay, or turn it into a means of payment quickly at little cost or loss of value. A building can be valuable without being liquid. Narrow monetary aggregates start with highly liquid balances; broader measures also include selected assets that can be converted into payment balances.",
              "Tài sản có tính thanh khoản cao nếu chủ sở hữu có thể dùng để trả tiền, hoặc chuyển thành tiền nhanh mà ít tốn kém hay mất giá. Một căn nhà có thể rất có giá trị nhưng khó bán ngay. Khối tiền hẹp gồm những khoản dễ dùng nhất; khối tiền rộng tính thêm một số tài sản có thể chuyển thành số dư dùng để thanh toán.",
            ),
          ],
          [
            p(
              "Distinguish the balance from the instrument",
              "Phân biệt số dư với công cụ dùng để trả tiền",
            ),
            p(
              "A debit card instructs a transfer from a deposit. Its plastic or digital identifier is not another money balance. A credit limit is permission to borrow; it is not a deposit. Count the balances that qualify under the definition, not the number of cards or accounts used to access them.",
              "Thẻ ghi nợ dùng để yêu cầu chuyển tiền từ tài khoản. Chiếc thẻ hay mã thẻ không phải một khoản tiền riêng. Hạn mức tín dụng là số tiền được phép vay chứ không phải tiền gửi. Khi đo lượng tiền, hãy đếm số dư thuộc phạm vi thống kê, không đếm số thẻ hay số tài khoản dùng để truy cập số dư đó.",
            ),
          ],
          [
            p("Compare like methods", "So sánh theo cùng cách đo"),
            p(
              "M1 and M2 are names for measures, not universal lists of balances. If a compiler moves a deposit category into a narrow measure but keeps it inside the broader measure, narrow money can jump without any new balance being created. Check the source's definitions and change dates before interpreting growth.",
              "M1 và M2 là tên các chỉ tiêu; thành phần cụ thể không giống nhau ở mọi nước, mọi thời điểm. Nếu cơ quan thống kê chuyển một nhóm tiền gửi vào khối tiền hẹp nhưng nhóm đó vốn đã nằm trong khối tiền rộng, chỉ tiêu hẹp có thể tăng vọt mà không có số dư mới nào phát sinh. Cần kiểm tra định nghĩa và thời điểm đổi phương pháp trước khi diễn giải mức tăng.",
            ),
          ],
        ],
      },
      {
        key: "policy-rate-to-spending",
        after: "multiplier",
        title: p(
          "From the policy rate to spending and prices",
          "Từ lãi suất chính sách đến chi tiêu và giá cả",
        ),
        passage: openStax(
          "macro",
          "15-4-monetary-policy-and-economic-outcomes",
          "OpenStax §15.4",
        ),
        focus: p(
          "Trace the interest-rate and aggregate-demand steps separately. Note where the textbook uses a simplified banking model.",
          "Theo dõi riêng bước lãi suất và bước tổng cầu. Lưu ý chỗ sách dùng mô hình ngân hàng giản lược.",
        ),
        theory: [
          [
            p(
              "Instrument, intermediate rate, and outcome",
              "Công cụ, lãi suất trung gian và kết quả",
            ),
            p(
              "A central bank can influence short-term rates using its operating tools. Changes in short rates and expectations about future policy may affect longer-term market rates and bank lending rates. Those financing costs, together with income and risk expectations, influence spending. A policy rate is therefore neither the rate every household pays nor an output target.",
              "Ngân hàng trung ương có thể tác động đến lãi suất ngắn hạn bằng các công cụ điều hành. Lãi suất ngắn hạn và kỳ vọng về chính sách sắp tới có thể ảnh hưởng đến lãi suất thị trường dài hạn và lãi vay ngân hàng. Chi phí vay, cùng với kỳ vọng về thu nhập và rủi ro, ảnh hưởng đến chi tiêu. Lãi suất chính sách vì thế không phải mức lãi mọi hộ phải trả, cũng không phải mục tiêu sản lượng.",
            ),
          ],
          [
            p(
              "Real borrowing costs and credit access",
              "Chi phí vay thực và khả năng tiếp cận tín dụng",
            ),
            p(
              "A lower quoted loan rate need not make borrowing cheaper in real terms if expected inflation also falls. The spread between a lender's rate and a benchmark can rise when expected losses increase. Separately, tighter eligibility or collateral conditions can keep borrowers out even if advertised rates fall.",
              "Lãi vay niêm yết giảm chưa chắc làm chi phí vay thực giảm nếu lạm phát kỳ vọng cũng giảm. Chênh lệch giữa lãi vay và lãi suất tham chiếu có thể tăng khi ngân hàng dự kiến tổn thất lớn hơn. Điều kiện xét vay hoặc yêu cầu tài sản bảo đảm chặt hơn còn có thể khiến người cần vốn không vay được, dù lãi suất công bố giảm.",
            ),
          ],
          [
            p("How to locate a weak link", "Tìm khâu truyền dẫn yếu"),
            p(
              "Compare the policy rate, a comparable loan rate, credit approvals and interest-sensitive spending in that order. If loan rates did not change, look for weak pass-through or higher spreads. If financing changed but spending did not, examine borrowing demand and capacity before claiming that monetary policy never works.",
              "Lần lượt đối chiếu lãi suất chính sách, lãi vay của các khoản tương đương, số hồ sơ được duyệt và chi tiêu nhạy với lãi suất. Nếu lãi vay không đổi, xem lãi suất chính sách có truyền sang lãi vay hay phần chênh lệch lãi suất đã tăng. Nếu điều kiện vay đổi mà chi tiêu không đổi, hãy xem nhu cầu vay và công suất trước khi kết luận chính sách tiền tệ luôn vô hiệu.",
            ),
          ],
        ],
      },
    ],
    [
      [
        p(
          "A credit-card issuer doubles unused limits but no one borrows. Is the unused limit part of the deposit stock?",
          "Đơn vị phát hành thẻ tăng gấp đôi hạn mức chưa dùng, nhưng không ai vay. Phần hạn mức đó có thuộc lượng tiền gửi không?",
        ),
        p(
          "No. It is unused borrowing capacity, not a balance owed to depositors.",
          "Không. Đó là khả năng vay chưa sử dụng, không phải số dư ngân hàng nợ người gửi tiền.",
        ),
      ],
      [
        p(
          "A statistical reclassification raises M1 while M2 is unchanged. What should you check before concluding the public now holds more money?",
          "Sau khi đổi cách phân loại, M1 tăng còn M2 không đổi. Cần kiểm tra gì trước khi kết luận công chúng đang giữ nhiều tiền hơn?",
        ),
        p(
          "Check whether existing balances already in M2 were moved into M1 and whether comparable definitions are available for both periods.",
          "Kiểm tra có nhóm tiền vốn đã nằm trong M2 nay được đưa vào M1 hay không, và có số liệu theo cùng định nghĩa ở cả hai kỳ không.",
        ),
      ],
      [
        p(
          "Policy rates and advertised rates fall, but approvals fall too. Which step merits further investigation?",
          "Lãi suất chính sách và lãi vay công bố cùng giảm, nhưng số hồ sơ được duyệt cũng giảm. Nên kiểm tra thêm ở khâu nào?",
        ),
        p(
          "Look at the credit-access step: lending criteria, applicant mix, collateral and risk. The price of borrowing alone does not tell who can borrow.",
          "Kiểm tra khâu tiếp cận tín dụng: tiêu chuẩn xét vay, đặc điểm người nộp hồ sơ, tài sản bảo đảm và rủi ro. Chỉ biết giá vay chưa cho biết ai vay được.",
        ),
      ],
      [
        p(
          "A borrower repays principal from a deposit at the same bank. Which two entries fall, ignoring fees and interest?",
          "Người vay dùng tiền gửi tại chính ngân hàng đó để trả gốc. Bỏ qua phí và lãi, hai khoản mục nào giảm?",
        ),
        p(
          "The bank's loan asset and its deposit liability fall by the principal repaid. This is not the same as transferring a deposit between customers.",
          "Tài sản là khoản cho vay và nợ phải trả là tiền gửi cùng giảm theo số gốc đã trả. Việc này khác với chuyển tiền gửi từ khách này sang khách khác.",
        ),
      ],
      [
        p(
          "Bank reserves rise, but deposit and currency balances are unchanged. Must new loans increase by the textbook multiplier?",
          "Dự trữ ngân hàng tăng, còn tiền gửi và tiền mặt công chúng nắm giữ không đổi. Khoản cho vay mới có buộc phải tăng theo số nhân trong giáo trình không?",
        ),
        p(
          "No. With deposits unchanged, reserves per unit of deposits have risen, so the fixed-ratio assumption no longer holds. Higher reserves alone do not fix loan demand, credit quality, or capital.",
          "Không. Khi tiền gửi không đổi, tỷ lệ dự trữ trên tiền gửi đã tăng, nên giả định giữ nguyên tỷ lệ không còn đúng. Dự trữ tăng cũng không quyết định nhu cầu vay, chất lượng tín dụng hay vốn của ngân hàng.",
        ),
      ],
    ],
    p(
      "Try Chapter 14 review 7–8, 10–11, 13–17 and 19–21. Use the book's definitions for its U.S. monetary aggregates. Then try Chapter 15 review 24–25 and 29 for the rate channel and its limits.",
      "Làm câu ôn tập 7–8, 10–11, 13–17 và 19–21 ở chương 14. Dùng định nghĩa của sách khi làm bài về các chỉ tiêu tiền tệ của Mỹ. Sau đó làm câu 24–25 và 29 ở chương 15 về kênh lãi suất và giới hạn của cơ chế truyền dẫn. Tài liệu bằng tiếng Anh.",
    ),
    [
      openStax("macro", "14-review-questions", "Ch. 14: Review questions"),
      openStax("macro", "15-review-questions", "Ch. 15: Review questions"),
    ],
  ),

  {
    ...extend(
      islm,
      [
        {
          key: "interest-rates-and-investment",
          after: islm.introKey,
          title: p(
            "Why the IS curve slopes downward",
            "Vì sao đường IS dốc xuống?",
          ),
          passage: [
            "MIT 14.02, Topics and Readings: IS–LM",
            mit + "pages/topics-and-readings/",
          ],
          focus: p(
            "Find the short-run sequence in Topics and Readings. Connect investment behavior to the goods-market equilibrium.",
            "Tìm phần mô hình ngắn hạn trong Topics and Readings. Nối quyết định đầu tư với điều kiện cân bằng thị trường hàng hóa.",
          ),
          theory: [
            [
              p("Two ingredients behind IS", "Hai thành phần tạo nên đường IS"),
              p(
                "At a given interest rate, output adjusts until planned spending equals production in the fixed-price model. The IS curve repeats that equilibrium exercise for different interest rates. It plots equilibrium output on the horizontal axis and the interest rate on the vertical axis; the vertical axis is not planned expenditure.",
                "Tại một mức lãi suất, sản lượng điều chỉnh đến khi chi tiêu dự kiến bằng sản lượng trong mô hình giá cố định. Để dựng đường IS, ta tìm cân bằng đó ở nhiều mức lãi suất. Trục ngang là sản lượng cân bằng; trục đứng là lãi suất, không phải chi tiêu dự kiến.",
              ),
            ],
            [
              p(
                "The direction comes from a behavior assumption",
                "Hướng của đường xuất phát từ một giả định hành vi",
              ),
              p(
                "If higher financing costs rule out some investment projects, higher interest rates lower investment at the same output. The spending schedule is lower; with a positive conventional expenditure multiplier, equilibrium output is lower. If investment and other spending do not respond to the rate, this channel does not generate a downward slope.",
                "Nếu chi phí vốn cao hơn làm một số dự án không còn đáng đầu tư, lãi suất tăng sẽ làm đầu tư giảm ngay tại cùng mức sản lượng. Đường chi tiêu dự kiến thấp hơn; với số nhân chi tiêu dương như trong mô hình cơ bản, sản lượng cân bằng giảm. Nếu đầu tư và các khoản chi khác không phản ứng với lãi suất, cơ chế này không tạo ra đường IS dốc xuống.",
              ),
            ],
            [
              p(
                "A different rate or a different curve?",
                "Đổi lãi suất hay đổi cả đường IS?",
              ),
              p(
                "At unchanged conditions, a different interest rate selects a different point on IS. If firms become more pessimistic and cut investment at every rate, the entire IS curve shifts toward lower output. To predict the final rate after that shift, we still need the other market's equilibrium condition.",
                "Khi các điều kiện khác giữ nguyên, đổi lãi suất chỉ làm ta chuyển sang điểm khác trên IS. Nếu doanh nghiệp bi quan hơn và giảm đầu tư ở mọi mức lãi suất, cả đường IS dịch về phía sản lượng thấp hơn. Muốn biết lãi suất cân bằng sau đó, vẫn phải xét điều kiện cân bằng của thị trường còn lại.",
              ),
            ],
          ],
        },
        {
          key: "monetary-assumptions-and-crowding",
          after: "joint",
          title: p(
            "Crowding out under different monetary assumptions",
            "Hiệu ứng lấn át dưới các giả định tiền tệ khác nhau",
          ),
          passage: ["MIT 14.02, Problem Set 3", mit + "mit14_02_s23_pset3.pdf"],
          focus: p(
            "Use Question 1 to think about financing costs before comparing fiscal changes under a fixed money supply and a fixed policy rate.",
            "Dùng câu 1 để ôn vai trò của chi phí vốn trước khi so tác động tài khóa khi cung tiền cố định và khi lãi suất chính sách cố định.",
          ),
          theory: [
            [
              p("With a fixed real money supply", "Khi cung tiền thực cố định"),
              p(
                "Higher government purchases shift IS outward. If the LM curve slopes up, higher output raises demand for transaction balances and the interest rate rises to restore money-market equilibrium. This can reduce private investment relative to what it would have been at the original rate. That reduction through the rate is the crowding-out channel in this model.",
                "Chi mua của chính phủ tăng làm IS dịch về phía sản lượng cao hơn. Nếu LM dốc lên, sản lượng cao hơn làm cầu tiền để giao dịch tăng; lãi suất phải tăng để thị trường tiền tệ trở lại cân bằng. Lãi suất cao có thể làm đầu tư tư nhân thấp hơn mức đạt được nếu lãi suất vẫn như cũ. Phần đầu tư giảm qua kênh lãi suất là hiệu ứng lấn át trong mô hình này.",
              ),
            ],
            [
              p(
                "With an unchanged policy rate",
                "Khi lãi suất chính sách được giữ nguyên",
              ),
              p(
                "If the central bank instead supplies the balances needed to keep the rate fixed, that interest-rate channel does not operate in the simplified model. This does not eliminate all reasons a fiscal expansion might displace private spending. Capacity limits, financing conditions and future policy are outside this particular comparison.",
                "Nếu ngân hàng trung ương cung ứng lượng tiền cần thiết để giữ lãi suất, kênh lấn át do lãi suất tăng không xuất hiện trong mô hình đơn giản này. Tuy vậy, tài khóa mở rộng vẫn có thể thay thế một phần chi tiêu tư nhân qua cơ chế khác. Giới hạn công suất, điều kiện tài trợ và chính sách tương lai nằm ngoài phép so sánh này.",
              ),
            ],
            [
              p(
                "Compare a counterfactual, not two raw totals",
                "So với tình huống đối chứng, không chỉ so hai số tổng",
              ),
              p(
                "Private investment could rise from last period and still be lower than it would have been without the rate increase. Start from the same pre-policy equilibrium and change only the monetary assumption to isolate the channel.",
                "Đầu tư tư nhân có thể tăng so với kỳ trước nhưng vẫn thấp hơn mức đạt được nếu lãi suất không tăng. Để tách riêng kênh lãi suất, hãy xuất phát từ cùng một điểm cân bằng trước chính sách rồi chỉ đổi giả định tiền tệ.",
              ),
            ],
          ],
        },
      ],
      [
        [
          p(
            "Why is a fall in investment at every interest rate different from a rise in the interest rate?",
            "Vì sao đầu tư giảm ở mọi mức lãi suất khác với việc lãi suất tăng?",
          ),
          p(
            "In the first case, planned spending falls even at the same rate, so IS shifts. In the second case, with other conditions fixed, the economy moves along IS.",
            "Trường hợp đầu làm chi tiêu dự kiến giảm ngay tại cùng lãi suất, nên IS dịch chuyển. Trường hợp sau, nếu các yếu tố khác không đổi, ta di chuyển dọc IS.",
          ),
        ],
        [
          p(
            "How could the same fiscal expansion have different effects under a fixed money supply and a fixed policy rate?",
            "Vì sao cùng một biện pháp mở rộng tài khóa có thể cho kết quả khác khi giữ cung tiền và khi giữ lãi suất?",
          ),
          p(
            "With an upward-sloping LM curve at fixed real money supply, the rate can rise and partly offset demand. At a fixed policy rate, the central bank accommodates money demand in the simplified model, removing that specific offset.",
            "Với LM dốc lên và cung tiền thực cố định, lãi suất có thể tăng và triệt tiêu một phần cầu tăng thêm. Nếu ngân hàng trung ương đáp ứng cầu tiền để giữ lãi suất, phần triệt tiêu qua lãi suất không xuất hiện trong mô hình đơn giản.",
          ),
        ],
        [
          p(
            "Why is a real-world rise in investment after a fiscal expansion not enough to rule out crowding out?",
            "Vì sao đầu tư thực tế tăng sau khi mở rộng tài khóa vẫn chưa đủ để bác bỏ hiệu ứng lấn át?",
          ),
          p(
            "The relevant comparison is investment at the higher rate versus investment without that increase, at otherwise comparable conditions. The previous period does not necessarily supply that comparison.",
            "Cần so đầu tư tại lãi suất cao hơn với đầu tư nếu lãi suất không tăng, trong các điều kiện còn lại tương đương. Kỳ trước không nhất thiết là tình huống đối chứng đó.",
          ),
        ],
        [
          p(
            "At the old interest rate, higher output increases demand for real money balances. Can the central bank keep both the rate and the old supply of balances in this model?",
            "Tại lãi suất cũ, sản lượng cao hơn làm cầu tiền thực tăng. Trong mô hình này, ngân hàng trung ương có thể giữ cả lãi suất lẫn cung tiền thực ở mức cũ không?",
          ),
          p(
            "No. If it keeps the rate, it must supply more balances. If it keeps balances fixed, the rate must rise to clear the market, assuming the price level and money-demand schedule are unchanged.",
            "Không. Nếu giữ lãi suất, ngân hàng trung ương phải cung thêm tiền thực. Nếu giữ cung tiền, lãi suất phải tăng để thị trường cân bằng, với giả định mức giá và hàm cầu tiền không đổi.",
          ),
        ],
        [
          p(
            "You have found the new IS–LM intersection after a fiscal expansion. Which result is still missing if the question asks whether prices rose?",
            "Bạn đã tìm được giao điểm IS–LM mới sau khi mở rộng tài khóa. Nếu đề hỏi mức giá có tăng không thì còn thiếu kết quả gì?",
          ),
          p(
            "The model does not determine the price response because it holds the price level fixed. Use a model that allows prices to move, and state its short-run supply assumptions.",
            "Mô hình không xác định phản ứng của giá vì giả định mức giá cố định. Cần dùng mô hình cho phép giá thay đổi và nêu rõ giả định về tổng cung ngắn hạn.",
          ),
        ],
      ],
      p(
        "Use MIT Problem Set 3, Question 1 for interest-sensitive investment and Question 2, parts 1–5, for a fixed-rate IS–LM model. Its horizontal rate line is an assumption, not the upward-sloping LM used in the fixed-balances comparison. For the spending equilibrium behind IS, revisit OpenStax Appendix B, B6–B8 and B13–B14.",
        "Làm câu 1 trong bộ bài 3 của MIT về đầu tư nhạy với lãi suất, rồi làm câu 2, phần 1–5, với mô hình IS–LM giữ lãi suất cố định. Đường lãi suất nằm ngang là một giả định, không phải đường LM dốc lên của mô hình giữ cung tiền. Để ôn điều kiện cân bằng chi tiêu dùng để dựng IS, xem lại B6–B8 và B13–B14 trong phụ lục B của OpenStax. Tài liệu bằng tiếng Anh.",
      ),
    ),
    reviewLinks: [
      ["MIT 14.02: Problem Set 3 (PDF)", mit + "mit14_02_s23_pset3.pdf"],
      appendix,
    ],
  },
] as const;

export const macroOutcomesDepth = [
  extend(
    inflation,
    [
      {
        key: "unemployment-mechanisms",
        after: inflation.introKey,
        title: p(
          "Cyclical, frictional, and structural unemployment",
          "Thất nghiệp chu kỳ, ma sát và cơ cấu",
        ),
        passage: openStax(
          "macro",
          "8-4-what-causes-changes-in-unemployment-over-the-long-run",
          "OpenStax §8.4",
        ),
        focus: p(
          "Read the distinctions between the long-run mechanisms. Use §8.3 from the preceding page for cyclical unemployment.",
          "Đọc phần phân biệt các cơ chế dài hạn. Quay lại mục §8.3 ngay trước đó để đọc về thất nghiệp chu kỳ.",
        ),
        theory: [
          [
            p("Define the mechanisms", "Phân biệt các cơ chế"),
            p(
              "Cyclical unemployment reflects weaker overall demand and fewer hiring opportunities in a downturn. Frictional unemployment arises because matching a worker with a suitable employer takes time. Structural unemployment persists when available jobs do not match workers' skills or locations. These are explanations, not categories directly reported by the labor-force survey.",
              "Thất nghiệp chu kỳ xuất hiện khi cầu chung suy yếu, doanh nghiệp giảm tuyển dụng. Thất nghiệp ma sát phát sinh vì người và việc phù hợp cần thời gian để tìm thấy nhau. Thất nghiệp cơ cấu kéo dài khi việc đang tuyển không phù hợp với kỹ năng hoặc nơi ở của người tìm việc. Đây là ba cách giải thích nguyên nhân, không phải ba nhóm có sẵn trong số liệu điều tra lao động.",
            ),
          ],
          [
            p(
              "Why unemployment need not reach zero",
              "Vì sao thất nghiệp không nhất thiết về 0?",
            ),
            p(
              "Even when the economy is near potential output, workers change jobs and firms change the work they offer. The natural rate summarizes the unemployment associated with prevailing labor-market conditions in the absence of cyclical weakness or overheating. It cannot be read from one month's report and can change over time.",
              "Ngay cả khi sản lượng gần mức tiềm năng, người lao động vẫn đổi việc và doanh nghiệp vẫn thay đổi vị trí tuyển. Tỷ lệ thất nghiệp tự nhiên là mức gắn với điều kiện thị trường lao động hiện tại khi kinh tế không suy yếu hay quá nóng theo chu kỳ. Không thể đọc trực tiếp tỷ lệ này từ báo cáo một tháng; nó có thể thay đổi theo thời gian.",
            ),
          ],
          [
            p(
              "Different explanations suggest different evidence",
              "Mỗi cách giải thích đòi hỏi bằng chứng khác nhau",
            ),
            p(
              "A broad decline in vacancies and spending fits cyclical weakness. Persistent skill shortages alongside unemployment suggest a mismatch worth examining. Short search durations can reflect normal matching. Several mechanisms may coexist, so compare vacancy, duration and sector data before recommending an intervention.",
              "Số vị trí tuyển giảm trên diện rộng cùng với chi tiêu yếu phù hợp với suy giảm theo chu kỳ. Thiếu người có kỹ năng phù hợp kéo dài dù vẫn có người thất nghiệp là dấu hiệu cần xem xét sự lệch pha. Thời gian tìm việc ngắn có thể chỉ là quá trình tìm người, tìm việc bình thường. Nhiều cơ chế có thể cùng xuất hiện; hãy xem số vị trí tuyển, thời gian thất nghiệp và dữ liệu theo ngành trước khi đề xuất biện pháp.",
            ),
          ],
        ],
      },
      {
        key: "phillips-expectations-and-shocks",
        after: "expectations",
        title: p(
          "The Phillips curve: movements, shifts, and limits",
          "Đường Phillips: di chuyển, dịch chuyển và giới hạn",
        ),
        passage: openStax("macro", "12-3-the-phillips-curve", "OpenStax §12.3"),
        focus: p(
          "Compare the short-run relationship with the shifts discussed later in the passage. Keep inflation on the vertical axis, not the price level.",
          "So sánh quan hệ ngắn hạn với các trường hợp đường dịch chuyển ở phần sau của mục đọc. Trục đứng là tỷ lệ lạm phát, không phải mức giá.",
        ),
        theory: [
          [
            p("A conditional relationship", "Một quan hệ có điều kiện"),
            p(
              "The short-run Phillips curve links inflation to economic slack, holding expected inflation and cost shocks fixed. In an unemployment formulation, less slack means unemployment below its benchmark and tends to raise inflation. An output-gap formulation uses higher output relative to potential to describe the same direction of pressure, but output and unemployment are not identical indicators.",
              "Đường Phillips ngắn hạn liên hệ lạm phát với mức độ nhàn rỗi của nền kinh tế khi giữ nguyên lạm phát kỳ vọng và cú sốc chi phí. Nếu dùng thất nghiệp, nền kinh tế bớt nhàn rỗi khi thất nghiệp thấp hơn mức tham chiếu, làm áp lực lạm phát tăng. Nếu dùng khoảng cách sản lượng, áp lực tương tự xuất hiện khi sản lượng cao hơn so với mức tiềm năng, nhưng hai chỉ tiêu không đồng nhất.",
            ),
          ],
          [
            p("Why the curve shifts", "Vì sao cả đường dịch chuyển?"),
            p(
              "Higher expected inflation can change wage and price decisions before unemployment changes. A rise in input costs can also lift inflation at the same level of slack. Along a given curve, only slack changes; a shift changes predicted inflation even at the same slack.",
              "Nếu dự kiến lạm phát cao hơn, người lao động và doanh nghiệp có thể điều chỉnh lương và giá trước khi thất nghiệp đổi. Chi phí đầu vào tăng cũng có thể đẩy lạm phát lên ở cùng mức nhàn rỗi. Dọc theo một đường, ta chỉ thay đổi mức nhàn rỗi. Khi cả đường dịch, dự đoán lạm phát đổi ngay cả nếu mức nhàn rỗi giữ nguyên.",
            ),
          ],
          [
            p(
              "No permanent policy trade-off",
              "Không có đánh đổi cố định để khai thác mãi",
            ),
            p(
              "If expectations adapt, a demand expansion does not permanently keep unemployment below its benchmark at a fixed inflation rate. Observations of inflation and unemployment rising together do not by themselves prove a particular cause. Check costs, expectations, and measures of slack before attributing the change to demand or supply.",
              "Khi kỳ vọng điều chỉnh, kích cầu không thể giữ thất nghiệp thấp hơn mức tham chiếu mãi mà lạm phát vẫn ở một tỷ lệ cố định. Thấy lạm phát và thất nghiệp cùng tăng chưa đủ để xác định nguyên nhân. Cần xem chi phí, kỳ vọng và mức độ nhàn rỗi trước khi quy biến động cho cầu hay cung.",
            ),
          ],
        ],
      },
    ],
    [
      [
        p(
          "Vacancies remain plentiful, but jobs are in regions job seekers cannot reach. Why might demand stimulus leave some unemployment in place?",
          "Vị trí tuyển còn nhiều nhưng ở những nơi người tìm việc khó đến. Vì sao kích cầu có thể không giải quyết được toàn bộ thất nghiệp?",
        ),
        p(
          "The evidence points to a location mismatch. Increasing total vacancies does not by itself move workers or positions closer together.",
          "Dấu hiệu ở đây là việc và người không gặp nhau do địa điểm. Tăng tổng số vị trí tuyển không tự làm người lao động và nơi làm việc gần nhau hơn.",
        ),
      ],
      [
        p(
          "Can higher input costs shift the short-run Phillips curve even when expected inflation is unchanged?",
          "Nếu lạm phát kỳ vọng không đổi, chi phí đầu vào tăng có còn làm dịch đường Phillips ngắn hạn không?",
        ),
        p(
          "Yes. A cost shock is a different determinant from expectations and can raise inflation at the same slack.",
          "Có. Cú sốc chi phí là yếu tố khác với kỳ vọng và vẫn có thể làm lạm phát tăng ở cùng mức nhàn rỗi.",
        ),
      ],
      [
        p(
          "Fuel prices jumped last month and then stayed at the new level. Other prices did not change. What happens to the basket index and to this month's month-over-month inflation?",
          "Giá nhiên liệu tăng mạnh tháng trước rồi giữ nguyên ở mức mới. Các giá khác không đổi. Tháng này chỉ số giá và lạm phát so với tháng trước thay đổi thế nào?",
        ),
        p(
          "The index stays at its higher level, so this month's month-over-month inflation is zero. A comparison with a pre-jump month can still show positive inflation.",
          "Chỉ số giá giữ ở mức cao hơn, nên lạm phát tháng này so với tháng trước bằng không. So với một tháng trước đợt tăng giá thì lạm phát vẫn có thể dương.",
        ),
      ],
      [
        p(
          "Inflation rises while unemployment stays fixed. Why is that observation not enough to tell whether expectations changed?",
          "Lạm phát tăng trong khi tỷ lệ thất nghiệp giữ nguyên. Vì sao chỉ riêng dữ kiện này chưa cho biết kỳ vọng đã thay đổi hay không?",
        ),
        p(
          "Higher expected inflation and an adverse cost shock can both raise inflation at fixed unemployment. Look for separate evidence on expectations and costs before choosing an explanation.",
          "Kỳ vọng lạm phát cao hơn và cú sốc chi phí bất lợi đều có thể làm lạm phát tăng tại cùng tỷ lệ thất nghiệp. Cần kiểm tra riêng số liệu về kỳ vọng và chi phí trước khi chọn cách giải thích.",
        ),
      ],
    ],
    p(
      "Try OpenStax Ch. 8 review 19, 22–23 and 26–29 for unemployment mechanisms; Ch. 9 review 11–13 and 18–21 for prices and purchasing power; and Ch. 12 review 13–14 for the Phillips curve.",
      "Làm câu ôn tập 19, 22–23 và 26–29 ở chương 8 về nguyên nhân thất nghiệp; câu 11–13 và 18–21 ở chương 9 về giá cả và sức mua; câu 13–14 ở chương 12 về đường Phillips. Các bài gốc bằng tiếng Anh.",
    ),
    [8, 9, 12].map((chapter) =>
      openStax(
        "macro",
        `${chapter}-review-questions`,
        `Ch. ${chapter}: Review questions`,
      ),
    ),
  ),

  extend(
    {
      ...open,
      bookRange: p(
        "OpenStax, *Principles of Macroeconomics 3e*: §20.1–20.2 for comparative advantage, Ch. 10 for trade and capital flows, and Ch. 16 for exchange rates.",
        "OpenStax, *Principles of Macroeconomics 3e*: §20.1–20.2 về lợi thế so sánh, chương 10 về thương mại và dòng vốn, chương 16 về tỷ giá.",
      ),
    },
    [
      {
        key: "exchange-rate-price-and-balance-sheet-channels",
        after: "exchange-rates",
        title: p(
          "Exchange rates, trade prices, and foreign-currency debt",
          "Tỷ giá, giá hàng xuất nhập khẩu và nợ ngoại tệ",
        ),
        passage: openStax(
          "macro",
          "16-3-macroeconomic-effects-of-exchange-rates",
          "OpenStax §16.3",
        ),
        focus: p(
          "Trace how a depreciation affects import prices and debt separately. Note why contracts and currency denomination matter.",
          "Theo dõi riêng tác động của mất giá lên giá nhập khẩu và lên nợ. Chú ý đồng tiền ghi trong hợp đồng có vai trò gì.",
        ),
        theory: [
          [
            p(
              "Nominal and real exchange rates",
              "Tỷ giá danh nghĩa và tỷ giá thực",
            ),
            p(
              "With the quote expressed as VND per unit of foreign currency, a higher quote means the VND depreciates. The real rate compares the price of a foreign basket converted into VND with a domestic basket priced in VND. If domestic prices rise enough relative to foreign prices, a nominal depreciation need not make domestic goods cheaper relative to foreign goods.",
              "Nếu yết tỷ giá bằng số VND đổi một đơn vị ngoại tệ, tỷ giá tăng nghĩa là VND mất giá. Tỷ giá thực so giá giỏ hàng nước ngoài sau khi quy ra VND với giá giỏ hàng trong nước. Nếu giá trong nước tăng đủ mạnh so với giá nước ngoài, VND mất giá danh nghĩa chưa chắc làm hàng trong nước rẻ đi tương đối.",
            ),
          ],
          [
            p(
              "Trade prices and quantities adjust differently",
              "Giá và lượng xuất nhập khẩu điều chỉnh khác nhau",
            ),
            p(
              "A depreciation can raise the domestic-currency price of existing import orders before quantities respond. Buyers may be bound by contracts, need time to substitute, or face few alternatives. Exporters may keep some of the currency gain in their margins rather than changing the price for foreign buyers. A better trade balance is therefore not automatic.",
              "VND mất giá có thể làm các đơn hàng nhập khẩu đã đặt trở nên đắt hơn tính bằng VND trước khi lượng mua thay đổi. Người mua có thể còn ràng buộc hợp đồng, cần thời gian tìm hàng thay thế, hoặc ít lựa chọn. Nhà xuất khẩu cũng có thể giữ một phần lợi ích tỷ giá trong biên lợi nhuận thay vì giảm giá cho người mua nước ngoài. Vì vậy, cán cân thương mại không tự động cải thiện.",
            ),
          ],
          [
            p("The balance-sheet channel", "Tác động qua bảng cân đối"),
            p(
              "A borrower with foreign-currency debt and domestic-currency revenue needs more domestic currency to meet the same foreign payment after depreciation. A borrower with matching foreign receipts or a hedge is less exposed. Analyze cash flows and their currencies separately from the possible trade response.",
              "Bên vay bằng ngoại tệ nhưng thu bằng nội tệ phải bỏ ra nhiều nội tệ hơn để trả cùng một khoản ngoại tệ sau khi nội tệ mất giá. Bên có nguồn thu ngoại tệ tương ứng hoặc đã phòng ngừa tỷ giá sẽ ít chịu tác động hơn. Cần xem dòng tiền theo từng đồng tiền riêng với tác động có thể có lên xuất nhập khẩu.",
            ),
          ],
        ],
      },
      {
        key: "exchange-rate-regime-tradeoffs",
        after: "regimes",
        title: p(
          "Floating rates, pegs, and policy trade-offs",
          "Tỷ giá thả nổi, neo tỷ giá và đánh đổi chính sách",
        ),
        passage: openStax(
          "macro",
          "16-4-exchange-rate-policies",
          "OpenStax §16.4",
        ),
        focus: p(
          "Compare the intervention needed for a peg with the flexibility of a floating rate. Do not treat every managed rate as a hard peg.",
          "So sánh việc phải can thiệp để giữ tỷ giá neo với mức linh hoạt của thả nổi. Không coi mọi tỷ giá có điều hành đều là neo cứng.",
        ),
        theory: [
          [
            p("What each regime commits to", "Mỗi cơ chế cam kết điều gì?"),
            p(
              "Under a float, market demand and supply can change the rate without the central bank committing to a particular price. A managed float can still involve intervention. A peg commits to a parity or band relative to another currency or basket; converting at or near the announced rate requires a credible way to meet demand for conversion.",
              "Khi thả nổi, tỷ giá có thể đổi theo cung cầu thị trường mà ngân hàng trung ương không cam kết một mức cụ thể. Thả nổi có quản lý vẫn có thể đi kèm can thiệp. Neo tỷ giá là cam kết một mức hoặc biên độ so với đồng tiền hay rổ tiền khác; muốn duy trì mức đã công bố, cơ quan điều hành phải có cách đáp ứng nhu cầu chuyển đổi đủ đáng tin.",
            ),
          ],
          [
            p(
              "Stability in the rate can come at a cost",
              "Tỷ giá ổn định có thể đi kèm chi phí",
            ),
            p(
              "A credible peg can reduce short-run exchange-rate uncertainty. If demand for foreign currency rises at the peg, defending it may require selling foreign reserves, raising interest rates or other measures. With open capital markets, maintaining an exchange-rate commitment can limit how independently domestic interest rates are set.",
              "Neo tỷ giá đáng tin có thể giảm bất định về tỷ giá trong ngắn hạn. Nếu nhu cầu mua ngoại tệ tăng ở mức neo, giữ mức đó có thể buộc phải bán dự trữ ngoại hối, tăng lãi suất hoặc dùng biện pháp khác. Khi vốn lưu chuyển tự do, cam kết tỷ giá có thể làm giảm khả năng tự quyết lãi suất trong nước.",
            ),
          ],
          [
            p(
              "Choose evidence for the trade-off",
              "Cần dữ liệu gì để đánh giá sự đánh đổi?",
            ),
            p(
              "Compare foreign-currency reserves and liabilities, the size and persistence of capital flows, and the importance of domestic stabilization. A float gives more room for the exchange rate to absorb shocks but exposes unhedged borrowers to currency swings. Neither regime removes the underlying risk.",
              "Hãy đối chiếu dự trữ và nghĩa vụ bằng ngoại tệ, quy mô và độ bền của dòng vốn, cùng nhu cầu ổn định kinh tế trong nước. Thả nổi cho phép tỷ giá điều chỉnh nhiều hơn khi có cú sốc, nhưng bên vay không phòng ngừa có thể chịu biến động mạnh. Không cơ chế nào xóa hết rủi ro gốc.",
            ),
          ],
        ],
      },
    ],
    [
      [
        p(
          "The domestic currency depreciates, but new import orders cannot change for three months. Why might the trade balance deteriorate at first?",
          "Nội tệ mất giá, nhưng lượng hàng nhập theo hợp đồng chưa thể đổi trong ba tháng. Vì sao cán cân thương mại có thể xấu đi lúc đầu?",
        ),
        p(
          "The domestic cost of a set quantity of imports may rise before import or export volumes adjust. Any eventual improvement depends on prices, quantities and how contracts are written.",
          "Chi phí bằng nội tệ của cùng lượng hàng nhập có thể tăng trước khi lượng nhập hay xuất đổi. Sau đó cán cân có cải thiện hay không còn tùy giá, lượng và điều khoản hợp đồng.",
        ),
      ],
      [
        p(
          "Two firms owe the same amount in dollars. One earns dollars and the other earns only VND. Why can depreciation affect them differently?",
          "Hai doanh nghiệp nợ cùng số USD. Một bên thu bằng USD, một bên chỉ thu VND. Vì sao VND mất giá có thể ảnh hưởng khác nhau?",
        ),
        p(
          "The VND earner must obtain dollars with more VND. The USD earner can use matching receipts, provided their amounts and timing cover the payments.",
          "Bên thu VND phải dùng nhiều VND hơn để mua USD. Bên thu USD có thể dùng ngay nguồn thu đó nếu số tiền và thời điểm nhận phù hợp với lịch trả nợ.",
        ),
      ],
      [
        p(
          "Under a peg, demand for foreign currency increases at the announced rate. What must change if the rate itself cannot move?",
          "Khi tỷ giá neo, nhu cầu mua ngoại tệ tăng tại mức công bố. Nếu giữ nguyên tỷ giá thì điều gì phải thay đổi?",
        ),
        p(
          "Foreign-currency supply must rise or demand must fall at that rate. The central bank may sell reserves or take steps that change demand; its ability to sustain that response is limited.",
          "Ở mức tỷ giá đó, nguồn cung ngoại tệ phải tăng hoặc nhu cầu phải giảm. Ngân hàng trung ương có thể bán dự trữ hoặc dùng biện pháp tác động đến nhu cầu, nhưng khả năng duy trì không phải vô hạn.",
        ),
      ],
      [
        p(
          "A current-account deficit is financed entirely by new liabilities to nonresidents, with no other transactions. What signs do the official financial balance and the classroom net inflow have?",
          "Thâm hụt vãng lai được tài trợ hoàn toàn bằng nghĩa vụ mới với người không cư trú, không có giao dịch nào khác. Số dư tài chính theo quy ước chính thức và vốn vào ròng theo quy ước lớp học mang dấu gì?",
        ),
        p(
          "The official financial balance is negative: net acquisition of assets minus net incurrence of liabilities. Net inflow is positive. No reserve loss is required in this example.",
          "Số dư tài chính chính thức âm vì lấy tài sản tài chính mua ròng trừ nghĩa vụ phát sinh ròng. Vốn vào ròng mang dấu dương. Ví dụ này không đòi hỏi dự trữ giảm.",
        ),
      ],
      [
        p(
          "The central bank sells foreign reserves, then buys domestic securities to replace the withdrawn liquidity. Which effect was offset, and which was not?",
          "Ngân hàng trung ương bán dự trữ ngoại hối, rồi mua chứng khoán trong nước để bơm lại thanh khoản đã rút. Tác động nào được bù, tác động nào không?",
        ),
        p(
          "Buying domestic securities offsets the domestic-liquidity withdrawal. It does not replenish the foreign reserve assets already sold.",
          "Mua chứng khoán trong nước bù phần thanh khoản nội tệ đã rút. Nghiệp vụ đó không khôi phục số tài sản dự trữ ngoại hối đã bán.",
        ),
      ],
    ],
    p(
      "Try OpenStax Ch. 20 review 8–9 and 11–12 for opportunity costs, Ch. 10 review 22–23 and 26–29 for the external balance and saving, and Ch. 16 review 13–14 and 19–22 for currency exposure and regimes. Write out the quote units before interpreting a change.",
      "Làm câu ôn tập 8–9 và 11–12 ở chương 20 về chi phí cơ hội; câu 22–23 và 26–29 ở chương 10 về cán cân đối ngoại và tiết kiệm; câu 13–14 và 19–22 ở chương 16 về rủi ro và cơ chế tỷ giá. Viết rõ đơn vị yết tỷ giá trước khi giải thích biến động. Các bài gốc bằng tiếng Anh.",
    ),
    [20, 10, 16].map((chapter) =>
      openStax(
        "macro",
        `${chapter}-review-questions`,
        `Ch. ${chapter}: Review questions`,
      ),
    ),
  ),
] as const;
