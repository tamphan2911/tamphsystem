import { chapter } from "./macro-two-foundations";
import { macroTwoOutcomes } from "./macro-two-outcomes";
import { macroTwoPolicy } from "./macro-two-policy";
import {
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
} from "./model";

const banking = macroTwoPolicy[2]!;
const open = macroTwoOutcomes[0]!;

const lending: Concept = {
  key: "what-limits-bank-lending",
  after: "loan-deposit-settlement",
  title: p(
    "What limits bank lending?",
    "Những yếu tố nào giới hạn cho vay ngân hàng?",
  ),
  passage: chapter(
    "§6.8",
    "06-financial-sector-08-money-creation-in-modern-economy.html",
  ),
  focus: p(
    "Find the separate constraints on lending after Figure 6.12b. Then compare who sells the asset when the central bank buys a bond.",
    "Sau Hình 6.12b, tìm các ràng buộc đối với cho vay. Sau đó, xem kết quả thay đổi thế nào tùy bên bán trái phiếu cho ngân hàng trung ương.",
  ),
  theory: [
    [
      p(
        "A bookkeeping entry is not a funding plan",
        "Bút toán cho vay không thay thế kế hoạch nguồn vốn",
      ),
      p(
        "When the bank credits a new loan to a borrower's account, its loan asset and deposit liability increase together. It does not hand out another customer's existing deposit. But the borrower can transfer the new deposit to a different bank, leaving the first bank with a settlement obligation. Buying reserves or borrowing them can meet an outflow at a cost, if sources of funding are available. A transfer reallocates existing reserves across banks; it does not increase total system reserves.",
        "Khi ghi có khoản vay mới vào tài khoản người vay, ngân hàng ghi tăng tài sản cho vay và nợ phải trả tiền gửi cùng lúc. Ngân hàng không lấy tiền gửi có sẵn của khách hàng khác để ghi có. Nhưng người vay có thể chuyển số tiền mới sang ngân hàng khác, khiến ngân hàng cho vay phải quyết toán khoản chuyển. Ngân hàng có thể huy động hoặc vay dự trữ để thanh toán, nếu có nguồn và chấp nhận chi phí. Chuyển dự trữ giữa các ngân hàng chỉ làm đổi nơi nắm giữ, không làm tăng tổng dự trữ của hệ thống.",
      ),
    ],
    [
      p(
        "Constraints are not interchangeable",
        "Các ràng buộc không thay thế nhau",
      ),
      p(
        "Separate three questions. Is there demand from borrowers willing to borrow on terms that cover funding, operating costs and expected credit losses? Can the bank meet payments when they fall due, including obtaining settlement funds? Does it have enough capital relative to risk-weighted assets and meet any other applicable requirements? Extra reserves can help with settlement, but adding a risky loan can raise risk-weighted assets before equity changes. In a simple capital ratio with fixed qualifying capital, this lowers the ratio. The legal requirements and exact capital measure depend on the jurisdiction; reserves are not capital.",
        "Hãy tách ba câu hỏi. Có khách hàng chấp nhận điều kiện vay đủ bù chi phí vốn, chi phí hoạt động và tổn thất tín dụng dự kiến không? Ngân hàng có đáp ứng được các khoản phải trả đúng hạn, kể cả việc huy động tiền để quyết toán, không? Ngân hàng có đủ vốn so với tài sản có trọng số rủi ro và đáp ứng các yêu cầu áp dụng khác không? Dự trữ tăng có thể giúp thanh toán, nhưng một khoản vay có rủi ro có thể làm tài sản có trọng số rủi ro tăng trước khi vốn chủ sở hữu thay đổi. Nếu vốn đủ điều kiện không đổi, tỷ lệ vốn tính theo cách đơn giản sẽ giảm. Quy định và cách tính vốn cụ thể tùy nơi; dự trữ không phải là vốn.",
      ),
    ],
    [
      p(
        "A reserve increase is not a lending forecast",
        "Dự trữ tăng không có nghĩa cho vay sẽ tăng",
      ),
      p(
        "If the central bank buys a bond from a commercial bank at carrying value, the commercial bank swaps a bond for reserves; no new customer deposit is needed. If the seller is outside the banking system and receives payment into a bank account, both reserves and that customer's deposit rise. In neither case does the balance-sheet entry fix how much banks will lend next. These are immediate effects; subsequent portfolio changes are a separate question.",
        "Nếu ngân hàng trung ương mua trái phiếu từ ngân hàng thương mại theo giá trị sổ sách, ngân hàng thương mại đổi trái phiếu lấy dự trữ; không phát sinh tiền gửi mới của khách hàng. Nếu bên bán nằm ngoài hệ thống ngân hàng và nhận tiền vào tài khoản, cả dự trữ lẫn tiền gửi của bên bán đều tăng. Trong cả hai trường hợp, bút toán không cho biết các ngân hàng sẽ cho vay thêm bao nhiêu. Đây là tác động ngay lúc thanh toán; các thay đổi danh mục sau đó cần xét riêng.",
      ),
    ],
  ],
};

const leverage: Concept = {
  key: "leverage-denominators",
  after: "liquidity-capital",
  title: p(
    "Leverage, capital, and the loss buffer",
    "Đòn bẩy, vốn và khả năng chịu lỗ",
  ),
  passage: chapter(
    "§6.10",
    "06-financial-sector-10-businesses-capital-and-leverage.html",
  ),
  focus: p(
    "Compare the definition of leverage and the two return paths before trying Exercise 6.9.",
    "Đối chiếu định nghĩa đòn bẩy và hai trường hợp sinh lời trước khi thử Bài tập 6.9.",
  ),
  theory: [
    [
      p("State the denominator", "Nêu rõ mẫu số"),
      p(
        "CORE Econ uses debt divided by assets as its main leverage measure. The banking exercise uses assets divided by equity, a multiple. In the simplified accounts here, treat all liabilities L as debt and write assets A = L + equity. With positive equity, A/equity = 1/(1 − L/A). So liabilities of 90 on assets of 100 mean 90% on the book's measure, or 10 times on the exercise's measure. Neither is a risk-weighted regulatory ratio, and the multiple stops being useful as a positive buffer measure when equity reaches zero or turns negative.",
        "CORE Econ chủ yếu đo đòn bẩy bằng nợ chia tổng tài sản. Bài tập ngân hàng dùng tổng tài sản chia vốn chủ sở hữu, kết quả tính bằng số lần. Trong bảng cân đối giản lược, coi toàn bộ nợ phải trả L là nợ và viết tài sản A = L + vốn chủ sở hữu. Khi vốn chủ sở hữu dương, A/vốn chủ sở hữu = 1/(1 − L/A). Vì vậy nợ phải trả 90 trên tài sản 100 tương ứng 90% theo cách tính của sách, hoặc 10 lần theo cách tính của bài tập. Cả hai đều không phải tỷ lệ vốn theo tài sản có trọng số rủi ro. Khi vốn chủ bằng 0 hoặc âm, không dùng số lần này để đo phần vốn còn lại có thể chịu lỗ.",
      ),
    ],
    [
      p(
        "Why leverage magnifies gains and losses",
        "Vì sao đòn bẩy làm lãi và lỗ lớn hơn?",
      ),
      p(
        "Borrowing lets an institution hold more assets per unit of its own equity. It can raise the return on equity when the asset return exceeds the funding cost, but interest is still owed when the asset return disappoints. In a balance sheet with assets of 100 and liabilities of 90, write down assets by 5 with liabilities unchanged. Equity falls from 10 to 5 and leverage on the exercise's measure rises from 10 to 19 times. No new borrowing is needed for the leverage ratio to rise.",
        "Đi vay cho phép tổ chức nắm giữ nhiều tài sản hơn trên mỗi đồng vốn chủ. Khi tài sản sinh lời cao hơn chi phí vay, tỷ suất sinh lời trên vốn chủ có thể tăng. Nhưng nếu tài sản sinh lời thấp hơn dự kiến, tiền lãi vay vẫn phải trả. Với tài sản 100 và nợ phải trả 90, nếu ghi giảm tài sản 5 mà nợ không đổi, vốn chủ giảm từ 10 còn 5. Đòn bẩy theo cách tính của bài tập tăng từ 10 lên 19 lần. Không cần vay thêm thì đòn bẩy vẫn có thể tăng.",
      ),
    ],
    [
      p("What the ratios do not measure", "Những tỷ lệ này không đo được gì?"),
      p(
        "The plain balance-sheet leverage measures do not tell us how risky the assets are or how soon debts must be paid. Two banks with the same assets and equity may have different exposure to losses and different ability to settle payments. Distinguish raising equity, which expands the cushion against losses, from borrowing cash or reserves, which can solve a payment problem without adding equity.",
        "Các chỉ số đòn bẩy tính trực tiếp từ bảng cân đối không cho biết tài sản rủi ro đến đâu hay các khoản nợ sắp phải trả vào lúc nào. Hai ngân hàng có cùng tổng tài sản và vốn chủ vẫn có thể chịu mức rủi ro khác nhau và có khả năng thanh toán khác nhau. Huy động thêm vốn chủ làm tăng phần vốn chịu lỗ; đi vay tiền hoặc dự trữ có thể giúp trả đúng hạn nhưng không làm tăng vốn chủ.",
      ),
    ],
  ],
};

const transmission: Concept = {
  key: "exchange-rate-transmission",
  after: "exchange-rate-quote",
  title: p(
    "How exchange rates transmit monetary policy",
    "Chính sách tiền tệ truyền qua tỷ giá như thế nào?",
  ),
  passage: chapter(
    "§7.2",
    "07-macroeconomic-policy-global-economy-02-exchange-rate-regimes-monetary-policy-inflation.html",
  ),
  focus: p(
    "In the flexible-rate model, trace imported prices and net exports separately. Note the assumptions needed for the latter channel.",
    "Trong mô hình tỷ giá linh hoạt, theo dõi riêng giá nhập khẩu và xuất khẩu ròng. Chú ý các giả định để kênh xuất khẩu ròng hoạt động.",
  ),
  theory: [
    [
      p("From interest rates to the currency", "Từ lãi suất đến tỷ giá"),
      p(
        "The course quotes E as units of home currency per unit of foreign currency; a higher E is a weaker home currency. Under a float, if the central bank raises the domestic policy rate, domestic assets may become more attractive. Holding foreign rates, the expected future spot rate and the risk premium fixed in the benchmark, the home currency appreciates immediately: E falls. When expectations or risk change at the same time, the direction is not assured. Under a credible peg the spot is already committed, so the same adjustment cannot occur while the peg holds.",
        "Khóa học yết E theo số đơn vị nội tệ đổi một đơn vị ngoại tệ; E tăng nghĩa là nội tệ yếu đi. Khi thả nổi tỷ giá, tăng lãi suất điều hành trong nước có thể làm tài sản nội tệ hấp dẫn hơn. Trong mô hình đối chiếu, nếu lãi suất nước ngoài, tỷ giá giao ngay kỳ vọng trong tương lai và phần bù rủi ro không đổi, nội tệ lên giá ngay: E giảm. Nếu kỳ vọng hoặc rủi ro cũng thay đổi, không thể khẳng định trước chiều biến động. Với mức neo đáng tin, tỷ giá giao ngay phải giữ theo cam kết nên không thể điều chỉnh theo cách đó chừng nào mức neo còn hiệu lực.",
      ),
    ],
    [
      p(
        "Import prices and spending follow different channels",
        "Giá nhập khẩu và chi tiêu đi qua hai kênh khác nhau",
      ),
      p(
        "A stronger home currency lowers the home-currency cost of a fixed foreign-currency invoice. How much and how quickly consumers see lower prices depends on invoice currencies, contracts, margins, and the share of imported goods or inputs. The spending channel is different: with prices initially sticky, appreciation can make home goods relatively more expensive, reducing net exports as quantities adjust. The size, timing and short-run sign of the trade-balance response are not implied by the spot move alone.",
        "Nội tệ mạnh lên làm giảm số tiền nội tệ phải trả cho hóa đơn có giá trị cố định bằng ngoại tệ. Giá đến tay người tiêu dùng giảm bao nhiêu và nhanh đến đâu còn tùy đồng tiền ghi hóa đơn, hợp đồng, biên lợi nhuận, và tỷ trọng hàng hoặc đầu vào nhập khẩu. Kênh chi tiêu thì khác: nếu giá chưa kịp điều chỉnh, nội tệ lên giá có thể làm hàng trong nước đắt hơn tương đối; khi lượng mua bán thay đổi, xuất khẩu ròng có thể giảm. Chỉ nhìn tỷ giá giao ngay không đủ để biết cán cân thương mại đổi bao nhiêu, khi nào đổi, hay đổi theo chiều nào trong ngắn hạn.",
      ),
    ],
    [
      p(
        "Read nominal and real changes separately",
        "Đọc riêng biến động danh nghĩa và biến động thực",
      ),
      p(
        "The nominal quote matters for converting a stated payment. Relative competitiveness depends on the real exchange rate Q = EP*/P, with P the home price index and P* the foreign price index. If domestic prices also fall, they can offset some or all of the real appreciation. When explaining observed inflation, separate an imported-price effect from demand effects at home. The exchange rate is one transmission channel, not a sufficient explanation for every price change.",
        "Tỷ giá danh nghĩa dùng để quy đổi một khoản thanh toán cụ thể. Sức cạnh tranh về giá phụ thuộc vào tỷ giá thực Q = EP*/P, với P là chỉ số giá trong nước và P* là chỉ số giá nước ngoài. Nếu giá trong nước cũng giảm, mức lên giá thực có thể nhỏ hơn, thậm chí không còn. Khi giải thích lạm phát quan sát được, hãy tách tác động của giá nhập khẩu khỏi tác động của sức cầu trong nước. Tỷ giá là một kênh truyền dẫn, không tự giải thích được mọi thay đổi về giá.",
      ),
    ],
  ],
};

const bankingChecks: ReviewItem[] = [
  [
    p(
      "A bank's new customer deposit is transferred to a different bank. Which balances change across the system on settlement?",
      "Khách hàng chuyển tiền gửi vừa tạo sang ngân hàng khác. Khi quyết toán, tổng số dư toàn hệ thống thay đổi thế nào?",
    ),
    p(
      "The originating bank loses reserves and a deposit liability; the receiving bank gains both. Across the two banks the transfer does not change total reserves or erase the deposit created at origination.",
      "Ngân hàng chuyển giảm dự trữ và nợ tiền gửi; ngân hàng nhận tăng cả hai. Tính chung, khoản chuyển không làm đổi tổng dự trữ hay xóa khoản tiền gửi đã được tạo khi giải ngân.",
    ),
  ],
  [
    p(
      "Why can a bank with plenty of reserves still decline to expand lending?",
      "Vì sao ngân hàng có nhiều dự trữ vẫn có thể không muốn hoặc không thể cho vay thêm?",
    ),
    p(
      "Reserves help settle payments, but borrowers must accept terms that cover funding and credit costs, and the bank must meet capital and other requirements. A risky loan can raise risk-weighted assets even if reserves do not change at origination.",
      "Dự trữ giúp thanh toán. Tuy vậy, khách hàng phải chấp nhận điều kiện vay đủ bù chi phí vốn và rủi ro tín dụng, còn ngân hàng phải đáp ứng yêu cầu về vốn và các quy định khác. Khoản vay rủi ro có thể làm tài sản có trọng số rủi ro tăng dù dự trữ chưa đổi lúc giải ngân.",
    ),
  ],
  [
    p(
      "A bank reports liabilities of 80 and assets of 100. Why can it report leverage as either 80% or 5 times? What is absent from both measures?",
      "Ngân hàng có nợ phải trả 80 và tài sản 100. Vì sao đòn bẩy có thể là 80% hoặc 5 lần? Cả hai cách đều chưa cho biết điều gì?",
    ),
    p(
      "The book divides liabilities by assets. The exercise divides assets by equity, which is 20. Neither plain balance-sheet ratio gives the timing of payments or the riskiness of the assets.",
      "Theo cách của sách, lấy nợ phải trả chia tài sản. Bài tập lấy tài sản chia vốn chủ, ở đây là 20. Cả hai tỷ lệ đều không cho biết thời điểm phải thanh toán hay tài sản rủi ro đến đâu.",
    ),
  ],
];

const openChecks: ReviewItem[] = [
  [
    p(
      "A stronger home currency makes the same foreign invoice cheaper. Why is the percentage change in the CPI not known yet?",
      "Nội tệ lên giá làm cùng một hóa đơn ngoại tệ rẻ hơn. Vì sao chưa biết chỉ số giá tiêu dùng sẽ thay đổi bao nhiêu phần trăm?",
    ),
    p(
      "The invoice is one price in home currency. The CPI depends on what consumers buy, price adjustments, and margins; the overall demand response can also differ from the invoice effect.",
      "Hóa đơn chỉ là một mức giá quy ra nội tệ. Chỉ số giá tiêu dùng còn phụ thuộc vào giỏ hàng, việc điều chỉnh giá bán và biên lợi nhuận. Phản ứng của cầu toàn nền kinh tế cũng không nhất thiết giống tác động lên hóa đơn.",
    ),
  ],
  [
    p(
      "The peg has not changed, but investors now see a chance of a later devaluation. Why might domestic yields rise relative to foreign yields?",
      "Mức neo chưa đổi, nhưng nhà đầu tư nay cho rằng có khả năng nội tệ bị phá giá sau này. Vì sao lợi suất trong nước có thể tăng so với nước ngoài?",
    ),
    p(
      "Today's fixed spot is not a guarantee about the future. Expected depreciation lowers the foreign-currency value of future home-currency receipts; a higher home yield may be needed even before any separate risk premium. The gap alone does not identify the probability of devaluation.",
      "Tỷ giá cố định hôm nay không bảo đảm tỷ giá tương lai. Nếu dự tính nội tệ mất giá, giá trị khoản thu nội tệ khi quy ra ngoại tệ sẽ thấp hơn. Khi đó, dù chưa tính phần bù rủi ro riêng, có thể cần lợi suất nội tệ cao hơn. Chỉ từ chênh lệch lợi suất không suy ra được xác suất phá giá.",
    ),
  ],
  [
    p(
      "The rate comparison implies pressure on foreign reserves at a peg. Does it tell you how much the central bank must sell?",
      "So sánh lãi suất cho thấy dự trữ ngoại hối chịu áp lực ở mức neo. Có tính được ngân hàng trung ương phải bán bao nhiêu không?",
    ),
    p(
      "No. A return gap can indicate the direction under the model's assumptions. Quantifying the sale requires a separate estimate of excess demand for foreign currency or actual order flows.",
      "Không. Theo các giả định của mô hình, chênh lệch lợi suất có thể cho biết chiều áp lực. Để tính lượng cần bán, phải ước tính riêng cầu ngoại tệ vượt cung hoặc quan sát dòng lệnh thực tế.",
    ),
  ],
];

export const macroTwoFinanceOptionalKeys = [lending, leverage].map(
  ({ key }) => `textbook-${key}-v1`,
);

export const macroTwoFinanceDepth: TextbookSection[] = [
  {
    ...banking,
    map: p(
      "Read bank and central-bank balance sheets, then trace deposit creation and settlement. Distinguish the limits on lending from the buffer against losses before the ledger workshop. The companion readings explain the constraints and reconcile the book's leverage convention with the lab's.",
      "Đọc bảng cân đối của ngân hàng thương mại và ngân hàng trung ương, rồi theo dõi việc tạo tiền gửi và quyết toán. Trước khi thực hành sổ sách, phân biệt ràng buộc cho vay với phần vốn dự phòng tổn thất. Hai bài đọc mở rộng phân tích các ràng buộc và đối chiếu cách đo đòn bẩy của sách với bài tập.",
    ),
    concepts: [
      banking.concepts[0]!,
      {
        ...banking.concepts[1]!,
        theory: [
          ...banking.concepts[1]!.theory,
          [
            p(
              "Settlement, financing and the loss buffer",
              "Quyết toán, nguồn vốn và phần vốn chịu lỗ",
            ),
            p(
              "Settlement reserves are not permission to lend without limit. New loans depend on credit demand at viable terms, the bank's ability to finance payment outflows, and its capital relative to its risks. To compare the book with the exercise, check the denominator: CORE Econ uses liabilities divided by assets in the simplified accounts, while the exercise uses assets divided by positive equity. Neither ratio tells you when a payment falls due.",
              "Có dự trữ để quyết toán không có nghĩa là được cho vay không giới hạn. Cho vay mới còn tùy nhu cầu vay với điều kiện phù hợp, khả năng tìm nguồn để thanh toán khi tiền chuyển đi, và mức vốn so với rủi ro. Khi đối chiếu sách với bài tập, hãy xem mẫu số: trong bảng cân đối giản lược, CORE Econ lấy nợ chia tài sản, còn bài tập lấy tài sản chia vốn chủ dương. Không tỷ lệ nào cho biết khoản thanh toán đến hạn lúc nào.",
            ),
          ],
        ],
      },
      lending,
      leverage,
    ],
    review: [...banking.review, ...bankingChecks],
    reviewLinks: [
      ...banking.reviewLinks,
      chapter(
        "Figure 6.12b: Trace a payment to a different bank",
        "06-financial-sector-08-money-creation-in-modern-economy.html#figure-6-12b",
      ),
      chapter(
        "Exercise 6.9: Calculating return on equity",
        "06-financial-sector-10-businesses-capital-and-leverage.html#exercise-69-calculating-return-on-equity",
      ),
    ],
  },
  {
    ...open,
    map: p(
      "Start with the exchange-rate quote and the import-price and spending channels. Next distinguish regime commitments and their credibility, then compare returns in one currency. Finally, distinguish the direction of currency pressure from the quantity of reserves needed to defend a peg.",
      "Bắt đầu từ cách yết tỷ giá, kênh giá nhập khẩu và kênh chi tiêu. Tiếp theo, phân biệt cam kết trong từng chế độ và mức độ thị trường tin vào cam kết đó, rồi quy lợi tức về cùng một đồng tiền để so sánh. Cuối cùng, phân biệt chiều áp lực tỷ giá với lượng dự trữ cần bán để giữ neo.",
    ),
    concepts: [
      transmission,
      {
        ...open.concepts[0]!,
        companion: {
          passage: chapter(
            "Extension §7.9",
            "07-macroeconomic-policy-global-economy-09-global-capital-mobility-interest-rates.html#extension-79-implications-of-uip-for-interest-rates-when-the-commitment-to-a-fixed-exchange-rate-is-not-fully-credible",
          ),
          focus: p(
            "Compare a peg that never changes in the model with a peg that may be abandoned. The observed spot can be the same today.",
            "So sánh mức neo không bao giờ đổi trong mô hình với mức neo có thể bị bỏ. Tỷ giá giao ngay hôm nay có thể giống nhau.",
          ),
        },
        theory: [
          ...open.concepts[0]!.theory,
          [
            p(
              "A fixed quote is not proof of credibility",
              "Tỷ giá đang cố định chưa chứng minh thị trường tin mức neo",
            ),
            p(
              "A credible peg has an expected future quote equal to today's peg in the simplest benchmark. But a peg that has not moved can still carry an expected devaluation if investors believe it might be abandoned. Even without a separate risk premium, investors may demand a higher domestic interest rate to compensate for the expected change in currency value. Actual yield gaps can also include credit, liquidity or other premiums, so the gap cannot tell us the probability of a break by itself.",
              "Trong mô hình đơn giản nhất, với mức neo đáng tin, tỷ giá kỳ vọng trong tương lai bằng mức neo hôm nay. Nhưng dù tỷ giá chưa đổi, nhà đầu tư vẫn có thể dự tính nội tệ mất giá nếu họ cho rằng cam kết có thể bị bỏ. Ngay cả khi chưa tính phần bù rủi ro riêng, nhà đầu tư có thể đòi lãi suất nội tệ cao hơn để bù phần giá trị đồng tiền dự kiến mất đi. Chênh lệch lợi suất thực tế còn có thể bao gồm phần bù tín dụng, thanh khoản hoặc yếu tố khác, nên không thể chỉ dùng chênh lệch đó để suy ra xác suất bỏ neo.",
            ),
          ],
          [
            p(
              "Pressure is not a quantity",
              "Có áp lực chưa cho biết lượng phải bán",
            ),
            p(
              "A return gap may tell us which currency investors prefer under the benchmark. It does not measure how many units they want to buy. To estimate a reserve sale at the peg, the workshop supplies a separate foreign-exchange demand schedule. If it is not estimated from actual trades, treat the result as a scenario, not a forecast.",
              "Theo mô hình đối chiếu, chênh lệch lợi tức có thể gợi ý nhà đầu tư muốn nắm đồng tiền nào hơn, nhưng không cho biết họ muốn mua bao nhiêu. Để tính lượng dự trữ bán ở mức neo, bài thực hành cho riêng một hàm cầu ngoại tệ. Nếu hàm đó không được ước lượng từ giao dịch thực tế, hãy coi kết quả là kịch bản, không phải dự báo.",
            ),
          ],
        ],
      },
    ],
    review: [...open.review, ...openChecks],
    reviewLinks: [
      ...open.reviewLinks,
      chapter(
        "Question 7.15: Expected returns under UIP",
        "07-macroeconomic-policy-global-economy-08-global-financial-markets.html#question-715-choose-the-correct-answers",
      ),
    ],
  },
];
