import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { flowPractice, rebalanceWorkshop } from "./rebalancing-workshops";
import {
  investmentRebalancingId,
  investmentRebalancingReadings as r,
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
  moduleId: investmentRebalancingId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed.: §§28.1–28.4 (from pp. 932, 937, 939 and 943) for policy and allocation; §§27.5–27.6 (pp. 925–927) to place implementation and active decisions in context. Chapters 3–4 are background on trading and pooled vehicles. Shortfall and the cash-reconciliation method are developed in the lessons below.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11: mục 28.1–28.4 (lần lượt từ tr. 932, 937, 939 và 943) về chính sách và phân bổ tài sản; mục 27.5–27.6 (tr. 925–927) để đặt quyết định chủ động vào bối cảnh quản lý danh mục. Chương 3–4 cung cấp kiến thức nền về giao dịch và quỹ đầu tư. Các bài dưới đây giải thích riêng cách đo chi phí thực thi và đối chiếu dòng tiền.",
  ),
  map: p(
    "Distinguish a target from an observed weight, then specify exactly what triggers a trade. Next learn to use settled cash, finance orders and measure execution cost. All cases are fictional and VND-denominated. A spreadsheet is useful but no programming or market feed is required.",
    "Trước hết, phân biệt tỷ trọng mục tiêu với tỷ trọng thực tế, rồi xác định chính xác khi nào cần giao dịch. Sau đó học cách dùng tiền đã về tài khoản, bố trí tiền cho lệnh mua và đo chi phí thực thi. Mọi tình huống đều giả định và tính theo đồng Việt Nam. Có thể dùng bảng tính; không cần lập trình hay dữ liệu giao dịch trực tiếp.",
  ),
  concepts: [
    concept(
      "policy-and-drift",
      p(
        "Policy weights, tactical tilts and passive drift",
        "Tỷ trọng chính sách, điều chỉnh chủ động và sai lệch do giá",
      ),
      r.policy,
      p(
        "Read the summary on strategic allocation and implementation. Explain why market movement need not change the policy itself.",
        "Đọc tóm tắt về phân bổ chiến lược và triển khai. Giải thích vì sao biến động thị trường chưa phải là lý do đổi chính sách.",
      ),
      [
        [
          p("Distinguish three weights", "Phân biệt ba loại tỷ trọng"),
          p(
            "The strategic target is the long-run allocation approved under the investment policy. An authorized tactical tilt is a deliberate, temporary deviation; it needs a limit, authority and review date. The actual weight is the asset's current market value divided by the portfolio's current net value on the same valuation basis. An actual weight can differ from the target even when nobody has traded. A policy benchmark can still use strategic weights while the account reports actual exposure; the two answer different questions.",
            "Tỷ trọng chiến lược là mức phân bổ dài hạn đã được phê duyệt trong chính sách đầu tư. Điều chỉnh chiến thuật là việc tạm thời lệch khỏi mục tiêu có chủ đích; cần quy định giới hạn, người có thẩm quyền và ngày xem xét lại. Tỷ trọng thực tế bằng giá trị thị trường hiện tại của khoản đầu tư chia cho giá trị tài sản ròng hiện tại của danh mục, trên cùng cơ sở định giá. Tỷ trọng thực tế có thể lệch mục tiêu dù không ai đặt lệnh. Danh mục chuẩn chính sách vẫn có thể dùng tỷ trọng chiến lược, còn báo cáo rủi ro của tài khoản dùng tỷ trọng thực tế; hai con số phục vụ hai mục đích khác nhau.",
          ),
        ],
        [
          p(
            "Prices change weights before anyone trades",
            "Giá đổi thì tỷ trọng đổi ngay cả khi chưa giao dịch",
          ),
          p(
            "With no flows and comparable sleeve returns, the new weight is the sleeve's starting value times its growth factor divided by the total of those updated values. If stocks start at 60 and bonds at 40, and only stocks gain 10%, the new stock weight is 66/106, or 62.26%, a drift of 2.26 percentage points. A drift is measured against the stated target; it is not itself a trade instruction or evidence of an intentional tilt. Use marks from the same time and currency before deciding that a breach is real.",
            "Khi không có dòng tiền vào ra và tỷ suất các nhóm tài sản được đo cùng cách, lấy giá trị đầu kỳ từng nhóm nhân với hệ số tăng của nhóm đó, rồi chia cho tổng giá trị mới. Nếu cổ phiếu ban đầu là 60, trái phiếu là 40 và chỉ cổ phiếu tăng 10%, tỷ trọng cổ phiếu mới là 66/106, tức 62,26%, cao hơn mục tiêu 2,26 điểm phần trăm nếu mục tiêu ban đầu là 60%. Mức lệch này chưa phải lệnh giao dịch, cũng không chứng minh người quản lý đã chủ động tăng tỷ trọng. Trước khi kết luận vượt giới hạn, dùng giá cùng thời điểm và quy về cùng đồng tiền.",
          ),
        ],
      ],
    ),
    concept(
      "bands-and-resets",
      p(
        "Review dates, tolerance bands and reset rules",
        "Lịch rà soát, biên cho phép và mức đưa về",
      ),
      r.bands,
      p(
        "Read the public summary on practical allocation constraints. Compare execution feasibility with a decision based only on weights.",
        "Đọc tóm tắt công khai về các ràng buộc khi phân bổ tài sản. So sánh khả năng thực hiện với một quyết định chỉ dựa trên tỷ trọng.",
      ),
      [
        [
          p(
            "Separate when to check from when to trade",
            "Tách thời điểm kiểm tra khỏi điều kiện giao dịch",
          ),
          p(
            "A calendar rule can require a reset on scheduled dates, while a band rule trades only after weights pass a limit; a hybrid checks the band at specified dates or alerts. A target of 55% with an absolute tolerance of five percentage points gives 50% to 60%. A relative tolerance of 5% of the target would instead be 52.25% to 57.75%. State whether endpoints count as within range. Under inclusive bands, precisely 60% is allowed; use the unrounded weight and a defined numerical tolerance rather than a rounded dashboard number.",
            "Quy tắc theo lịch có thể yêu cầu đưa danh mục về mức quy định vào các ngày đã định. Quy tắc theo biên chỉ kích hoạt giao dịch khi tỷ trọng vượt giới hạn; cách kết hợp có thể kiểm tra biên theo lịch hoặc khi có cảnh báo. Mục tiêu 55% với biên tuyệt đối năm điểm phần trăm cho khoảng 50% đến 60%. Nếu biên là 5% của chính tỷ trọng mục tiêu, khoảng chỉ từ 52,25% đến 57,75%. Chính sách phải ghi rõ có chấp nhận hai đầu mút không. Nếu có, đúng 60% vẫn hợp lệ; dùng tỷ trọng chưa làm tròn và sai số tính toán đã quy định, không dựa vào số hiển thị đã làm tròn.",
          ),
        ],
        [
          p(
            "A breach does not specify the destination",
            "Vượt biên không tự quyết định phải đưa về mức nào",
          ),
          p(
            "Policy may require a full reset to target or allow a trade to an edge or to an inner buffer. Edge trades generally cost less immediately when fees grow with trade size, but leave little room for another move. A target reset purchases more buffer at higher immediate cost; neither choice guarantees better investment performance. Narrow bands usually require more interventions for the same price path; wider ones tolerate greater policy deviation. Record the observation time, cause, required cure, deadline, and who can approve a temporary exception.",
            "Chính sách có thể bắt buộc về đúng mục tiêu, hoặc cho phép đưa về mép biên hay một mức nằm sâu hơn trong biên. Giao dịch vừa đủ tới mép thường ít tốn phí ngay nếu phí tăng theo giá trị lệnh, nhưng chỉ cần giá nhích thêm là có thể lại vượt. Đưa về mục tiêu tạo thêm khoảng đệm, đổi lại phải giao dịch nhiều hơn; không cách nào bảo đảm sinh lời tốt hơn. Cùng một diễn biến giá, biên hẹp thường buộc can thiệp nhiều hơn; biên rộng chấp nhận sai lệch lớn hơn. Cần ghi giờ quan sát, nguyên nhân, mức phải đưa về, hạn xử lý và người được duyệt ngoại lệ.",
          ),
        ],
      ],
    ),
    concept(
      "cash-flows",
      p(
        "Rebalancing with contributions and withdrawals",
        "Tái cân bằng bằng tiền nộp và tiền rút",
      ),
      r.flows,
      p(
        "Find the alternatives to selling an overweight asset. Identify when a new contribution can replace a sale.",
        "Tìm các cách điều chỉnh không cần bán tài sản đang vượt tỷ trọng. Xác định lúc nào khoản nộp mới có thể thay cho lệnh bán.",
      ),
      [
        [
          p(
            "Use available flows before creating offsetting trades",
            "Tận dụng dòng tiền sẵn có trước khi vừa bán vừa mua",
          ),
          p(
            "A settled contribution can fund a purchase in an underweight sleeve; a withdrawal can be funded from an overweight sleeve if proceeds settle in time. Both flows change total portfolio value as well as sleeve values, so update the denominator. If stocks are worth E, total value before the deposit is V, and the entire fee-free deposit buys bonds, the new stock weight is E/(V+C). To get down to an upper band U without selling stocks, C must be at least E/U − V if currently above the band. Include purchase fees and any retained cash according to policy before deciding that the flow is sufficient.",
            "Tiền nộp đã về tài khoản có thể dùng mua nhóm tài sản đang thiếu tỷ trọng. Khoản rút có thể lấy từ nhóm đang thừa tỷ trọng nếu tiền bán về kịp. Cả hai đều làm đổi tổng giá trị danh mục, nên không được giữ nguyên mẫu số. Nếu cổ phiếu có giá trị E, danh mục trước khi nộp là V và toàn bộ tiền nộp C được dùng mua trái phiếu không mất phí, tỷ trọng cổ phiếu mới là E/(V+C). Khi đang vượt giới hạn trên U, muốn về biên mà không bán cổ phiếu thì C phải ít nhất bằng E/U − V. Trước khi kết luận đủ tiền, hãy tính thêm phí mua và xác định chính sách tính phần tiền mặt giữ lại như thế nào.",
          ),
        ],
        [
          p(
            "Separate a forecast from settled funds",
            "Tách tiền dự kiến khỏi tiền đã dùng được",
          ),
          p(
            "A promised transfer is not available cash. Check receipt time, order and settlement timing, and the policy deadline. A deposit expected tomorrow cannot cure a breach that must be corrected today unless an authorized exception changes the deadline. When a transfer does arrive, take a fresh valuation and test the effect under the same band and cash classification. If it is late or too small, escalate or trade as policy requires. This preserves a record of the original breach rather than pretending the portfolio was compliant all along.",
            "Khoản chuyển tiền được báo trước chưa phải tiền có thể sử dụng. Hãy kiểm tra lúc tiền về, thời điểm đặt lệnh và thanh toán, cùng hạn xử lý theo chính sách. Nếu phải xử lý vượt biên hôm nay, không thể lấy tiền dự kiến về ngày mai làm căn cứ kết luận đã xử lý, trừ khi người có thẩm quyền cho phép dời hạn. Khi tiền thực sự về, định giá lại và kiểm tra theo cùng biên và cùng cách phân loại tiền mặt. Nếu tiền về muộn hoặc không đủ, báo người phụ trách hoặc giao dịch theo chính sách. Giữ lại hồ sơ lần vượt biên thay vì coi như danh mục luôn đạt yêu cầu.",
          ),
        ],
      ],
    ),
    concept(
      "net-trades-and-turnover",
      p(
        "Funding trades, turnover and post-fee weights",
        "Tiền cho lệnh mua, vòng quay và tỷ trọng sau phí",
      ),
      r.turnover,
      p(
        "Use the discussion of turnover and implementation drag to explain why a frictionless rebalance is not a realized result.",
        "Đọc phần nói về giao dịch thường xuyên và chi phí thực thi. Giải thích vì sao kết quả tái cân bằng giả định không phí không phải kết quả thực tế.",
      ),
      [
        [
          p(
            "Reconcile cash before reporting weights",
            "Đối chiếu tiền trước khi báo tỷ trọng",
          ),
          p(
            "Without outside cash or price moves, buying transfers money from cash to assets; selling does the reverse. Fees reduce total value. With fee rates f_s and f_b, a gross sale S yields S(1−f_s), while a gross purchase B costs B(1+f_b). For zero starting and ending cash these must be equal. Thus B=S(1−f_s)/(1+f_b). Ending net value is V−S+B, equivalently V minus both fees. To find a trade for a required stock weight, solve (E−S)/(V−S+B)=target with a formula or spreadsheet Goal Seek. Verify that the sale is feasible, cash reconciles and both ending weights are legal.",
            "Khi không có tiền từ bên ngoài và giá không đổi, mua chuyển tiền mặt thành tài sản, còn bán làm ngược lại. Phí làm giảm tổng giá trị. Nếu tỷ lệ phí bán là f_s và phí mua là f_b, bán với giá trị gộp S thu ròng S(1−f_s), còn mua giá trị gộp B phải chi B(1+f_b). Nếu đầu và cuối đều không giữ tiền mặt, hai số tiền phải bằng nhau. Suy ra B=S(1−f_s)/(1+f_b). Giá trị ròng cuối là V−S+B, cũng chính là V trừ hai khoản phí. Để tìm lệnh bán đưa cổ phiếu về đúng tỷ trọng, dùng công thức hoặc Goal Seek với (E−S)/(V−S+B)=mức cần đạt. Sau đó kiểm tra có đủ vị thế để bán, tiền khớp và cả hai tỷ trọng cuối đều hợp lệ.",
          ),
        ],
        [
          p(
            "State the turnover convention and denominator",
            "Ghi rõ cách đo vòng quay và mẫu số",
          ),
          p(
            "This unit reports gross two-way traded value as (S+B)/V, using value just before the modeled trade. Half-gross is (S+B)/(2V), a different number. Other reports may use the smaller of purchases and sales or a different asset denominator; compare only like with like. Turnover measures activity, not the fee rate or the entire implementation cost. Exclude cash deposits as trades themselves, but count resulting orders if they fall within the chosen trade window. Use full precision for limit tests, then round the report.",
            "Chương này đo tỷ lệ giao dịch hai chiều bằng (S+B)/V, trong đó V là giá trị ngay trước lệnh đang mô phỏng. Lấy một nửa giá trị giao dịch hai chiều thì được (S+B)/(2V), là một con số khác. Có báo cáo dùng số nhỏ hơn giữa mua và bán hoặc dùng mẫu số khác; chỉ so sánh khi cùng cách tính. Vòng quay đo mức giao dịch, không phải tỷ lệ phí hay toàn bộ chi phí thực thi. Bản thân việc nộp tiền không phải lệnh giao dịch, nhưng lệnh phát sinh từ khoản nộp vẫn được tính nếu nằm trong kỳ đo. Dùng số chưa làm tròn để kiểm tra giới hạn, rồi mới làm tròn khi báo cáo.",
          ),
        ],
      ],
    ),
    concept(
      "execution-shortfall",
      p(
        "Execution timing, liquidity and implementation shortfall",
        "Thời điểm đặt lệnh, thanh khoản và chi phí thực thi",
      ),
      r.execution,
      p(
        "Read the public discussion of trade execution and evaluation. Distinguish explicit fees, fill prices and the opportunity cost of unfilled orders.",
        "Đọc phần công khai về thực hiện và đánh giá lệnh. Phân biệt phí ghi riêng, giá khớp và chi phí cơ hội của phần chưa khớp.",
      ),
      [
        [
          p(
            "The decision price is a benchmark, not a promise",
            "Giá lúc quyết định là mốc so sánh, không phải giá chắc chắn khớp",
          ),
          p(
            "Implementation shortfall compares a paper trade made at a specified decision price with what actually happens. For a buy of Q shares with q filled at average price P, decision price D and a final mark M, the cost in currency is q(P−D)+(Q−q)(M−D)+explicit fees. A sale uses the opposite sign on both price terms, with fees still added. The fill term includes price movement and trading effects relative to the decision benchmark; it does not identify market impact on its own. The unfilled component is a marked opportunity cost, not a fee and not a cash debit.",
            "Đo chi phí thực thi bằng cách so kết quả giả định nếu giao dịch ngay ở giá lúc quyết định với kết quả thực tế. Với lệnh mua Q cổ phiếu, khớp q cổ phiếu ở giá bình quân P, giá lúc quyết định D và giá đánh dấu cuối kỳ M, chi phí tính theo tiền là q(P−D)+(Q−q)(M−D)+phí ghi riêng. Với lệnh bán, đảo dấu hai phần chênh lệch giá nhưng vẫn cộng phí. Phần đã khớp phản ánh cả biến động giá lẫn tác động của giao dịch so với mốc ban đầu; không thể chỉ từ đó suy ra phần tác động riêng của lệnh lên giá. Phần chưa khớp là chi phí cơ hội theo giá cuối kỳ, không phải phí hay tiền bị trừ khỏi tài khoản.",
          ),
        ],
        [
          p(
            "Control the trade and record the residual exposure",
            "Kiểm soát lệnh và ghi nhận phần rủi ro còn lại",
          ),
          p(
            "Large or illiquid orders may not fill at the marks used in a worksheet. A limit price can protect the price on filled shares but cannot guarantee completion; faster execution may incur wider spreads or more price impact. Compare order size with available liquidity and cash deadlines before placing the order. After trading, record timestamp, quantities, fills, fees and unfilled shares. Recalculate actual holdings at comparable marks. Explain a delay or exception rather than claiming a perfect reset from the original ticket.",
            "Lệnh lớn hoặc tài sản kém thanh khoản có thể không khớp ở mức giá dùng trong bảng tính. Lệnh giới hạn giúp kiểm soát giá phần đã khớp nhưng không bảo đảm khớp hết; muốn thực hiện nhanh có thể phải chấp nhận chênh lệch mua bán lớn hơn hoặc tự đẩy giá đi xa hơn. Trước khi đặt lệnh, so quy mô với thanh khoản và hạn cần tiền. Sau giao dịch, ghi thời điểm, khối lượng, giá khớp, phí và số lượng chưa khớp. Tính lại vị thế theo giá có thể so sánh. Nếu xử lý chậm hoặc áp dụng ngoại lệ, giải thích rõ thay vì lấy lệnh dự kiến làm bằng chứng đã về đúng mức.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Does an equity rally prove a tactical tilt?",
        "Cổ phiếu tăng mạnh có chứng minh đã chủ động nâng tỷ trọng không?",
      ),
      p(
        "No. With unchanged holdings, relative prices alone can move weights. Look for an authorized decision and actual positions.",
        "Không. Ngay cả khi giữ nguyên số lượng, giá tương đối thay đổi vẫn làm tỷ trọng đổi. Cần kiểm tra quyết định được phê duyệt và vị thế thực tế.",
      ),
    ],
    [
      p(
        "At 60.004% with a 60% inclusive ceiling, is the account compliant?",
        "Tỷ trọng 60,004% gặp trần 60% có chấp nhận đầu mút thì có đạt không?",
      ),
      p(
        "No under the stated mathematical band. A display of 60.00% does not override the unrounded weight.",
        "Không theo điều kiện đã nêu. Hiển thị 60,00% không làm tỷ trọng chưa làm tròn trở nên hợp lệ.",
      ),
    ],
    [
      p(
        "Does a 16:00 expected transfer cure a breach due at noon?",
        "Dự kiến nhận tiền lúc 16 giờ có xử lý được lần vượt biên phải khắc phục trước 12 giờ không?",
      ),
      p(
        "No without an authorized deadline change. Use cash available by noon or follow the policy's trade and escalation rules.",
        "Không, trừ khi có phê duyệt dời hạn. Phải dùng nguồn tiền thực sự có trước 12 giờ hoặc giao dịch và báo cáo theo chính sách.",
      ),
    ],
    [
      p(
        "Why does a sale and a purchase of equal gross amounts run out of cash when both charge fees?",
        "Vì sao bán và mua cùng giá trị gộp lại thiếu tiền khi cả hai đều có phí?",
      ),
      p(
        "Net sale proceeds fall below the gross amount and the purchase costs more than that amount. Adjust size or use authorized available cash.",
        "Tiền bán thu ròng thấp hơn giá trị gộp, còn tổng tiền trả khi mua cao hơn giá trị đó. Phải đổi quy mô hoặc dùng tiền được phép sử dụng.",
      ),
    ],
    [
      p(
        "Buy for 49 and sell for 51 on initial value 1,000. What are two-way and half-gross turnover?",
        "Mua 49, bán 51 trên tổng giá trị đầu là 1.000. Tỷ lệ hai chiều và một nửa giá trị hai chiều là bao nhiêu?",
      ),
      p(
        "10% two-way and 5% half-gross. Neither percentage is a fee.",
        "Lần lượt 10% và 5%. Không tỷ lệ nào là phí.",
      ),
    ],
    [
      p(
        "A sell order fills below the decision price. Is the fill contribution a cost or benefit?",
        "Lệnh bán khớp thấp hơn giá lúc quyết định. Phần đã khớp tạo chi phí hay lợi ích?",
      ),
      p(
        "A positive cost: each filled share earns less than the decision benchmark. An unfilled portion and fees are measured separately.",
        "Chi phí dương: mỗi cổ phiếu bán được thu ít hơn theo mốc lúc quyết định. Phần chưa khớp và phí được tính riêng.",
      ),
    ],
    [
      p(
        "Which reset leaves more room for another small rally: to the upper edge or to target?",
        "Đưa về mép trên hay về mục tiêu sẽ còn dư địa hơn nếu cổ phiếu tăng thêm?",
      ),
      p(
        "Target, when inside the band. It costs more now under proportional trading fees; that does not make it universally better.",
        "Về mục tiêu nếu mục tiêu nằm trong biên. Với phí theo tỷ lệ, cách này tốn hơn ngay lúc giao dịch; không có nghĩa luôn tốt hơn.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "If you have the textbook, use the Chapter 28 end questions on policy and asset allocation. Apply the same policy to both workshops and justify any exception. The seven checks above can be used without buying the book.",
    "Nếu có giáo trình, làm thêm câu hỏi cuối Chương 28 về chính sách và phân bổ tài sản. Áp dụng đúng chính sách trong mỗi bài thực hành và giải thích nếu cần ngoại lệ. Bảy câu tự kiểm phía trên không đòi hỏi phải mua sách.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Portfolio implementation and rebalancing",
  "Triển khai và tái cân bằng danh mục",
);
export const investmentRebalancing = {
  id: investmentRebalancingId,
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
      key: "funded-reset-workshop",
      title: "Workshop: Reconcile a funded rebalance after fees",
      titleVi: "Ví dụ có hướng dẫn: Đối chiếu giao dịch tái cân bằng sau phí",
      content: rebalanceWorkshop[0],
      contentVi: rebalanceWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "flows-and-execution-practice",
      title: "Independent practice: Test settled cash and execution",
      titleVi: "Tự luyện: Kiểm tra tiền đã về và chi phí thực thi",
      content: flowPractice[0],
      contentVi: flowPractice[1],
      estimatedMinutes: 31,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
