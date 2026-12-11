import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { basisWorkshop, sizingPractice } from "./hedging-workshops";
import {
  derivativeHedgingId,
  derivativeHedgingReadings as r,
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
  moduleId: derivativeHedgingId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§3.1–3.2 (from pp. 70 and 72) for hedge direction and tradeoffs; §3.3 (from p. 75) for basis; §3.4 (from p. 79) for cross hedging and hedge ratio; §§3.5–3.6 (from pp. 84 and 89) for index hedges and rolling. Revisit §2.4 for initial margin and daily settlement.",
    "Hull, ấn bản quốc tế thứ 11: mục 3.1–3.2 (từ tr. 70 và 72) về chiều phòng hộ và đánh đổi; mục 3.3 (từ tr. 75) về chênh lệch giá cơ sở; mục 3.4 (từ tr. 79) về phòng hộ chéo và tỷ lệ phòng hộ; mục 3.5–3.6 (từ tr. 84 và 89) về phòng hộ bằng chỉ số và chuyển kỳ hạn. Xem lại mục 2.4 về ký quỹ ban đầu và thanh toán hằng ngày.",
  ),
  map: p(
    "Determine the commercial exposure first, then calculate the net price and minimum-variance size. Apply whole-contract and funding constraints before recommending a trade. The cases use fictional contracts and VND per tonne; a spreadsheet is optional.",
    "Xác định doanh nghiệp đang chịu rủi ro gì, sau đó tính giá thực nhận và quy mô làm phương sai nhỏ nhất. Kiểm tra số hợp đồng nguyên và tiền có thể nộp trước khi đề xuất giao dịch. Tình huống dùng hợp đồng giả định, giá bằng đồng mỗi tấn; có thể dùng bảng tính.",
  ),
  concepts: [
    concept(
      "hedge-direction",
      p(
        "Exposure direction, short hedges and long hedges",
        "Chiều rủi ro, phòng hộ bằng vị thế bán và vị thế mua",
      ),
      r.direction,
      p(
        "Read the explanation of a grain producer's sale hedge. Reverse the exposure to describe the hedge of a buyer with a future purchase.",
        "Đọc phần phòng hộ cho người sản xuất sắp bán hàng. Đổi chiều rủi ro để mô tả cách phòng hộ của bên sắp phải mua.",
      ),
      [
        [
          p(
            "Start from the transaction to protect",
            "Bắt đầu từ khoản thu hoặc chi muốn bảo vệ",
          ),
          p(
            "A hedge is an offset to an existing or expected exposure. A producer that will sell at a floating local price loses revenue if spot falls, so a short futures position on a positively related product can gain when that risk materializes. A processor facing a future floating-price purchase loses when spot rises and normally considers a long hedge. State quantity, pricing date, location, grade and currency. If the price is already fixed, a new futures position can create exposure instead of removing it.",
            "Phòng hộ là tạo vị thế bù cho rủi ro đang có hoặc dự kiến có. Nhà sản xuất sẽ bán theo giá địa phương biến động bị giảm doanh thu khi giá giao ngay xuống. Bán hợp đồng tương lai có giá thường biến động cùng chiều có thể lãi khi rủi ro đó xảy ra. Nhà máy sắp mua theo giá biến động chịu thiệt khi giá tăng, nên thường xem xét vị thế mua. Ghi lượng hàng, ngày chốt giá, nơi bán, phẩm cấp và đồng tiền. Nếu giá hàng đã được cố định, mở thêm hợp đồng tương lai có thể tạo rủi ro mới thay vì giảm rủi ro.",
          ),
        ],
        [
          p("Evaluate both legs together", "Đánh giá hai phần cùng nhau"),
          p(
            "A short hedge can lose on futures during a price rally while the physical sale earns more. Judge the combined receipts, relative to the intended risk reduction, not whether the derivative alone made money. A partial hedge retains some outright exposure. A quantity shortfall can turn a formerly covered hedge into an overhedge. For a producer, confirm that the quantity likely to be sold is still available before carrying the full futures position.",
            "Khi giá tăng, vị thế bán tương lai có thể lỗ trong khi bán hàng thật thu nhiều hơn. Đánh giá tổng tiền thu và mục tiêu giảm rủi ro, không xét riêng hợp đồng lãi hay lỗ. Phòng hộ một phần vẫn để lại rủi ro biến động giá. Nếu không có đủ hàng như dự kiến, lượng hợp đồng từng phù hợp có thể thành phòng hộ vượt mức. Người sản xuất cần xác nhận lượng hàng còn có thể bán trước khi giữ nguyên toàn bộ vị thế.",
          ),
        ],
      ],
    ),
    concept(
      "basis-and-effective-price",
      p(
        "Spot–futures basis and the net effective price",
        "Chênh lệch giữa giá giao ngay và giá tương lai, và giá thực nhận",
      ),
      r.basis,
      p(
        "Use the sale example in which the realized basis differs from the estimate. Keep this unit's convention b = spot minus futures.",
        "Xem ví dụ giá bán có chênh lệch thực tế khác dự tính. Giữ quy ước của chương: b bằng giá giao ngay trừ giá tương lai.",
      ),
      [
        [
          p(
            "Define the sign before interpreting a change",
            "Chốt quy ước dấu rồi mới diễn giải biến động",
          ),
          p(
            "For matched units, set basis b = S − F, using the local cash quote and the chosen futures contract at the same time. Basis strengthens when b rises (including becoming less negative). It can vary because of location, quality, currency, costs of movement or a different closing date. Even if a contract converges to its deliverable reference at expiry, it need not converge to the firm's local quote. If you change contracts, label each maturity rather than treating the entire series as one contract.",
            "Với đơn vị đã quy đổi giống nhau, đặt b = S − F: lấy giá giao ngay tại nơi doanh nghiệp giao dịch trừ giá hợp đồng tương lai đã chọn tại cùng thời điểm. Chênh lệch tăng khi b lớn lên, kể cả khi vẫn âm nhưng ít âm hơn. Vị trí, phẩm cấp, đồng tiền, chi phí vận chuyển hoặc ngày đóng khác nhau có thể làm b thay đổi. Ngay cả khi giá tương lai hội tụ về mức tham chiếu giao nhận lúc đáo hạn, giá tại nơi doanh nghiệp bán chưa chắc bằng mức đó. Khi đổi kỳ hạn, ghi rõ từng hợp đồng thay vì coi cả chuỗi là cùng một hợp đồng.",
          ),
        ],
        [
          p(
            "Derive the one-for-one price",
            "Tự tìm giá thực nhận của phòng hộ một đổi một",
          ),
          p(
            "For a seller with Q tonnes and equal futures coverage, physical revenue per tonne is S_close and short futures gain is F_open − F_close. Their sum is F_open + b_close before fees. For a one-for-one buyer, subtract the long futures gain F_close − F_open from the cash purchase cost; the same expression results. A stronger closing basis helps the seller's receipts but raises the buyer's cost. With coverage fraction h, the seller receives S_close + h×(F_open − F_close) per tonne before fees; the residual exposure is not just basis unless h=1.",
            "Nếu bán Q tấn hàng và dùng hợp đồng cho đúng Q tấn, mỗi tấn hàng thật thu S_đóng, còn vị thế bán tương lai lãi F_mở − F_đóng trên mỗi tấn. Cộng lại được F_mở + b_đóng trước phí. Với bên mua phòng hộ một đổi một, lấy tiền mua giao ngay trừ lãi vị thế mua F_đóng − F_mở cũng ra biểu thức đó. Chênh lệch cuối kỳ tăng giúp bên bán thu nhiều hơn nhưng làm chi phí bên mua tăng. Nếu chỉ phòng hộ tỷ lệ h, bên bán thu S_đóng + h×(F_mở − F_đóng) mỗi tấn trước phí; chỉ khi h bằng 1 thì rủi ro giá còn lại mới chỉ là biến động chênh lệch này.",
          ),
        ],
      ],
    ),
    concept(
      "minimum-variance",
      p(
        "Cross hedging and the minimum-variance ratio",
        "Phòng hộ chéo và tỷ lệ làm phương sai nhỏ nhất",
      ),
      r.ratio,
      p(
        "Read the cross-hedging derivation. The notes use a signed number of contracts with full-position changes; our ratio uses per-unit changes and a positive short size for a producer when correlation is positive.",
        "Đọc phần suy ra tỷ lệ phòng hộ chéo. Tài liệu dùng số hợp đồng có dấu và thay đổi giá trị cả vị thế; bài này tính theo mỗi đơn vị và ghi số bán dương cho nhà sản xuất khi tương quan dương.",
      ),
      [
        [
          p(
            "Estimate a response from comparable changes",
            "Ước lượng dựa trên các thay đổi có thể so sánh",
          ),
          p(
            "Cross hedging uses a related rather than identical underlying. In common currency per tonne over the same horizon, let ΔS and ΔF be spot and futures price changes. For a producer with positive correlation, let h be tonnes hedged per tonne of exposure, placed short. The hedged change per tonne is ΔS−hΔF. Its variance is σS² + h²σF² − 2h Cov(ΔS,ΔF). Completing the square, or setting the derivative to zero when σF>0, gives h* = Cov(ΔS,ΔF)/Var(ΔF) = ρσS/σF. A negative estimate under this convention reverses the proposed futures side; validate the data and mandate before taking that result literally.",
            "Phòng hộ chéo dùng tài sản cơ sở có liên quan nhưng không trùng hoàn toàn với hàng cần phòng hộ. Gọi ΔS và ΔF là thay đổi giá giao ngay và tương lai, theo cùng đồng tiền trên mỗi tấn và cùng kỳ. Với tương quan dương, gọi h là lượng tấn bán qua hợp đồng trên mỗi tấn cần phòng hộ. Mức thay đổi sau phòng hộ là ΔS−hΔF. Phương sai bằng σS² + h²σF² − 2h Cov(ΔS,ΔF). Nếu σF>0, hoàn thành bình phương hoặc cho đạo hàm bằng không sẽ được h* = Cov(ΔS,ΔF)/Var(ΔF) = ρσS/σF. Theo quy ước này, ước lượng âm làm đổi chiều vị thế đề xuất; kiểm tra dữ liệu và điều kiện được phép trước khi áp dụng nguyên kết quả.",
          ),
        ],
        [
          p(
            "Convert only after checking scale and assumptions",
            "Chỉ đổi sang số hợp đồng sau khi kiểm tra đơn vị và giả định",
          ),
          p(
            "Multiply h* by the exposed quantity and divide by units per contract. If you estimate the ratio from returns instead of absolute price changes, use values and contract notional consistently rather than mixing dollars and tonnes. The ratio minimizes variance under the stated covariance model, not the maximum loss, cash demand or average cost. Use paired observations with matched dates and test a different correlation; a seemingly precise ratio can move materially when the relationship changes.",
            "Nhân h* với lượng hàng chịu rủi ro rồi chia số đơn vị mỗi hợp đồng. Nếu ước lượng bằng tỷ suất thay vì thay đổi giá tuyệt đối, phải dùng giá trị và quy mô danh nghĩa nhất quán; không trộn tiền với tấn. Tỷ lệ này chỉ làm phương sai nhỏ nhất theo mô hình hiệp phương sai đã nêu, không tối thiểu hóa lỗ lớn nhất, nhu cầu tiền hay chi phí bình quân. Ghép quan sát cùng ngày và thử một mức tương quan khác; khi mối quan hệ đổi, tỷ lệ tưởng là rất chính xác có thể thay đổi đáng kể.",
          ),
        ],
      ],
    ),
    concept(
      "whole-contracts-and-funding",
      p(
        "Whole contracts, feasible size and margin funding",
        "Số hợp đồng nguyên, giới hạn quy mô và nguồn ký quỹ",
      ),
      r.funding,
      p(
        "Read §§2.1–2.2 on margin demand and immediate cash. Use it as evidence of timing risk, not as a rule for the fictional contracts.",
        "Đọc mục 2.1–2.2 về nhu cầu ký quỹ và tiền cần ngay. Dùng để hiểu rủi ro thời điểm, không áp làm quy định cho hợp đồng giả định.",
      ),
      [
        [
          p(
            "Choose from feasible integers",
            "Chọn trong các số nguyên đáp ứng điều kiện",
          ),
          p(
            "A theoretical 9.75 short contracts is not a trade. If risk is a convex quadratic of contract count and 9 and 10 are both feasible, compare them; the nearest integer minimizes the stated variance. If the cash limit rules out 10, evaluate the remaining integer sizes under the same variance model and constraints. Do not automatically round upward: the available stock, limits on overhedging and gross contracts, and trading frictions can change the feasible set. The final recommendation should report modeled reduction and risk left over.",
            "Kết quả lý thuyết bán 9,75 hợp đồng chưa phải lệnh có thể đặt. Nếu phương sai là hàm bậc hai lồi của số hợp đồng và cả 9 lẫn 10 đều khả thi, so hai phương án; số nguyên gần nghiệm nhất cho phương sai nhỏ nhất theo mô hình đã nêu. Nếu giới hạn tiền loại 10, so các số nguyên còn lại trên cùng mô hình và ràng buộc. Không tự làm tròn lên: lượng hàng có, mức cho phép phòng hộ vượt và giới hạn số hợp đồng, cùng chi phí giao dịch có thể đổi tập phương án. Khuyến nghị nên ghi mức giảm rủi ro theo mô hình và phần vẫn còn.",
          ),
        ],
        [
          p(
            "Compute when cash is required, not just at exit",
            "Tính tiền cần tại từng hạn, không chỉ lúc đóng vị thế",
          ),
          p(
            "For a short, an adverse rise of a per-unit futures quote by ΔF can require cash of N × units × ΔF. Opening collateral and later settlement cash may draw on the same limited treasury pool; do not count margin posted as cash available for another purpose. A later physical sale is not necessarily a source for today's call. Verify positions and deadlines with operational staff, stress the size and timing, and record which option is a hedge that can be held rather than just an attractive variance estimate.",
            "Với vị thế bán, giá tương lai trên mỗi đơn vị tăng ΔF có thể khiến phải nộp N × số đơn vị × ΔF. Ký quỹ lúc mở và tiền thanh toán sau đó có thể cùng lấy từ một nguồn ngân quỹ hữu hạn; không coi khoản đã nộp là tiền còn dùng được cho việc khác. Bán hàng nhận tiền sau chưa chắc trả được yêu cầu nộp hôm nay. Đối chiếu vị thế và thời hạn với người thực hiện, thử mức tiền và thời điểm bất lợi, rồi ghi phương án có thể duy trì chứ không chỉ có phương sai ước tính thấp.",
          ),
        ],
      ],
    ),
    concept(
      "expiry-roll-and-beta",
      p(
        "Expiry selection, rollover and an equity beta hedge",
        "Chọn kỳ hạn, chuyển tháng hợp đồng và phòng hộ beta cổ phiếu",
      ),
      r.roll,
      p(
        "Compare the non-roll and intra-year rolling examples. Isolate the additional relative-price exposure when the contract month changes.",
        "So ví dụ không chuyển tháng với ví dụ chuyển tháng trong năm. Chỉ ra phần rủi ro chênh lệch giá phát sinh thêm khi đổi tháng hợp đồng.",
      ),
      [
        [
          p(
            "A roll is two dated trades",
            "Chuyển kỳ hạn là hai giao dịch có thời điểm rõ",
          ),
          p(
            "Choose an expiry near enough to track the exposure but with workable liquidity and a close date before delivery obligations. If the exposure lasts beyond that contract, a short roll buys back the near contract and sells the later one. The two price levels can differ: record both fills and their spread, close each leg against its own entry, and include fees. Do not use the gap between expiries as if it were a same-contract price move. Rerun basis and funding when delivery dates or quantities change.",
            "Chọn kỳ hạn đủ gần để giá bám khoản cần phòng hộ, nhưng phải có thanh khoản và có thể đóng trước khi phát sinh nghĩa vụ giao nhận. Nếu khoản cần phòng hộ kéo dài hơn hợp đồng, người đang bán mua lại hợp đồng gần và bán hợp đồng xa. Hai giá có thể khác nhau: ghi cả hai giá khớp và chênh lệch, đối chiếu từng hợp đồng với giá vào của chính nó, rồi tính phí. Không coi chênh lệch hai kỳ hạn là biến động trong một hợp đồng. Tính lại chênh lệch cơ sở và nhu cầu tiền khi ngày hoặc số lượng giao hàng đổi.",
          ),
        ],
        [
          p(
            "Use notional, not physical units, when targeting index beta",
            "Dùng quy mô danh nghĩa khi điều chỉnh beta so với chỉ số",
          ),
          p(
            "For a portfolio valued at V, beta βP and intended beta βT, an approximate short count is (βP−βT)V divided by futures notional (index quote times multiplier). This assumes the futures return tracks the beta reference closely over the horizon. For V=1,200 million, βP=1.1, βT=0.5 and notional 120 million per contract, sell about six contracts. This targets index exposure only: sector, issuer, beta estimation and futures basis risks remain. Check funding and rebalance only under the stated limits.",
            "Với danh mục giá trị V, beta βP và beta mục tiêu βT, số hợp đồng bán xấp xỉ bằng (βP−βT)V chia quy mô danh nghĩa một hợp đồng (điểm chỉ số nhân hệ số). Công thức giả định tỷ suất hợp đồng bám sát chỉ số dùng để đo beta trong kỳ. Nếu V=1.200 triệu đồng, βP=1,1, βT=0,5 và mỗi hợp đồng danh nghĩa 120 triệu, bán khoảng sáu hợp đồng. Cách này chỉ nhắm tới rủi ro chỉ số; vẫn còn rủi ro ngành, từng mã, sai số beta và chênh lệch giá tương lai. Kiểm tra tiền và chỉ điều chỉnh trong giới hạn đã quy định.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "A processor will buy at the future floating price. Which futures side offsets a rise?",
        "Nhà máy sẽ mua theo giá biến động trong tương lai. Vị thế nào bù khi giá tăng?",
      ),
      p(
        "A long position in a closely related contract, subject to basis and timing.",
        "Vị thế mua hợp đồng có giá liên quan chặt, vẫn phải kiểm tra chênh lệch và thời điểm.",
      ),
    ],
    [
      p(
        "Does basis strengthen from −0.70 to −0.30?",
        "Chênh lệch từ −0,70 lên −0,30 có tăng không?",
      ),
      p(
        "Yes. Spot minus futures increased by 0.40, even though it stayed negative.",
        "Có. Giá giao ngay trừ giá tương lai tăng 0,40, dù vẫn âm.",
      ),
    ],
    [
      p(
        "The seller opened futures at 20 and closes at basis −0.50. With one-for-one coverage, what is the price before fees?",
        "Bên bán mở hợp đồng ở 20 và đóng khi chênh lệch −0,50. Phòng hộ một đổi một, giá trước phí bao nhiêu?",
      ),
      p(
        "19.50 per unit: opening futures plus closing basis.",
        "19,50 mỗi đơn vị: giá tương lai lúc mở cộng chênh lệch lúc đóng.",
      ),
    ],
    [
      p(
        "If correlation is zero and futures variance is positive, what is the unconstrained minimum-variance hedge?",
        "Tương quan bằng không và phương sai giá tương lai dương. Tỷ lệ phòng hộ làm phương sai nhỏ nhất khi chưa có giới hạn là bao nhiêu?",
      ),
      p(
        "Zero in this model. The unrelated position adds variance rather than offsetting it.",
        "Bằng không theo mô hình. Vị thế không liên quan làm tăng phương sai thay vì bù rủi ro.",
      ),
    ],
    [
      p(
        "Can a 180 million requirement be met by 170 million of free cash and an unverified future sale?",
        "Có thể dùng 170 triệu tiền tự do và tiền bán chưa xác nhận để đáp ứng yêu cầu 180 triệu không?",
      ),
      p(
        "Not by the stated cutoff. Resize or arrange verified timely funds.",
        "Không trước hạn đã nêu. Giảm quy mô hoặc thu xếp nguồn đã xác minh sẽ về kịp.",
      ),
    ],
    [
      p(
        "What trades roll a short hedge?",
        "Chuyển kỳ hạn cho vị thế bán cần hai lệnh gì?",
      ),
      p(
        "Buy back the old expiry and sell the new one; record both fills and fees.",
        "Mua lại kỳ hạn cũ rồi bán kỳ hạn mới; ghi cả hai giá khớp và phí.",
      ),
    ],
    [
      p(
        "Does reducing portfolio beta to 0.5 eliminate issuer risk?",
        "Giảm beta danh mục về 0,5 có xóa rủi ro của từng doanh nghiệp không?",
      ),
      p(
        "No. The target addresses the portfolio's index sensitivity, not every source of risk.",
        "Không. Mục tiêu chỉ điều chỉnh độ nhạy với chỉ số, không xóa mọi nguồn rủi ro.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "With Hull, use Chapter 3's end exercises on hedge direction, basis and optimal sizing. The original checks and workshops here need no paid text.",
    "Nếu có sách Hull, làm bài cuối Chương 3 về chiều phòng hộ, chênh lệch cơ sở và cách chọn quy mô. Các câu và bài thực hành ở đây không cần sách trả phí.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Futures hedge sizing and basis risk",
  "Quy mô phòng hộ bằng hợp đồng tương lai và rủi ro chênh lệch cơ sở",
);
export const derivativeHedging = {
  id: derivativeHedgingId,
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
      key: "effective-price-workshop",
      title: "Workshop: Reconcile the producer's effective sale price",
      titleVi: "Ví dụ có hướng dẫn: Đối chiếu giá thực nhận của nhà sản xuất",
      content: basisWorkshop[0],
      contentVi: basisWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "funded-cross-hedge-practice",
      title: "Independent practice: Size and fund a cross hedge",
      titleVi: "Tự luyện: Chọn số hợp đồng và nguồn tiền cho phòng hộ chéo",
      content: sizingPractice[0],
      contentVi: sizingPractice[1],
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
