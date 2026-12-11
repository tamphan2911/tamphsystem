import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentRebalancingId as id } from "./textbook";

const series = <T>(build: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => build(i + 1));
const format = (x: number, digits = 2, suffix = ""): Text =>
  p(x.toFixed(digits) + suffix, x.toFixed(digits).replace(".", ",") + suffix);
const label = (name: Text, value: Text): Text =>
  p(`${name[0]}: ${value[0]}`, `${name[1]}: ${value[1]}`);
const card = (
  en: string,
  vi: string,
  meaning: string,
  meaningVi: string,
): Pair => [p(en, vi), p(meaning, meaningVi)];

const principles = [
  one(
    p(
      "Which weight can change with no trades and no change to policy?",
      "Tỷ trọng nào có thể đổi dù không giao dịch và chính sách giữ nguyên?",
    ),
    p("Current market-value weight", "Tỷ trọng thực tế theo giá thị trường"),
    p("Approved strategic target", "Tỷ trọng chiến lược đã duyệt"),
    p("Authorized tactical target", "Mức điều chỉnh chiến thuật đã duyệt"),
    p("The written upper limit", "Giới hạn trên ghi trong chính sách"),
  ),
  one(
    p(
      "What makes a tactical tilt different from passive drift?",
      "Điểm nào phân biệt điều chỉnh chiến thuật với sai lệch do giá?",
    ),
    p(
      "A deliberate, authorized temporary change in exposure",
      "Có quyết định tạm đổi mức nắm giữ và được phép thực hiện",
    ),
    p("Being displayed as a percentage", "Được hiển thị bằng phần trăm"),
    p(
      "Always requiring a new strategic policy",
      "Luôn đòi hỏi ban hành chính sách chiến lược mới",
    ),
    p("Being caused only by relative prices", "Chỉ do giá tương đối biến động"),
  ),
  one(
    p(
      "Stock weight is exactly 60%. What does an inclusive 50%–60% band imply?",
      "Tỷ trọng cổ phiếu đúng 60%. Nếu biên 50%–60% tính cả hai đầu mút, kết luận nào đúng?",
    ),
    p("No breach on this observation", "Lần quan sát này chưa vượt biên"),
    p("Always reset to center immediately", "Luôn phải đưa về giữa biên ngay"),
    p("Breach the lower bound", "Thấp hơn giới hạn dưới"),
    p("Suspend the strategic target", "Tạm dừng áp dụng mục tiêu chiến lược"),
  ),
  one(
    p(
      "What must policy specify in addition to a breach trigger?",
      "Ngoài dấu hiệu vượt biên, chính sách cần ghi thêm điều gì?",
    ),
    p(
      "Permitted reset level, deadline and authority",
      "Mức được phép đưa về, thời hạn và người có thẩm quyền",
    ),
    p("Only the previous day's gain", "Chỉ mức lãi của ngày hôm trước"),
    p(
      "The target return of every stock in the account",
      "Tỷ suất mục tiêu của từng cổ phiếu trong tài khoản",
    ),
    p(
      "Only the rounded reported weight",
      "Chỉ tỷ trọng đã làm tròn trên báo cáo",
    ),
  ),
  one(
    p(
      "What does a scheduled review in a hybrid calendar-and-band rule typically do?",
      "Trong quy tắc kết hợp lịch và biên, lần rà soát theo lịch thường dùng để làm gì?",
    ),
    p(
      "Check the band without necessarily trading",
      "Kiểm tra biên chứ không nhất thiết phải giao dịch",
    ),
    p(
      "Change the strategic target regardless of the result",
      "Đổi mục tiêu chiến lược bất kể kết quả",
    ),
    p(
      "Ignore all asset values until a deposit arrives",
      "Bỏ qua giá trị tài sản cho tới khi nhận tiền",
    ),
    p(
      "Guarantee all outstanding orders will settle",
      "Bảo đảm mọi lệnh đang mở sẽ thanh toán",
    ),
  ),
  one(
    p(
      "Who can make tomorrow's transfer relevant to today's cure deadline?",
      "Ai có thể cho phép dùng khoản tiền về ngày mai để xử lý vượt biên đến hạn hôm nay?",
    ),
    p(
      "The person or body authorized to extend the deadline",
      "Người hoặc bộ phận được quyền dời hạn",
    ),
    p(
      "A broker who quoted an indicative price",
      "Bên môi giới chỉ đưa giá tham khảo",
    ),
    p("Anyone who can see the cash forecast", "Bất cứ ai xem được dự báo tiền"),
    p(
      "Nobody, because the deadline moves automatically",
      "Không cần ai vì thời hạn tự dời",
    ),
  ),
  one(
    p(
      "Why do equal gross buys and sells leave a cash deficit if both charge fees?",
      "Vì sao mua và bán cùng giá trị gộp vẫn thiếu tiền nếu cả hai cùng tính phí?",
    ),
    p(
      "Fees reduce sale receipts and increase purchase spending",
      "Phí làm giảm tiền thu khi bán và tăng tiền chi khi mua",
    ),
    p(
      "Both fees increase cash available",
      "Cả hai khoản phí đều làm tăng tiền có thể dùng",
    ),
    p(
      "Buying and selling cancel all fees",
      "Mua và bán triệt tiêu mọi khoản phí",
    ),
    p(
      "Gross order values are always cash received",
      "Giá trị gộp lệnh luôn là tiền thu được",
    ),
  ),
  one(
    p(
      "Which number measures gross two-way activity in this unit?",
      "Chương này dùng số nào để đo giao dịch gộp hai chiều?",
    ),
    p(
      "Gross purchases plus gross sales divided by pre-trade NAV",
      "Tổng giá trị gộp mua và bán chia cho NAV trước giao dịch",
    ),
    p(
      "Gross purchases less sales divided by pre-trade NAV",
      "Giá trị gộp mua trừ bán rồi chia NAV trước giao dịch",
    ),
    p(
      "Fees alone divided by purchase value",
      "Chỉ lấy phí chia cho giá trị mua",
    ),
    p(
      "Half the sum of gross trades divided by pre-trade NAV",
      "Một nửa tổng giá trị gộp chia cho NAV trước giao dịch",
    ),
  ),
  one(
    p(
      "What can a buy limit order protect without guaranteeing?",
      "Lệnh mua giới hạn kiểm soát được điều gì nhưng không bảo đảm điều gì?",
    ),
    p(
      "Maximum fill price, not completion of the order",
      "Giá khớp tối đa, không bảo đảm khớp hết",
    ),
    p(
      "Completion, not maximum price",
      "Bảo đảm khớp hết nhưng không giới hạn giá",
    ),
    p("Full execution at tomorrow's mark", "Khớp hết ở giá ngày mai"),
    p(
      "Both guaranteed speed and a fixed price",
      "Vừa chắc chắn khớp nhanh vừa chắc chắn đúng giá",
    ),
  ),
  one(
    p(
      "How is the opportunity cost of an unfilled order recorded in shortfall?",
      "Chi phí cơ hội của phần lệnh chưa khớp được ghi vào phép đo chi phí thực thi ra sao?",
    ),
    p(
      "Mark it relative to the decision price; it is not a cash debit",
      "Đo theo chênh lệch với giá lúc quyết định; không phải tiền bị trừ",
    ),
    p(
      "Charge it separately as a brokerage fee",
      "Thu riêng như một khoản phí môi giới",
    ),
    p("Add it to the filled share count", "Cộng vào số cổ phiếu đã khớp"),
    p(
      "Ignore it whenever some shares filled",
      "Bỏ qua nếu đã có một phần lệnh khớp",
    ),
  ),
];

const drift = series((i) => {
  const rise = i + 5;
  return one(
    p(
      `Stocks start at 60 million VND and bonds at 40 million. Stocks gain ${rise}%, bonds are flat and no cash moves. What is the new stock weight?`,
      `Ban đầu có 60 triệu đồng cổ phiếu và 40 triệu đồng trái phiếu. Cổ phiếu tăng ${rise}%, trái phiếu đứng giá và không có tiền vào ra. Tỷ trọng cổ phiếu mới là bao nhiêu?`,
    ),
    format((60 * (1 + rise / 100) * 100) / (100 + 0.6 * rise), 2, "%"),
    format(60, 2, "%"),
    format(60 + rise, 2, "%"),
    format(60 - rise, 2, "%"),
  );
});

const deposit = series((i) => {
  const cash = 60 + 5 * i;
  const gross = cash / 1.0025;
  const stockWeight = 650 / (1000 + gross);
  const ok = stockWeight <= 0.6;
  const metric = p("Ending stock weight", "Tỷ trọng cổ phiếu cuối");
  const passes = p(
    "Settled deposit is enough to cure the breach",
    "Tiền đã về đủ để đưa danh mục vào biên",
  );
  const fails = p(
    "Settled deposit is too small to cure the breach",
    "Tiền đã về nhưng chưa đủ đưa danh mục vào biên",
  );
  return both(
    p(
      `Stocks are 650, bonds 350 and the ceiling is 60% inclusive. A settled contribution of ${cash} million VND buys bonds with a 0.25% buy fee; no cash is retained. Select the new weight and policy result.`,
      `Cổ phiếu 650 triệu đồng, trái phiếu 350 triệu; trần 60% chấp nhận đúng 60%. Dùng khoản nộp ${cash} triệu đã về để mua trái phiếu và trả phí mua 0,25%, không giữ lại tiền. Chọn tỷ trọng mới và kết luận có đạt yêu cầu không.`,
    ),
    label(metric, format(stockWeight * 100, 2, "%")),
    ok ? passes : fails,
    label(metric, format((650 / 1000) * 100, 2, "%")),
    ok ? fails : passes,
  );
});

const funded = series((i) => {
  const sale = 40 + 5 * i;
  const fee = 0.005;
  const buy = (sale * (1 - fee)) / (1 + fee);
  const nav = 1000 - sale + buy;
  const buyLabel = p(
    "Gross bond purchase (million VND)",
    "Giá trị gộp mua trái phiếu (triệu đồng)",
  );
  const navLabel = p("Ending NAV (million VND)", "NAV cuối (triệu đồng)");
  return both(
    p(
      `NAV starts at 1,000 million VND with no cash. Sell ${sale} million of stock gross and use all net proceeds to buy bonds. Both orders charge 0.50%; marks are fixed. Find the gross purchase and ending NAV.`,
      `NAV ban đầu 1.000 triệu đồng, không có tiền mặt. Bán cổ phiếu giá trị gộp ${sale} triệu rồi dùng hết tiền thu ròng mua trái phiếu. Hai lệnh đều tính phí 0,50% và giá không đổi. Tìm giá trị gộp mua và NAV cuối.`,
    ),
    label(buyLabel, format(buy, 3)),
    label(navLabel, format(nav, 3)),
    label(buyLabel, format(sale, 3)),
    label(navLabel, format(1000 + fee * (sale + buy), 3)),
  );
});

const cap = series((i) => {
  const equity = 623 + 6 * i;
  const k = 0.9975 / 1.0025;
  const sale = (equity - 600) / (1 - 0.6 * (1 - k));
  const gross = ((sale + k * sale) / 1000) * 100;
  const pass = gross <= 12;
  const metric = p("Gross two-way traded", "Tỷ lệ giao dịch hai chiều");
  const within = p(
    "The reset meets the 12% trading cap",
    "Phương án đạt giới hạn giao dịch 12%",
  );
  const exceeds = p(
    "The reset exceeds the 12% trading cap",
    "Phương án vượt giới hạn giao dịch 12%",
  );
  return both(
    p(
      `Stocks are ${equity} million VND in a 1,000 million account, with the rest in bonds. There is no cash, flow or price move. Trade to precisely 60% stocks. Sales finance purchases; both legs charge 0.25%. Calculate two-way turnover and check the 12% cap.`,
      `Cổ phiếu ${equity} triệu đồng trong danh mục 1.000 triệu; phần còn lại là trái phiếu. Không có tiền mặt, tiền vào ra hay giá đổi. Đưa cổ phiếu về đúng 60%, dùng tiền bán để mua và tính phí 0,25% mỗi lệnh. Chọn tỷ lệ hai chiều và kết luận có vượt giới hạn 12% không.`,
    ),
    label(metric, format(gross, 3, "%")),
    pass ? within : exceeds,
    label(metric, format(gross / 2, 3, "%")),
    pass ? exceeds : within,
  );
});

const shortfall = series((i) => {
  const mark = 39560 + 100 * (i - 1);
  const fill = (4000 * 200) / 1e6;
  const unfilled = (1000 * (40000 - mark)) / 1e6;
  const total = fill + unfilled + 0.1;
  const markVi = mark.toString().replace(/(\d{2})(\d{3})/, "$1.$2");
  const metric = p("Total cost (million VND)", "Tổng chi phí (triệu đồng)");
  const opportunity = p(
    "Unfilled cost (million VND)",
    "Chi phí phần chưa khớp (triệu đồng)",
  );
  return both(
    p(
      `Sell 5,000 shares at a decision benchmark of 40,000 VND. Only 4,000 fill at 39,800. The cutoff mark for unfilled shares is ${mark.toLocaleString("en-US")}; explicit fees are 0.10 million VND. Find signed sale shortfall and its unfilled component.`,
      `Quyết định bán 5.000 cổ phiếu ở giá mốc 40.000 đồng. Chỉ khớp 4.000 ở giá 39.800. Giá lúc chốt đánh giá phần chưa khớp là ${markVi} đồng; phí ghi riêng 0,10 triệu. Chọn tổng chi phí thực thi lệnh bán và phần chi phí chưa khớp, có giữ dấu.`,
    ),
    label(metric, format(total)),
    label(opportunity, format(unfilled)),
    label(metric, format(total - 0.1)),
    label(opportunity, format(-unfilled)),
  );
});

const meanings = [
  card(
    "Approved long-run mix",
    "Cơ cấu dài hạn đã được duyệt",
    "Strategic allocation",
    "Phân bổ chiến lược",
  ),
  card(
    "Movement in weights without orders or cash flows",
    "Tỷ trọng đổi dù không có lệnh hay tiền vào ra",
    "Market-value drift",
    "Sai lệch do giá thị trường",
  ),
  card(
    "Monitor on dates but transact only outside range",
    "Theo dõi theo lịch nhưng chỉ giao dịch khi vượt biên",
    "Calendar-and-band rule",
    "Quy tắc kết hợp lịch và biên",
  ),
  card(
    "Sale receipts after fee equal purchase value plus fee",
    "Tiền bán sau phí bằng giá trị mua cộng phí",
    "Cash reconciliation",
    "Đối chiếu tiền mặt",
  ),
  card(
    "Sum of buy and sell notionals over pre-trade NAV",
    "Tổng giá trị gộp mua và bán chia NAV trước giao dịch",
    "Gross two-way turnover",
    "Tỷ lệ giao dịch hai chiều",
  ),
  card(
    "Cost of actual execution versus the decision benchmark",
    "Chi phí thực hiện lệnh so với mốc lúc ra quyết định",
    "Implementation shortfall",
    "Chi phí thực thi",
  ),
];
const corrections = [
  card(
    "Displayed 60.00% is treated as proof of compliance",
    "Dựa vào số hiển thị 60,00% để kết luận đã đạt",
    "Compare unrounded weights to the precise boundary",
    "So tỷ trọng chưa làm tròn với giá trị biên",
  ),
  card(
    "A contribution arrives after the breach deadline",
    "Tiền nộp về sau thời hạn xử lý",
    "Arrange a permitted cure or escalate before deadline",
    "Xử lý theo cách được phép hoặc báo cáo trước hạn",
  ),
  card(
    "The worksheet uses equal gross trades with fees",
    "Bảng tính đặt hai lệnh gộp bằng nhau dù có phí",
    "Match net sale cash to all-in purchase spending",
    "Đối chiếu tiền bán ròng với tiền mua gồm phí",
  ),
  card(
    "An analyst uses half-gross to check a two-way cap",
    "Dùng số đã chia đôi để đối chiếu trần hai chiều",
    "Recompute turnover on the required basis",
    "Tính lại đúng cách đo quy định",
  ),
  card(
    "A partially filled order is counted as fully implemented",
    "Lệnh chỉ khớp một phần nhưng được coi là hoàn tất",
    "Refresh actual holdings and record remaining exposure",
    "Cập nhật vị thế thực và ghi phần rủi ro còn lại",
  ),
  card(
    "Shortfall is booked as an additional brokerage fee",
    "Chi phí thực thi bị ghi thêm như một khoản phí môi giới",
    "Separate fill prices, marked opportunity cost and fees",
    "Tách giá khớp, chi phí cơ hội và phí ghi riêng",
  ),
];

export function investmentRebalancingReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "principles", cases: principles },
          { key: "drift", cases: drift },
        ],
        medium: [
          { key: "deposits", cases: deposit },
          { key: "funded-trades", cases: funded },
        ],
        hard: [
          { key: "turnover", cases: cap },
          { key: "execution", cases: shortfall },
        ],
        match: meanings,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
