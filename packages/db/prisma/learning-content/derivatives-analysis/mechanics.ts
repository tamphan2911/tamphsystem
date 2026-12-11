import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { forwardWorkshop, marginPractice } from "./mechanics-workshops";
import {
  derivativeMechanicsId,
  derivativeMechanicsReadings as r,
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
  moduleId: derivativeMechanicsId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: Chapter 1 (pp. 23–45), especially exchange and OTC markets, forwards/futures, options and hedgers; Chapter 2 (pp. 46–69), especially §§2.2, 2.4, 2.5, 2.6, 2.7 and 2.11. Use the book's printed pages and do not substitute the U.S. edition's numbering.",
    "Hull, ấn bản quốc tế thứ 11: Chương 1 (tr. 23–45), tập trung vào thị trường tập trung và OTC, hợp đồng kỳ hạn và tương lai, quyền chọn và phòng hộ; Chương 2 (tr. 46–69), tập trung các mục 2.2, 2.4, 2.5, 2.6, 2.7 và 2.11. Dùng số trang in trong sách, không dùng số trang của ấn bản Hoa Kỳ.",
  ),
  map: p(
    "Read a contract and identify the direction of cash before attempting a price model. Then check settlement dates and margin under stress. The workshops use fictional contracts with an explicitly stated VND multiplier and margin policy. Work by hand or in a spreadsheet; no brokerage account or code is needed.",
    "Tập đọc hợp đồng và xác định bên thu, bên chi trước khi học mô hình định giá. Sau đó kiểm tra lịch thanh toán và ký quỹ khi giá biến động. Hai bài thực hành dùng hợp đồng giả định, ghi rõ hệ số nhân bằng đồng Việt Nam và quy tắc ký quỹ. Có thể tính tay hoặc dùng bảng tính; không cần tài khoản giao dịch hay lập trình.",
  ),
  concepts: [
    concept(
      "rights-and-obligations",
      p(
        "Derivatives, underlying exposure and obligations",
        "Công cụ phái sinh, tài sản cơ sở và nghĩa vụ hai bên",
      ),
      r.obligations,
      p(
        "Read the first comparison of forwards and futures in the recitation notes. Separate an agreement to trade from ownership of the underlying.",
        "Đọc phần đầu của ghi chú bài tập so sánh kỳ hạn và tương lai. Phân biệt cam kết giao dịch với việc đang sở hữu tài sản cơ sở.",
      ),
      [
        [
          p(
            "Identify what moves the contract's value",
            "Xác định đại lượng làm giá trị hợp đồng thay đổi",
          ),
          p(
            "A derivative has cash flows or a value linked to an underlying asset, rate, index or other reference. A forward fixes terms for a future exchange: the long agrees to buy and the short to sell. A futures contract likewise creates obligations, but exchange-standardized contracts generally settle gains and losses along the way. An option buyer acquires a right subject to contract terms; its writer must perform if exercise or settlement requires it. The option premium is the price of that right, not a refundable margin deposit.",
            "Dòng tiền hoặc giá trị của công cụ phái sinh phụ thuộc vào tài sản, lãi suất, chỉ số hoặc đại lượng tham chiếu. Hợp đồng kỳ hạn ấn định điều kiện giao dịch trong tương lai: bên mua cam kết mua, bên bán cam kết bán. Hợp đồng tương lai cũng tạo nghĩa vụ, nhưng hợp đồng chuẩn hóa trên sở thường thanh toán lãi lỗ trong thời gian còn mở. Bên mua quyền chọn có quyền theo điều khoản; bên bán quyền phải thực hiện nếu quyền được sử dụng hoặc hợp đồng yêu cầu thanh toán. Phí quyền chọn là giá mua quyền, không phải tiền ký quỹ có thể nhận lại.",
          ),
        ],
        [
          p(
            "Separate contractual payoff from the whole business",
            "Tách khoản lãi lỗ hợp đồng khỏi kết quả của cả giao dịch",
          ),
          p(
            "For quantity Q and an agreed delivery price K, a long forward's terminal value relative to buying at final spot S is Q×(S−K); the short has the negative of that amount. With physical settlement the parties exchange the asset and Q×K, not that exchange plus a separate payoff. An importer exposed to a rise in VND per USD can offset part of that exposure with a long USD forward. A lower spot can mean a loss relative to spot on the forward but also a cheaper unhedged portion of the invoice. A stand-alone derivative loss is not proof that the hedge failed.",
            "Với khối lượng Q, giá giao đã thỏa thuận K và giá giao ngay cuối kỳ S, lợi ích cuối kỳ của bên mua kỳ hạn so với mua giao ngay là Q×(S−K); bên bán có dấu ngược lại. Nếu giao tài sản thật, hai bên trao đổi tài sản và Q×K, không cộng thêm một khoản lãi lỗ riêng vào dòng tiền đó. Nhà nhập khẩu chịu rủi ro số đồng trên một USD tăng có thể mua USD kỳ hạn để bù một phần rủi ro. Khi tỷ giá giảm, kỳ hạn có thể bất lợi so với giao ngay nhưng phần hóa đơn chưa phòng hộ cũng rẻ hơn. Không thể chỉ nhìn lỗ của hợp đồng rồi kết luận phòng hộ thất bại.",
          ),
        ],
      ],
    ),
    concept(
      "quotes-and-multipliers",
      p(
        "Contract specifications, quote units and tick value",
        "Quy cách hợp đồng, đơn vị yết giá và giá trị một bước giá",
      ),
      r.terms,
      p(
        "Find which terms the exchange standardizes. Write down the contract size, unit and delivery-related fields before calculating a cash value.",
        "Tìm các điều khoản do sở giao dịch chuẩn hóa. Ghi quy mô, đơn vị và các mốc giao nhận trước khi đổi ra số tiền.",
      ),
      [
        [
          p(
            "Read the ticket before multiplying",
            "Đọc phiếu giao dịch trước khi nhân",
          ),
          p(
            "Record the underlying, quote, contract quantity or cash multiplier, expiry, settlement method, signed contract count and price. The contract multiplier converts one reference-price point to cash for one contract. For an index quote of 1,200 and a multiplier of 100,000 VND per point, the quoted notional of one contract is 120 million VND. This is a scale for exposure, not the cash paid upfront. For a commodity quoted per tonne, multiply by tonnes per contract; do not multiply by a separate cash factor if quantity already performs the conversion.",
            "Ghi tài sản cơ sở, cách yết giá, quy mô hoặc hệ số nhân, ngày đáo hạn, cách thanh toán, số hợp đồng có dấu và mức giá. Hệ số nhân quy một điểm giá tham chiếu ra tiền cho một hợp đồng. Nếu chỉ số ở 1.200 điểm và hệ số 100.000 đồng mỗi điểm, quy mô danh nghĩa theo giá yết của một hợp đồng là 120 triệu đồng. Con số này cho biết quy mô chịu rủi ro, không phải tiền trả ngay. Nếu hàng hóa yết theo tấn, nhân số tấn mỗi hợp đồng; không nhân thêm lần nữa nếu quy mô đã làm nhiệm vụ quy đổi.",
          ),
        ],
        [
          p(
            "A tick is a price increment, not a cash unit",
            "Bước giá là độ dịch giá, không phải số tiền",
          ),
          p(
            "If the minimum quote increment is 0.5 point, its cash value is 0.5 × the multiplier, or 50,000 VND in the example. A move of 2 points is four ticks. For a fixed position, signed P&L equals signed contracts × multiplier × price change: use a positive count for long and a negative one for short. Tick counting and direct multiplication must agree. Do not treat a quoted index of 1,200 as VND per contract or infer live exchange rules from a teaching specification.",
            "Nếu giá chỉ nhích theo bội của 0,5 điểm, giá trị một bước bằng 0,5 nhân hệ số, tức 50.000 đồng trong ví dụ. Thay đổi hai điểm là bốn bước. Với vị thế không đổi, lãi lỗ bằng số hợp đồng có dấu nhân hệ số rồi nhân mức thay đổi giá: mua ghi dương, bán ghi âm. Đếm số bước rồi quy ra tiền phải cho cùng kết quả với nhân trực tiếp. Không đọc chỉ số 1.200 thành 1.200 đồng trên mỗi hợp đồng, cũng không lấy quy cách giả định làm quy định của sở thật.",
          ),
        ],
      ],
    ),
    concept(
      "clearing-and-collateral",
      p(
        "Bilateral credit risk, central clearing and collateral",
        "Rủi ro đối tác song phương, bù trừ tập trung và tài sản bảo đảm",
      ),
      r.clearing,
      p(
        "Read the netting diagram and the adjacent explanation of collateral. Say which exposures change when a CCP steps in.",
        "Xem sơ đồ bù trừ ròng và phần giải thích tài sản bảo đảm bên cạnh. Nêu rủi ro đối tác thay đổi thế nào khi có CCP.",
      ),
      [
        [
          p(
            "An exchange and a clearing house play different roles",
            "Sở giao dịch và đơn vị bù trừ có vai trò khác nhau",
          ),
          p(
            "A trading venue matches or organizes trades. A central counterparty (CCP) interposes itself for eligible cleared transactions, so clearing members face it instead of each original counterparty. A client may still deal through its broker or clearing member. Bilateral OTC forwards can tailor quantity and date; the parties then need to manage counterparty exposure through agreed terms, collateral or netting if available. Some OTC contracts can be cleared, so OTC does not by itself mean uncollateralized or bilateral forever.",
            "Nơi giao dịch tổ chức hoặc khớp lệnh. Với giao dịch đủ điều kiện bù trừ, đối tác bù trừ trung tâm (CCP) đứng giữa: thành viên bù trừ đối mặt với CCP thay vì từng bên giao dịch ban đầu. Khách hàng vẫn có thể phải qua môi giới hoặc thành viên bù trừ. Hợp đồng kỳ hạn OTC song phương có thể tùy chỉnh số lượng và ngày giao; hai bên cần quản lý rủi ro đối tác qua điều khoản, tài sản bảo đảm hoặc bù trừ ròng nếu có. Một số hợp đồng OTC cũng được bù trừ tập trung, nên OTC không mặc nhiên là không có bảo đảm hay luôn giao dịch song phương.",
          ),
        ],
        [
          p(
            "Clearing lowers some risks without removing them",
            "Bù trừ làm giảm một số rủi ro nhưng không xóa hết",
          ),
          p(
            "Netting can reduce offsetting obligations where the rules permit it. Initial margin protects against potential adverse moves while a defaulted position is closed; variation cash reflects current mark changes. Clearing does not remove your market loss or the need to meet cash calls, and it concentrates risks in the clearing system. A zero value when an at-market forward is initiated is not zero notional, zero credit exposure over its life or zero risk of loss.",
            "Nếu quy tắc cho phép, bù trừ ròng giúp giảm các nghĩa vụ đối ứng. Ký quỹ ban đầu tạo khoản đệm cho biến động bất lợi trong thời gian xử lý vị thế vỡ nợ; khoản thanh toán biến đổi phản ánh thay đổi giá đang ghi nhận. Bù trừ không xóa lỗ thị trường hay nghĩa vụ nộp tiền, đồng thời tập trung rủi ro vào hệ thống bù trừ. Hợp đồng kỳ hạn ký theo giá thị trường có thể có giá trị ban đầu bằng không, nhưng không có nghĩa quy mô, rủi ro đối tác về sau hay khả năng lỗ cũng bằng không.",
          ),
        ],
      ],
    ),
    concept(
      "daily-margin",
      p(
        "Daily settlement and funding a margin call",
        "Thanh toán hằng ngày và thu xếp tiền khi bị gọi ký quỹ",
      ),
      r.daily,
      p(
        "Focus on the margin chain and official settlement marks. The cash thresholds and time limits in our practice case are fictional, not UK or Vietnamese rules.",
        "Tập trung vào các bên chuyển tiền ký quỹ và giá thanh toán chính thức. Ngưỡng tiền và thời hạn trong bài là giả định, không phải quy định của Anh hay Việt Nam.",
      ),
      [
        [
          p("Keep three entries separate", "Ghi riêng ba loại con số"),
          p(
            "In this simplified customer ledger, initial margin is the amount posted on opening; maintenance margin is the threshold for a call; daily variation P&L is the adjustment from the previous settlement, or from the trade quote on opening day. Define the call rule before starting: in our exercise a balance strictly below maintenance is topped up to initial. A margin top-up is a transfer from free cash to the margin account, not another loss. Unless the instructions say otherwise, retain all credits and postings in the ledger until exit.",
            "Trong sổ ký quỹ đơn giản của khách hàng, ký quỹ ban đầu là số phải nộp khi mở vị thế; ký quỹ duy trì là ngưỡng phát sinh yêu cầu nộp thêm; lãi lỗ hằng ngày tính từ giá thanh toán trước đó, hoặc từ giá khớp nếu là ngày mở. Phải ghi quy tắc gọi ký quỹ trước khi tính: trong bài, số dư thấp hơn mức duy trì thì nộp thêm cho đủ mức ban đầu. Khoản nộp thêm chuyển tiền từ phần dùng tự do vào tài khoản ký quỹ, không phải lỗ lần thứ hai. Nếu đề không nói khác, giữ các khoản lãi và tiền nộp trong sổ cho đến khi đóng vị thế.",
          ),
        ],
        [
          p(
            "Same ending quote, different funding needs",
            "Cùng giá cuối nhưng có thể cần số tiền khác nhau",
          ),
          p(
            "With a fixed position through exit, the changes telescope: cumulative nominal P&L equals signed contracts × multiplier × (exit price − entry price). Two paths with that same difference can have very different interim losses and calls. Later credits cannot fund an earlier call unless other cash is available in time. A position may have to close early under broker rules if funding fails; its realized exit then differs from the planned exit. Interest, fees and changes to position size break a simple comparison of net results.",
            "Nếu giữ nguyên vị thế tới lúc đóng, cộng các chênh lệch hằng ngày sẽ còn giá thoát trừ giá vào. Lãi lỗ danh nghĩa lũy kế bằng số hợp đồng có dấu nhân hệ số và nhân chênh lệch đó. Hai đường giá có cùng điểm đầu và cuối vẫn có thể tạo lỗ tạm thời và yêu cầu nộp thêm rất khác nhau. Lãi ghi có về sau không trả được yêu cầu nộp trước đó nếu không có nguồn tiền về đúng lúc. Theo quy tắc của bên môi giới, thiếu tiền có thể buộc đóng sớm ở mức giá khác dự kiến. Khi tính lãi vốn, phí hay thay đổi số hợp đồng, phải xét riêng các yếu tố ấy.",
          ),
        ],
      ],
    ),
    concept(
      "exit-and-delivery",
      p(
        "Offsetting, cash settlement and physical delivery",
        "Đóng vị thế, thanh toán bằng tiền và giao tài sản",
      ),
      r.delivery,
      p(
        "Compare the glossary entries for physical delivery, cash settlement, and final settlement price. Identify the extra cash or operational step each method can require.",
        "So các mục từ về giao tài sản, thanh toán bằng tiền và giá thanh toán cuối cùng. Nêu dòng tiền hoặc thao tác phát sinh riêng của từng cách.",
      ),
      [
        [
          p(
            "Check which price and date finish the contract",
            "Kiểm tra giá và ngày dùng để tất toán",
          ),
          p(
            "Physical settlement transfers the specified asset against payment, subject to delivery terms. Cash settlement uses the contract's specified reference and calculation instead of delivering the asset. A cash-settled FX hedge therefore does not by itself supply the foreign cash needed for an invoice. Last trading day, fixing time, notice date and cash receipt can differ. Match the payable's currency and timing to the contract; even the right terminal sign does not guarantee usable cash by the payment cutoff.",
            "Giao tài sản là chuyển đúng tài sản quy định để nhận tiền theo điều kiện giao nhận. Thanh toán bằng tiền dùng mức tham chiếu và cách tính trong hợp đồng thay vì giao tài sản. Vì vậy, hợp đồng phòng hộ tỷ giá thanh toán chênh lệch bằng tiền không tự cấp ngoại tệ để trả hóa đơn. Ngày giao dịch cuối, giờ chốt giá, ngày thông báo giao nhận và lúc nhận tiền có thể khác nhau. Đối chiếu đồng tiền và hạn trả với hợp đồng; đúng dấu lãi lỗ cuối kỳ vẫn chưa bảo đảm có tiền dùng đúng hạn.",
          ),
        ],
        [
          p(
            "Offset only the actual matching position",
            "Chỉ đóng bằng vị thế đối ứng đúng hợp đồng",
          ),
          p(
            "A long futures position can generally be closed by selling the same contract and expiry in matching quantity before the applicable cutoff. Selling a different month leaves two separate positions and exposure to their relative prices. A bilateral forward is not automatically extinguished by trading an offset with another bank: the two contracts may each require settlement unless they are terminated or netted under applicable terms. Write down how the hedge will be closed and where the physical or currency exposure remains.",
            "Thông thường có thể đóng vị thế mua hợp đồng tương lai bằng cách bán cùng loại, cùng tháng đáo hạn và cùng số lượng trước hạn áp dụng. Bán tháng khác tạo hai vị thế riêng và còn chịu biến động chênh lệch giá giữa hai tháng. Với kỳ hạn song phương, giao dịch ngược chiều ở ngân hàng khác không tự xóa hợp đồng cũ: hai hợp đồng có thể vẫn phải thanh toán riêng trừ khi được chấm dứt hoặc bù trừ đúng thỏa thuận. Hãy ghi cách kết thúc phòng hộ và phần hàng hóa hay ngoại tệ còn phải xử lý.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Who must perform on a long forward versus a long call?",
        "Bên mua kỳ hạn và bên mua quyền chọn mua chịu nghĩa vụ khác nhau thế nào?",
      ),
      p(
        "A forward long is obliged to settle under the contract. A call holder has the specified right, not the obligation to exercise.",
        "Bên mua kỳ hạn phải thanh toán theo hợp đồng. Bên mua quyền chọn có quyền theo điều khoản, không bắt buộc thực hiện quyền.",
      ),
    ],
    [
      p(
        "At 0.25 point per tick and 200,000 VND per point, what is one tick for two contracts?",
        "Một bước giá 0,25 điểm, mỗi điểm 200.000 đồng. Một bước của hai hợp đồng bằng bao nhiêu?",
      ),
      p(
        "100,000 VND: 2 × 0.25 × 200,000.",
        "100.000 đồng: 2 × 0,25 × 200.000.",
      ),
    ],
    [
      p(
        "The trade is centrally cleared. Does that remove the customer's price risk?",
        "Giao dịch được bù trừ tập trung. Rủi ro biến động giá của khách hàng có mất không?",
      ),
      p(
        "No. It changes counterparty arrangements; price losses and cash calls can still occur.",
        "Không. Cơ chế đối tác thay đổi, nhưng vẫn có thể lỗ do giá và phải nộp tiền.",
      ),
    ],
    [
      p(
        "If balance is exactly the maintenance requirement, does a strictly-below rule call for funding?",
        "Số dư đúng mức duy trì. Quy tắc chỉ gọi khi thấp hơn có yêu cầu nộp thêm không?",
      ),
      p(
        "No. The threshold is not breached until the balance falls below it.",
        "Không. Chỉ khi số dư thấp hơn mức duy trì mới chạm điều kiện gọi.",
      ),
    ],
    [
      p(
        "Is replenishing margin itself a second trading loss?",
        "Nộp thêm tiền ký quỹ có phải ghi lỗ giao dịch lần thứ hai không?",
      ),
      p(
        "No. It transfers money to the margin account. The marked loss is already in the balance.",
        "Không. Đó là chuyển tiền vào tài khoản ký quỹ; khoản lỗ theo giá đã nằm trong số dư.",
      ),
    ],
    [
      p(
        "Can a cash-settled FX hedge supply all dollars for an invoice by itself?",
        "Hợp đồng thanh toán chênh lệch tỷ giá có tự cung cấp đủ USD trả hóa đơn không?",
      ),
      p(
        "No. It pays or receives a net amount; arrange the required currency separately.",
        "Không. Hợp đồng chỉ thu hoặc trả khoản chênh lệch; phải thu xếp số ngoại tệ cần trả riêng.",
      ),
    ],
    [
      p(
        "Does a profitable terminal mark guarantee the position could have been held until then?",
        "Giá cuối kỳ có lãi có bảo đảm giữ được vị thế tới lúc ấy không?",
      ),
      p(
        "No. Check intermediate variation cash, collateral, funding cutoffs and risks of early closure.",
        "Không. Kiểm tra tiền lãi lỗ từng ngày, tài sản bảo đảm, hạn nộp và nguy cơ phải đóng sớm.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "With Hull, continue to the practice questions starting on pp. 42 and 67. Focus on contract obligations, quoting and the margin account. Both course workshops and these checks are original and need no paid text.",
    "Nếu có sách Hull, làm thêm các bài bắt đầu ở tr. 42 và 67. Ưu tiên nghĩa vụ theo hợp đồng, cách yết giá và sổ ký quỹ. Hai bài thực hành và các câu tự kiểm do khóa học biên soạn, không cần mua sách.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Contract mechanics, clearing and settlement",
  "Điều khoản hợp đồng, bù trừ và thanh toán",
);
export const derivativeMechanics = {
  id: derivativeMechanicsId,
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
      key: "forward-payment-workshop",
      title: "Workshop: Reconcile an importer's USD forward",
      titleVi:
        "Ví dụ có hướng dẫn: Đối chiếu hợp đồng mua USD cho nhà nhập khẩu",
      content: forwardWorkshop[0],
      contentVi: forwardWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "margin-ledger-practice",
      title: "Independent practice: Compare two daily margin paths",
      titleVi: "Tự luyện: So sánh sổ ký quỹ của hai đường giá",
      content: marginPractice[0],
      contentVi: marginPractice[1],
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
