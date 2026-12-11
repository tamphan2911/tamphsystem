import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeControlsId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const f = (n: number, d = 2): Text =>
  p(n.toFixed(d), n.toFixed(d).replace(".", ","));
const tag = (label: Text, n: number, d = 2): Text =>
  p(label[0] + ": " + f(n, d)[0], label[1] + ": " + f(n, d)[1]);
const principles = [
  one(
    p(
      "How do you compare a producer's hedge against no hedge?",
      "So phòng hộ của nhà sản xuất với không phòng hộ như thế nào?",
    ),
    p(
      "Keep physical quantity, price and timing matched",
      "Giữ cùng lượng, giá và thời điểm bán hàng thật",
    ),
    p(
      "Change the sale to the best hindsight price",
      "Dời ngày bán sang giá tốt nhất khi đã biết kết quả",
    ),
    p(
      "Exclude the physical sale from both cases",
      "Bỏ tiền bán hàng thật ở cả hai trường hợp",
    ),
    p("Score only derivative P&L", "Chỉ chấm lãi lỗ phái sinh"),
  ),
  one(
    p(
      "What does a positive terminal hedge P&L say about an earlier cash cutoff?",
      "Lãi phòng hộ cuối kỳ dương nói gì về giờ chót trước đó?",
    ),
    p(
      "Nothing conclusive; check dated cash",
      "Chưa kết luận được; phải kiểm tra tiền theo giờ",
    ),
    p("The call was always funded", "Luôn đủ tiền để nộp"),
    p("Both paths require identical cash", "Hai đường cần cùng số tiền"),
    p("The reserve is no longer needed", "Không còn cần dự trữ"),
  ),
  one(
    p(
      "How is initial margin normally treated in a funding ledger?",
      "Ký quỹ ban đầu thường ghi thế nào trong bảng vốn?",
    ),
    p(
      "Cash or eligible assets tied up, separately from P&L",
      "Tiền hoặc tài sản đủ chuẩn bị giữ, tách lãi lỗ",
    ),
    p("An automatic final trading loss", "Khoản lỗ giao dịch cuối cùng"),
    p(
      "A credit of the same amount to free funds",
      "Khoản cộng thêm vào tiền tự do cùng mức",
    ),
    p(
      "A replacement for all later variation payments",
      "Khoản thay cho mọi thanh toán biến đổi về sau",
    ),
  ),
  one(
    p(
      "Which share amount earns the next interval's movement P&L?",
      "Lượng cổ phiếu nào chịu lãi lỗ của biến động khoảng kế tiếp?",
    ),
    p("Shares held during that interval", "Lượng thực sự giữ trong khoảng đó"),
    p(
      "Shares intended after the next rebalance",
      "Lượng dự định sau lần điều chỉnh kế tiếp",
    ),
    p(
      "Expiry stock difference regardless of holdings",
      "Chênh giá cả kỳ bất kể lượng giữ",
    ),
    p("Only the broker's total custody", "Chỉ tổng lưu ký của môi giới"),
  ),
  one(
    p(
      "Can a matched stock trade remove portfolio gamma?",
      "Mua bán cổ phiếu đúng lượng có khử gamma của danh mục không?",
    ),
    p(
      "No; stock can offset delta but carries no gamma",
      "Không; cổ phiếu bù delta nhưng không có gamma",
    ),
    p(
      "Yes, stock always has opposite gamma",
      "Có, cổ phiếu luôn có gamma ngược",
    ),
    p("Yes if commissions are low", "Có nếu phí thấp"),
    p(
      "Only if future physical sales arrive",
      "Chỉ khi bán hàng thật thu được tiền",
    ),
  ),
  one(
    p(
      "When is the variance-reduction fraction defined in the lesson?",
      "Khi nào tính được tỷ lệ giảm phương sai trong bài?",
    ),
    p(
      "When the matched unhedged variance is positive",
      "Khi phương sai của phương án không phòng hộ cùng dữ kiện dương",
    ),
    p("Only when both variances are zero", "Chỉ khi hai phương sai bằng không"),
    p(
      "Whenever one net sale value is profitable",
      "Bất cứ khi nào một mức tiền bán có lãi",
    ),
    p(
      "Whenever original futures prices match at entry",
      "Khi hai mức giá tương lai lúc mở bằng nhau",
    ),
  ),
  one(
    p(
      "How should a memo present a target missed by every funded position size?",
      "Bản đề xuất nên trình bày thế nào nếu mọi quy mô đủ tiền đều hụt mục tiêu?",
    ),
    p(
      "State the funded maximum, the shortfall and the approval needed",
      "Ghi mức tối đa đủ tiền, phần thiếu và phê duyệt cần có",
    ),
    p(
      "Report the unfunded trade as the result",
      "Báo phương án thiếu tiền như kết quả thực",
    ),
    p("Reduce the operating reserve silently", "Âm thầm hạ dự trữ vận hành"),
    p(
      "Ignore limits when expected P&L is positive",
      "Bỏ hạn mức nếu lãi lỗ kỳ vọng dương",
    ),
  ),
  one(
    p(
      "Which stress isolates margin-path risk without changing terminal futures P&L?",
      "Cách thử nào tách rủi ro ký quỹ trên đường đi mà không đổi tổng lãi lỗ tương lai?",
    ),
    p(
      "Change interim marks but keep the same entry and close",
      "Đổi giá giữa kỳ, giữ giá mở và đóng",
    ),
    p("Change only initial position size", "Chỉ đổi số hợp đồng ban đầu"),
    p("Do not vary any marks", "Không đổi bất kỳ giá nào"),
    p(
      "Move the opening price but not the endpoint",
      "Đổi giá mở, giữ điểm cuối",
    ),
  ),
  one(
    p(
      "When is a verified source useful for a margin deadline?",
      "Khi nào nguồn đã xác nhận dùng được cho hạn nộp ký quỹ?",
    ),
    p(
      "It can deliver the required currency or eligible collateral before cutoff",
      "Có thể cấp đúng đồng tiền hoặc tài sản đủ chuẩn trước hạn",
    ),
    p(
      "Its value is large but not transferable",
      "Giá trị lớn dù không chuyển được",
    ),
    p(
      "It is a sale expected after the deadline",
      "Đó là khoản bán dự kiến sau hạn",
    ),
    p("It is only a positive model mark", "Nó chỉ là giá mô hình dương"),
  ),
  one(
    p(
      "Why separate a roll's old and new fills?",
      "Vì sao tách giá khớp hợp đồng cũ và mới khi chuyển kỳ hạn?",
    ),
    p(
      "The contracts have different entries and settlements",
      "Hai hợp đồng có giá vào và thanh toán khác nhau",
    ),
    p(
      "An old leg is automatically free of fees",
      "Hợp đồng cũ tự được miễn phí",
    ),
    p("Rolls do not create trades", "Chuyển kỳ hạn không tạo giao dịch"),
    p(
      "A roll guarantees the original basis",
      "Chuyển kỳ hạn bảo đảm chênh lệch cơ sở ban đầu",
    ),
  ),
];
const cap = series((i) => {
  const cash = 110 + 9 * i,
    reserve = 9 + i,
    initial = 6 + (i % 3),
    shock = 8,
    size = Math.floor((cash - reserve) / (initial + shock));
  return one(
    p(
      "Funding cap: cash " +
        cash +
        ", reserve " +
        reserve +
        ", initial margin " +
        initial +
        " and additional VM payment " +
        shock +
        " per contract by one cutoff. No other limit. What is the maximum funded integer?",
      "Giới hạn tiền: có " +
        cash +
        ", dự trữ " +
        reserve +
        ", ký quỹ đầu " +
        initial +
        " và nộp thêm tiền biến đổi " +
        shock +
        " mỗi hợp đồng trước cùng hạn. Không có giới hạn khác. Số nguyên tối đa đủ tiền là bao nhiêu?",
    ),
    f(size, 0),
    f(size + 1, 0),
    f(size - 1, 0),
    f(cash, 0),
  );
});

const receipts = series((i) => {
  const q = 120 + 10 * i,
    n = 6 + i,
    spot = 18 + i / 10,
    entry = 20 + i / 10,
    close = 18.5 + i / 10;
  const phys = q * spot,
    net = phys + n * (10 * (entry - close) - 0.2);
  return both(
    p(
      "Producer ledger: sell " +
        q +
        " tonnes at " +
        f(spot)[0] +
        ". Short " +
        n +
        " contracts of 10 tonnes, open " +
        f(entry)[0] +
        ", close " +
        f(close)[0] +
        ", fee 0.20 per contract. All prices in millions per tonne, fees in millions. Select physical receipts and combined net receipts.",
      "Bảng tiền nhà sản xuất: bán " +
        q +
        " tấn ở " +
        f(spot)[1] +
        ". Bán " +
        n +
        " hợp đồng 10 tấn, giá mở " +
        f(entry)[1] +
        ", giá đóng " +
        f(close)[1] +
        ", phí 0,20 mỗi hợp đồng. Giá tính triệu đồng/tấn, phí tính triệu đồng. Chọn thu bán hàng và thu ròng gộp.",
    ),
    tag(p("Physical receipts", "Thu bán hàng"), phys),
    tag(p("Combined net", "Thu ròng gộp"), net),
    tag(p("Physical receipts", "Thu bán hàng"), (q + 10 * n) * spot),
    tag(
      p("Combined net", "Thu ròng gộp"),
      phys - n * (10 * (entry - close) + 0.2),
    ),
  );
});

const ledger = series((i) => {
  const prior = 35 + 3 * i,
    target = prior + 5 + i,
    start = 90 + i,
    end = 100 + i,
    fund = 5 + i;
  const trade = target - prior;
  return both(
    p(
      "Rebalance ledger: hold " +
        prior +
        " shares before spot moves from " +
        start +
        " to " +
        end +
        ". Then buy to reach " +
        target +
        " shares. Fee 0.05 per share traded. Select move P&L before fees and new-trade cash including fees.",
      "Bảng điều chỉnh: giữ " +
        prior +
        " cổ phiếu trước khi giá đi từ " +
        start +
        " đến " +
        end +
        ". Sau đó mua để đạt " +
        target +
        " cổ phiếu. Phí 0,05 mỗi cổ phiếu giao dịch. Chọn lãi lỗ do giá trước phí và tiền cần cho lượt mua mới gồm phí.",
    ),
    tag(p("Move P&L", "Lãi lỗ do giá"), prior * (end - start)),
    tag(p("New purchase cash", "Tiền cho lượt mua mới"), trade * (end + 0.05)),
    tag(p("Move P&L", "Lãi lỗ do giá"), target * (end - start)),
    tag(p("New purchase cash", "Tiền cho lượt mua mới"), fund * (end - 0.05)),
  );
});

const path = series((i) => {
  const n = 7 + i,
    entry = 200 + i,
    first = entry + 10 + i,
    close = entry - 15,
    initial = 5 + i,
    cash = 120 + 4 * i,
    reserve = 10;
  const vm = n * (entry - first),
    total = n * (entry - close),
    spare = cash - initial * n + vm - reserve;
  return both(
    p(
      "Margin path: short " +
        n +
        " contracts of 10 tonnes; entry " +
        f(entry / 10)[0] +
        ", day-1 mark " +
        f(first / 10)[0] +
        ", close " +
        f(close / 10)[0] +
        ". Start cash " +
        cash +
        ", initial margin " +
        initial +
        " per contract, reserve " +
        reserve +
        ". Select total futures gain and day-1 cash above reserve, assuming the position survives for the terminal calculation.",
      "Đường ký quỹ: bán " +
        n +
        " hợp đồng 10 tấn; giá mở " +
        f(entry / 10)[1] +
        ", ngày 1 là " +
        f(first / 10)[1] +
        ", lúc đóng " +
        f(close / 10)[1] +
        ". Tiền đầu " +
        cash +
        ", ký quỹ đầu " +
        initial +
        " mỗi hợp đồng, dự trữ " +
        reserve +
        ". Chọn tổng lãi tương lai và tiền ngày 1 còn trên dự trữ; tổng cuối kỳ giả sử giữ được vị thế.",
    ),
    tag(p("Total futures gain", "Tổng lãi tương lai"), total),
    tag(p("Day-1 surplus vs reserve", "Tiền ngày 1 trên dự trữ"), spare),
    tag(p("Total futures gain", "Tổng lãi tương lai"), n * (first - close)),
    tag(
      p("Day-1 surplus vs reserve", "Tiền ngày 1 trên dự trữ"),
      cash + vm - reserve,
    ),
  );
});

const decision = series((i) => {
  const cap = 5 + i,
    base = 2100 + 30 * i,
    target = base + 90 + 10 * i,
    net = 14 + i;
  const min = Math.ceil((target - base) / net),
    remaining = target - base - cap * net;
  return both(
    p(
      "Decision stress: unhedged receipts " +
        base +
        ", target " +
        target +
        ", additional net " +
        net +
        " per short contract if held until close, funded ceiling " +
        cap +
        ". Choose the minimum contracts to reach target and the signed target shortfall (target minus receipts) at the funded ceiling.",
      "Kịch bản quyết định: không phòng hộ thu " +
        base +
        ", mục tiêu " +
        target +
        ", mỗi hợp đồng giữ tới lúc đóng góp ròng " +
        net +
        ", trần đủ tiền " +
        cap +
        ". Chọn số hợp đồng ít nhất để đạt mục tiêu và phần thiếu có dấu (mục tiêu trừ tiền thu) nếu dùng trần đủ tiền.",
    ),
    tag(p("Minimum target size", "Số tối thiểu đạt mục tiêu"), min, 0),
    tag(p("Target shortfall", "Phần thiếu so với mục tiêu"), remaining),
    tag(p("Minimum target size", "Số tối thiểu đạt mục tiêu"), min + 1, 0),
    tag(p("Target shortfall", "Phần thiếu so với mục tiêu"), remaining + net),
  );
});

const match: Pair[] = [
  [
    p("Unhedged benchmark", "Mốc không phòng hộ"),
    p(
      "Hold physical exposure and scenario constant, remove derivative flows",
      "Giữ rủi ro hàng thật và kịch bản, bỏ dòng phái sinh",
    ),
  ],
  [
    p("Variation margin series", "Chuỗi tiền biến đổi"),
    p(
      "Dated cash settlements that reconcile to futures gain",
      "Dòng thanh toán theo ngày đối chiếu được với tổng lãi tương lai",
    ),
  ],
  [
    p("Operational reserve", "Tiền dự trữ vận hành"),
    p(
      "Cash that is left available after required payments",
      "Khoản cần giữ sẵn sau khi trả khoản bắt buộc",
    ),
  ],
  [
    p("Residual portfolio delta", "Delta danh mục còn lại"),
    p(
      "Signed option exposure plus actual held shares",
      "Độ nhạy có dấu của quyền cộng lượng cổ phiếu giữ thật",
    ),
  ],
  [
    p("Hedge turnover", "Khối lượng mua bán để phòng hộ"),
    p(
      "Absolute quantity transacted at all adjustments",
      "Tổng lượng mua bán tính theo trị tuyệt đối ở các lần đổi",
    ),
  ],
  [
    p("First breach", "Điểm vi phạm đầu tiên"),
    p(
      "Earliest cutoff at which the stated funding or exposure limit fails",
      "Hạn sớm nhất mà giới hạn vốn hay rủi ro bị vi phạm",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A report subtracts the initial posting from economic gain",
      "Báo cáo trừ tiền ký quỹ ban đầu khỏi lãi kinh tế",
    ),
    p(
      "Keep tied-up collateral separate and include only actual costs",
      "Tách tài sản bị giữ và chỉ tính chi phí thực",
    ),
  ],
  [
    p(
      "A mark of the next portfolio is credited retroactively",
      "Dùng lượng danh mục mới tính lãi cho khoảng đã qua",
    ),
    p(
      "Apply the holding that existed before the price move",
      "Dùng lượng đã giữ trước lúc giá biến động",
    ),
  ],
  [
    p(
      "The full position closes at a gain but misses the earlier cash call",
      "Đủ vị thế thì lãi lúc đóng nhưng thiếu tiền nộp trước đó",
    ),
    p(
      "Classify its terminal result as counterfactual unless the gap is funded",
      "Coi kết quả cuối là giả định nếu chưa có nguồn bù phần thiếu",
    ),
  ],
  [
    p(
      "A roll's new quote is compared directly with the old contract close",
      "So thẳng giá mở kỳ hạn mới với giá đóng hợp đồng cũ",
    ),
    p(
      "Reconcile the two fills and their costs as separate trades",
      "Đối chiếu từng lần khớp và phí như hai giao dịch riêng",
    ),
  ],
  [
    p(
      "The hedge ratio was estimated before the exposure shrank",
      "Tỷ lệ phòng hộ được tính trước khi lượng chịu rủi ro giảm",
    ),
    p(
      "Recalculate current coverage and check any overhedge",
      "Tính lại tỷ lệ hiện tại và kiểm tra phòng hộ vượt mức",
    ),
  ],
  [
    p(
      "Collateral value ignores the haircut or transfer window",
      "Giá trị tài sản bảo đảm bỏ qua khấu trừ hay giờ chuyển",
    ),
    p(
      "Verify eligible value and timed availability before counting it",
      "Xác nhận giá trị đủ chuẩn và thời điểm sẵn dùng trước khi tính",
    ),
  ],
];

export function derivativeControlsReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "controls-principles", cases: principles },
          { key: "funded-size", cases: cap },
        ],
        medium: [
          { key: "net-receipts", cases: receipts },
          { key: "rebalance-cash", cases: ledger },
        ],
        hard: [
          { key: "dated-margin", cases: path },
          { key: "conflicting-targets", cases: decision },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
