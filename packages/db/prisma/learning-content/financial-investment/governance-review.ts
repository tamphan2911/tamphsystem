import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentGovernanceId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const label = ([en, vi]: Text, amount: number, suffix = ""): Text =>
  p(
    `${en}: ${amount}${suffix}`,
    `${vi}: ${String(amount).replace(".", ",")}${suffix}`,
  );
const card = (
  en: string,
  vi: string,
  meaning: string,
  meaningVi: string,
): Pair => [p(en, vi), p(meaning, meaningVi)];

const concepts = [
  one(
    p(
      "What makes a monitoring indicator actionable?",
      "Điều gì biến một chỉ tiêu theo dõi thành căn cứ để xử lý?",
    ),
    p(
      "A defined threshold, owner and response deadline",
      "Ngưỡng, người xử lý và thời hạn rõ ràng",
    ),
    p("Only a favorable prior result", "Chỉ có kết quả tốt kỳ trước"),
    p("Its position on an attractive chart", "Vị trí trên biểu đồ đẹp"),
    p("Removing any source timestamps", "Bỏ thời điểm lấy dữ liệu"),
  ),
  one(
    p(
      "An independent update confirms a hard-limit breach. What comes first?",
      "Dữ liệu độc lập xác nhận đã vượt giới hạn cứng. Trước hết cần làm gì?",
    ),
    p(
      "Record the breach and follow its required cure procedure",
      "Ghi nhận và làm theo quy trình khắc phục bắt buộc",
    ),
    p(
      "Wait for a better price and erase the entry",
      "Chờ giá thuận lợi hơn rồi xóa ghi nhận",
    ),
    p("Automatically change the policy limit", "Tự thay giới hạn chính sách"),
    p(
      "Treat every breach only as a warning",
      "Coi mọi vi phạm chỉ là cảnh báo",
    ),
  ),
  one(
    p(
      "What distinguishes an exception request from an approved exception?",
      "Điểm nào phân biệt đề nghị ngoại lệ với ngoại lệ đã được duyệt?",
    ),
    p(
      "A decision by the named authority with documented scope and expiry",
      "Người có thẩm quyền quyết định, ghi rõ phạm vi và hạn hiệu lực",
    ),
    p(
      "The request arrives before a price change",
      "Đề nghị đến trước lúc giá đổi",
    ),
    p(
      "The analyst uses a new report template",
      "Chuyên viên dùng mẫu báo cáo mới",
    ),
    p("An email was drafted but never sent", "Có thư soạn rồi nhưng chưa gửi"),
  ),
  one(
    p(
      "What can justify a formal strategic policy review?",
      "Điều gì có thể là căn cứ rà soát chính sách chiến lược?",
    ),
    p(
      "A durable new spending obligation changes loss capacity",
      "Nghĩa vụ chi mới kéo dài, làm đổi khả năng chịu lỗ",
    ),
    p(
      "A manager wants to replace a disappointing benchmark retrospectively",
      "Người quản lý muốn thay chuẩn kỳ trước vì kết quả gây thất vọng",
    ),
    p(
      "A single price mark moved and was quickly reversed",
      "Một giá định giá đổi một lần rồi sớm trở lại",
    ),
    p("The report font changed", "Báo cáo đổi phông chữ"),
  ),
  one(
    p(
      "What happens to the historical comparison when a benchmark changes prospectively?",
      "Khi chuẩn đổi từ một ngày hiệu lực mới, xử lý so sánh trong quá khứ ra sao?",
    ),
    p(
      "Retain the original comparison and document the transition",
      "Giữ so sánh ban đầu và ghi rõ thời điểm chuyển",
    ),
    p(
      "Replace the old comparison with whichever makes the portfolio look better",
      "Thay bằng chuẩn nào làm danh mục có vẻ tốt hơn",
    ),
    p(
      "Remove all investment losses from that quarter",
      "Bỏ mọi khoản lỗ đầu tư trong quý đó",
    ),
    p(
      "Treat the new index as the previous period's policy automatically",
      "Tự coi chỉ số mới là chính sách của kỳ trước",
    ),
  ),
  one(
    p(
      "Can locked collateral be counted as free cash today?",
      "Tài sản bảo đảm đang bị phong tỏa có được tính là tiền có thể dùng hôm nay không?",
    ),
    p(
      "No, unless release and usability by the deadline are confirmed",
      "Không, trừ khi xác nhận giải chấp và dùng được trước hạn",
    ),
    p(
      "Yes whenever it has a visible market price",
      "Có nếu thấy được giá thị trường",
    ),
    p(
      "Yes if its amount appears on a balance sheet",
      "Có nếu số tiền nằm trên bảng cân đối",
    ),
    p(
      "Yes whenever it already secures another draw",
      "Có bất cứ khi nào nó đang bảo đảm cho khoản vay khác",
    ),
  ),
  one(
    p(
      "What does a hypothetical scenario loss measure?",
      "Mức lỗ trong kịch bản giả định đo điều gì?",
    ),
    p(
      "A conditional estimate under the specified shocks and model",
      "Ước tính có điều kiện theo cú sốc và mô hình đã nêu",
    ),
    p(
      "The exact probability of the scenario",
      "Xác suất chính xác của kịch bản",
    ),
    p(
      "The greatest loss possible for all market paths",
      "Mức lỗ lớn nhất trong mọi diễn biến",
    ),
    p(
      "An amount already charged to the portfolio",
      "Số tiền đã bị trừ khỏi danh mục",
    ),
  ),
  one(
    p(
      "A key price is two days stale. Which check addresses the problem?",
      "Giá một tài sản quan trọng đã cũ hai ngày. Kiểm tra nào xử lý đúng vấn đề?",
    ),
    p(
      "Obtain an independent timestamped mark and reconcile the position",
      "Lấy giá độc lập có thời điểm rõ và đối chiếu vị thế",
    ),
    p("Round the stale price to fewer digits", "Làm tròn giá cũ bớt chữ số"),
    p(
      "Copy the same price into a second spreadsheet",
      "Chép cùng giá vào bảng tính thứ hai",
    ),
    p(
      "Replace the mark with last quarter's benchmark return",
      "Thay giá bằng tỷ suất chuẩn quý trước",
    ),
  ),
  one(
    p(
      "What makes a vehicle-specific placement payment a conflict?",
      "Vì sao khoản phí dành riêng cho việc đưa vốn vào một quỹ tạo xung đột?",
    ),
    p(
      "It can bias the recommendation toward that vehicle",
      "Nó có thể làm người đề xuất thiên về quỹ đó",
    ),
    p(
      "It guarantees a lower fee for the client",
      "Nó bảo đảm khách hàng chịu phí thấp hơn",
    ),
    p(
      "It proves the vehicle can redeem immediately",
      "Nó chứng minh quỹ trả tiền mua lại ngay",
    ),
    p(
      "It moves the policy approval date",
      "Nó làm đổi ngày phê duyệt chính sách",
    ),
  ),
  one(
    p(
      "When may an incident be closed?",
      "Khi nào có thể kết thúc xử lý một sự việc?",
    ),
    p(
      "When evidence confirms the required remedy, with a record of outcome",
      "Khi có bằng chứng đã xử lý đúng yêu cầu và lưu kết quả",
    ),
    p("As soon as an owner is assigned", "Ngay khi giao người phụ trách"),
    p(
      "Whenever a favorable estimate is available",
      "Khi có bất kỳ ước tính thuận lợi nào",
    ),
    p(
      "Only after all historical reports are rewritten",
      "Chỉ sau khi viết lại mọi báo cáo trước đây",
    ),
  ),
];

const warnings = series((i) => {
  const tenth = [566, 572, 578, 580, 590, 596, 600, 604, 608, 614][i]!;
  const weight = p(
    (tenth / 10).toFixed(1),
    (tenth / 10).toFixed(1).replace(".", ","),
  );
  const normal = p(
    "Normal: log and review on schedule",
    "Bình thường: ghi nhận và xem lại theo lịch",
  );
  const warning = p(
    "Warning: increase monitoring without declaring a breach",
    "Cảnh báo: theo dõi sát hơn, chưa ghi vượt trần",
  );
  const breach = p(
    "Hard breach: apply the policy cure",
    "Vượt giới hạn cứng: xử lý theo chính sách",
  );
  const pick = tenth > 600 ? 2 : tenth >= 580 ? 1 : 0;
  const options = [normal, warning, breach];
  return one(
    p(
      `Verified stock weight is ${weight[0]}%. A warning begins at 58.0%; 60.0% is the inclusive hard ceiling. Which status and response apply?`,
      `Tỷ trọng cổ phiếu đã xác minh là ${weight[1]}%. Cảnh báo từ 58,0%; trần cứng 60,0% chấp nhận đầu mút. Chọn trạng thái và cách xử lý.`,
    ),
    options[pick]!,
    ...options.filter((_, n) => n !== pick),
    p(
      "Unverified because percentages cannot be compared",
      "Chưa xác minh vì không thể so các tỷ lệ phần trăm",
    ),
  );
});

const cutoff = series((i) => {
  const cash = 75 + 5 * i;
  const ending = cash - 95;
  const need = Math.max(0, 20 - ending);
  const balance = p("Cash after noon payment", "Tiền sau khoản trả lúc 12 giờ");
  const reserve = p(
    "Extra timely funding for the 20 reserve",
    "Nguồn cần thêm đúng hạn để giữ dự phòng 20",
  );
  return both(
    p(
      `At 09:00 usable cash is ${cash} million VND; 40 million sale proceeds settle at 15:00. A payment of 95 is due at noon with a minimum reserve of 20 afterward. No other source. Select the projected noon balance and amount required to meet the reserve at noon.`,
      `Lúc 9 giờ có ${cash} triệu đồng dùng được; 40 triệu tiền bán về lúc 15 giờ. Phải trả 95 triệu lúc 12 giờ và giữ ít nhất 20 triệu sau đó. Không có nguồn khác. Chọn số dư dự kiến và số tiền cần thêm để đạt dự phòng lúc 12 giờ.`,
    ),
    label(balance, ending),
    label(reserve, need),
    label(balance, ending + 40),
    label(reserve, need + 20),
  );
});

const commitments = series((i) => {
  const draw = 12 + 3 * i;
  const gap = 105 - 82 - draw;
  const remaining = p("Cash after payment", "Tiền còn sau khi trả");
  const added = p(
    "Further cash needed to keep the reserve of 15",
    "Tiền cần thêm để giữ dự phòng 15",
  );
  return both(
    p(
      `Opening free cash is 82 million VND. A verified, approved draw of ${draw} arrives at 10:30. Pledged cash of 18 is not released today and an indicative offer is not committed. The midday obligation is 105, with reserve 15. Choose cash after payment and further funding needed for the reserve.`,
      `Tiền tự do đầu kỳ 82 triệu đồng. Khoản rút ${draw} triệu đã xác minh và được phê duyệt về lúc 10 giờ 30. Không giải chấp 18 triệu hôm nay và bên báo giá tham khảo chưa cam kết cấp tiền. Khoản phải trả giữa trưa 105, dự phòng 15. Chọn tiền còn sau khi trả và số cần thêm để giữ dự phòng.`,
    ),
    label(remaining, -gap),
    label(added, Math.max(0, 15 + gap)),
    label(remaining, 18 - gap),
    label(added, Math.max(0, 15 + gap) + 18),
  );
});

const gate = series((i) => {
  const stressSale = 36 + 3 * i;
  const collateral = 25 + i;
  const cashAfter = 88 + stressSale - 100 - collateral;
  const needed = Math.max(0, 20 - cashAfter);
  const preferred = p(
    "Facility can cover the modeled requirement if drawn before cutoff",
    "Hạn mức đủ theo mô hình nếu rút kịp trước hạn",
  );
  const insufficient = p(
    "Facility alone cannot meet the modeled requirement",
    "Chỉ dùng hạn mức thì không đủ theo mô hình",
  );
  const funding = p(
    "Minimum net draw for the reserve",
    "Mức rút ròng tối thiểu để giữ dự phòng",
  );
  return both(
    p(
      `Free cash is 88 million VND. Under stress a ${stressSale} million net sale settles at 10:30, then 100 is due at 12:00 and collateral of ${collateral} at 14:00. A reserve of 20 must remain after each payment. One draw can settle at 11:30; capacity is 12. Choose the minimum draw for the reserve and whether capacity suffices.`,
      `Tiền tự do 88 triệu đồng. Khi căng thẳng, tiền bán ròng ${stressSale} triệu về lúc 10 giờ 30, sau đó phải trả 100 lúc 12 giờ và nộp ký quỹ ${collateral} lúc 14 giờ. Phải còn 20 triệu sau mỗi khoản trả. Có thể rút vốn một lần lúc 11 giờ 30, hạn mức 12. Chọn mức rút tối thiểu để giữ dự phòng và kết luận hạn mức có đủ không.`,
    ),
    label(funding, needed),
    needed <= 12 ? preferred : insufficient,
    label(funding, needed > 0 ? 0 : 20),
    needed <= 12 ? insufficient : preferred,
  );
});

const model = series((i) => {
  const larger = [44, 48, 50, 54, 58, 62, 66, 70, 74, 78][i]!;
  const amount = Number((0.6 * larger + 0.4 * 20).toFixed(1));
  const crosses = amount > 38;
  const breach = p(
    "The specified scenario exceeds the 3.8% loss limit",
    "Kịch bản đã nêu vượt giới hạn lỗ 3,8%",
  );
  const ok = p(
    "The specified scenario does not exceed the 3.8% loss limit",
    "Kịch bản đã nêu không vượt giới hạn lỗ 3,8%",
  );
  const loss = p(
    "Estimated loss (million VND)",
    "Mức lỗ ước tính (triệu đồng)",
  );
  const stockLoss = (larger / 10).toFixed(1);
  return both(
    p(
      `A 1,000 million VND portfolio is 60% stocks and 40% bonds. In the specified scenario stocks lose ${stockLoss}% and bonds 2.0%. Assume fixed starting positions and no flows. The limit permits at most 3.8% portfolio loss in this scenario. Choose the estimated cash loss and policy result.`,
      `Danh mục 1.000 triệu đồng gồm 60% cổ phiếu, 40% trái phiếu. Trong kịch bản đã nêu, cổ phiếu giảm ${stockLoss.replace(".", ",")}%, trái phiếu giảm 2,0%. Giữ vị thế đầu kỳ, không có dòng tiền. Giới hạn cho phép danh mục lỗ tối đa 3,8% trong kịch bản này. Chọn mức lỗ bằng tiền và tình trạng so với giới hạn.`,
    ),
    label(loss, amount),
    crosses ? breach : ok,
    label(loss, Number((amount - 8).toFixed(1))),
    crosses ? ok : breach,
  );
});

const meaning = [
  card(
    "A trigger that increases scrutiny without requiring a policy cure",
    "Mốc yêu cầu theo dõi sát hơn nhưng chưa phải khắc phục vi phạm",
    "Warning threshold",
    "Ngưỡng cảnh báo",
  ),
  card(
    "A limit that requires the named remedy once a breach is confirmed",
    "Giới hạn đòi hỏi xử lý theo quy định khi xác nhận vi phạm",
    "Hard limit",
    "Giới hạn cứng",
  ),
  card(
    "Chronological schedule of spendable inflows and due obligations",
    "Bảng ghi nguồn tiền dùng được và nghĩa vụ theo từng mốc",
    "Cash ladder",
    "Lịch thu chi theo mốc",
  ),
  card(
    "Temporary permission with approved scope, expiry and safeguards",
    "Cho phép tạm thời, có phạm vi, ngày hết hạn và biện pháp bảo vệ",
    "Policy exception",
    "Ngoại lệ chính sách",
  ),
  card(
    "Estimated result conditional on a set of market shocks",
    "Kết quả ước tính nếu bộ cú sốc đã nêu xảy ra",
    "Scenario loss",
    "Lỗ theo kịch bản",
  ),
  card(
    "An interest that may compromise objective judgment",
    "Lợi ích có thể làm phán đoán mất khách quan",
    "Conflict of interest",
    "Xung đột lợi ích",
  ),
];
const diagnose = [
  card(
    "An after-hours receipt is used to claim a noon deadline was met",
    "Dùng tiền về sau giờ để kết luận đã đủ trả lúc 12 giờ",
    "Rebuild the projection by settlement cutoff",
    "Lập lại dự báo theo từng hạn thanh toán",
  ),
  card(
    "Pledged bonds are counted as both available for sale and borrowing collateral",
    "Tính trái phiếu cầm cố vừa là nguồn bán vừa là tài sản bảo đảm",
    "Remove the duplicate source until release is verified",
    "Bỏ nguồn bị tính hai lần cho tới khi xác minh giải chấp",
  ),
  card(
    "An underperforming manager proposes revising last quarter's comparator",
    "Người quản lý kém chuẩn đề nghị thay chuẩn quý trước",
    "Keep the original comparison and investigate drivers",
    "Giữ so sánh cũ và tìm nguyên nhân",
  ),
  card(
    "A range crosses a hard limit but the independent mark is missing",
    "Khoảng ước tính cắt qua giới hạn cứng nhưng chưa có giá độc lập",
    "Report uncertainty and apply the approved fallback",
    "Ghi chưa chắc chắn và làm theo cách dự phòng đã duyệt",
  ),
  card(
    "A committee vote includes a member paid for accepting one vehicle",
    "Thành viên được trả phí nếu chọn một quỹ vẫn tham gia biểu quyết",
    "Disclose the incentive and apply recusal and independent review",
    "Công bố khoản lợi, không tham gia quyết định và giao người độc lập rà soát",
  ),
  card(
    "A new contractual outflow makes the current reserve insufficient",
    "Khoản chi mới theo hợp đồng làm dự phòng hiện tại không đủ",
    "Address the dated gap and open a formal policy review",
    "Xử lý khoản thiếu theo hạn và mở đợt rà soát chính sách",
  ),
];

export function investmentGovernanceReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "governance-principles", cases: concepts },
          { key: "warning-states", cases: warnings },
        ],
        medium: [
          { key: "deadline-cash", cases: cutoff },
          { key: "verified-sources", cases: commitments },
        ],
        hard: [
          { key: "facility-cap", cases: gate },
          { key: "scenario-limit", cases: model },
        ],
        match: meaning,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
