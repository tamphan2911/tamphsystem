import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import {
  bondCurveWorkshop,
  currencyHedgePractice,
} from "./bond-currency-workshops";
import {
  investmentBondCurrencyId,
  investmentBondCurrencyReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: introKey,
  title,
  passage,
  focus,
  theory,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: investmentBondCurrencyId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed.: Chapter 16, §§16.1–16.4 (pp. 496–526), for rate sensitivity, convexity and portfolio management; §25.2 (from p. 857) for international returns; and §23.1 (from p. 775) for currency futures and hedging intuition. The forward practice uses a simplified terminal payoff, not daily futures settlement.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11: mục 16.1–16.4 (tr. 496–526) về độ nhạy lãi suất, độ lồi và quản lý danh mục; mục 25.2 (từ tr. 857) về tỷ suất đầu tư quốc tế; mục 23.1 (từ tr. 775) về hợp đồng tương lai ngoại tệ và nguyên tắc phòng hộ. Bài thực hành dùng dòng tiền cuối kỳ của hợp đồng kỳ hạn, không tính thanh toán hằng ngày của hợp đồng tương lai.",
  ),
  map: p(
    "Build on the single-bond concepts in Securities Analysis. Aggregate values and sensitivities at portfolio level, then separate the benchmark curve, spread and cash timing. Convert a foreign asset to VND before assessing a currency hedge. Work with the fictional numbers by hand or in a spreadsheet; no live quotes or brokerage account are needed.",
    "Tiếp nối phần trái phiếu riêng lẻ trong Phân tích chứng khoán. Hãy tổng hợp giá trị và độ nhạy ở cấp danh mục, rồi tách đường cong chuẩn, chênh lệch tín dụng và lịch thu chi. Quy đổi tài sản nước ngoài về đồng Việt Nam trước khi đánh giá phòng hộ tỷ giá. Có thể tính tay hoặc dùng bảng tính với số liệu giả định; không cần giá thị trường trực tiếp hay tài khoản giao dịch.",
  ),
  concepts: [
    concept(
      "portfolio-duration",
      p(
        "Portfolio duration, DV01 and convexity",
        "Duration danh mục, DV01 và độ lồi",
      ),
      r.duration,
      p(
        "Use the public summary on bond portfolio duration and convexity. Explain why equal duration need not imply equal VND value sensitivity or equal response to large shocks.",
        "Đọc phần tóm tắt công khai về duration danh mục và độ lồi. Giải thích vì sao cùng duration chưa chắc cùng mức thay đổi giá trị bằng đồng hoặc cùng phản ứng trước cú sốc lớn.",
      ),
      [
        [
          p(
            "Weight comparable sensitivities by market value",
            "Dùng giá trị thị trường để đặt trọng số",
          ),
          p(
            "Duration estimates the percentage price change for a small yield move with a negative sign. With fixed positions, comparable duration definitions, and a common yield shock, portfolio duration is the market-value-weighted average. An equal-duration position with twice the market value has twice the first-order cash sensitivity. Here DV01 is a magnitude: market value times duration times 0.0001 for positive-duration positions. A yield increase then gives an approximate loss of that magnitude per basis point.",
            "Duration ước lượng phần trăm thay đổi giá khi lợi suất đổi ít, với dấu ngược chiều. Nếu vị thế giữ nguyên, cách đo duration giống nhau và cùng chịu một cú sốc lợi suất, duration danh mục là bình quân theo giá trị thị trường. Hai vị thế cùng duration nhưng một bên có giá trị gấp đôi thì độ nhạy theo số tiền của bên đó gấp đôi. Ở đây DV01 là độ lớn: với duration dương, lấy giá trị thị trường nhân duration rồi nhân 0,0001. Lợi suất tăng một điểm cơ bản thì giá trị giảm xấp xỉ bằng độ lớn này.",
          ),
        ],
        [
          p(
            "Know the type of duration and the size of the shock",
            "Chọn đúng cách đo và xét độ lớn của cú sốc",
          ),
          p(
            "Modified duration refers to a yield perturbation with contractual flows held fixed; effective duration typically uses repricing under benchmark curve changes and allows modeled cash flows to respond. Do not mix them mechanically for different shocks. Convexity adds a second-order term for larger moves; with the same initial duration, option-free bonds can still produce different price changes. For embedded options, convexity itself can change sign. First-order price change also excludes coupon accrual, fees and the investment holding-period income unless accounted for separately.",
            "Duration điều chỉnh xét thay đổi lợi suất khi giữ nguyên dòng tiền hợp đồng. Duration hiệu dụng thường định giá lại theo thay đổi đường cong chuẩn và cho phép dòng tiền dự báo thay đổi. Không gộp máy móc hai cách đo cho các cú sốc khác nhau. Độ lồi bổ sung phần hiệu chỉnh bậc hai khi lãi suất đổi mạnh hơn; trái phiếu không kèm quyền chọn dù cùng duration ban đầu vẫn có thể đổi giá khác nhau. Với quyền chọn kèm theo, độ lồi còn có thể đổi dấu. Xấp xỉ giá bậc nhất cũng không tính lãi dồn tích, phí hay thu nhập trong kỳ nắm giữ nếu chưa tính riêng.",
          ),
        ],
      ],
    ),
    concept(
      "key-rate-exposure",
      p(
        "Curve twists and key-rate duration",
        "Đường cong đổi hình dạng và duration theo kỳ hạn",
      ),
      r.curve,
      p(
        "Read the summary on using key-rate durations to describe curve-shape exposures. Identify a shift that changes two maturities by different amounts.",
        "Đọc tóm tắt về cách dùng duration theo kỳ hạn để đo rủi ro hình dạng đường cong. Nêu một tình huống hai kỳ hạn đổi không cùng mức.",
      ),
      [
        [
          p(
            "Equal parallel duration need not match a twist",
            "Cùng duration song song chưa chắc cùng rủi ro khi đường cong xoắn",
          ),
          p(
            "A key-rate duration measures price sensitivity to a specified local benchmark curve shock. For compatible curve points, a first-order estimate is −Σ KRD_j×Δy_j, with decimal yield changes. If all key rates shift by the same amount, the sum of the key-rate durations approximates parallel duration under the same bump design. Two portfolios can have the same sum but concentrate their exposure in different maturities, changing which loses more under a nonparallel move.",
            "Duration theo kỳ hạn đo giá nhạy thế nào khi làm dịch một đoạn xác định của đường cong chuẩn. Nếu các điểm được đo nhất quán, xấp xỉ bậc nhất là −Σ KRD_j×Δy_j, trong đó thay đổi lợi suất dùng số thập phân. Khi mọi điểm lãi suất đổi cùng mức, tổng các duration theo kỳ hạn xấp xỉ duration song song với cùng cách dịch đường cong. Hai danh mục có thể có tổng bằng nhau nhưng tập trung độ nhạy ở các kỳ hạn khác nhau, dẫn đến lỗ khác nhau khi đường cong không dịch đều.",
          ),
        ],
        [
          p(
            "Compare exposures to the right benchmark",
            "So từng hệ số với đúng danh mục chuẩn",
          ),
          p(
            "Subtract benchmark sensitivity from actual sensitivity on each bucket before applying a common shock to get the active contribution. For a dollar comparison, align or explicitly scale starting values; a percentage-point comparison does not require that scaling. Large or nonlinear moves, options and inconsistent curve definitions call for fuller repricing. Bucket concentration can also matter for rebalancing and liquidity.",
            "Lấy hệ số thực tế trừ hệ số chuẩn ở từng kỳ hạn rồi mới nhân với cùng cú sốc để tính chênh lệch. Nếu so bằng số tiền, cần dùng cùng giá trị gốc hoặc nêu rõ cách quy đổi; nếu so bằng điểm phần trăm thì không cần quy đổi số vốn như vậy. Cú sốc lớn, tác động phi tuyến, quyền chọn hoặc đường cong định nghĩa khác nhau đòi hỏi định giá lại chi tiết hơn. Tập trung ở một kỳ hạn còn có thể ảnh hưởng tái cân đối và thanh khoản.",
          ),
        ],
      ],
    ),
    concept(
      "spread-liquidity",
      p(
        "Credit-spread sensitivity and liquidity",
        "Độ nhạy với chênh lệch tín dụng và thanh khoản",
      ),
      r.spread,
      p(
        "In the summary, distinguish spread moves from changes in benchmark yields. Explain what issuer default or a poor executable quote does not appear in a simple spread-duration estimate.",
        "Đọc phần tóm tắt để tách chênh lệch tín dụng khỏi biến động lợi suất chuẩn. Nêu vì sao mức lỗ khi vỡ nợ hay giá bán thực tế kém không tự xuất hiện trong phép tính spread duration.",
      ),
      [
        [
          p(
            "A spread shock is a separate input",
            "Cú sốc chênh lệch tín dụng là dữ kiện riêng",
          ),
          p(
            "Spread duration estimates sensitivity to changes in spread holding the reference curve fixed. A wider spread ordinarily lowers the value of a positive-spread-duration holding. If duration is already expressed per unit of total sleeve value, do not multiply again by credit weight. In a two-part stress, add the compatible first-order curve and spread effects, but do not also count the full all-in yield change as a third shock.",
            "Duration theo chênh lệch tín dụng đo giá nhạy thế nào khi chênh lệch thay đổi mà đường cong tham chiếu giữ nguyên. Chênh lệch tăng thường làm giá khoản có spread duration dương giảm. Nếu hệ số đã tính trên toàn phần danh mục thì không nhân tỷ trọng trái phiếu tín dụng thêm lần nữa. Trong kịch bản hai phần, cộng tác động bậc nhất của đường cong và chênh lệch nếu cách đo nhất quán. Không cộng lại thay đổi lợi suất tổng như một cú sốc thứ ba.",
          ),
        ],
        [
          p(
            "Model prices are not spendable cash",
            "Giá theo mô hình không phải số tiền chắc chắn bán được",
          ),
          p(
            "A marked value or repriced stress does not establish that a large trade can execute near that price. Bid–ask spreads, few buyers, issuer downgrades, missed payments and collateral calls matter on specific dates. A spread shock is not the probability of default. Test counterparty or issue concentration, sale size and settlement timing separately, especially when a liability has a fixed deadline.",
            "Giá đang ghi nhận hay giá theo kịch bản không chứng minh lệnh lớn bán được gần mức đó. Chênh lệch giá mua bán, ít người mua, hạ xếp hạng, chậm trả và yêu cầu bổ sung tài sản bảo đảm đều có thể quan trọng vào những ngày cụ thể. Cú sốc chênh lệch tín dụng không phải xác suất vỡ nợ. Kiểm tra riêng tập trung theo đối tác hoặc mã trái phiếu, khối lượng bán và ngày nhận tiền, nhất là khi có khoản chi không thể dời hạn.",
          ),
        ],
      ],
    ),
    concept(
      "liability-matching",
      p(
        "Cash-flow matching and the limits of immunization",
        "Khớp dòng tiền và giới hạn của phòng ngừa rủi ro lãi suất",
      ),
      r.liabilities,
      p(
        "Use the public discussion of immunization and liability-driven investing to distinguish a matched date from a matched sensitivity.",
        "Đọc phần công khai về phòng ngừa rủi ro lãi suất và danh mục theo nghĩa vụ, rồi phân biệt khớp ngày chi với khớp độ nhạy.",
      ),
      [
        [
          p("Start from what must be paid", "Bắt đầu từ khoản phải trả"),
          p(
            "Cash-flow matching arranges asset receipts when liabilities fall due in the required currency. A duration match instead aligns first-order value sensitivity for a specified shock; consider both initial funding and dollar durations. Two assets and liabilities with equal percentage durations but different present values do not have equal cash sensitivities. For small parallel rate moves, matched dollar duration can reduce fluctuations in funded surplus; a term-structure twist or spread move can still change it.",
            "Khớp dòng tiền là bố trí tài sản thu tiền vào đúng ngày có nghĩa vụ và đúng đồng tiền cần trả. Khớp duration lại nhằm cân bằng độ nhạy giá trị bậc nhất theo cú sốc đã chọn; phải xét cả mức vốn hiện tại và độ nhạy theo số tiền. Tài sản và nghĩa vụ cùng duration nhưng giá trị hiện tại khác nhau không có cùng độ nhạy theo số tiền. Với dịch chuyển lãi suất song song và nhỏ, khớp độ nhạy theo số tiền có thể giữ phần thặng dư ổn định hơn. Nếu đường cong xoắn hoặc chênh lệch tín dụng thay đổi, thặng dư vẫn có thể biến động.",
          ),
        ],
        [
          p(
            "Matching one dimension does not fund every bill",
            "Khớp một chỉ tiêu chưa chắc đủ tiền trả đúng ngày",
          ),
          p(
            "Even a funded portfolio with matched duration may have assets paying after the liability or assets that cannot be sold in time. Cash-flow matching reduces dependence on interim sales, but can be costly or infeasible with unavailable matching bonds and default risk. Immunization needs monitoring as time passes, weights and yields move, and liabilities change. Report the next payment date and residual liquidity, credit, curve and reinvestment risks.",
            "Ngay cả khi đủ vốn theo giá trị hiện tại và đã khớp duration, tài sản vẫn có thể trả tiền sau hạn hoặc không bán kịp. Khớp dòng tiền giảm nhu cầu bán giữa kỳ nhưng có thể tốn kém, khó tìm trái phiếu phù hợp hoặc vẫn gặp vỡ nợ. Phòng ngừa rủi ro bằng duration cần rà soát khi thời gian trôi, tỷ trọng và lợi suất đổi, hoặc nghĩa vụ thay đổi. Ghi ngày chi tiếp theo và các rủi ro còn lại về thanh khoản, tín dụng, đường cong và tái đầu tư.",
          ),
        ],
      ],
    ),
    concept(
      "currency-translation",
      p(
        "Foreign-asset return in the home currency",
        "Quy đổi tỷ suất tài sản nước ngoài về đồng Việt Nam",
      ),
      r.currency,
      p(
        "In the public summary, find the multiplicative relationship between asset and exchange-rate returns. State the quote direction used here.",
        "Trong phần tóm tắt công khai, tìm quan hệ nhân giữa tỷ suất tài sản và biến động tỷ giá. Nêu cách yết tỷ giá dùng trong bài.",
      ),
      [
        [
          p(
            "Read the quote as units of VND per USD",
            "Đọc tỷ giá theo số đồng cho một USD",
          ),
          p(
            "Let S be VND per USD. A higher S means USD appreciation against VND. If the asset has a USD return r, its unhedged VND return is (1+r)(S_end/S_start)−1 when all proceeds are converted at the end. This includes the cross term. Do not flip the quote and leave the formula unchanged. Intermediate distributions require their own cash and conversion conventions instead of blindly using the terminal rate.",
            "Gọi S là số đồng cho một USD. S tăng nghĩa là USD lên giá so với đồng Việt Nam. Nếu tài sản sinh lời r theo USD, tỷ suất không phòng hộ bằng đồng là (1+r)(S cuối/S đầu)−1 khi toàn bộ tiền được đổi ở cuối kỳ. Công thức có cả phần tương tác. Không đảo tỷ giá rồi vẫn thay vào công thức cũ. Nếu nhận tiền giữa kỳ thì phải nêu lịch nhận và cách đổi từng khoản, không tự động dùng cùng tỷ giá cuối kỳ.",
          ),
        ],
        [
          p(
            "Compare translated assets before attributing risk",
            "Quy về cùng đồng tiền trước khi so rủi ro",
          ),
          p(
            "For one period without trades or external flows, weight already-translated returns by starting portfolio values in the same reporting currency. An exposure may benefit or hurt because the local asset and the currency move together. A two-factor sensitivity from the preceding unit is a model of economic exposure; it is not a statement of the actual USD amount deliverable on a forward.",
            "Với một kỳ không giao dịch hay góp rút tiền, dùng tỷ trọng giá trị đầu kỳ theo cùng đồng tiền báo cáo để tính bình quân các tỷ suất đã quy đổi. Tài sản và tỷ giá có thể cùng biến động theo hướng có lợi hoặc bất lợi. Hệ số nhạy cảm ở chương trước mô tả mức độ chịu tác động, không cho biết chính xác bao nhiêu USD có thể giao theo hợp đồng kỳ hạn.",
          ),
        ],
      ],
    ),
    concept(
      "currency-forward",
      p(
        "Forward hedges, residual exposure and cost",
        "Phòng hộ bằng hợp đồng kỳ hạn, rủi ro còn lại và chi phí",
      ),
      r.currency,
      p(
        "Focus on hedge ratios, forward points, and cost tradeoffs in the public summary. Compare a fixed notional with uncertain terminal asset value.",
        "Tập trung vào tỷ lệ phòng hộ, điểm kỳ hạn và đánh đổi về chi phí trong phần tóm tắt. So số USD cố định trong hợp đồng với giá trị tài sản cuối kỳ chưa biết.",
      ),
      [
        [
          p(
            "Set the hedge direction and the amount",
            "Xác định chiều phòng hộ và lượng ngoại tệ",
          ),
          p(
            "An account long USD assets can reduce direct USD exposure by selling a specified USD notional N forward at F VND per USD. At maturity the short USD forward adds N(F−S_end) VND relative to conversion at spot. This is a terminal payoff, not a general mark-to-market formula. Terminal proceeds are the asset's USD end value times spot plus that payoff. A forward on the beginning USD balance leaves the unknown gain or loss unhedged; if the asset falls, the fixed amount can overhedge the remaining USD.",
            "Tài khoản nắm tài sản USD có thể giảm rủi ro trực tiếp bằng cách bán kỳ hạn lượng USD cố định N ở tỷ giá F đồng/USD. Đến ngày thanh toán, bán kỳ hạn làm thay đổi tiền thu so với bán giao ngay một khoản N(F−S cuối) đồng. Đây là dòng tiền ở ngày đáo hạn, không phải công thức định giá hợp đồng ở mọi thời điểm. Tiền cuối kỳ bằng giá trị tài sản USD cuối kỳ nhân tỷ giá giao ngay, cộng phần chênh lệch kỳ hạn. Nếu chỉ phòng hộ số dư ban đầu thì phần lời hoặc lỗ chưa biết vẫn hở; khi tài sản giảm, số USD cam kết bán có thể lớn hơn số USD còn lại.",
          ),
        ],
        [
          p(
            "Compare net outcomes without calling the hedge free",
            "So kết quả ròng, không coi phòng hộ là miễn phí",
          ),
          p(
            "Forward rates can differ from spot. Bid–ask, settlement, collateral and rollover terms affect realized outcomes, even if no cash is paid at inception. A long USD investor gives up some benefit from USD appreciation in exchange for protection if USD weakens under stated payoffs. A futures hedge can have similar exposure but daily settlement changes funding needs. Specify who can trade, the maximum hedge ratio and what happens if the asset value or payment date changes.",
            "Tỷ giá kỳ hạn có thể khác tỷ giá giao ngay. Chênh lệch giá mua bán, phí thanh toán, tài sản bảo đảm và điều kiện gia hạn hợp đồng đều ảnh hưởng kết quả, dù lúc ký chưa chi tiền. Người có tài sản USD chấp nhận bớt hưởng lợi khi USD lên giá để giảm thiệt hại nếu USD xuống theo dòng tiền đã thỏa thuận. Hợp đồng tương lai có thể phòng hộ tương tự nhưng thanh toán hằng ngày làm thay đổi nhu cầu tiền. Ghi ai được phép giao dịch, tỷ lệ tối đa và cách xử lý khi giá trị tài sản hoặc ngày chi thay đổi.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Two bond portfolios have duration 4, but their market values are 100 and 200. Are their DV01 magnitudes equal?",
        "Hai danh mục cùng duration 4, giá trị thị trường là 100 và 200. Độ lớn DV01 có bằng nhau không?",
      ),
      p(
        "No. The second portfolio has twice the DV01 magnitude under the same shock definition.",
        "Không. Danh mục thứ hai có độ lớn DV01 gấp đôi với cùng cách định nghĩa cú sốc.",
      ),
    ],
    [
      p(
        "Can equal summed key-rate durations protect relative performance under a curve twist?",
        "Tổng duration theo kỳ hạn bằng nhau có bảo đảm kết quả so chuẩn không đổi khi đường cong xoắn không?",
      ),
      p(
        "No. Compare each rate shock with each active key-rate sensitivity.",
        "Không. Phải đối chiếu cú sốc ở mỗi kỳ hạn với chênh lệch độ nhạy tương ứng.",
      ),
    ],
    [
      p(
        "Spread duration is 3, with credit spreads 40 bp wider and the curve fixed. What is the price effect?",
        "Duration theo chênh lệch tín dụng bằng 3. Chênh lệch tăng 40 điểm cơ bản, đường cong không đổi. Giá thay đổi bao nhiêu?",
      ),
      p(
        "Approximately −3×0.004=−1.20%, excluding defaults and fees.",
        "Xấp xỉ −3×0,004=−1,20%, chưa tính vỡ nợ và phí.",
      ),
    ],
    [
      p(
        "Can a duration-matched bond due next year fund a liability due tomorrow without sale or borrowing?",
        "Trái phiếu khớp duration đến hạn năm sau có đủ tiền trả khoản đến hạn ngày mai nếu không bán hay vay không?",
      ),
      p(
        "No. Duration matching does not move the asset cash receipt to tomorrow.",
        "Không. Khớp duration không chuyển ngày thu tiền của trái phiếu về ngày mai.",
      ),
    ],
    [
      p(
        "USD return is 6%, while a USD buys 5% fewer VND. Find the unhedged return.",
        "Tài sản sinh lời 6% theo USD, nhưng một USD đổi được ít hơn 5% số đồng. Tính tỷ suất không phòng hộ.",
      ),
      p(
        "1.06×0.95−1=0.70%. The multiplication captures the cross term.",
        "1,06×0,95−1=0,70%. Phép nhân đã tính phần tương tác.",
      ),
    ],
    [
      p(
        "The short USD forward is struck at 24,900. If end spot is 25,100, does it gain or lose relative to spot?",
        "Bán USD kỳ hạn ở 24.900 đồng/USD. Cuối kỳ giao ngay 25.100 thì hợp đồng lãi hay lỗ so với bán giao ngay?",
      ),
      p(
        "It loses 200 VND per USD of notional, because the contracted sale rate is lower.",
        "Lỗ 200 đồng trên mỗi USD cam kết, vì tỷ giá bán theo hợp đồng thấp hơn.",
      ),
    ],
    [
      p(
        "Starting USD value and short-forward notional are both 100,000. If the asset ends at 92,000 USD, what remains exposed?",
        "Giá trị đầu kỳ và số bán kỳ hạn cùng bằng 100.000 USD. Nếu cuối kỳ tài sản còn 92.000 USD, chênh lệch nào vẫn chịu tỷ giá?",
      ),
      p(
        "The account is overhedged by USD 8,000. Under physical delivery it must obtain the missing USD, or bear the equivalent exposure in net settlement.",
        "Danh mục bán kỳ hạn nhiều hơn số USD còn lại 8.000. Nếu giao ngoại tệ thực, phải mua thêm lượng thiếu; nếu thanh toán chênh lệch thì chịu rủi ro tương đương.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Readers with the textbook can continue with its end-of-chapter problems on bond portfolio management and exchange-rate risk. The original checks and both workshops cover the assigned concepts without requiring a copy.",
    "Nếu có giáo trình, làm thêm bài cuối chương về quản lý danh mục trái phiếu và rủi ro tỷ giá. Bảy câu tự kiểm và hai bài thực hành đủ để luyện các nội dung được giao mà không cần mua sách.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Bond portfolio risk and currency hedging",
  "Rủi ro danh mục trái phiếu và phòng hộ tỷ giá",
);
export const investmentBondCurrency = {
  id: investmentBondCurrencyId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "curve-workshop",
      title: "Workshop: Test a curve twist and spread widening",
      titleVi:
        "Ví dụ có hướng dẫn: Thử cú sốc đường cong và chênh lệch tín dụng",
      content: bondCurveWorkshop[0],
      contentVi: bondCurveWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "hedge-practice",
      title: "Independent practice: Reconcile a VND currency hedge",
      titleVi: "Tự luyện: Đối chiếu dòng tiền phòng hộ theo đồng Việt Nam",
      content: currencyHedgePractice[0],
      contentVi: currencyHedgePractice[1],
      estimatedMinutes: 31,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
