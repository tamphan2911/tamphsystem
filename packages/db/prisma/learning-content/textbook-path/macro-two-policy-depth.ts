import { chapter } from "./macro-two-foundations";
import { macroTwoPolicy } from "./macro-two-policy";
import {
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
} from "./model";

const inflation = macroTwoPolicy[0]!;
const fiscal = macroTwoPolicy[1]!;
const expectationsKey = "anchoring-and-disinflation";
const debtKey = "primary-balance-and-debt-stock";

export const macroTwoPolicyOptionalKeys = [expectationsKey, debtKey].map(
  (key) => `textbook-${key}-v1`,
);

const anchoring: Concept = {
  key: expectationsKey,
  after: "expectations-after-shock",
  title: p(
    "Anchored expectations and disinflation",
    "Kỳ vọng lạm phát neo vững và quá trình giảm lạm phát",
  ),
  passage: chapter(
    "§5.10",
    "05-macroeconomic-policy-10-inflation-expectations.html",
  ),
  focus: p(
    "Compare the Phillips curves at different expectations in Figure 5.13. Keep the initial and new supply-side equilibria separate.",
    "Xem Hình 5.13 và so sánh các đường Phillips ứng với những mức kỳ vọng khác nhau. Chú ý phân biệt cân bằng phía cung trước và sau cú sốc.",
  ),
  theory: [
    [
      p("What is anchored?", "Kỳ vọng nào được neo giữ?"),
      p(
        "Inflation expectations are anchored when expectations over a sufficiently long horizon stay near the nominal anchor (often an announced target), despite changes in current inflation. This does not require households to expect next quarter's inflation to equal the target. Always specify the forecast horizon: a jump in one-year expectations need not be a loss of confidence about the next five years.",
        "Kỳ vọng lạm phát được coi là neo vững khi dự báo ở kỳ hạn đủ dài vẫn gần mốc danh nghĩa, thường là mục tiêu lạm phát đã công bố, dù lạm phát hiện tại biến động. Điều đó không có nghĩa các hộ gia đình phải dự báo lạm phát quý tới đúng bằng mục tiêu. Cần nói rõ kỳ hạn: dự báo một năm tăng chưa chắc là dấu hiệu mất niềm tin vào khả năng giữ lạm phát ổn định trong các năm tiếp theo.",
      ),
    ],
    [
      p(
        "A cost shock and a second shift",
        "Cú sốc chi phí và lần dịch chuyển thứ hai",
      ),
      p(
        "At a given output gap in the course's Phillips curve, a positive cost term raises inflation directly. It can disappear once input costs stop rising. Expected inflation can nevertheless remain elevated if wage and price decisions anticipate further increases. This shifts the curve again. Bringing output down moves the economy along the curve at given expectations; it does not directly reverse the cost shock or guarantee a return to the target. A lasting change in supply capacity also requires a fresh estimate of potential output.",
        "Với cùng khoảng cách sản lượng, chi phí đầu vào tăng làm lạm phát cao hơn trong phương trình Phillips của khóa học. Tác động trực tiếp có thể mất đi khi giá đầu vào ngừng tăng. Tuy nhiên, kỳ vọng lạm phát vẫn có thể cao nếu người lao động và doanh nghiệp còn dự tính giá sẽ tiếp tục lên khi thỏa thuận lương và định giá. Khi đó đường Phillips dịch thêm một lần nữa. Nếu kỳ vọng giữ nguyên, làm sản lượng giảm chỉ khiến nền kinh tế di chuyển dọc đường Phillips; biện pháp này không trực tiếp đảo ngược cú sốc chi phí hay bảo đảm lạm phát quay về mục tiêu. Nếu năng lực cung ứng bị ảnh hưởng lâu dài, cần ước tính lại sản lượng tiềm năng.",
      ),
    ],
    [
      p("Comparing adjustment paths", "So sánh các đường điều chỉnh"),
      p(
        "The workshop is a reduced-form model, not an interest-rate rule. After demand and cost shocks expire, its inflation deviation next quarter is the current deviation multiplied by ρ − 0.5γ. Here ρ is the persistence of expected inflation, and γ is the gap response to last quarter's inflation deviation; 0.5 is the Phillips slope. With ρ = 0.8 and γ = 0.8, a one-point deviation becomes 0.40 points; with γ unchanged and ρ = 0.5, it becomes 0.10. The comparison isolates ρ. The supplied cost-slow and cost-anchored scenarios change both parameters, so their difference does not isolate ρ. A fall in inflation from 3% to 2% is still rising prices, not deflation.",
        "Bài thực hành mô tả phản ứng của nền kinh tế bằng một mô hình dạng rút gọn, không phải quy tắc đặt lãi suất. Khi cú sốc cầu và chi phí đã qua, lấy độ lệch lạm phát quý này so với mục tiêu nhân với ρ − 0,5γ để được độ lệch quý tới. ρ đo mức độ kỳ vọng lạm phát chịu ảnh hưởng của lạm phát quý trước; γ đo mức phản ứng của khoảng cách sản lượng trước độ lệch lạm phát quý trước; 0,5 là độ dốc đường Phillips. Nếu ρ = 0,8 và γ = 0,8, độ lệch 1 điểm phần trăm giảm còn 0,40 điểm. Giữ γ và hạ ρ còn 0,5 thì độ lệch còn 0,10 điểm. Cách so sánh này tách riêng ảnh hưởng của ρ. Hai kịch bản cost-slow và cost-anchored trong tệp lại thay đổi cả hai hệ số, nên không thể quy toàn bộ chênh lệch cho ρ. Lạm phát giảm từ 3% xuống 2% vẫn là giá tăng, không phải giảm phát.",
      ),
    ],
  ],
};

const debt: Concept = {
  key: debtKey,
  after: "timing-and-multiplier",
  title: p(
    "From the primary balance to the debt stock",
    "Từ cán cân sơ cấp đến dư nợ công",
  ),
  passage: [
    "IMF, Public Debt and Fiscal Adjustment Paths, §III.A–D",
    "https://www.imf.org/-/media/files/publications/tnm/2021/english/tnmea2021005.pdf#page=9",
  ],
  passageHeading: p(
    "Read the debt-accounting guide",
    "Đọc hướng dẫn hạch toán nợ công",
  ),
  focus: p(
    "Read sections III.A–D for the accounting framework. The lesson below first takes the simpler case of debt denominated in domestic currency.",
    "Đọc phần III.A–D để nắm khung hạch toán. Bài này bắt đầu từ trường hợp đơn giản hơn: nợ tính bằng nội tệ.",
  ),
  theory: [
    [
      p(
        "Start with amounts, not ratios",
        "Bắt đầu từ số tiền, chưa chia cho GDP",
      ),
      p(
        "Debt is a stock measured at a date; interest and the primary balance are flows over the year. The primary balance excludes net interest payments in the simplified budget here. With a positive primary surplus P and a positive stock-flow adjustment A that adds to debt, the year-end stock equals opening debt plus interest, minus P, plus A. A positive primary balance can coexist with an overall deficit if interest exceeds the surplus. A valuation change can increase the debt stock without an offsetting item in the primary budget.",
        "Dư nợ là số dư tại một thời điểm; tiền lãi và cán cân sơ cấp được tính cho cả năm. Trong ngân sách giản lược ở đây, cán cân sơ cấp chưa tính chi trả lãi ròng. Gọi P là thặng dư sơ cấp và A là khoản điều chỉnh làm tăng dư nợ. Dư nợ cuối năm bằng dư nợ đầu năm cộng tiền lãi, trừ P, rồi cộng A. Ngân sách vẫn có thể thâm hụt dù cán cân sơ cấp thặng dư, nếu chi trả lãi vượt thặng dư. Thay đổi định giá cũng có thể làm dư nợ tăng mà không làm thay đổi cán cân sơ cấp.",
      ),
    ],
    [
      p(
        "Why the growth term has a denominator",
        "Vì sao số hạng tăng trưởng có mẫu số?",
      ),
      p(
        "Divide every closing-stock component by current nominal GDP. Because opening nominal debt was expressed relative to last year's GDP, its interest-inclusive contribution is [(1 + i)/(1 + g)]bₜ₋₁. Here i is the effective nominal interest rate on opening debt; g is nominal GDP growth. Subtracting opening b gives Δb = [(i − g)/(1 + g)]bₜ₋₁ − p + a. The p and a ratios must use current GDP. For example, opening GDP 100 and debt 60, with i = 5% and g = 5%, produce GDP 105 and debt 63 before any primary balance or adjustment. Nominal debt rises but the ratio remains 60%.",
        "Chia từng thành phần của dư nợ cuối năm cho GDP danh nghĩa năm nay. Do tỷ lệ nợ đầu năm bₜ₋₁ dùng GDP năm trước, phần nợ đầu năm tính cả lãi phải nhân với (1 + i)/(1 + g). Ở đây i là lãi suất danh nghĩa bình quân thực trả trên dư nợ đầu năm, còn g là tốc độ tăng GDP danh nghĩa. Trừ tỷ lệ nợ đầu năm, ta có Δb = [(i − g)/(1 + g)]bₜ₋₁ − p + a. Cả p và a đều phải chia cho GDP năm nay. Chẳng hạn, GDP ban đầu là 100 và nợ là 60. Nếu i và g cùng bằng 5%, GDP lên 105 và nợ lên 63 trước khi tính cán cân sơ cấp hay điều chỉnh khác. Nợ danh nghĩa tăng nhưng tỷ lệ vẫn là 60%.",
      ),
    ],
    [
      p(
        "One year's stabilization is not sustainability",
        "Ổn định tỷ lệ nợ một năm chưa nói lên tính bền vững",
      ),
      p(
        "Setting Δb to zero gives the primary balance consistent with a constant ratio for those assumptions and that year. A change in market borrowing rates first affects newly issued or repriced debt, not necessarily the effective rate on all outstanding debt. Debt risk also depends on refinancing dates and currency: domestic depreciation can raise the home-currency value of foreign-currency debt even without new foreign borrowing. Examine the maturity and currency composition and test plausible adverse paths before interpreting a projected ratio as sustainable.",
        "Cho Δb bằng 0 để tìm mức cán cân sơ cấp giữ tỷ lệ nợ không đổi trong năm đó, với các giả định đang dùng. Lãi suất vay trên thị trường thay đổi trước hết tác động đến khoản vay mới hoặc khoản nợ được điều chỉnh lãi suất, không nhất thiết tác động ngay lên lãi suất bình quân của cả dư nợ. Rủi ro nợ còn phụ thuộc vào thời điểm phải vay để trả khoản đáo hạn và đồng tiền vay: nội tệ mất giá có thể làm giá trị nợ ngoại tệ tính bằng nội tệ tăng dù không vay ngoại tệ thêm. Trước khi đánh giá nợ có bền vững không, hãy xem cơ cấu kỳ hạn, đồng tiền vay và thử các kịch bản bất lợi hợp lý.",
      ),
    ],
  ],
};

const inflationChecks: ReviewItem[] = [
  [
    p(
      "One-year inflation expectations rise, but five-year expectations stay near target. What can we conclude?",
      "Kỳ vọng lạm phát một năm tăng, còn kỳ vọng năm năm vẫn gần mục tiêu. Có thể kết luận gì?",
    ),
    p(
      "Near-term forecasts rose. This is not enough to say the longer-run anchor was lost; monitor comparable measures at the same horizons over time.",
      "Dự báo ngắn hạn đã tăng. Chưa đủ căn cứ nói kỳ vọng dài hạn mất neo; cần theo dõi các chỉ số có thể so sánh ở cùng kỳ hạn qua thời gian.",
    ),
  ],
  [
    p(
      "The cost term returns to zero, but inflation exceeds target at a zero gap. What can account for that in the model?",
      "Tác động trực tiếp của chi phí đã hết, sản lượng bằng mức tiềm năng, nhưng lạm phát vẫn trên mục tiêu. Mô hình giải thích thế nào?",
    ),
    p(
      "With both the cost term and gap equal to zero, the model leaves expected inflation as the explanation. This does not prove that real-world expectations rose unless the gap and other cost pressures have been measured adequately.",
      "Khi cả số hạng chi phí lẫn khoảng cách sản lượng bằng 0, lời giải thích trong mô hình là lạm phát kỳ vọng cao hơn mục tiêu. Với dữ liệu thực tế, chưa thể kết luận như vậy nếu chưa đo đáng tin cậy khoảng cách sản lượng và các sức ép chi phí khác.",
    ),
  ],
  [
    p(
      "Two scenarios change both the expectations parameter and the gap response. How would you isolate expectations?",
      "Hai kịch bản thay đổi cả hệ số kỳ vọng lẫn hệ số phản ứng của khoảng cách sản lượng. Làm sao tách riêng tác động của kỳ vọng?",
    ),
    p(
      "Run two paths with the same shocks, initial inflation, Phillips slope and gap response. Change only expectations persistence and compare the resulting inflation paths. This identifies the mechanism in the model, not its causal size in actual data.",
      "Chạy hai kịch bản có cùng cú sốc, lạm phát ban đầu, độ dốc đường Phillips và hệ số phản ứng của khoảng cách sản lượng. Chỉ thay đổi mức độ dai dẳng của kỳ vọng rồi đối chiếu đường lạm phát. Cách làm này tách được cơ chế trong mô hình, không đo được tác động nhân quả ngoài thực tế.",
    ),
  ],
];

const fiscalChecks: ReviewItem[] = [
  [
    p(
      "Parliament approves a spending package during a downturn. Contractors are paid after capacity has recovered. Which date establishes the spending effect?",
      "Quốc hội phê duyệt gói chi tiêu khi kinh tế suy giảm, nhưng nhà thầu chỉ được thanh toán sau khi công suất phục hồi. Mốc nào cho biết khi nào chi tiêu tác động đến sản lượng?",
    ),
    p(
      "Neither date suffices. Check when work and purchases actually occurred, and separately whether the announcement changed earlier decisions. The capacity available when demand arrives affects the output response.",
      "Chỉ biết hai mốc này vẫn chưa đủ. Cần xem công việc và việc mua sắm thực sự diễn ra khi nào, đồng thời xem thông báo có làm các bên thay đổi quyết định sớm hơn không. Khả năng mở rộng sản xuất vào lúc cầu tăng ảnh hưởng đến mức tăng sản lượng.",
    ),
  ],
  [
    p(
      "A government has a primary surplus and an overall deficit. Is that a contradiction?",
      "Ngân sách có thặng dư sơ cấp nhưng vẫn thâm hụt tổng thể. Hai kết quả có mâu thuẫn không?",
    ),
    p(
      "No. If the primary surplus is smaller than net interest payments, subtracting interest turns it into an overall deficit. Debt can also move for reasons outside that budget balance.",
      "Không. Nếu thặng dư sơ cấp nhỏ hơn chi trả lãi ròng, sau khi trừ lãi, cán cân tổng thể chuyển sang thâm hụt. Dư nợ còn có thể thay đổi vì những khoản không nằm trong cán cân ngân sách.",
    ),
  ],
  [
    p(
      "If the debt ratio is unchanged this year, why still check the debt's currency and maturity?",
      "Tỷ lệ nợ không đổi trong năm nay. Vì sao vẫn phải xem đồng tiền vay và kỳ hạn nợ?",
    ),
    p(
      "The ratio is a snapshot. A falling currency can revalue foreign-currency debt, and clustered maturities can require large refinancing at new rates. Neither exposure is identified by an unchanged ratio.",
      "Tỷ lệ nợ chỉ cho biết tình hình ở một thời điểm. Nội tệ mất giá có thể làm giá trị nợ ngoại tệ tăng; nhiều khoản cùng đáo hạn có thể buộc chính phủ vay lại một lượng lớn theo lãi suất mới. Tỷ lệ không đổi không cho biết mức độ của hai rủi ro này.",
    ),
  ],
];

export const macroTwoPolicyDepth: TextbookSection[] = [
  {
    ...inflation,
    bookRange: p(
      "CORE Econ §§4.4–4.6, §5.5 and §5.10.",
      "CORE Econ, mục 4.4–4.6, 5.5 và 5.10.",
    ),
    map: p(
      "Distinguish conflicting real claims, the output gap and the cost term. Then compare Phillips curves at fixed versus changed expectations. The optional reading explains what a controlled comparison of two inflation paths can and cannot show.",
      "Trước hết, phân biệt xung đột về phân chia thu nhập thực, khoảng cách sản lượng và tác động của chi phí. Sau đó, so sánh đường Phillips khi kỳ vọng giữ nguyên và khi kỳ vọng thay đổi. Bài đọc mở rộng giải thích ta có thể và không thể kết luận gì khi đối chiếu hai đường lạm phát.",
    ),
    concepts: [
      {
        ...inflation.concepts[0]!,
        theory: [
          ...inflation.concepts[0]!.theory,
          [
            p(
              "Three channels, one observed inflation rate",
              "Ba kênh tác động, một tỷ lệ lạm phát quan sát được",
            ),
            p(
              "The course writes inflation as expected inflation plus demand pressure (the positive Phillips slope times the output gap) plus a supply-cost term. A negative gap can exert downward pressure without bringing observed inflation below target. Before using the equation, distinguish a change in actual output from a revision to potential output. The equation organizes explanations; one inflation reading cannot identify all three contributions. Observe survey expectations, labor or capacity indicators and input costs to check competing explanations. When interpreting surveys, compare like horizons: a jump in one-year forecasts alone does not show that long-run expectations moved away from the target.",
              "Khóa học tách lạm phát thành ba phần: lạm phát kỳ vọng, sức ép từ cầu (độ dốc dương của đường Phillips nhân với khoảng cách sản lượng) và tác động của chi phí cung ứng. Sản lượng thấp hơn tiềm năng tạo sức ép giảm lạm phát, nhưng lạm phát quan sát được vẫn có thể cao hơn mục tiêu. Trước khi dùng phương trình, cần phân biệt sản lượng thực tế thay đổi với việc điều chỉnh ước tính sản lượng tiềm năng. Phương trình giúp sắp xếp các cách giải thích, chứ một số liệu lạm phát không đủ tách riêng ba phần. Hãy đối chiếu khảo sát kỳ vọng, chỉ báo lao động hoặc công suất, và giá đầu vào. Khi đọc khảo sát, nên so các dự báo cùng kỳ hạn: chỉ thấy dự báo một năm tăng chưa đủ để kết luận kỳ vọng dài hạn đã rời xa mục tiêu.",
            ),
          ],
        ],
      },
      anchoring,
    ],
    review: [...inflation.review, ...inflationChecks],
    reviewLinks: [
      ...inflation.reviewLinks,
      chapter(
        "Figure 5.7: Trace the supply-shock paths",
        "05-macroeconomic-policy-05-negative-supply-shock.html#figure-5-7",
      ),
    ],
  },
  {
    ...fiscal,
    map: p(
      "Start with fiscal instruments, automatic responses and the assumptions behind a multiplier. Distinguish the date spending enters demand from the date a measure is announced. Then use the debt identity; the optional IMF-based reading derives it from the opening and closing accounts.",
      "Bắt đầu từ công cụ tài khóa, cơ chế tự ổn định và những giả định để phân tích số nhân. Phân biệt lúc chi tiêu thực sự làm tăng cầu với lúc biện pháp được công bố. Sau đó dùng đẳng thức nợ công; bài đọc mở rộng dựa trên hướng dẫn của IMF sẽ giải thích cách suy ra đẳng thức từ dư nợ đầu và cuối kỳ.",
    ),
    concepts: [
      {
        ...fiscal.concepts[0]!,
        theory: [
          ...fiscal.concepts[0]!.theory,
          [
            p("Which delay are we measuring?", "Đang xét độ trễ ở khâu nào?"),
            p(
              "Recognition takes time because early economic statistics are incomplete and revised. Approval and implementation take time because instruments need legal authority, delivery or procurement. Transmission takes time because recipients may change purchases after the policy is implemented; credible announcements can also change decisions beforehand. A multiplier compares output to a counterfactual without the fiscal change at a stated horizon. An announcement, cash payment or before-and-after GDP change alone is not that counterfactual.",
              "Nhận diện suy giảm mất thời gian vì số liệu ban đầu chưa đầy đủ và có thể được điều chỉnh. Phê duyệt và triển khai cũng cần thời gian để hoàn tất thủ tục, chi trả hoặc mua sắm. Tác động đến sản lượng có thể đến muộn hơn vì người nhận chưa thay đổi chi tiêu ngay; ngược lại, thông báo đáng tin cậy đôi khi làm họ đổi quyết định từ trước. Để tính số nhân, tại một kỳ hạn xác định phải so sánh sản lượng với mức ước tính nếu chính sách không thay đổi. Chỉ biết ngày công bố, ngày chi tiền hay GDP trước và sau chưa tạo được mốc so sánh đó.",
            ),
          ],
          [
            p(
              "Budget balance and exposure to debt",
              "Cán cân ngân sách và rủi ro từ cơ cấu nợ",
            ),
            p(
              "The primary balance excludes net interest in the course's simplified accounting. An overall deficit is possible even with a primary surplus if interest payments exceed it. Changes outside the budget can also affect outstanding debt. For example, if the home currency falls, the home-currency value of unchanged foreign-currency principal rises. Market rates, by contrast, do not immediately reset the interest on existing fixed-rate debt. Check what debt matures or reprices before using new borrowing rates for the entire stock.",
              "Trong cách hạch toán giản lược của khóa học, cán cân sơ cấp chưa tính chi trả lãi ròng. Nếu lãi phải trả lớn hơn thặng dư sơ cấp, ngân sách tổng thể vẫn thâm hụt. Những thay đổi ngoài ngân sách cũng có thể làm dư nợ tăng. Chẳng hạn, nếu nội tệ mất giá, cùng một khoản nợ gốc bằng ngoại tệ sẽ có giá trị quy ra nội tệ cao hơn. Ngược lại, lãi suất thị trường thay đổi không làm lãi của nợ lãi cố định thay đổi ngay. Trước khi áp lãi suất vay mới cho toàn bộ dư nợ, cần xem khoản nào sắp đáo hạn hoặc sắp được điều chỉnh lãi suất.",
            ),
          ],
        ],
      },
      debt,
    ],
    review: [...fiscal.review, ...fiscalChecks],
  },
];
