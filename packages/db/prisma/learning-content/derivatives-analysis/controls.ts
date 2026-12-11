import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { fundingMemoPractice, hedgeLedgerWorkshop } from "./controls-workshops";
import {
  derivativeControlsId,
  derivativeControlsReadings as r,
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
  title,
  passage,
  focus,
  theory,
  after: introKey,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: derivativeControlsId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§3.1, 3.3–3.4 and 3.6 (pp. 70, 75, 79 and 89); §§19.4, 19.10–19.11 (pp. 421 and 437) and §20.6 (p. 460). Return to Chapter 2 for margin cash flows.",
    "Hull, ấn bản quốc tế thứ 11: mục 3.1, 3.3–3.4 và 3.6 (tr. 70, 75, 79 và 89); mục 19.4, 19.10–19.11 (tr. 421 và 437), mục 20.6 (tr. 460). Ôn Chương 2 về dòng tiền ký quỹ.",
  ),
  map: p(
    "Start from the hedge mandate, then trace the P&L and separate it from available cash. Compare static and rebalanced hedges, test joint shocks, and finish with a decision memo tied to verifiable deadlines. All inputs are fictional and provided; use a calculator or spreadsheet.",
    "Bắt đầu từ mục tiêu phòng hộ, sau đó đối chiếu lãi lỗ và tách riêng tiền có thể chi. So cách giữ nguyên với điều chỉnh, thử các cú sốc cùng lúc rồi viết đề xuất gắn với hạn và nguồn tiền đã kiểm tra. Số liệu đều giả định và có sẵn; dùng máy tính hoặc bảng tính.",
  ),
  concepts: [
    concept(
      "mandate-and-benchmark",
      p(
        "Hedge objective, benchmark and evidence of effectiveness",
        "Mục tiêu, mốc so sánh và bằng chứng phòng hộ có hiệu quả",
      ),
      r.mandate,
      p(
        "Find the discussion of net sale receipts and basis. Explain what the producer is trying to stabilize rather than asking whether futures alone made money.",
        "Đọc phần tiền bán ròng và chênh lệch cơ sở. Giải thích nhà sản xuất muốn ổn định khoản nào thay vì chỉ hỏi hợp đồng tương lai có lãi không.",
      ),
      [
        [
          p(
            "Write the risk objective before choosing an instrument",
            "Ghi mục tiêu rủi ro trước khi chọn công cụ",
          ),
          p(
            "Start with the quantity, price reference, currency and dates of the exposure. Examples of mandates include a floor on net receipts, a smaller cash-flow variation, or a limit on spot delta before the next rebalance. Define who owns the exposure, what coverage is authorized, and a comparison with no hedge measured at the same prices, size and selling dates. A profitable derivative on its own is not proof of reduced business risk.",
            "Ghi lượng hàng hoặc giá trị, giá tham chiếu, đồng tiền và các ngày của khoản chịu rủi ro. Mục tiêu có thể là sàn tiền bán ròng, giảm mức dao động dòng tiền, hoặc giới hạn delta tới lần điều chỉnh tiếp theo. Chỉ rõ đơn vị chịu rủi ro, mức được phép phòng hộ và phương án không phòng hộ so ở cùng giá, lượng và ngày bán. Hợp đồng phái sinh có lãi riêng lẻ chưa chứng minh rủi ro kinh doanh giảm.",
          ),
        ],
        [
          p(
            "Measure the metric that matches the mandate",
            "Chọn chỉ tiêu đúng mục tiêu",
          ),
          p(
            "A price floor is tested against net receipts in downside scenarios, not average P&L. If the objective is variance reduction, compare aligned changes and consider 1−Var(hedged change)/Var(unhedged change) only when the unhedged variance is positive. A negative result means the hedge increased measured dispersion in that sample. Also record worst cash gap and staff responsible for each cutoff; variance alone cannot measure whether the hedge stays open.",
            "Nếu mục tiêu là sàn giá, thử tiền thu ròng ở các kịch bản giảm giá, không dùng lãi lỗ bình quân. Nếu mục tiêu là giảm phương sai, so các biến động cùng mốc và chỉ dùng 1−Var(đổi có phòng hộ)/Var(đổi không phòng hộ) khi phương sai không phòng hộ dương. Kết quả âm nghĩa là độ phân tán đo được tăng trong mẫu. Ghi thêm khoản thiếu tiền lớn nhất và người chịu trách nhiệm từng hạn. Phương sai không cho biết có giữ được vị thế đến cuối kỳ không.",
          ),
        ],
      ],
    ),
    concept(
      "pnl-attribution",
      p(
        "Signed hedge P&L, costs and basis attribution",
        "Tách nguồn lãi lỗ có dấu, chi phí và chênh lệch cơ sở",
      ),
      r.attribution,
      p(
        "Read the example with higher cash prices and a futures loss. Reconcile cash sales and both legs before drawing a conclusion.",
        "Đọc ví dụ giá hàng thật tăng nhưng hợp đồng tương lai lỗ. Đối chiếu tiền bán và hai vế trước khi kết luận.",
      ),
      [
        [
          p(
            "Reconcile from components that do not overlap",
            "Đối chiếu bằng các khoản không trùng nhau",
          ),
          p(
            "For an unchanged producer short with Q tonnes sold and m futures tonnes covered, net receipts are Q×S_close + m×(F_open−F_close) − fees and any separately specified financing costs. Compare with unhedged Q×S_close under the same inputs. An attractive trade on futures can coincide with poor receipts if the cash price moves more. With full matched size the unit price before fees is F_open+(S_close−F_close), so closing basis still matters. A changing quantity or close date can also leave outright risk.",
            "Nếu giữ nguyên vị thế bán, bán Q tấn hàng và phòng hộ m tấn bằng tương lai, thu ròng bằng Q×S_đóng + m×(F_mở−F_đóng) − phí giao dịch và chi phí tài trợ đã nêu riêng. So với không phòng hộ Q×S_đóng theo cùng dữ kiện. Hợp đồng tương lai có thể lãi nhưng tiền bán ròng vẫn thấp nếu giá hàng thật giảm mạnh hơn. Khi phòng hộ đúng lượng, giá thu mỗi tấn trước phí là F_mở+(S_đóng−F_đóng), nên chênh lệch lúc đóng vẫn quan trọng. Lượng hay ngày bán thay đổi cũng có thể để lại rủi ro giá trực tiếp.",
          ),
        ],
        [
          p(
            "Separate variation settlement from total profit",
            "Không cộng hai lần lãi lỗ đã thanh toán",
          ),
          p(
            "Daily variation margin for the same unchanged futures position sums to its entry-to-close futures P&L. Use either the dated settlement series or the total, never both in net economic receipts. Initial margin is normally collateral tied up, not itself an expense; actual interest, fees or a collateral shortfall may matter. For rolls, split old and new contracts at actual fills and note dates instead of taking the difference between two unmatched prices.",
            "Tiền biến đổi hằng ngày của cùng một vị thế giữ nguyên cộng lại bằng lãi lỗ hợp đồng từ lúc mở đến lúc đóng. Khi tính tiền thu kinh tế, dùng hoặc chuỗi thanh toán từng ngày, hoặc tổng lãi lỗ, không cộng cả hai. Ký quỹ ban đầu thường là tài sản bị giữ, tự nó không phải chi phí; lãi vay, phí thực hay phần thiếu tài sản bảo đảm thì có thể quan trọng. Khi chuyển kỳ hạn, tách hợp đồng cũ và mới theo giá khớp thật và ghi ngày, không lấy chênh giữa hai báo giá khác kỳ hạn làm lãi lỗ.",
          ),
        ],
      ],
    ),
    concept(
      "rebalancing-ledger",
      p(
        "Static and dynamic hedges: holdings, turnover and residual delta",
        "Phòng hộ giữ nguyên và điều chỉnh: số lượng, giao dịch và delta còn lại",
      ),
      r.rebalance,
      p(
        "Use the gamma examples to explain why a delta hedge set earlier can become mismatched. Then record which shares were held before each move.",
        "Dùng ví dụ gamma để giải thích vì sao phòng hộ delta đặt trước có thể lệch sau khi giá đổi. Sau đó ghi số cổ phiếu đã giữ trước từng lần đổi giá.",
      ),
      [
        [
          p(
            "Apply each move to the shares already held",
            "Tính mỗi biến động trên lượng đã nắm giữ",
          ),
          p(
            "For a financed stock hedge held between tᵢ and tᵢ₊₁, movement P&L before interest is hᵢ(Sᵢ₊₁−Sᵢ), using signed shares held through that interval. A new hᵢ₊₁ is traded at the new price and applies to the next interval. Sum stock P&L, option P&L and financing flows consistently. Charge fees on actual bought or sold quantities, including entry and liquidation. Using the newly adjusted quantity before the move is look-ahead error.",
            "Với vế cổ phiếu giữ từ tᵢ đến tᵢ₊₁, lãi lỗ do giá trước lãi vốn là hᵢ(Sᵢ₊₁−Sᵢ), dùng lượng có dấu đã giữ trong khoảng đó. Lượng mới hᵢ₊₁ được mua bán ở giá sau biến động, dùng cho khoảng tiếp theo. Cộng lãi lỗ cổ phiếu, quyền chọn và dòng tài trợ một cách nhất quán. Tính phí trên số thực mua hoặc bán, kể cả mở và thanh lý. Lấy số mới áp ngược trước khi giá đổi là dùng thông tin chưa có.",
          ),
        ],
        [
          p(
            "Compare interval protection, not just one path's terminal P&L",
            "So mức bảo vệ từng khoảng, không chỉ nhìn lợi nhuận cuối",
          ),
          p(
            "A static hedge retains opening shares; a dynamic hedge targets the updated signed delta subject to trading, cash and lot constraints. More frequent adjustment can reduce some local mismatch but increases turnover and may not help through a jump. Stock alone does not neutralize gamma and vega. Record target shares, actual shares, residual delta, execution and a funding check. A constrained hedge can outperform on a specific path by chance without meeting the original mandate.",
            "Phòng hộ giữ nguyên giữ số cổ phiếu ban đầu; phòng hộ điều chỉnh nhắm bù delta mới nhưng còn bị giới hạn bởi khả năng giao dịch, tiền và cỡ lô. Điều chỉnh thường hơn có thể giảm một phần lệch cục bộ nhưng tăng số giao dịch, không chắc giúp khi giá nhảy. Cổ phiếu không bù gamma hay vega. Ghi lượng mục tiêu, lượng thật, delta còn lại, chi phí thực hiện và nguồn tiền. Một phương án bị giới hạn có thể tình cờ lãi hơn trên một đường giá dù không đạt mục tiêu ban đầu.",
          ),
        ],
      ],
    ),
    concept(
      "liquidity-ladder",
      p(
        "Liquidity by cutoff: cash, collateral and haircut",
        "Thanh khoản theo hạn: tiền, tài sản bảo đảm và mức khấu trừ",
      ),
      r.funding,
      p(
        "Read how higher initial and variation margin affect commodity hedgers. Do not transpose historical amounts or rules into the fictional exercises.",
        "Đọc vì sao tăng ký quỹ ban đầu và biến đổi ảnh hưởng người phòng hộ hàng hóa. Không lấy nguyên số tiền hay quy tắc lịch sử áp vào bài giả định.",
      ),
      [
        [
          p("Build a timestamped cash ladder", "Lập bảng tiền theo đúng giờ"),
          p(
            "For each currency and cutoff, start with prior unrestricted cash; add confirmed inflows available by that time; deduct required margin and trading cash, and reserve the operational buffer. Call out any deficit before later receipts instead of netting across mismatched dates. Collateral held by a broker is not automatically available to pay an outside bill. If noncash collateral can be posted, use the eligible after-haircut amount and confirm transfer time; it may not satisfy a cash-only call.",
            "Với từng đồng tiền và giờ chót, lấy tiền tự do còn từ mốc trước, cộng khoản đã xác nhận sẽ về kịp, trừ tiền ký quỹ và mua bán, rồi giữ phần dự trữ vận hành. Chỉ ra phần thiếu trước khi tiền về, không bù trừ các ngày khác nhau. Tài sản đang bị môi giới giữ không tự dùng được để trả hóa đơn bên ngoài. Nếu được nộp tài sản không phải tiền, tính giá trị đủ chuẩn sau khấu trừ và kiểm tra giờ chuyển; có thể vẫn không dùng được cho khoản chỉ nhận tiền.",
          ),
        ],
        [
          p(
            "Feasible size is the tightest constraint",
            "Quy mô khả thi do giới hạn chặt nhất quyết định",
          ),
          p(
            "Test initial posting, separate variation payments, additional collateral and the reserve at all relevant cutoffs. A funded integer hedge cannot exceed the exposure authority, counterparty limits or the smallest cash-supported count across stress paths. Verified liquidity is not the entire value of available collateral or a future cash sale. If the intended size cannot be funded, document the reduced position, another verified source, a suitable alternative instrument, or the decision not to trade.",
            "Kiểm tra ký quỹ ban đầu, thanh toán biến đổi riêng, bảo đảm bổ sung và phần dự trữ ở mọi giờ chót. Số hợp đồng nguyên đủ tiền không được vượt lượng được phép, hạn mức đối tác và số cấp vốn được thấp nhất trong các đường căng thẳng. Vốn đã xác nhận không phải toàn bộ giá trị tài sản có thể cầm cố hay khoản bán hàng tương lai. Nếu quy mô dự định thiếu tiền, ghi phương án giảm, nguồn khác đã xác minh, công cụ thay thế phù hợp hoặc quyết định không giao dịch.",
          ),
        ],
      ],
    ),
    concept(
      "scenario-and-basis-risk",
      p(
        "Joint stress scenarios and independent failure modes",
        "Kịch bản kết hợp và các cách phòng hộ có thể thất bại",
      ),
      r.stress,
      p(
        "Read the report's liquidity-impact section. Identify a market shock, a funding response and why the timing of that response matters.",
        "Đọc phần tác động thanh khoản. Tìm một cú sốc thị trường, phản ứng huy động tiền và lý do thời điểm của phản ứng quan trọng.",
      ),
      [
        [
          p(
            "Vary paths as well as endpoint prices",
            "Thay đổi cả đường đi và giá cuối",
          ),
          p(
            "Stress short-term jumps, basis changes, weaker correlation, shifts in quantity or timing, larger margin and smaller funding capacity. Two paths can share endpoints and aggregate derivative P&L but produce opposite cash requirements before close. Use at least one test with the same endpoints and changed sequence, and another where underlying and hedge reference decouple. Do not assign scenario probabilities unless supported by data and methodology.",
            "Thử giá nhảy trong ngắn hạn, chênh lệch cơ sở đổi, tương quan yếu đi, lượng hay thời gian đổi, ký quỹ tăng và vốn giảm. Hai đường đi có thể cùng giá cuối và cùng tổng lãi lỗ phái sinh nhưng yêu cầu tiền trước khi đóng rất khác. Ít nhất thử một đường có cùng điểm cuối nhưng thứ tự biến động khác, và một trường hợp giá hàng thật tách khỏi mức tham chiếu phòng hộ. Không tự gán xác suất khi chưa có dữ liệu và phương pháp.",
          ),
        ],
        [
          p(
            "Report separate tests for value and liquidity",
            "Báo hai kết quả riêng: hiệu quả kinh tế và đủ tiền",
          ),
          p(
            "For each scenario report the unhedged result, hedged net result, residual basis or delta, lowest unrestricted cash after reserve, and the first breach. A candidate that misses a revenue target but stays funded is a different problem from a candidate that would hit the target only if it could survive an unfunded call. Discuss near-term path risk and full end-of-period performance separately.",
            "Mỗi kịch bản báo kết quả không phòng hộ, tiền ròng có phòng hộ, chênh lệch hoặc delta còn lại, mức tiền tự do thấp nhất sau dự trữ và lần vượt giới hạn đầu tiên. Phương án không đạt mục tiêu thu nhưng đủ tiền khác với phương án chỉ đạt mục tiêu nếu vượt qua được khoản nộp đang thiếu. Phân tích riêng rủi ro trên đường đi và kết quả cuối kỳ.",
          ),
        ],
      ],
    ),
    concept(
      "governance-and-decision-memo",
      p(
        "Decision memos, escalation and trade controls",
        "Bản đề xuất quyết định, báo cáo vi phạm và kiểm soát giao dịch",
      ),
      r.controls,
      p(
        "Read the recommendations on defined risk tolerances, contingency funding and operational transferability. Apply them as risk-control principles in the workshop.",
        "Đọc khuyến nghị về mức rủi ro chấp nhận, nguồn dự phòng và khả năng chuyển tài sản kịp thời. Dùng các ý này làm nguyên tắc kiểm soát trong bài.",
      ),
      [
        [
          p(
            "Make the recommendation reproducible",
            "Ghi đề xuất để người khác kiểm tra lại được",
          ),
          p(
            "A usable memo lists the exposure and benchmark, chosen instrument, size, dated and sourced inputs, signed ledgers, risks left open and constraints. Name the review owner, trigger, deadline, and permitted corrective action for a breach. Keep executed fills, margin statements, loan availability confirmations and settlement evidence separate from assumptions and model projections. A model price cannot substitute for counterparty, treasury or operations confirmation.",
            "Bản đề xuất phải có khoản rủi ro và mốc so sánh, công cụ, quy mô, đầu vào có ngày và nguồn, bảng thu chi có dấu, rủi ro còn lại và các giới hạn. Ghi người kiểm tra, điều kiện kích hoạt báo cáo, hạn xử lý và hành động được phép nếu vi phạm. Tách chứng từ giá đã khớp, sao kê ký quỹ, xác nhận hạn mức và chứng từ thanh toán khỏi giả định và dự tính. Giá mô hình không thay xác nhận của đối tác, bộ phận vốn hay bộ phận thanh toán.",
          ),
        ],
        [
          p(
            "Define what changes the decision",
            "Nêu điều gì sẽ làm đổi quyết định",
          ),
          p(
            "Before execution specify actions if exposure shrinks, cash fails a cutoff, basis worsens, or the counterparty changes terms. Waiting until the hedge loses money is not a control. Under a binding cash ceiling, give the approved maximum and show what remains unhedged. If no funded size meets the economic target, report both failures explicitly and seek authorization for funding, instrument changes or revised targets instead of making an unfunded promise.",
            "Trước khi giao dịch, quy định phải làm gì nếu lượng chịu rủi ro giảm, tiền về không kịp, chênh lệch xấu đi hay đối tác đổi điều khoản. Đợi tới khi hợp đồng lỗ không phải kiểm soát. Nếu nguồn tiền giới hạn, ghi mức tối đa được phép và phần chưa phòng hộ. Nếu không có quy mô đủ tiền nào đạt mục tiêu kinh tế, nêu rõ vấn đề của mỗi phương án và xin duyệt nguồn vốn, công cụ hay mục tiêu mới, không hứa khi chưa có tiền.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "What must match when building the unhedged benchmark?",
        "Khi lập mốc không phòng hộ, các dữ kiện nào phải giống nhau?",
      ),
      p(
        "Physical quantity, sale price and time; remove only the hedge-related flows and costs.",
        "Lượng, giá và ngày bán hàng thật phải giống; chỉ bỏ dòng tiền và phí liên quan phòng hộ.",
      ),
    ],
    [
      p(
        "Can a futures loss coexist with an effective producer hedge?",
        "Hợp đồng tương lai lỗ có thể đi cùng một phòng hộ hiệu quả không?",
      ),
      p(
        "Yes, if the offsetting physical price and total net receipts meet the stated mandate.",
        "Có, nếu giá hàng thật bù lại và tiền thu ròng đạt mục tiêu đã đặt.",
      ),
    ],
    [
      p(
        "Why not add variation margin and total futures gains in receipts?",
        "Vì sao không cộng cả tiền biến đổi và tổng lãi hợp đồng tương lai?",
      ),
      p(
        "The dated settlements already make up that total for the same position.",
        "Các khoản thanh toán từng ngày đã cộng thành đúng tổng của vị thế đó.",
      ),
    ],
    [
      p(
        "Which holding measures P&L when spot moves from date 1 to date 2?",
        "Khi giá đổi từ ngày 1 đến 2, dùng lượng giữ lúc nào để tính lãi lỗ?",
      ),
      p(
        "The position after date-1 trades, before the date-2 rebalance.",
        "Lượng sau giao dịch ngày 1, trước điều chỉnh ngày 2.",
      ),
    ],
    [
      p(
        "Is initial margin automatically a trading expense?",
        "Ký quỹ ban đầu có tự là chi phí giao dịch không?",
      ),
      p(
        "No. It ties up liquidity. Separately recognize any actual fees or funding costs.",
        "Không. Nó làm tiền bị giữ; phí và chi phí vốn thực có thì tính riêng.",
      ),
    ],
    [
      p(
        "Can assets worth 100 with a 15% haircut cover 90 of collateral need?",
        "Tài sản trị giá 100 bị khấu trừ 15% có đủ nộp yêu cầu 90 không?",
      ),
      p(
        "No: eligible value is 85, even assuming acceptance and timely transfer.",
        "Không: giá trị đủ chuẩn là 85 dù được chấp nhận và chuyển kịp.",
      ),
    ],
    [
      p(
        "Is a profitable terminal hedge necessarily fundable?",
        "Phòng hộ có lãi cuối kỳ có chắc đủ tiền giữ đến cuối không?",
      ),
      p(
        "No; test every earlier cutoff and the operational minimum.",
        "Không; phải thử các hạn trước đó và mức tiền dự trữ vận hành.",
      ),
    ],
    [
      p(
        "What should the memo say when no funded hedge meets the receipt target?",
        "Bản đề xuất nên ghi gì nếu mọi phương án đủ tiền đều hụt mục tiêu doanh thu?",
      ),
      p(
        "Give the funded limit and quantified shortfall, and specify who must approve revised funding or terms.",
        "Nêu giới hạn đủ tiền, mức hụt cụ thể và người phê duyệt nguồn hay điều khoản mới.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Use Hull's cases on the realities of hedging and scenario analysis for review if you have the text. The workshops here have complete price paths and deadlines.",
    "Nếu có Hull, dùng phần thực tế phòng hộ và phân tích kịch bản để ôn. Hai bài trên site có đủ đường giá và giờ chót.",
  ),
};
const { texts, review } = lessonRows(section);
const title = p(
  "Hedge performance, funding and decision controls",
  "Hiệu quả phòng hộ, nguồn tiền và kiểm soát quyết định",
);
export const derivativeControls = {
  id: derivativeControlsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 9,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "static-and-dynamic-hedge-workshop",
      title: "Workshop: Reconcile dynamic hedge P&L and cash limits",
      titleVi:
        "Ví dụ có hướng dẫn: Đối chiếu lãi lỗ phòng hộ điều chỉnh và giới hạn tiền",
      content: hedgeLedgerWorkshop[0],
      contentVi: hedgeLedgerWorkshop[1],
      estimatedMinutes: 33,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "funded-hedge-memo-practice",
      title: "Independent practice: Size a funded hedge and write the decision",
      titleVi: "Tự luyện: Chọn quy mô đủ tiền và viết đề xuất",
      content: fundingMemoPractice[0],
      contentVi: fundingMemoPractice[1],
      estimatedMinutes: 38,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
