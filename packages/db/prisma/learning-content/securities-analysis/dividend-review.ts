import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityDividendsId } from "./textbook";

const num = (n: number, digits = 2) =>
  p(n.toFixed(digits), n.toFixed(digits).replace(".", ","));
const value = (n: number) =>
  p(num(n)[0] + " thousand VND", num(n)[1] + " nghìn đồng");
const percent = (n: number) => p(num(n)[0] + "%", num(n)[1] + "%");

const concepts: Pair[] = [
  [
    p("D₀", "D₀"),
    p(
      "Dividend already paid, before the forecast",
      "Cổ tức đã trả trước khi bắt đầu dự báo",
    ),
  ],
  [
    p("D₁", "D₁"),
    p(
      "First dividend expected after the valuation date",
      "Cổ tức đầu tiên dự kiến sau ngày định giá",
    ),
  ],
  [
    p("Stable annual growth", "Tăng trưởng ổn định hằng năm"),
    p(
      "Assumed long-run percentage change in dividends",
      "Mức thay đổi cổ tức dài hạn theo giả định",
    ),
  ],
  [
    p("Required return", "Tỷ suất yêu cầu"),
    p(
      "Rate for discounting risk in the common shareholder's receipts",
      "Tỷ suất chiết khấu phù hợp với rủi ro của tiền thuộc cổ đông phổ thông",
    ),
  ],
  [
    p("Terminal value after Dₙ", "Giá trị cuối kỳ sau Dₙ"),
    p(
      "Value at year n of payments starting in year n+1",
      "Giá trị tại năm n của các khoản từ năm n+1",
    ),
  ],
  [
    p("Special cash dividend", "Cổ tức tiền mặt đặc biệt"),
    p(
      "An exceptional distribution, not a recurring payout by itself",
      "Khoản phân phối riêng, không tự trở thành khoản chi trả thường kỳ",
    ),
  ],
];
const corrections: Pair[] = [
  [
    p(
      "Grows next year's already forecast dividend before a one-stage valuation",
      "Nhân tăng trưởng vào cổ tức năm tới đã dự báo trước khi tính Gordon",
    ),
    p(
      "Use the supplied D₁ directly in the numerator",
      "Dùng trực tiếp D₁ đã cho làm tử số",
    ),
  ],
  [
    p(
      "Subtracts perpetual growth of 11% from a required return of 9% and accepts the result",
      "Trừ tăng trưởng vĩnh viễn 11% khỏi tỷ suất yêu cầu 9% rồi chấp nhận kết quả",
    ),
    p(
      "Reject the perpetual specification and build a defensible stable phase",
      "Bỏ giả định tăng trưởng đó kéo dài mãi và xây giai đoạn ổn định có căn cứ",
    ),
  ],
  [
    p(
      "Adds year n+1 dividend separately after using it to compute terminal value",
      "Cộng riêng cổ tức năm n+1 dù đã dùng nó tính giá trị cuối kỳ",
    ),
    p(
      "Remove the added post-horizon dividend to avoid double counting",
      "Bỏ khoản cổ tức cộng thêm sau mốc dự báo để không tính trùng",
    ),
  ],
  [
    p(
      "Uses an exceptional past payment in recurring dividend growth",
      "Đưa khoản đặc biệt đã trả vào mức nền cổ tức tăng đều",
    ),
    p(
      "Start the growing stream from a defensible regular payment",
      "Bắt đầu dòng cổ tức tăng đều từ khoản thường kỳ có căn cứ",
    ),
  ],
  [
    p(
      "Treats modeled growth inferred from the share price as a public company forecast",
      "Coi tăng trưởng tính ngược từ giá là dự báo công bố của doanh nghiệp",
    ),
    p(
      "Label it as an implication of price, dividend and required-return assumptions",
      "Ghi rõ đó là mức hàm ý từ giá, cổ tức và tỷ suất yêu cầu",
    ),
  ],
  [
    p(
      "Discounts the year-n resale value n+1 periods",
      "Chiết khấu giá bán cuối năm n qua n+1 kỳ",
    ),
    p(
      "Place resale value after Dₙ at year n before discounting",
      "Đặt giá bán sau Dₙ tại cuối năm n rồi mới chiết khấu",
    ),
  ],
];
const easy: Choice[] = [
  one(
    p(
      "Which rate discounts cash dividends to common shareholders?",
      "Dùng tỷ suất nào chiết khấu cổ tức tiền mặt thuộc cổ đông phổ thông?",
    ),
    p(
      "Required return on common equity",
      "Tỷ suất yêu cầu của vốn cổ phần phổ thông",
    ),
    p(
      "Coupon rate on a senior bond",
      "Lãi suất danh nghĩa của trái phiếu ưu tiên",
    ),
    p("Latest dividend payout ratio", "Tỷ lệ chi trả cổ tức gần nhất"),
    p("Growth in sales from last year", "Tốc độ tăng doanh thu năm qua"),
  ),
  one(
    p(
      "A company repurchases shares. Which current holders receive the repurchase cash?",
      "Doanh nghiệp mua lại cổ phiếu. Cổ đông hiện tại nào nhận tiền mua lại?",
    ),
    p(
      "Those who sell their shares in the repurchase",
      "Người bán cổ phiếu trong đợt mua lại",
    ),
    p(
      "All holders, even those who keep their holdings unchanged",
      "Mọi cổ đông, kể cả người không bán",
    ),
    p("Only the bondholders", "Chỉ các trái chủ"),
    p(
      "Only investors who buy after the transaction",
      "Chỉ người mua cổ phiếu sau giao dịch",
    ),
  ),
  one(
    p(
      "When might dividend discounting be a weak primary model?",
      "Khi nào chiết khấu cổ tức có thể không phù hợp làm mô hình chính?",
    ),
    p(
      "Distributions are erratic and do not track cash capacity",
      "Cổ tức thất thường và không phản ánh khả năng tạo tiền",
    ),
    p(
      "Regular payments have strong support from forecast cash",
      "Dòng tiền dự báo đủ sức hỗ trợ cổ tức thường kỳ",
    ),
    p(
      "The amount of the next dividend is supported by the payout policy",
      "Chính sách chi trả là căn cứ tốt cho cổ tức kỳ tới",
    ),
    p(
      "The company maintains a stable, predictable regular payout",
      "Công ty duy trì mức chi thường kỳ ổn định, có thể dự báo",
    ),
  ),
  one(
    p(
      "Which condition must hold for the constant-growth dividend formula?",
      "Điều kiện nào phải thỏa để dùng công thức cổ tức tăng trưởng đều?",
    ),
    p(
      "Required return exceeds perpetual growth",
      "Tỷ suất yêu cầu lớn hơn tăng trưởng vĩnh viễn",
    ),
    p(
      "Required return equals perpetual growth",
      "Tỷ suất yêu cầu bằng tăng trưởng vĩnh viễn",
    ),
    p(
      "Perpetual growth exceeds required return",
      "Tăng trưởng vĩnh viễn lớn hơn tỷ suất yêu cầu",
    ),
    p(
      "Price equals accounting book equity by definition",
      "Theo định nghĩa, giá bằng vốn chủ sở hữu trên sổ sách",
    ),
  ),
  one(
    p(
      "What does a large discounted terminal component tell you?",
      "Phần giá trị cuối kỳ đã chiết khấu chiếm tỷ trọng lớn cho thấy điều gì?",
    ),
    p(
      "The estimate depends heavily on assumptions beyond the detailed forecast",
      "Ước tính phụ thuộc nhiều vào giả định sau giai đoạn dự báo chi tiết",
    ),
    p(
      "The estimate is precise enough to ignore changes in growth",
      "Ước tính đủ chắc chắn để bỏ qua thay đổi tăng trưởng",
    ),
    p(
      "The first forecast dividend is counted twice",
      "Cổ tức dự báo đầu tiên bị tính hai lần",
    ),
    p(
      "The quoted price must be above the estimate",
      "Giá thị trường chắc chắn cao hơn ước tính",
    ),
  ),
  one(
    p(
      "Which stock distribution changes share units without paying cash now?",
      "Hình thức phân phối nào làm đổi số cổ phiếu mà không chi tiền lúc đó?",
    ),
    p("A stock dividend", "Cổ tức bằng cổ phiếu"),
    p("A regular cash dividend", "Cổ tức tiền mặt thường kỳ"),
    p("A special cash dividend", "Cổ tức tiền mặt đặc biệt"),
    p(
      "Cash received for a share sold back",
      "Tiền nhận từ bán lại cổ phiếu cho công ty",
    ),
  ),
  one(
    p(
      "Which description fits a fixed dividend payout ratio?",
      "Mô tả nào đúng với chính sách tỷ lệ chi trả cổ tức cố định?",
    ),
    p(
      "Cash dividends move with the earnings base",
      "Cổ tức tiền mặt biến động theo lợi nhuận làm cơ sở tính",
    ),
    p(
      "Cash dividends stay constant regardless of earnings",
      "Cổ tức tiền mặt luôn giữ nguyên dù lợi nhuận đổi",
    ),
    p(
      "The issuer must repurchase the same number of shares each year",
      "Doanh nghiệp phải mua lại cùng số cổ phần mỗi năm",
    ),
    p(
      "The dividend necessarily matches the bond's interest expense",
      "Cổ tức luôn bằng chi phí lãi trái phiếu",
    ),
  ),
  one(
    p(
      "For a noncallable perpetual preferred share with a stable fixed dividend, what is the usual starting model?",
      "Với cổ phiếu ưu đãi vĩnh viễn không kèm quyền mua lại của bên phát hành và cổ tức cố định, bắt đầu từ mô hình nào?",
    ),
    p("A zero-growth perpetuity", "Dòng tiền đều vĩnh viễn không tăng trưởng"),
    p(
      "A finite one-year bond that repays par",
      "Trái phiếu một năm hoàn trả mệnh giá",
    ),
    p(
      "A claim on the company's closing book equity",
      "Quyền nhận vốn chủ sở hữu cuối kỳ trên sổ sách",
    ),
    p(
      "An assumption that the dividend doubles annually",
      "Giả định cổ tức tăng gấp đôi mỗi năm",
    ),
  ),
  one(
    p(
      "Which information makes an analyst's dividend model more credible?",
      "Thông tin nào làm mô hình cổ tức có căn cứ hơn?",
    ),
    p(
      "A reconciled forecast of cash available after reinvestment",
      "Dự báo có đối chiếu về tiền còn lại sau tái đầu tư",
    ),
    p(
      "A conclusion based only on the company's ticker",
      "Kết luận chỉ dựa trên mã giao dịch",
    ),
    p(
      "A perpetual rate copied from the strongest single year",
      "Sao tốc độ tăng cao nhất của một năm sang mức vĩnh viễn",
    ),
    p(
      "A peer's share count with no link to the issuer",
      "Số cổ phần của công ty khác không liên hệ bên phát hành",
    ),
  ),
  one(
    p(
      "Which model assumes a gradual linear fade in growth before a stable phase?",
      "Mô hình nào giả định tăng trưởng giảm đều trước khi ổn định?",
    ),
    p("An H-model", "Mô hình H"),
    p("A zero-growth perpetuity", "Dòng tiền đều vĩnh viễn"),
    p("A one-stage constant-growth model", "Mô hình một giai đoạn tăng đều"),
    p("A forced-sale asset valuation", "Định giá tài sản khi buộc phải bán"),
  ),
];

const levelCases = [
  [2, 8],
  [3, 12],
  [4, 10],
  [6, 12],
  [5, 8],
  [2.5, 10],
  [1.5, 6],
  [7, 10],
  [2.4, 12],
  [1.8, 9],
] as const;
const level = levelCases.map(([d, k]) =>
  one(
    p(
      `A noncallable perpetual preferred share pays ${num(d)[0]} thousand VND each year, first in one year. The required return is ${k}%. What is the estimated value?`,
      `Cổ phiếu ưu đãi vĩnh viễn không kèm quyền mua lại trả ${num(d)[1]} nghìn đồng mỗi năm, lần đầu sau một năm. Tỷ suất yêu cầu ${k}%. Giá trị ước tính là bao nhiêu?`,
    ),
    value((100 * d) / k),
    value(d / (1 + k / 100)),
    value((2 * d) / (1 + k / 100)),
    value(d * (1 + k / 100)),
  ),
);

const gordonCases = [
  [2, 4, 9],
  [1.5, 3, 8],
  [2.5, 5, 11],
  [3, 2, 10],
  [4, 4, 12],
  [1.2, 3, 7],
  [3.6, 5, 12],
  [1.8, 2, 9],
  [3.2, 6, 14],
  [2.8, 4, 11],
] as const;
const stable = gordonCases.map(([d, g, k]) => {
  const first = d * (1 + g / 100);
  return both(
    p(
      `A share just paid a regular dividend of ${num(d)[0]} thousand VND. Dividends are forecast to grow ${g}% indefinitely and required return is ${k}%. Which two steps give a consistent value?`,
      `Cổ phiếu vừa trả cổ tức thường kỳ ${num(d)[1]} nghìn đồng. Dự báo cổ tức tăng đều ${g}% dài hạn và tỷ suất yêu cầu là ${k}%. Hai bước nào cho kết quả nhất quán?`,
    ),
    p(
      `Use a first dividend of ${value(first)[0]}`,
      `Dùng cổ tức kỳ tới bằng ${value(first)[1]}`,
    ),
    p(
      `Estimated value is ${value((100 * first) / (k - g))[0]}`,
      `Giá trị ước tính là ${value((100 * first) / (k - g))[1]}`,
    ),
    p(
      `Use a first dividend of ${value(d)[0]}`,
      `Dùng cổ tức kỳ tới bằng ${value(d)[1]}`,
    ),
    p(
      `Estimated value is ${value((100 * d) / (k - g))[0]}`,
      `Giá trị ước tính là ${value((100 * d) / (k - g))[1]}`,
    ),
  );
});
const retentionCases = [
  [14, 40, 55],
  [12, 55, 65],
  [18, 50, 60],
  [15, 60, 70],
  [20, 35, 45],
  [10, 40, 60],
  [16, 50, 65],
  [13, 45, 70],
  [11, 25, 40],
  [17, 55, 75],
] as const;
const retention = retentionCases.map(([roe, oldPayout, newPayout]) =>
  both(
    p(
      `Assume stable return on beginning common equity of ${roe}%, no new common shares and stable leverage. The firm raises its payout from ${oldPayout}% to ${newPayout}% of earnings. Which two statements follow under the simple sustainable growth model?`,
      `Giả định ROE trên vốn đầu kỳ ổn định ở ${roe}%, không phát hành cổ phần mới và đòn bẩy ổn định. Doanh nghiệp nâng tỷ lệ chi trả từ ${oldPayout}% lên ${newPayout}% lợi nhuận. Hai nhận định nào đúng theo mô hình tăng trưởng bền vững giản lược?`,
    ),
    p(
      `Before the change the benchmark is ${percent((roe * (100 - oldPayout)) / 100)[0]}`,
      `Trước thay đổi, mức tham khảo là ${percent((roe * (100 - oldPayout)) / 100)[1]}`,
    ),
    p(
      `After the change the benchmark is ${percent((roe * (100 - newPayout)) / 100)[0]}`,
      `Sau thay đổi, mức tham khảo là ${percent((roe * (100 - newPayout)) / 100)[1]}`,
    ),
    p("The retention ratio increases", "Tỷ lệ lợi nhuận giữ lại tăng"),
    p(
      "The benchmark is unchanged because ROE is unchanged",
      "Mức tham khảo không đổi vì ROE không đổi",
    ),
  ),
);

const impliedCases = [
  [1.5, 40, 9],
  [2, 45, 11],
  [2.8, 56, 12],
  [3, 40, 13],
  [2.2, 38, 11],
  [4, 75, 10],
  [1.4, 28, 8],
  [2.6, 44, 10],
  [3.2, 62, 12],
  [1.8, 26, 12],
] as const;
const implied = impliedCases.map(([first, price, k]) => {
  const growth = k - (100 * first) / price;
  return both(
    p(
      `A share trades at ${price} thousand VND. Keep next year's dividend fixed at ${num(first)[0]} thousand and required return at ${k}%. Use the Gordon model. Which two statements correctly describe growth implied by price?`,
      `Cổ phiếu giao dịch giá ${price} nghìn đồng. Giữ cố định cổ tức năm tới ${num(first)[1]} nghìn và tỷ suất yêu cầu ${k}%. Dùng mô hình Gordon. Hai nhận định nào đúng về tăng trưởng hàm ý từ giá?`,
    ),
    p(
      `Implied growth is ${percent(growth)[0]}`,
      `Tăng trưởng hàm ý là ${percent(growth)[1]}`,
    ),
    p(
      "It is the rate needed to match price under these inputs, not a forecast from the issuer",
      "Đó là mức cần để khớp với giá theo đầu vào đã cho, không phải dự báo của bên phát hành",
    ),
    p(
      `Implied growth is ${percent((100 * first) / price)[0]}, the forward dividend yield`,
      `Tăng trưởng hàm ý là ${percent((100 * first) / price)[1]}, bằng tỷ suất cổ tức dự báo`,
    ),
    p(
      "It remains the same at any market price",
      "Mức đó không đổi dù giá thị trường thay đổi",
    ),
  );
});
const stageCases = [
  [2, 2.4, 3, 11],
  [1.5, 1.9, 4, 10],
  [3, 3.8, 5, 12],
  [2.2, 2.6, 3, 9],
  [1.8, 2.3, 4, 11],
  [2.8, 3.3, 4, 12],
  [1.4, 1.75, 3, 8],
  [3.3, 4.1, 5, 13],
  [1.2, 1.6, 2, 9],
  [1.7, 2.2, 4, 10],
] as const;
const stages = stageCases.map(([d1, d2, g, k]) => {
  const terminal = (d2 * (100 + g)) / (k - g);
  const discount = 1 + k / 100;
  const today = d1 / discount + (d2 + terminal) / discount ** 2;
  return both(
    p(
      `Explicit dividends are ${num(d1)[0]} at year 1 and ${num(d2)[0]} at year 2, in thousand VND. From year 3 onward dividends grow at ${g}%, with a constant required return of ${k}%. Which two calculations are correct?`,
      `Cổ tức dự báo là ${num(d1)[1]} ở năm 1 và ${num(d2)[1]} ở năm 2, tính bằng nghìn đồng. Từ năm 3, cổ tức tăng đều ${g}%, tỷ suất yêu cầu không đổi ở ${k}%. Hai phép tính nào đúng?`,
    ),
    p(
      `Terminal value at year 2 is ${value(terminal)[0]}`,
      `Giá trị cuối kỳ tại năm 2 là ${value(terminal)[1]}`,
    ),
    p(
      `Total value today is ${value(today)[0]}`,
      `Tổng giá trị hôm nay là ${value(today)[1]}`,
    ),
    p(
      `Terminal value at year 2 is ${value((100 * d2) / (k - g))[0]}`,
      `Giá trị cuối kỳ tại năm 2 là ${value((100 * d2) / (k - g))[1]}`,
    ),
    p(
      "The first stable dividend must be added separately to today's value",
      "Phải cộng riêng cổ tức đầu giai đoạn ổn định vào giá trị hôm nay",
    ),
  );
});

export function securitiesDividendsReview() {
  return composeAssessment(
    securityDividendsId + "-review",
    [
      analyticsPool(securityDividendsId, {
        easy: [
          { key: "payout-policy", cases: easy },
          { key: "perpetual-preferred", cases: level },
        ],
        medium: [
          { key: "gordon-timing", cases: stable },
          { key: "retained-growth", cases: retention },
        ],
        hard: [
          { key: "implied-assumption", cases: implied },
          { key: "terminal-boundary", cases: stages },
        ],
        match: concepts,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
