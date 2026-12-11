import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityBondRiskId } from "./textbook";

const e = (n: number, digits = 2) => n.toFixed(digits);
const v = (n: number, digits = 2) => e(n, digits).replace(".", ",");
const matches: Pair[] = [
  [
    p("Macaulay duration", "Duration Macaulay"),
    p(
      "Present-value-weighted average time to fixed cash receipts",
      "Thời gian nhận tiền bình quân gia quyền theo hiện giá",
    ),
  ],
  [
    p("Modified duration", "Duration điều chỉnh"),
    p(
      "Local fractional price sensitivity to the stated yield",
      "Độ nhạy tương đối của giá khi lợi suất đổi một lượng nhỏ",
    ),
  ],
  [
    p("Convexity", "Độ lồi"),
    p(
      "Second-order change of price with respect to yield, scaled by price",
      "Độ cong bậc hai của giá theo lợi suất, tính tương đối trên giá",
    ),
  ],
  [
    p("Loss given default", "Tỷ lệ tổn thất khi vỡ nợ"),
    p(
      "Share of exposure not recovered conditional on default",
      "Phần dư nợ không thu hồi được nếu đã vỡ nợ",
    ),
  ],
  [
    p("Interest coverage", "Hệ số trả lãi"),
    p(
      "EBIT divided by interest expense over the same period",
      "EBIT chia chi phí lãi vay cùng kỳ",
    ),
  ],
  [
    p("Covenant", "Cam kết tài chính"),
    p(
      "A commitment or restriction specified in financing terms",
      "Nghĩa vụ hay hạn chế ghi trong điều khoản tài trợ",
    ),
  ],
];
const diagnostics: Pair[] = [
  [
    p(
      "Enters 100 bp as 1 in a decimal-yield formula",
      "Nhập 100 điểm cơ bản thành 1 trong công thức dùng lợi suất thập phân",
    ),
    p(
      "Convert 100 bp to a decimal change of 0.01",
      "Đổi 100 điểm cơ bản thành mức đổi 0,01 ở dạng thập phân",
    ),
  ],
  [
    p(
      "Uses one yield derivative to attribute a curve twist",
      "Dùng một đạo hàm theo YTM để quy nguyên nhân khi đường cong đổi hình",
    ),
    p(
      "Reprice the affected maturity segments of the benchmark curve",
      "Định giá lại theo từng đoạn kỳ hạn bị tác động trên đường chuẩn",
    ),
  ],
  [
    p(
      "Reuses option-free cash when rates alter a likely call date",
      "Giữ tiền như không có quyền chọn dù lãi suất làm đổi ngày mua lại dự kiến",
    ),
    p(
      "Estimate contractual exercise and payments in each shock",
      "Ước tính việc thực hiện quyền và các khoản trả trong từng cú sốc",
    ),
  ],
  [
    p(
      "Treats interest coverage above one as proof all debt is payable",
      "Coi hệ số trả lãi trên một là bằng chứng trả được toàn bộ nợ",
    ),
    p(
      "Schedule cash receipts, principal and other necessary payments by date",
      "Lập lịch thu tiền, trả gốc và chi bắt buộc theo ngày",
    ),
  ],
  [
    p(
      "Assigns the same recovery to two issues with different collateral",
      "Gán cùng mức thu hồi cho hai trái phiếu có tài sản bảo đảm khác nhau",
    ),
    p(
      "Analyze each issue's security, ranking and enforceable guarantees",
      "Phân tích tài sản bảo đảm, ưu tiên và bảo lãnh thực thi được của từng trái phiếu",
    ),
  ],
  [
    p(
      "Includes an expired facility in available year-end liquidity",
      "Tính hạn mức đã hết hiệu lực vào thanh khoản cuối năm",
    ),
    p(
      "Verify commitment and drawability at the actual payment date",
      "Kiểm tra cam kết và khả năng rút đúng ngày cần trả",
    ),
  ],
];
const easy = [
  one(
    p(
      "Which measure approximates the percentage price response to a small yield change?",
      "Thước đo nào xấp xỉ phần trăm đổi giá khi lợi suất biến động nhỏ?",
    ),
    p("Modified duration", "Duration điều chỉnh"),
    p("Face value", "Mệnh giá"),
    p("Interest coverage", "Hệ số trả lãi"),
    p("Coupon amount", "Tiền lãi định kỳ"),
  ),
  one(
    p(
      "How large is one basis point in decimal-yield units?",
      "Một điểm cơ bản bằng bao nhiêu ở dạng lợi suất thập phân?",
    ),
    p("0.0001", "0,0001"),
    p("0.001", "0,001"),
    p("0.01", "0,01"),
    p("0.1", "0,1"),
  ),
  one(
    p(
      "What sign does fixed positive cash flow imply for convexity of an option-free bond?",
      "Dòng tiền dương cố định cho độ lồi dấu gì với trái phiếu không có quyền chọn?",
    ),
    p("Positive", "Dương"),
    p("Always negative", "Luôn âm"),
    p("Always zero", "Luôn bằng 0"),
    p(
      "The sign equals the direction of the yield shock",
      "Dấu cùng chiều cú sốc lợi suất",
    ),
  ),
  one(
    p(
      "What may change when an issuer calls a bond after yields fall?",
      "Điều gì có thể đổi nếu bên phát hành mua lại trái phiếu khi lợi suất giảm?",
    ),
    p("The schedule and timing of receipts", "Lịch và thời điểm nhận tiền"),
    p(
      "The earlier settlement date of a completed trade",
      "Ngày thanh toán trước đây đã hoàn tất",
    ),
    p(
      "The amount of a coupon already paid in the past",
      "Khoản lãi đã thực trả trước đây",
    ),
    p(
      "The historical index value before the shock",
      "Mức chỉ số lịch sử trước cú sốc",
    ),
  ),
  one(
    p(
      "Which metric is a currency amount per basis point when calculated on a whole position?",
      "Thước đo nào là số tiền đổi cho một điểm cơ bản khi tính trên cả vị thế?",
    ),
    p("PVBP", "PVBP"),
    p("Macaulay duration", "Duration Macaulay"),
    p("Coupon rate", "Lãi suất danh nghĩa"),
    p("Loss given default as a percentage", "Tỷ lệ tổn thất khi vỡ nợ"),
  ),
  one(
    p(
      "Which statement about credit ratings is most accurate?",
      "Nhận định nào chính xác nhất về xếp hạng tín dụng?",
    ),
    p(
      "Issuer and issue ratings can differ when the claim has distinct protection",
      "Xếp hạng bên phát hành và trái phiếu có thể khác khi quyền được bảo vệ khác nhau",
    ),
    p(
      "A rating guarantees the principal will be repaid",
      "Xếp hạng bảo đảm sẽ trả được gốc",
    ),
    p(
      "Ratings replace review of cash needs and timing",
      "Xếp hạng thay việc xem nhu cầu tiền và thời điểm",
    ),
    p(
      "The same rating implies identical clean prices",
      "Cùng xếp hạng thì giá sạch bằng nhau",
    ),
  ),
  one(
    p(
      "What should be excluded from unrestricted opening liquidity?",
      "Khoản nào không nên tính vào thanh khoản đầu kỳ không bị hạn chế?",
    ),
    p(
      "Cash the borrower cannot access for debt service",
      "Tiền bên vay không được dùng để trả nợ",
    ),
    p(
      "A cash balance available to pay the obligation immediately",
      "Số tiền dùng được ngay để trả nghĩa vụ",
    ),
    p(
      "Unrestricted funds already in the borrower's account",
      "Tiền không bị hạn chế đã ở tài khoản bên vay",
    ),
    p(
      "Unrestricted settlement cash already received",
      "Tiền thanh toán đã nhận và không bị hạn chế",
    ),
  ),
  one(
    p(
      "What is not directly included in the simple EBIT-to-interest coverage ratio?",
      "Hệ số EBIT trên chi phí lãi không trực tiếp tính khoản nào?",
    ),
    p("Principal due at maturity", "Nợ gốc đến hạn"),
    p("EBIT over the measurement period", "EBIT trong kỳ tính"),
    p("The denominator interest expense", "Chi phí lãi vay ở mẫu số"),
    p(
      "Operating expenses included in EBIT",
      "Chi phí hoạt động đã nằm trong EBIT",
    ),
  ),
  one(
    p(
      "What can a rise in the spread at unchanged benchmark rates indicate?",
      "Chênh lệch tăng lúc lãi suất chuẩn không đổi có thể phản ánh điều gì?",
    ),
    p(
      "Greater compensation for issuer risk, liquidity or both",
      "Phần bù rủi ro bên phát hành, thanh khoản hoặc cả hai tăng",
    ),
    p(
      "A mechanical rise in benchmark rates by the same amount",
      "Lãi suất chuẩn tự động tăng đúng mức đó",
    ),
    p(
      "Guaranteed default on the next payment date",
      "Chắc chắn vỡ nợ ở kỳ trả tiếp theo",
    ),
    p(
      "A change in contracted principal by definition",
      "Theo định nghĩa gốc hợp đồng đã đổi",
    ),
  ),
  one(
    p(
      "What is the baseline for comparing the ability of two issuers to make a payment?",
      "Để so khả năng hai bên phát hành trả một khoản nợ, cần bắt đầu từ đâu?",
    ),
    p(
      "Cash available before the same defined set of obligations at each due date",
      "Tiền sẵn có trước cùng nhóm nghĩa vụ tại từng ngày đến hạn",
    ),
    p(
      "Their quoted share prices regardless of currency",
      "Giá cổ phiếu bất kể đồng tiền",
    ),
    p(
      "The longest common reporting period without payment dates",
      "Kỳ báo cáo chung dài nhất nếu không xét ngày trả",
    ),
    p(
      "The number of issue prospectuses available",
      "Số bản cáo bạch có thể đọc",
    ),
  ),
];
const coverageCases = [
  [90, 20],
  [96, 24],
  [55, 20],
  [154, 28],
  [76, 19],
  [105, 30],
  [99, 22],
  [130, 25],
  [112, 32],
  [156, 24],
] as const;
const coverage = coverageCases.map(([ebit, interest]) => {
  const ratio = (n: number) => p(e(n) + "×", v(n) + " lần");
  return one(
    p(
      `EBIT is ${ebit} and interest expense is ${interest} million VND in the same fiscal year. What is interest coverage?`,
      `Cùng năm tài chính, EBIT ${ebit} triệu đồng và chi phí lãi ${interest} triệu. Hệ số trả lãi bằng bao nhiêu?`,
    ),
    ratio(ebit / interest),
    ratio(interest / ebit),
    ratio(ebit - interest),
    ratio(1 + ebit / interest),
  );
});
const sensitivityCases = [
  [98, 2, 50],
  [105, 3, 75],
  [93, 4, 80],
  [101, 5, 100],
  [97, 6, 25],
  [99, 4, 125],
  [103, 2, 150],
  [109, 7, 40],
  [95, 3, 65],
  [92, 5, 90],
] as const;
const sensitivity = sensitivityCases.map(([price, dur, bp]) => {
  const pvb = (price * dur) / 10000,
    change = (dur * bp) / 100;
  return both(
    p(
      `A bond's full price is ${price} per 100 and modified duration is ${dur}. Yield rises by ${bp} basis points. Use a first-order estimate and treat PVBP as a positive magnitude. Which two figures are correct?`,
      `Giá đầy đủ của trái phiếu là ${price} trên 100 mệnh giá, duration điều chỉnh ${dur}. Lợi suất tăng ${bp} điểm cơ bản. Dùng xấp xỉ bậc nhất và biểu diễn PVBP bằng độ lớn dương. Hai kết quả nào đúng?`,
    ),
    p(`PVBP is ${e(pvb, 4)} per 100`, `PVBP bằng ${v(pvb, 4)} trên 100`),
    p(`Estimated price decline is ${e(change)}%`, `Giá ước giảm ${v(change)}%`),
    p(
      `PVBP is ${e(100 * pvb, 4)} per 100`,
      `PVBP bằng ${v(100 * pvb, 4)} trên 100`,
    ),
    p(`Estimated price gain is ${e(change)}%`, `Giá ước tăng ${v(change)}%`),
  );
});
const lossCases = [
  [100, 3, 40],
  [140, 4, 35],
  [200, 5, 45],
  [125, 6, 30],
  [180, 7, 60],
  [155, 2, 55],
  [220, 4, 25],
  [250, 5, 65],
  [90, 8, 15],
  [170, 6, 70],
] as const;
const losses = lossCases.map(([exposure, pd, recovery]) => {
  const loss = Math.round((exposure * pd * (100 - recovery)) / 100) / 100;
  return both(
    p(
      `A bond has fixed one-year exposure of ${exposure} million VND, default probability of ${pd}% and conditional recovery of ${recovery}%. Use an undiscounted one-period loss calculation. Which two statements are correct?`,
      `Trái phiếu có dư nợ chịu rủi ro một năm cố định ${exposure} triệu đồng, xác suất vỡ nợ ${pd}% và tỷ lệ thu hồi khi vỡ nợ ${recovery}%. Tính theo mô hình một kỳ không chiết khấu. Hai nhận định nào đúng?`,
    ),
    p(
      `Loss given default is ${100 - recovery}% of exposure`,
      `Tỷ lệ tổn thất nếu vỡ nợ là ${100 - recovery}% dư nợ`,
    ),
    p(
      `Expected loss is ${e(loss)} million VND`,
      `Tổn thất kỳ vọng là ${v(loss)} triệu đồng`,
    ),
    p(
      "Expected loss is the entire exposure in every outcome",
      "Kết quả nào cũng mất toàn bộ dư nợ",
    ),
    p(
      "The expected loss in VND is the market's spread in basis points",
      "Tổn thất tính bằng đồng chính là chênh lệch thị trường theo điểm cơ bản",
    ),
  );
});
const shocks = [
  [98, 2, 7, 100],
  [103, 3, 15, 150],
  [96, 4, 19, 75],
  [102, 5, 32, 125],
  [99, 4, 22, 80],
  [108, 6, 44, 90],
  [94, 3, 13, 175],
  [101, 4, 24, 120],
  [91, 2, 6, 200],
  [105, 5, 37, 160],
] as const;
const convexity = shocks.map(([price, dur, c, bp]) => {
  const dy = bp / 10000;
  const linear = price * (1 - dur * dy);
  const estimate = linear + (price * c * dy ** 2) / 2;
  return both(
    p(
      `An option-free bond's initial price is ${price} per 100, modified duration is ${dur} and convexity is ${c}. Yield rises ${bp} basis points. Which two price estimates use the stated approximation?`,
      `Trái phiếu không kèm quyền chọn có giá ban đầu ${price} trên 100, duration điều chỉnh ${dur} và độ lồi ${c}. Lợi suất tăng ${bp} điểm cơ bản. Hai mức giá nào dùng đúng xấp xỉ đã học?`,
    ),
    p(
      `Duration-only price is ${e(linear, 4)}`,
      `Chỉ dùng duration cho giá ${v(linear, 4)}`,
    ),
    p(
      `Duration-plus-convexity price is ${e(estimate, 4)}`,
      `Dùng cả độ lồi cho giá ${v(estimate, 4)}`,
    ),
    p(
      `Duration-plus-convexity price is ${e(2 * linear - estimate, 4)}`,
      `Dùng cả độ lồi cho giá ${v(2 * linear - estimate, 4)}`,
    ),
    p(
      "The convexity adjustment makes the estimated price lower than the linear estimate",
      "Cộng độ lồi làm giá ước tính thấp hơn mức tuyến tính",
    ),
  );
});
const liquidityCases = [
  [20, 52, 19, 12, 35, 10, 12],
  [24, 62, 26, 13, 42, 10, 14],
  [32, 56, 23, 16, 45, 10, 12],
  [30, 64, 32, 18, 39, 9, 14],
  [18, 57, 20, 11, 37, 8, 12],
  [40, 72, 32, 20, 55, 12, 16],
  [25, 51, 18, 14, 38, 10, 11],
  [16, 58, 20, 13, 37, 9, 13],
  [28, 66, 24, 18, 47, 10, 15],
  [35, 68, 25, 19, 53, 10, 16],
] as const;
const liquidity = liquidityCases.map(
  ([open, cash, maintenance, interest, principal, minimum, stress]) => {
    const base = open + cash - maintenance - interest - principal;
    const gap = minimum - (base - stress);
    return both(
      p(
        `Opening unrestricted cash is ${open} and cash from operations before interest is ${cash}. Required maintenance, interest and principal are ${maintenance}, ${interest} and ${principal}. The closing cash reserve target is ${minimum}. In stress operating cash falls by ${stress}. Figures in million VND; all receipts precede debt service, with no new funding. Which two results follow?`,
        `Tiền đầu kỳ không bị hạn chế ${open}, tiền kinh doanh trước lãi ${cash}. Bảo trì bắt buộc, lãi và gốc lần lượt ${maintenance}, ${interest}, ${principal}. Dự trữ cuối kỳ cần ${minimum}. Kịch bản xấu giảm tiền kinh doanh ${stress}. Đơn vị triệu đồng; mọi khoản thu có trước lúc trả nợ, không có vốn mới. Hai kết quả nào đúng?`,
      ),
      p(
        `Base cash after debt payments is ${base}`,
        `Tiền cơ sở sau trả nợ là ${base}`,
      ),
      p(
        `Under stress, the gap relative to the reserve target is ${gap}`,
        `Khi bị sốc, phần thiếu so với dự trữ là ${gap}`,
      ),
      p(
        `Base cash after debt payments is ${base + principal}`,
        `Tiền cơ sở sau trả nợ là ${base + principal}`,
      ),
      p(
        "The annual interest line alone proves the reserve is funded",
        "Chỉ khoản chi lãi trong năm đủ chứng minh có tiền dự trữ",
      ),
    );
  },
);

export function securitiesBondRiskReview() {
  return composeAssessment(
    securityBondRiskId + "-review",
    [
      analyticsPool(securityBondRiskId, {
        easy: [
          { key: "risk-and-claims", cases: easy },
          { key: "interest-coverage", cases: coverage },
        ],
        medium: [
          { key: "pvbp", cases: sensitivity },
          { key: "conditional-loss", cases: losses },
        ],
        hard: [
          { key: "convex-repricing", cases: convexity },
          { key: "dated-liquidity", cases: liquidity },
        ],
        match: matches,
        diagnose: diagnostics,
      }),
    ],
    "SECTION_REVIEW",
  );
}
