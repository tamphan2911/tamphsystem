import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { swapCashWorkshop, currencySwapPractice } from "./swaps-workshops";
import { derivativeSwapsId, derivativeSwapsReadings as r } from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  title,
  passage,
  focus,
  theory,
  after: introKey,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: derivativeSwapsId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§7.1–7.3 (pp. 172, 175, 176) for schedules and uses; §§7.4–7.7 (pp. 178–185) for execution, funding comparisons and value; §§7.8–7.11 (pp. 186–193) for cross-currency legs and credit risk. Review §§4.4–4.5 for interest conventions (pp. 101 and 104).",
    "Hull, ấn bản quốc tế thứ 11: mục 7.1–7.3 (tr. 172, 175, 176) về lịch và mục đích sử dụng; mục 7.4–7.7 (tr. 178–185) về giao dịch, so sánh chi phí vốn và định giá; mục 7.8–7.11 (tr. 186–193) về hai vế khác đồng tiền và rủi ro tín dụng. Ôn mục 4.4–4.5 (tr. 101 và 104) về cách tính lãi.",
  ),
  map: p(
    "Build a signed payment schedule before valuing a swap. Separate an observed floating reset from a future projection, today's par quote from the old trade's fixed rate, and settlement cash from a discounted mark. Unit 3 discount factors are required. The numerical cases provide all rates; no live quotes or programming are required.",
    "Lập lịch thu chi có dấu trước khi định giá. Tách lãi thả nổi đã chốt khỏi lãi dự tính, lãi cố định của hợp đồng mới khỏi lãi đã ký, và tiền phải trả khỏi giá trị chiết khấu. Cần nắm hệ số chiết khấu ở chương 3. Bài tập có đủ số liệu; không cần tra báo giá hay lập trình.",
  ),
  concepts: [
    concept(
      "legs-and-notional",
      p(
        "Fixed and floating legs, notional and economic exposure",
        "Vế cố định, vế thả nổi, số tiền danh nghĩa và rủi ro cần phòng hộ",
      ),
      r.mechanics,
      p(
        "Find the definition of an interest rate swap in the pricing section. Identify the notional, the fixed rate and the floating payments. No need to read the liquidity simulation.",
        "Tìm định nghĩa hoán đổi lãi suất trong phần định giá. Chỉ ra số danh nghĩa, lãi cố định và các khoản lãi thả nổi. Không cần đọc phần mô phỏng thanh khoản.",
      ),
      [
        [
          p(
            "Read the contract from one side",
            "Đọc hợp đồng theo góc nhìn của một bên",
          ),
          p(
            "A plain fixed-for-floating interest-rate swap exchanges interest calculated on a common notional in one currency. From the fixed payer's side, fixed interest is a payment and floating interest is a receipt. The notional scales coupons; in a standard single-currency swap it is not borrowed, repaid or exchanged. For a period with common accrual fraction α and both legs due on the same date, fixed cash is N×K×α, floating cash is N×L×α, and the payer's net receipt is N×α×(L−K) when payment netting is contractually permitted. Otherwise keep the separate payment instructions.",
            "Hoán đổi lãi suất cố định lấy thả nổi thông thường đổi hai khoản lãi tính trên cùng số tiền danh nghĩa, cùng đồng tiền. Từ phía trả cố định, lãi cố định là khoản chi, lãi thả nổi là khoản thu. Số danh nghĩa dùng để tính lãi; với hoán đổi một đồng tiền chuẩn, không vay, trả hay giao số gốc đó. Nếu hai vế cùng dùng phần năm α và trả cùng ngày, khoản lãi cố định là N×K×α, thả nổi là N×L×α. Bên trả cố định thu ròng N×α×(L−K) nếu hợp đồng cho thanh toán bù trừ. Nếu không, giữ riêng hai lệnh thanh toán.",
          ),
        ],
        [
          p(
            "Combine the swap with an actual exposure",
            "Ghép hoán đổi với khoản vay thực tế",
          ),
          p(
            "On a floating loan at L+s, adding a pay-fixed receive-floating swap changes interest outflow to K+s only if notional, index, observation convention, dates and accruals match. The debt and the spread s remain. A fixed-rate borrower seeking floating exposure can do the reverse, but taking a swap without a matching exposure creates risk. Compare funding alternatives using all-in cash flows, financing spreads, fees and collateral; a comparative-advantage example alone does not prove a risk-free saving.",
            "Khoản vay thả nổi trả L+s, ghép với hoán đổi trả cố định, nhận thả nổi thì chi phí lãi thành K+s chỉ khi số gốc, chỉ số, cách quan sát lãi, ngày và phần năm khớp nhau. Khoản nợ và biên độ s vẫn còn. Người vay lãi cố định muốn chuyển sang thả nổi có thể làm chiều ngược lại; ký hoán đổi không có rủi ro tương ứng sẽ tạo thêm vị thế. Khi so phương án vốn, tính đủ dòng tiền, biên độ tài trợ, phí và tài sản bảo đảm; ví dụ về lợi thế so sánh không tự chứng minh khoản tiết kiệm chắc chắn.",
          ),
        ],
      ],
    ),
    concept(
      "reset-accrual-and-payment",
      p(
        "Fixing, accrual, payment and overnight compounding",
        "Ngày chốt lãi, kỳ tính lãi, ngày trả và cách ghép lãi qua đêm",
      ),
      r.fixing,
      p(
        "Compare the in-advance and in-arrears observation windows in the ARRC guide. This describes SOFR timing, not a rule for every Vietnamese or US contract.",
        "So khoảng ngày quan sát trước kỳ và trong kỳ ở tài liệu ARRC. Đây là cách dùng SOFR, không phải quy tắc chung cho mọi hợp đồng ở Việt Nam hay Mỹ.",
      ),
      [
        [
          p(
            "Use the contract calendar, not the reporting date",
            "Theo lịch hợp đồng, không theo ngày lập báo cáo",
          ),
          p(
            "The reset or observation rule determines which market observations enter the floating rate. Accrual dates determine how much interest builds up; the payment date determines when cash moves. A term reset observed at the start typically fixes that coupon even if rates change afterward. For 90 actual days the fraction is 90/360 under Actual/360 and 90/365 under Actual/365 Fixed; the same rate and notional then give different cash amounts. Read business-day adjustments, a short first or last period, and any payment delay before building the schedule.",
            "Quy tắc chốt hay quan sát lãi cho biết lấy số thị trường nào để tính lãi thả nổi. Ngày đầu và cuối kỳ xác định thời gian tính lãi, còn ngày thanh toán mới là lúc tiền chuyển. Nếu dùng lãi kỳ hạn chốt đầu kỳ, khoản lãi kỳ đó thường không đổi dù thị trường biến động sau khi chốt. Với 90 ngày thực, phần năm là 90/360 theo Actual/360 và 90/365 theo Actual/365 Fixed; cùng lãi suất và số danh nghĩa vẫn ra số tiền khác. Đọc cách dời ngày nghỉ, kỳ đầu hoặc cuối ngắn và quy định trả chậm trước khi lập lịch.",
          ),
        ],
        [
          p(
            "Do not use today's overnight rate for an entire future quarter",
            "Không lấy lãi qua đêm hôm nay áp cho cả quý tới",
          ),
          p(
            "For plain compounded overnight interest in arrears, multiply daily factors [1+rᵢdᵢ/B] over the observation interval and subtract one, then multiply by N. Here dᵢ counts the days covered by the observation and B is its day-count denominator. A contract can use lookback, shift or a payment delay; follow the stated rule rather than moving observation days arbitrarily. An estimate near the payment date is not a final fixing. A loan based on a term rate may not offset a swap based on observations during the period, even when both mention the same benchmark family.",
            "Với lãi qua đêm ghép theo quan sát trong kỳ, nhân các hệ số [1+rᵢdᵢ/B] trong khoảng quan sát, trừ một rồi nhân N. Ở đây dᵢ là số ngày áp dụng mức quan sát đó, B là mẫu số theo quy ước. Hợp đồng có thể dùng lùi ngày quan sát, dịch khoảng ngày hoặc trả chậm; làm đúng quy tắc đã ký, không tự dời ngày. Số ước lượng gần ngày trả chưa chắc là lãi đã chốt. Khoản vay dùng lãi kỳ hạn có thể không khớp với hoán đổi dùng lãi quan sát trong kỳ, dù cả hai đều nhắc đến cùng họ chỉ số.",
          ),
        ],
      ],
    ),
    concept(
      "project-and-discount",
      p(
        "Project floating cash flows and discount both legs",
        "Dự tính khoản lãi thả nổi và chiết khấu từng vế",
      ),
      r.projection,
      p(
        "Use this historical BIS paper to identify the present-value approach and why future swap flows need rates. Do not use the paper to select today's USD benchmarks or collateral practice.",
        "Dùng bài BIS để hiểu cách tính hiện giá và vì sao cần lãi suất cho các khoản tương lai. Đây là tài liệu lịch sử, không dùng để chọn chỉ số USD hay quy ước bảo đảm hiện hành.",
      ),
      [
        [
          p(
            "Today's valuation starts with unpaid scheduled flows",
            "Định giá hôm nay bắt đầu từ những khoản chưa trả",
          ),
          p(
            "List payment dates Tᵢ and their year fractions αᵢ. Use the actual fixing for a coupon whose reset is known; for an unfixed coupon use the appropriate market-implied forward rate from its projection curve. In a simplified single-curve example where reset and payment dates match the curve dates, the implied simple forward rate for [a,b] is [D(t,a)/D(t,b)−1]/α. The forward input is a market-implied projection, not a prediction. In a multi-curve setting, the curves used to project benchmark interest and discount collateralized cash flows can differ.",
            "Ghi các ngày trả Tᵢ và phần năm αᵢ. Nếu khoản lãi đã chốt, dùng đúng lãi đã xác định; nếu chưa chốt, dùng lãi kỳ hạn hàm ý từ đường cong dự phóng phù hợp. Trong mô hình một đường cong đơn giản, nếu các mốc bắt đầu và kết thúc khớp lịch, lãi kỳ hạn đơn cho [a,b] là [D(t,a)/D(t,b)−1]/α. Lãi kỳ hạn là số hàm ý từ thị trường, không phải dự báo chắc chắn. Khi dùng nhiều đường cong, đường dự phóng lãi tham chiếu và đường chiết khấu dòng tiền có bảo đảm có thể khác nhau.",
          ),
        ],
        [
          p(
            "Each leg gets discounted to the same date",
            "Quy cả hai vế về cùng ngày định giá",
          ),
          p(
            "With the same regular dates and accrual fractions for both legs, the model value to the fixed payer is N×Σ[Dᵢαᵢ(Lᵢ−K)]. This is the PV of receipts minus PV of payments over unpaid dates. If the legs have different calendars, form the two PV sums separately with their own payment factors, and subtract only after translating any currency differences. An already paid coupon is not part of remaining value; a fixed-but-unpaid coupon is. Market mid value is not necessarily an executable close-out amount.",
            "Nếu hai vế cùng lịch và cùng phần năm, giá trị theo mô hình của bên trả cố định là N×Σ[Dᵢαᵢ(Lᵢ−K)]. Nghĩa là hiện giá các khoản thu trừ hiện giá các khoản chi chưa thanh toán. Nếu hai vế khác lịch, tính hai tổng hiện giá riêng theo hệ số từng ngày trả; nếu khác đồng tiền, quy đổi rồi mới trừ. Khoản đã trả không tính vào giá trị còn lại; khoản đã chốt nhưng chưa trả vẫn tính. Giá theo mức giữa thị trường chưa chắc là số tiền tất toán được.",
          ),
        ],
      ],
    ),
    concept(
      "par-rate-and-curve-shock",
      p(
        "Par fixed rate, old-trade mark and curve shocks",
        "Lãi cố định làm giá trị bằng không, giá trị hợp đồng cũ và cú sốc đường cong",
      ),
      r.par,
      p(
        "Read the present value of an ordinary annuity. In a swap use the factors for individual dates, even if the fixed coupons have equal nominal amounts.",
        "Đọc phần hiện giá niên kim trả cuối kỳ. Với hoán đổi, dùng hệ số từng ngày trả dù các khoản lãi cố định bằng nhau.",
      ),
      [
        [
          p(
            "A par quote is a rate, not a market value",
            "Mức lãi của hợp đồng ngang giá không phải số tiền định giá",
          ),
          p(
            "Write A=ΣDᵢαᵢ for the fixed-leg annuity factor. Let B=ΣDᵢαᵢLᵢ using the floating schedule, including any applicable reset. The fixed rate K* that gives a new matching payment stream zero value is B/A; A is positive. For an old payer using these same cash-flow dates, rates and first-reset treatment, V=N×A×(K*−K). A standard new swap may have a different effective date or first reset: do not compare its screen quote with K without reconciling schedules. If a floating reset is already known, a curve shock changes its PV through discounting but does not change its contractual coupon.",
            "Gọi A=ΣDᵢαᵢ là hệ số hiện giá của vế cố định. Gọi B=ΣDᵢαᵢLᵢ cho lịch thả nổi, gồm lãi đã chốt nếu có. Mức lãi cố định K*=B/A làm giá trị của dòng tiền đối ứng bằng không; A dương. Với vị thế trả cố định đang giữ, nếu dùng đúng các ngày, các mức lãi và cách xử lý kỳ đã chốt đó thì V=N×A×(K*−K). Hợp đồng mới trên bảng giá có thể khác ngày hiệu lực hoặc kỳ chốt đầu. Không đem mức đó so thẳng với K khi chưa đối chiếu lịch. Cú sốc đường cong có thể đổi hiện giá một khoản đã chốt qua hệ số chiết khấu, nhưng không đổi số lãi theo hợp đồng.",
          ),
        ],
        [
          p(
            "Test a sign and a cash deadline separately",
            "Kiểm tra dấu giá trị và hạn trả tiền riêng",
          ),
          p(
            "A payer can have positive value if projected later receipts dominate, while the nearest coupon is a payment because its known reset is below K. A rate shock changes projected coupons and discount factors; its effect is not the same as changing only the next reset. Compare before/after PV, the first actual cash payment, and any collateral and funding requirement in separate rows. A valuable position may still require cash today.",
            "Bên trả cố định có thể có giá trị dương nhờ các khoản thu về sau, dù kỳ gần nhất phải chi vì lãi đã chốt thấp hơn K. Cú sốc lãi suất có thể đổi cả lãi dự tính và hệ số chiết khấu, không giống việc thay riêng lãi kỳ tới. Tách các dòng: hiện giá trước và sau cú sốc, số tiền thực phải trả kỳ đầu, tài sản bảo đảm và nguồn tiền cần có. Vị thế có giá trị dương vẫn có thể cần tiền ngay.",
          ),
        ],
      ],
    ),
    concept(
      "cross-currency-principal",
      p(
        "Cross-currency swaps, principals and currency-specific valuation",
        "Hoán đổi giữa hai đồng tiền, trao đổi gốc và định giá từng vế",
      ),
      r.currencies,
      p(
        "Compare the diagrams for an FX swap and a currency swap. Identify the intermediate interest payments and the final principal exchanges.",
        "So sơ đồ giao dịch hoán đổi ngoại hối và hoán đổi tiền tệ. Chỉ ra lãi trả giữa kỳ và hai khoản gốc đổi lại lúc đáo hạn.",
      ),
      [
        [
          p(
            "Draw the exchanges at the start and end",
            "Vẽ rõ các khoản đổi đầu kỳ và cuối kỳ",
          ),
          p(
            "In a standard non-resetting fixed-for-fixed cross-currency swap, the parties may exchange principals at inception, pay interest on their respective principal amounts and exchange principals back at maturity. Read the contract instead of assuming all variants exchange both principals. An FX swap normally combines a near currency exchange and a reversing far exchange without a separate interim coupon stream. An outright FX forward has only its future exchange. Do not cancel USD and VND notionals in the actual payment ledger.",
            "Trong hoán đổi tiền tệ trả lãi cố định hai bên, không điều chỉnh lại gốc, hai bên có thể đổi gốc khi bắt đầu, trả lãi theo số gốc tương ứng rồi đổi lại gốc khi đáo hạn. Hãy đọc hợp đồng, không giả định mọi biến thể đều giao cả hai số gốc. Hoán đổi ngoại hối (FX swap) thường có một lượt đổi gần và một lượt đảo chiều tại ngày xa, không có chuỗi trả lãi riêng giữa kỳ. Kỳ hạn ngoại tệ đơn lẻ chỉ có một lượt đổi trong tương lai. Không gộp trừ USD và VND trong bảng lệnh thanh toán thực tế.",
          ),
        ],
        [
          p(
            "Translate a value, not a settlement obligation",
            "Quy đổi giá trị, không quy đổi nghĩa vụ thanh toán",
          ),
          p(
            "For a receive-USD pay-VND fixed swap, compute PV_USD from the remaining USD receipts, then PV_VND from the VND payments. When factors in both currencies are consistent with the valuation and collateral assumptions, a VND value is S×PV_USD−PV_VND with S in VND/USD. Include any remaining principal at its own maturity; do not include the initial exchange if it already settled. With factors held fixed, a higher VND/USD quote increases the VND value of a USD-receiving leg; that does not replace the obligation to deliver the VND amount specified in the contract.",
            "Với hợp đồng nhận USD và trả VND, tính PV_USD từ các khoản USD còn được nhận, rồi tính PV_VND từ các khoản VND còn phải trả. Khi hệ số hai đồng tiền phù hợp với giả định định giá và bảo đảm, giá trị bằng VND là S×PV_USD−PV_VND, với S yết đồng trên mỗi USD. Gồm cả gốc còn phải giao hoặc nhận vào đúng ngày đáo hạn; không cộng lại lượt đổi đầu đã hoàn tất. Nếu hệ số chiết khấu giữ nguyên, tỷ giá đồng/USD tăng làm vế nhận USD đáng giá hơn khi tính bằng VND, nhưng không thay nghĩa vụ giao đúng số đồng ghi trong hợp đồng.",
          ),
        ],
      ],
    ),
    concept(
      "swap-basis-and-liquidity",
      p(
        "Residual basis, collateral and settlement funding",
        "Rủi ro chênh lệch còn lại, tài sản bảo đảm và nguồn tiền thanh toán",
      ),
      r.residual,
      p(
        "Read why liquidity demand and balance-sheet costs affect cross-currency pricing. Use the reading to explain a gap between theoretical parity and executable funding, not to import a historical quote.",
        "Đọc vì sao nhu cầu vốn và chi phí bảng cân đối ảnh hưởng giá hoán đổi tiền tệ. Dùng để giải thích chênh giữa ngang giá lý thuyết và chi phí giao dịch được, không lấy báo giá lịch sử làm số hiện hành.",
      ),
      [
        [
          p(
            "A hedge removes matched cash-flow risk, not every risk",
            "Phòng hộ bù được các khoản khớp nhau, không xóa mọi rủi ro",
          ),
          p(
            "A same-currency loan and swap can differ in benchmark tenor, observation window, amount, amortization or accrual. A cross-currency hedge can miss an interest or principal date; one currency may be due before the other arrives. Market cross-currency basis is a pricing input tied to relative funding and hedging demand, not a payment date mismatch. Do not treat smooth model curves as guaranteed funding quotes. A mark typically omits fees and may exclude adjustments for credit or funding according to the stated model.",
            "Khoản vay và hoán đổi cùng đồng tiền có thể lệch kỳ hạn chỉ số, khoảng quan sát, quy mô, lịch trả gốc hoặc cách tính lãi. Với hai đồng tiền, ngày trả lãi hay gốc có thể lệch, hoặc một đồng cần thanh toán trước khi nhận đồng kia. Chênh lệch lãi suất giữa hai đồng tiền trong định giá liên quan đến chi phí vốn tương đối và nhu cầu phòng hộ, khác với lệch lịch thanh toán. Đường cong trong mô hình không phải báo giá vốn chắc chắn thực hiện được. Giá theo mô hình thường chưa gồm phí và có thể không gồm điều chỉnh tín dụng hay nguồn vốn tùy giả định.",
          ),
        ],
        [
          p(
            "Plan for gross obligations when payment clocks differ",
            "Chuẩn bị trả đủ từng khoản khi giờ thanh toán khác nhau",
          ),
          p(
            "Check initial collateral, variation flows, intraday liquidity, credit limits, close-out terms and whether payment-versus-payment is available. Even when the economic hedge is sound or a model shows positive PV, the desk can miss a payment if funding is late or in the wrong currency. Keep a signed ledger by currency and cutoff, identify a confirmed funding source for each deficit and test a stressed delayed receipt. Do not net across currencies or dates merely because the PV report uses one reporting currency.",
            "Kiểm tra tài sản bảo đảm ban đầu, khoản nộp do giá đổi, thanh khoản trong ngày, hạn mức tín dụng, điều khoản tất toán và cơ chế chỉ giao khi bên kia cũng thanh toán nếu có. Dù phòng hộ đúng về kinh tế hay mô hình cho hiện giá dương, doanh nghiệp vẫn có thể trễ hạn nếu tiền về muộn hoặc sai đồng tiền. Lập sổ thu chi theo từng đồng và giờ chót, chỉ rõ nguồn đã xác nhận cho mỗi khoản thiếu rồi thử kịch bản tiền về chậm. Không tự bù trừ khoản khác đồng tiền hoặc khác ngày chỉ vì báo cáo hiện giá đã quy về một đồng.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "What is exchanged in a standard single-currency interest-rate swap?",
        "Hoán đổi lãi suất một đồng tiền thông thường trao đổi khoản nào?",
      ),
      p(
        "Interest amounts; notional calculates them but does not itself move.",
        "Trao đổi tiền lãi; số danh nghĩa chỉ dùng để tính, không giao số gốc này.",
      ),
    ],
    [
      p(
        "A swap receives the same floating rate as the loan pays. Does the loan spread vanish?",
        "Hoán đổi nhận đúng lãi thả nổi của khoản vay. Biên độ cho vay có mất không?",
      ),
      p(
        "No. Matched floating interest cancels, but the spread and the debt remain.",
        "Không. Lãi thả nổi khớp nhau được bù, còn biên độ và dư nợ vẫn giữ.",
      ),
    ],
    [
      p(
        "A term reset is already fixed. What can a later curve change affect?",
        "Khoản lãi kỳ hạn đã chốt. Đường cong thay đổi có thể tác động phần nào?",
      ),
      p(
        "It can change the payment's present value, not the locked cash amount.",
        "Có thể làm đổi hiện giá, không đổi số tiền đã chốt.",
      ),
    ],
    [
      p(
        "When do you know a plain overnight coupon observed in arrears?",
        "Khi nào biết đủ lãi qua đêm quan sát trong kỳ?",
      ),
      p(
        "After the last contractual observation is available, not simply at the first day of accrual.",
        "Khi có đủ số quan sát cuối theo hợp đồng, không phải ngay ngày bắt đầu tính lãi.",
      ),
    ],
    [
      p(
        "If A=0.97 and projected floating PV per unit is 0.0582, what fixed rate gives a zero mark?",
        "Nếu A=0,97 và hiện giá lãi thả nổi mỗi đơn vị gốc là 0,0582, lãi cố định nào cho giá trị bằng không?",
      ),
      p(
        "0.0582/0.97 = 6%, for that exact schedule.",
        "0,0582/0,97 = 6%, áp dụng cho đúng lịch đó.",
      ),
    ],
    [
      p(
        "Can the fixed payer owe money on the next date and still show a positive mark?",
        "Bên trả cố định có thể vừa phải nộp tiền kỳ tới vừa có giá trị hợp đồng dương không?",
      ),
      p(
        "Yes. The mark includes the discounted value of all remaining receipts and payments.",
        "Có. Giá trị tính cả hiện giá các khoản thu và chi còn lại.",
      ),
    ],
    [
      p(
        "What must you include at the final date in a principal-exchanging currency swap?",
        "Ngày cuối của hoán đổi tiền tệ có trao đổi gốc phải ghi những khoản nào?",
      ),
      p(
        "The last interest payments and the remaining principal obligations in each currency.",
        "Cả lãi kỳ cuối lẫn nghĩa vụ giao gốc còn lại của từng đồng tiền.",
      ),
    ],
    [
      p(
        "Does a USD receipt after the VND deadline fund the VND payment by itself?",
        "USD về sau giờ chót trả VND có tự tài trợ kịp khoản chi không?",
      ),
      p(
        "No. Confirm bridge funding or a payment arrangement that closes the timing gap.",
        "Không. Cần xác nhận nguồn vốn cầu nối hoặc thỏa thuận thanh toán xử lý chênh giờ.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Hull's Chapter 7 problems revisit the fixed payer, valuation after a reset and both legs of a currency swap. Our original workshops provide all inputs and do not require the book.",
    "Bài cuối Chương 7 của Hull ôn vị thế trả cố định, định giá sau khi chốt lãi và hai vế hoán đổi tiền tệ. Các bài trên site có đủ số liệu, không cần sách để làm.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Interest-rate and cross-currency swaps",
  "Hoán đổi lãi suất và hoán đổi giữa hai đồng tiền",
);
export const derivativeSwaps = {
  id: derivativeSwapsId,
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
      key: "fixed-payer-workshop",
      title: "Workshop: Reconcile a fixed payer's cash and value",
      titleVi:
        "Ví dụ có hướng dẫn: Đối chiếu tiền và giá trị của bên trả cố định",
      content: swapCashWorkshop[0],
      contentVi: swapCashWorkshop[1],
      estimatedMinutes: 31,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "currency-swap-practice",
      title: "Independent practice: Price and fund a currency swap",
      titleVi:
        "Tự luyện: Định giá hoán đổi tiền tệ và chuẩn bị tiền thanh toán",
      content: currencySwapPractice[0],
      contentVi: currencySwapPractice[1],
      estimatedMinutes: 36,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
