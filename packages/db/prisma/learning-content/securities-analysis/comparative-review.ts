import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityComparativesId } from "./textbook";

const ascii = (n: number) => n.toFixed(2);
const vi = (n: number) => ascii(n).replace(".", ",");
const times = (n: number) => p(ascii(n) + "×", vi(n) + " lần");
const match: Pair[] = [
  [
    p("Trailing P/E", "P/E quá khứ"),
    p(
      "Price relative to earnings already reported for the stated period",
      "Giá chia lợi nhuận đã công bố cho kỳ được nêu",
    ),
  ],
  [
    p("Forward P/E", "P/E dự phóng"),
    p(
      "Price relative to forecast earnings for a stated horizon",
      "Giá chia lợi nhuận dự báo trong khoảng thời gian xác định",
    ),
  ],
  [
    p("EV/EBITDA", "EV/EBITDA"),
    p(
      "Operating value relative to earnings before financing, taxes and noncash depreciation",
      "Giá trị hoạt động so với lợi nhuận trước lãi vay, thuế và khấu hao",
    ),
  ],
  [
    p("Equity charge", "Chi phí vốn cổ phần"),
    p(
      "Required equity return times opening common book equity",
      "Tỷ suất yêu cầu nhân vốn phổ thông đầu kỳ trên sổ",
    ),
  ],
  [
    p("Control", "Quyền kiểm soát"),
    p(
      "Influence over decisions such as distributions, management and a sale",
      "Quyền quyết định về phân phối, quản lý hoặc bán công ty",
    ),
  ],
  [
    p("Marketability", "Khả năng bán lại"),
    p(
      "Ability to sell an ownership interest without undue time or cost",
      "Khả năng bán phần vốn mà không tốn quá nhiều thời gian hay chi phí",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "Uses published earnings from after the valuation date",
      "Dùng lợi nhuận công bố sau ngày định giá",
    ),
    p(
      "Rebuild the denominator from reports available at that date",
      "Tính lại mẫu số từ thông tin đã có tại ngày định giá",
    ),
  ],
  [
    p(
      "Compares EV with earnings after interest and taxes",
      "So EV với lợi nhuận sau lãi vay và thuế",
    ),
    p(
      "Align the enterprise numerator with an operating denominator",
      "Ghép tử số doanh nghiệp với mẫu số hoạt động",
    ),
  ],
  [
    p(
      "Removes a peer solely because the multiple increases the estimate",
      "Loại một bên chỉ vì hệ số làm ước tính tăng",
    ),
    p(
      "Apply documented comparability criteria rather than selecting the desired result",
      "Áp tiêu chí tương đồng đã ghi, không chọn theo kết quả mong muốn",
    ),
  ],
  [
    p(
      "Computes residual income using a charge on closing equity",
      "Tính chi phí vốn trên số cuối kỳ khi tính thu nhập thặng dư",
    ),
    p(
      "Apply the required equity rate to the opening book balance",
      "Nhân tỷ suất yêu cầu với vốn sổ sách đầu kỳ",
    ),
  ],
  [
    p(
      "Assumes a clean-surplus roll-forward despite a known direct equity gain",
      "Mặc định quan hệ thặng dư sạch dù có khoản lãi đi thẳng vào vốn",
    ),
    p(
      "Reconcile the equity movement and revise the earnings basis consistently",
      "Đối chiếu biến động vốn và sửa cơ sở lợi nhuận cho nhất quán",
    ),
  ],
  [
    p(
      "Takes a second discount for an exit restriction already in the forecast",
      "Giảm giá lần hai vì hạn chế bán đã tính trong dự báo",
    ),
    p(
      "Remove the repeated adjustment and explain what the baseline includes",
      "Bỏ phần điều chỉnh lặp và nêu mức nền đã gồm những gì",
    ),
  ],
];
const easy = [
  one(
    p(
      "Which multiple uses forecast earnings per common share?",
      "Hệ số nào dùng lợi nhuận dự báo mỗi cổ phần phổ thông?",
    ),
    p("Forward P/E", "P/E dự phóng"),
    p("Trailing P/E", "P/E quá khứ"),
    p("P/B", "P/B"),
    p("EV/EBITDA", "EV/EBITDA"),
  ),
  one(
    p(
      "When is ordinary P/E unsuitable for ranking?",
      "Trường hợp nào không nên dùng P/E thông thường để xếp hạng?",
    ),
    p("Comparable earnings are negative", "Lợi nhuận trên cơ sở so sánh bị âm"),
    p(
      "All firms have positive earnings and equivalent reporting periods",
      "Các bên đều có lãi và cùng kỳ báo cáo",
    ),
    p(
      "The quote and earnings were available on the same date",
      "Giá và lợi nhuận đều đã có tại cùng ngày",
    ),
    p(
      "All share counts reflect the split",
      "Số cổ phần đều đã điều chỉnh chia tách",
    ),
  ),
  one(
    p(
      "Which input does EBITDA omit even when important to cash generation?",
      "EBITDA bỏ qua khoản nào dù ảnh hưởng lớn đến khả năng tạo tiền?",
    ),
    p(
      "Cash needed to replace operating equipment",
      "Tiền chi thay thiết bị hoạt động",
    ),
    p("Revenue from product sales", "Doanh thu bán sản phẩm"),
    p(
      "Wages already recognized in cost of goods",
      "Lương đã tính trong giá vốn",
    ),
    p(
      "Regular rent recognized as operating expense before EBITDA",
      "Tiền thuê thường kỳ đã trừ như chi phí hoạt động trước EBITDA",
    ),
  ),
  one(
    p(
      "What is a limitation of a peer median?",
      "Giới hạn của trung vị hệ số là gì?",
    ),
    p(
      "It does not make dissimilar firms comparable",
      "Không biến các bên khác nhau thành tương đồng",
    ),
    p("It always equals the highest multiple", "Luôn bằng hệ số cao nhất"),
    p(
      "It requires all data points to be identical",
      "Đòi hỏi mọi số liệu giống nhau",
    ),
    p(
      "It converts book value into cash flow",
      "Biến giá trị sổ sách thành dòng tiền",
    ),
  ),
  one(
    p(
      "What does negative residual income mean with positive beginning equity?",
      "Thu nhập thặng dư âm khi vốn đầu kỳ dương có nghĩa gì?",
    ),
    p(
      "Earnings fell short of the equity charge",
      "Lợi nhuận không đủ bù chi phí vốn cổ phần",
    ),
    p("Reported earnings must be negative", "Lợi nhuận báo cáo chắc chắn âm"),
    p("Dividend yield must be negative", "Tỷ suất cổ tức chắc chắn âm"),
    p(
      "Debt was necessarily repaid during the year",
      "Chắc chắn đã trả gốc nợ trong năm",
    ),
  ),
  one(
    p(
      "What can make P/B a weak basis for comparing profitable firms?",
      "Điều gì làm P/B kém phù hợp khi so doanh nghiệp có lãi?",
    ),
    p(
      "Key business assets are recognized differently on their books",
      "Tài sản kinh doanh quan trọng được ghi nhận khác nhau",
    ),
    p(
      "The firms have prices quoted in the same currency",
      "Các bên có giá báo theo cùng đồng tiền",
    ),
    p("Both firms reported on the same date", "Hai bên chốt báo cáo cùng ngày"),
    p(
      "Both use transparent definitions of the share class",
      "Hai bên dùng định nghĩa rõ về loại cổ phần",
    ),
  ),
  one(
    p(
      "Which limits marketability without necessarily changing control rights?",
      "Điều gì hạn chế khả năng bán lại nhưng không nhất thiết đổi quyền kiểm soát?",
    ),
    p(
      "Consent required for transferring shares",
      "Chuyển nhượng phải được chấp thuận",
    ),
    p(
      "The holder can appoint more directors",
      "Người nắm giữ được bổ nhiệm thêm thành viên hội đồng",
    ),
    p(
      "The share class gains additional votes per share",
      "Loại cổ phần được thêm số phiếu trên mỗi cổ phần",
    ),
    p(
      "The holder obtains veto rights over budgets",
      "Người giữ có thêm quyền phủ quyết ngân sách",
    ),
  ),
  one(
    p(
      "Which best supports adjusting owner compensation in private-company earnings?",
      "Căn cứ nào tốt nhất để điều chỉnh lương chủ doanh nghiệp tư nhân?",
    ),
    p(
      "Comparable market pay for the duties actually performed",
      "Lương thị trường cho công việc thực tế tương đương",
    ),
    p(
      "An assumption all owner services cost nothing",
      "Giả định mọi việc chủ làm đều không mất phí",
    ),
    p(
      "A higher multiple for a different industry",
      "Hệ số cao hơn ở ngành khác",
    ),
    p("The owner's intended sale price alone", "Chỉ riêng giá chủ muốn bán"),
  ),
  one(
    p(
      "When does continuing residual income become zero?",
      "Khi nào thu nhập thặng dư về sau bằng 0?",
    ),
    p(
      "Return on beginning common book equity equals the required equity rate",
      "Tỷ suất trên vốn phổ thông sổ sách đầu kỳ bằng tỷ suất yêu cầu",
    ),
    p(
      "The firm always distributes zero dividends",
      "Doanh nghiệp luôn không chia cổ tức",
    ),
    p(
      "Book value exceeds market debt",
      "Giá trị sổ sách cao hơn nợ thị trường",
    ),
    p(
      "The share price remains constant for one day",
      "Giá cổ phiếu giữ nguyên một ngày",
    ),
  ),
  one(
    p(
      "What should you establish before applying a private-share adjustment?",
      "Cần làm rõ gì trước khi điều chỉnh giá trị phần vốn tư nhân?",
    ),
    p(
      "Which control and resale rights the baseline estimate already reflects",
      "Mức nền đã phản ánh quyền kiểm soát và bán lại nào",
    ),
    p(
      "A single haircut assumed valid in every industry",
      "Một tỷ lệ giảm dùng được cho mọi ngành",
    ),
    p(
      "Whether a peer median equals reported EPS",
      "Trung vị hệ số có bằng EPS báo cáo không",
    ),
    p(
      "Which adjustment produces a preferred target price",
      "Điều chỉnh nào cho mức giá mong muốn",
    ),
  ),
];
const epsCases = [
  [24, 3],
  [30, 2],
  [42, 3],
  [48, 4],
  [56, 7],
  [54, 6],
  [50, 5],
  [68, 4],
  [72, 6],
  [84, 7],
] as const;
const price = epsCases.map(([price, eps]) =>
  one(
    p(
      `A common share trades at ${price} thousand VND and its trailing earnings per share were ${eps} thousand VND. What is trailing P/E?`,
      `Cổ phiếu phổ thông giao dịch giá ${price} nghìn đồng, EPS quá khứ ${eps} nghìn đồng. P/E quá khứ bằng bao nhiêu?`,
    ),
    times(price / eps),
    times(eps / price),
    times(price + eps),
    times(price - eps),
  ),
);
const normalizationCases = [
  [90, 14, 6, 7],
  [120, 20, 9, 8],
  [75, 16, 5, 6],
  [82, 15, 7, 9],
  [96, 18, 8, 7],
  [110, 17, 10, 8],
  [138, 21, 11, 9],
  [105, 19, 7, 7],
  [140, 24, 12, 10],
  [155, 26, 13, 8],
] as const;
const normalization = normalizationCases.map(([eb, gain, cost, x]) => {
  const n = eb - gain + cost;
  return both(
    p(
      `Reported EBITDA is ${eb}, including an isolated gain of ${gain} and a documented nonrecurring expense of ${cost}. Peers use normalized trailing EBITDA and a median multiple of ${x}×. Amounts are in million VND. Which two calculations put the target on the same basis?`,
      `EBITDA báo cáo ${eb} triệu đồng, gồm lãi một lần ${gain} triệu và chi phí không lặp lại ${cost} triệu có căn cứ. Các bên so sánh dùng EBITDA 12 tháng đã điều chỉnh và trung vị ${x} lần. Hai phép tính nào đưa doanh nghiệp về cùng cơ sở?`,
    ),
    p(`Normalized EBITDA is ${n}`, `EBITDA đã điều chỉnh là ${n}`),
    p(`Operating value is ${x * n}`, `Giá trị hoạt động là ${x * n}`),
    p(
      `Normalized EBITDA is ${eb + gain - cost}`,
      `EBITDA đã điều chỉnh là ${eb + gain - cost}`,
    ),
    p(`Operating value is ${x * eb}`, `Giá trị hoạt động là ${x * eb}`),
  );
});
const residualCases = [
  [250, 38, 18, 10],
  [300, 47, 24, 12],
  [340, 45, 25, 10],
  [375, 53, 22, 12],
  [410, 60, 21, 11],
  [450, 49, 26, 12],
  [500, 74, 30, 13],
  [550, 89, 35, 14],
  [600, 65, 20, 12],
  [750, 100, 40, 11],
] as const;
const residual = residualCases.map(([book, earnings, dividend, k]) => {
  const ri = earnings - (book * k) / 100;
  return both(
    p(
      `Opening common book equity is ${book}, first-year earnings are ${earnings}, dividends are ${dividend} and required equity return is ${k}%. All amounts are million VND. No other book changes. Which two results are correct?`,
      `Vốn phổ thông đầu kỳ ${book}, lợi nhuận năm đầu ${earnings}, cổ tức ${dividend}, đơn vị triệu đồng. Tỷ suất yêu cầu ${k}%. Không có biến động vốn khác. Hai kết quả nào đúng?`,
    ),
    p(
      `Ending common book equity is ${book + earnings - dividend}`,
      `Vốn phổ thông cuối kỳ là ${book + earnings - dividend}`,
    ),
    p(`Residual income is ${ascii(ri)}`, `Thu nhập thặng dư là ${vi(ri)}`),
    p(
      `Ending common book equity is ${book + earnings}`,
      `Vốn phổ thông cuối kỳ là ${book + earnings}`,
    ),
    p(
      `Residual income is ${ascii(earnings - dividend)}`,
      `Thu nhập thặng dư là ${vi(earnings - dividend)}`,
    ),
  );
});
const bridgeCases = [
  [8, 90, 23, 125, 15, 20],
  [7, 85, 20, 110, 0, 15],
  [9, 78, 35, 142, 10, 25],
  [6, 105, 24, 103, 13, 18],
  [8, 119, 26, 168, 21, 28],
  [10, 88, 30, 190, 18, 24],
  [7, 112, 28, 160, 14, 23],
  [9, 96, 34, 171, 23, 26],
  [6, 80, 18, 95, 12, 17],
  [8, 103, 33, 147, 17, 27],
] as const;
const bridges = bridgeCases.map(([m, eb, cash, debt, pref, shares]) => {
  const equity = m * eb + cash - debt - pref;
  return both(
    p(
      `Use a peer EV/EBITDA of ${m}× and target EBITDA of ${eb}. Excess cash is ${cash}, market debt is ${debt} and preferred equity is ${pref}, amounts in million VND. There are ${shares} thousand common shares. No other items. Which two results follow?`,
      `Dùng hệ số EV/EBITDA ${m} lần và EBITDA mục tiêu ${eb}. Tiền dư ${cash}, nợ thị trường ${debt}, vốn ưu đãi ${pref}, đơn vị triệu đồng. Có ${shares} nghìn cổ phần phổ thông. Ngoài ra không có khoản khác. Hai kết quả nào đúng?`,
    ),
    p(
      `Common value is ${equity} million VND`,
      `Giá trị vốn phổ thông là ${equity} triệu đồng`,
    ),
    p(
      `Per-share value is ${ascii(equity / shares)} thousand VND`,
      `Mỗi cổ phần có giá trị ${vi(equity / shares)} nghìn đồng`,
    ),
    p(
      `Common value is ${m * eb} million VND`,
      `Giá trị vốn phổ thông là ${m * eb} triệu đồng`,
    ),
    p(
      `Per-share value is ${ascii((equity - cash) / shares)} thousand VND`,
      `Mỗi cổ phần có giá trị ${vi((equity - cash) / shares)} nghìn đồng`,
    ),
  );
});
const fadeCases = [
  [300, 20, 16, 10, 50],
  [340, 22, 18, 12, 60],
  [400, 26, 19, 11, 40],
  [450, 28, 22, 10, 55],
  [500, 33, 25, 12, 60],
  [550, 34, 23, 13, 70],
  [600, 35, 30, 14, 50],
  [650, 40, 29, 12, 65],
  [700, 44, 32, 15, 60],
  [800, 49, 39, 11, 45],
] as const;
const fade = fadeCases.map(([b, r1, r2, k, fade]) => {
  const factor = 1 + k / 100,
    ratio = fade / 100;
  const base = b + r1 / factor + r2 / factor ** 2;
  const continues = base + (r2 * ratio) / (factor - ratio) / factor ** 2;
  return both(
    p(
      `Today's common book equity is ${b}; the first and second year residual incomes are ${r1} and ${r2}. Required equity return is ${k}%. Compare no residual after the second year with a fade where subsequent residuals equal ${fade}% of the preceding year's amount. Values are in million VND. Which two estimates are correct?`,
      `Vốn phổ thông trên sổ hôm nay ${b}; thu nhập thặng dư hai năm đầu ${r1} và ${r2}. Tỷ suất yêu cầu ${k}%. So trường hợp không còn thặng dư sau năm thứ hai với trường hợp mỗi năm sau còn ${fade}% mức năm liền trước. Đơn vị triệu đồng. Hai ước tính nào đúng?`,
    ),
    p(
      `Value without later excess is ${ascii(base)}`,
      `Không còn thặng dư về sau: giá trị ${vi(base)}`,
    ),
    p(
      `Value with gradual fade is ${ascii(continues)}`,
      `Thặng dư giảm dần về sau: giá trị ${vi(continues)}`,
    ),
    p(
      "Value is unchanged when later residual income is positive",
      "Giá trị không đổi khi còn thu nhập thặng dư dương về sau",
    ),
    p(
      "The present value of residual income must be subtracted from today's book equity",
      "Phải trừ hiện giá thu nhập thặng dư khỏi vốn sổ sách hôm nay",
    ),
  );
});

export function securitiesComparativesReview() {
  return composeAssessment(
    securityComparativesId + "-review",
    [
      analyticsPool(securityComparativesId, {
        easy: [
          { key: "basis-and-rights", cases: easy },
          { key: "price-times-earnings", cases: price },
        ],
        medium: [
          { key: "normalize-ebitda", cases: normalization },
          { key: "book-and-residual", cases: residual },
        ],
        hard: [
          { key: "enterprise-to-share", cases: bridges },
          { key: "residual-persistence", cases: fade },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
