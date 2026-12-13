import {
  objectiveBlueprint,
  objectiveQuestion as q,
  trueFalse,
  type ExamKind,
  type ExamText,
} from "../objective-exams";
import { p } from "../textbook-path/model";
import { marketModuleId } from "./model";
import { marketPrinciples } from "./question-topics";
import { replacesTradingSlot, tradingAssessmentBlueprint, tradingAssessmentQuestions } from "./trading-assessment";

const caseInputs: Record<
  string,
  (n: number) => [ExamText, ExamText, ExamText, ExamText, ExamText]
> = {
  foundations: (n) => {
    const issue = 500 + n * 10,
      resale = 100 + n;
    return [
      p(
        `The issuer sells ${issue} new shares at VND 20,000. An investor later sells ${resale} existing shares at VND 22,000. Ignore costs. Which two cash entries apply?`,
        `Doanh nghiệp phát hành ${issue} cổ phiếu mới giá 20.000 đồng. Sau đó nhà đầu tư bán ${resale} cổ phiếu cũ giá 22.000 đồng. Bỏ qua chi phí. Hai khoản tiền nào đúng?`,
      ),
      p(
        `VND ${issue * 20000} to the issuer at issue`,
        `${issue * 20000} đồng cho doanh nghiệp khi phát hành`,
      ),
      p(
        `VND ${resale * 22000} to the investor on resale`,
        `${resale * 22000} đồng cho nhà đầu tư khi bán lại`,
      ),
      p(
        `VND ${resale * 22000} to the issuer on resale`,
        `${resale * 22000} đồng cho doanh nghiệp khi bán lại`,
      ),
      p(
        `VND ${issue * 20000} to the previous shareholder at issue`,
        `${issue * 20000} đồng cho cổ đông cũ khi phát hành`,
      ),
    ];
  },
  exchanges: (n) => {
    const instrument = [
      p("UPCoM shares", "cổ phiếu UPCoM"),
      p("listed index futures", "hợp đồng tương lai chỉ số niêm yết"),
      p("government bonds", "trái phiếu Chính phủ"),
      p("privately placed corporate bonds", "trái phiếu doanh nghiệp riêng lẻ"),
      p(
        "HNX-listed shares as of November 2026",
        "cổ phiếu niêm yết HNX tại thời điểm tháng 11/2026",
      ),
    ][n % 5]!;
    const issue = [
      p("a canceled order", "một lệnh bị hủy"),
      p("a partial fill", "một lệnh chỉ khớp một phần"),
      p("an unfilled order", "một lệnh chưa khớp"),
      p("a rejected order", "một lệnh bị từ chối"),
      p("a submitted order", "một lệnh đã gửi"),
      p("a recorded order correction", "một lệnh đã sửa"),
    ][Math.floor(n / 5) % 6]!;
    return [
      p(
        `You want the organized rules for ${instrument[0]} and the private timestamp of ${issue[0]}. Pick the two appropriate places to start.`,
        `Bạn cần quy chế cho ${instrument[1]} và giờ ghi nhận ${issue[1]} trong tài khoản. Chọn hai nơi tra cứu phù hợp.`,
      ),
      p(
        "HNX for that market's venue rules",
        "HNX để xem quy chế của thị trường đó",
      ),
      p(
        "Your own broker’s order log for the personal timestamp",
        "Lịch sử lệnh tại công ty chứng khoán của bạn để xem thời điểm riêng",
      ),
      p(
        "VN-Index values for the exact order timestamp",
        "Điểm VN-Index để tìm chính xác thời điểm riêng của lệnh",
      ),
      p(
        "The issuer’s income statement for the venue’s matching rules",
        "Báo cáo kết quả kinh doanh của tổ chức phát hành để xem quy tắc khớp lệnh",
      ),
    ];
  },
  scale: (n) => {
    const shares = 2 + n,
      units = 100 + 10 * n,
      close = 21 + n;
    return [
      p(
        `A stock closes at ${close} thousand VND, has ${shares} million shares outstanding, and trades ${units} shares at the closing price, with no other trades. Select market value and session turnover.`,
        `Cổ phiếu đóng ở ${close} nghìn đồng, có ${shares} triệu cổ phiếu lưu hành và giao dịch ${units} cổ phiếu tại giá đóng cửa, không có giao dịch khác. Chọn vốn hóa và giá trị giao dịch phiên.`,
      ),
      p(
        `Capitalization: ${close * shares} billion VND`,
        `Vốn hóa: ${close * shares} tỷ đồng`,
      ),
      p(
        `Traded value: ${units * close * 1000} VND`,
        `Giá trị giao dịch: ${units * close * 1000} đồng`,
      ),
      p(
        `Capitalization: ${units * close * 1000} VND`,
        `Vốn hóa: ${units * close * 1000} đồng`,
      ),
      p(
        `Traded value: ${close * shares} billion VND`,
        `Giá trị giao dịch: ${close * shares} tỷ đồng`,
      ),
    ];
  },
  issuance: (n) => {
    const record = 3 + (n % 12),
      pay = record + 10 + Math.floor(n / 12);
    return [
      p(
        `A dated issuer notice sets a record date on ${record} June and a scheduled cash distribution on ${pay} June. Pick the two correct readings of the notice.`,
        `Thông báo của doanh nghiệp ghi ngày đăng ký cuối cùng ${record}/6 và ngày dự kiến trả tiền ${pay}/6. Chọn hai cách đọc đúng.`,
      ),
      p(
        `${record} June is used for the entitlement record`,
        `${record}/6 dùng để xác định danh sách hưởng quyền`,
      ),
      p(
        `${pay} June is the scheduled payment date`,
        `${pay}/6 là ngày dự kiến thanh toán`,
      ),
      p(
        `${record} June proves everyone was paid that morning`,
        `${record}/6 chứng minh mọi người đã được trả vào sáng đó`,
      ),
      p(
        `${pay} June supplies the price at which investors bought their securities`,
        `${pay}/6 xác định giá mà nhà đầu tư đã mua chứng khoán`,
      ),
    ];
  },
  trading: (n) => {
    const at = (n + 1) * 100,
      target = at + 100,
      limit = 20500 + 100 * n,
      low = limit - 100;
    return [
      p(
        `In continuous matching, ${at} shares are offered at ${low} VND and all later asks are above ${limit} VND. An eligible buy limit for ${target} shares at ${limit} VND arrives. No other orders change. Which two results follow?`,
        `Trong khớp liên tục, ${at} cổ phiếu được chào ở ${low} đồng và các mức bán còn lại cao hơn ${limit} đồng. Lệnh LO hợp lệ mua ${target} cổ phiếu giá giới hạn ${limit} đồng vào sổ. Các lệnh khác không đổi. Hai kết quả nào đúng?`,
      ),
      p(
        `Immediate gross execution value: ${at * low} VND`,
        `Tổng tiền khớp ngay: ${at * low} đồng`,
      ),
      p("100 shares remain unfilled", "Còn 100 cổ phiếu chưa khớp"),
      p(
        `All ${target} shares execute immediately`,
        `Toàn bộ ${target} cổ phiếu khớp ngay`,
      ),
      p(
        `The remaining quantity can immediately fill above ${limit} VND without changing the buy rule`,
        `Lượng còn lại có thể khớp ngay cao hơn ${limit} đồng mà không đổi điều kiện mua`,
      ),
    ];
  },
  regulation: (n) => {
    const board = [
      p("ordinary listed shares", "cổ phiếu niêm yết thông thường"),
      p("fund certificates", "chứng chỉ quỹ"),
      p(
        "registered public-company shares",
        "cổ phiếu công ty đại chúng đăng ký giao dịch",
      ),
      p("listed corporate bonds", "trái phiếu doanh nghiệp niêm yết"),
    ][n % 4]!;
    const claim = [
      p("changes the settlement cycle", "đổi chu kỳ thanh toán"),
      p("removes eligibility restrictions", "bỏ điều kiện tham gia"),
      p("removes all price restrictions", "bỏ mọi giới hạn giá"),
      p(
        "changes when holdings become usable",
        "đổi thời điểm chứng khoán dùng được",
      ),
      p("removes documentation requirements", "bỏ yêu cầu hồ sơ"),
      p("requires a new registration step", "thêm bước đăng ký"),
      p("replaces disclosure obligations", "thay nghĩa vụ công bố"),
      p("changes which order types are available", "đổi loại lệnh được dùng"),
    ][Math.floor(n / 4) % 8]!;
    return [
      p(
        `A post says an undated proposal ${claim[0]} for ${board[0]}. You have not found an implementing notice. Pick two checks before deciding whether it applies.`,
        `Một bài đăng nói đề xuất không có ngày sẽ ${claim[1]} đối với ${board[1]}. Bạn chưa thấy thông báo triển khai. Chọn hai việc cần kiểm tra trước khi kết luận.`,
      ),
      p(
        "Check the effective text, transition provisions and implementation date",
        "Kiểm tra văn bản hiệu lực, điều khoản chuyển tiếp và ngày triển khai",
      ),
      p(
        "Check the official product and investor scope for the relevant venue",
        "Kiểm tra phạm vi sản phẩm và nhà đầu tư tại thị trường tương ứng",
      ),
      p(
        "Treat reposting volume as proof of legal effect",
        "Coi số lượt chia sẻ là bằng chứng có hiệu lực",
      ),
      p(
        "Apply the proposed change to every previous transaction",
        "Áp dụng đề xuất cho mọi giao dịch trong quá khứ",
      ),
    ];
  },
  products: (n) => {
    const assets = 360 + 12 * n,
      units = 12,
      coupon = 31 + n;
    return [
      p(
        `An ETF has net assets of ${assets} billion VND and ${units} million units. A separate corporate bond notice lists a ${coupon} million VND coupon per bond with no trade quote. Which two statements are supported?`,
        `Một ETF có tài sản ròng ${assets} tỷ đồng và ${units} triệu chứng chỉ. Thông báo của trái phiếu doanh nghiệp khác ghi lãi ${coupon} triệu đồng mỗi trái phiếu, không có báo giá. Hai phát biểu nào có căn cứ?`,
      ),
      p(
        `ETF NAV per unit is ${assets / units} thousand VND`,
        `NAV mỗi chứng chỉ ETF là ${assets / units} nghìn đồng`,
      ),
      p(
        `The ${coupon} million VND is a stated bond cash payment`,
        `${coupon} triệu đồng là khoản trả theo thông báo trái phiếu`,
      ),
      p(
        "NAV proves the ETF traded at exactly that price today",
        "NAV chứng minh ETF khớp đúng mức giá đó hôm nay",
      ),
      p(
        "The coupon by itself gives the bond’s trade yield",
        "Chỉ mức lãi này đã cho biết lợi suất giao dịch của trái phiếu",
      ),
    ];
  },
};

const principleQuestions = (key: string, offset: number) => {
  const records = marketPrinciples[key]!;
  const bankId = marketModuleId(key);
  const prompts = records.flatMap(([focus, yes, no], i) => {
    const near = [
      records[(i + 1) % records.length]![2],
      records[(i + 2) % records.length]![2],
    ];
    const claim = p(
      `Which statement describes ${focus[0]}?`,
      `Phát biểu nào mô tả đúng: ${focus[1]}?`,
    );
    const choose = (
      difficulty: "EASY" | "MEDIUM",
      type: number,
      prompt: ExamText,
      right: ExamText,
      wrong: ExamText[],
    ) =>
      q(
        `${bankId}-${i}-${difficulty}-${type}`,
        "SINGLE_CHOICE",
        difficulty,
        prompt,
        [right],
        wrong,
        (offset + i + type) % 4,
      );
    return [
      choose("EASY", 0, claim, yes, [no, ...near]),
      choose(
        "EASY",
        1,
        p(
          `Which note should be removed from the section on ${focus[0]} because it gives the wrong rule?`,
          `Ghi chú nào về ${focus[1]} cần bỏ vì nêu sai quy tắc?`,
        ),
        no,
        [
          yes,
          records[(i + 1) % records.length]![1],
          records[(i + 2) % records.length]![1],
        ],
      ),
      choose(
        "EASY",
        2,
        p(
          `A classmate writes: “${no[0]}” Which correction is supported?`,
          `Một bạn ghi: “${no[1]}” Sửa thế nào cho đúng?`,
        ),
        yes,
        [no, ...near],
      ),
      choose(
        "EASY",
        3,
        p(
          `What should a beginner retain about ${focus[0]} when reviewing this unit?`,
          `Khi ôn phần này, người mới cần nhớ gì về ${focus[1]}?`,
        ),
        yes,
        [no, ...near],
      ),
      choose(
        "MEDIUM",
        0,
        p(
          `For a market note specifically on ${focus[0]}, select the statement that can support an explanation.`,
          `Với ghi chú riêng về ${focus[1]}, chọn nhận định có thể dùng để giải thích.`,
        ),
        yes,
        [no, ...near],
      ),
      choose(
        "MEDIUM",
        1,
        p(
          `A reviewer is checking ${focus[0]}. Which inference needs to be rejected?`,
          `Người rà soát đang kiểm tra ${focus[1]}. Suy luận nào phải bác bỏ?`,
        ),
        no,
        [
          yes,
          records[(i + 1) % records.length]![1],
          records[(i + 2) % records.length]![1],
        ],
      ),
      choose(
        "MEDIUM",
        2,
        p(
          `Which version is accurate enough to keep in a learner’s glossary for ${focus[0]}?`,
          `Nên giữ nhận định nào đủ chính xác trong bảng thuật ngữ về ${focus[1]}?`,
        ),
        yes,
        [no, ...near],
      ),
      choose(
        "MEDIUM",
        3,
        p(
          `Which interpretation of ${focus[0]} conflicts with the lesson when read literally?`,
          `Diễn giải nào về ${focus[1]} trái với bài học nếu hiểu đúng câu chữ?`,
        ),
        no,
        [
          yes,
          records[(i + 2) % records.length]![1],
          records[(i + 3) % records.length]![1],
        ],
      ),
      trueFalse(
        `${bankId}-${i}-true`,
        p(`${focus[0]}: ${yes[0]}`, `${focus[1]}: ${yes[1]}`),
        true,
      ),
      trueFalse(
        `${bankId}-${i}-false`,
        p(`${focus[0]}: ${no[0]}`, `${focus[1]}: ${no[1]}`),
        false,
      ),
    ];
  });
  return { id: bankId, questions: prompts };
};

export function vietnamMarketPool(key: string, kind: ExamKind) {
  const offset = kind === "MIDTERM" ? 0 : kind === "FINAL" ? 20 : 10;
  const bank = principleQuestions(key, offset);
  const cases = Array.from({ length: 30 }, (_, i) => {
    const n = i + offset;
    const [prompt, a, b, c, d] = caseInputs[key]!(n);
    return q(
      "case-" + n,
      "MULTIPLE_CHOICE",
      "HARD",
      prompt,
      [a, b],
      [c, d],
      n % 4,
    );
  });
  return { ...bank, questions: [...bank.questions, ...cases] };
}

export function vietnamMarketAssessment(
  id: string,
  keys: string[],
  kind: ExamKind,
) {
  const bank = objectiveBlueprint(
    id,
    keys.map((key) => vietnamMarketPool(key, kind)),
    kind,
  );
  if (!keys.includes("trading")) return bank;
  return {
    ...bank,
    blueprint: tradingAssessmentBlueprint(bank.blueprint, kind),
    questions: [
      ...bank.questions.filter((row) => !replacesTradingSlot(row, kind)),
      ...tradingAssessmentQuestions(id, kind),
    ],
  };
}
