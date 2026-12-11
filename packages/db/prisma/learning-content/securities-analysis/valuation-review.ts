import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityValuationId } from "./textbook";

const fmt = (n: number, digits = 2) =>
  p(n.toFixed(digits), n.toFixed(digits).replace(".", ","));
const percent = (n: number) => p(`${fmt(n)[0]}%`, `${fmt(n)[1]}%`);
const amount = (n: number) => p(`${n} million VND`, `${n} triệu đồng`);
const matches: Pair[] = [
  [
    p("Observed share price", "Giá cổ phiếu quan sát được"),
    p(
      "A quote or trade at a specified time",
      "Mức giá chào hoặc giá đã giao dịch tại thời điểm cụ thể",
    ),
  ],
  [
    p("Intrinsic value estimate", "Giá trị nội tại ước tính"),
    p(
      "An estimate based on expected benefits and risk",
      "Số ước tính dựa trên lợi ích kỳ vọng và rủi ro",
    ),
  ],
  [
    p("Book equity", "Vốn chủ sở hữu trên sổ sách"),
    p(
      "Accounting assets less accounting liabilities",
      "Tài sản trừ nợ phải trả theo số liệu kế toán",
    ),
  ],
  [
    p("Required return", "Tỷ suất yêu cầu"),
    p(
      "A benchmark for the risk of the cash being valued",
      "Mức dùng làm chuẩn theo rủi ro của dòng tiền cần định giá",
    ),
  ],
  [
    p("Realized return", "Tỷ suất thực hiện"),
    p(
      "Outcome from a completed holding period",
      "Kết quả của kỳ nắm giữ đã kết thúc",
    ),
  ],
  [
    p("One-variable sensitivity", "Độ nhạy theo một biến"),
    p(
      "Changes exactly one assumption while holding the rest fixed",
      "Chỉ thay một giả định và giữ các giả định còn lại",
    ),
  ],
];
const corrections: Pair[] = [
  [
    p(
      "Discounts dividends with a blended cost of debt and equity",
      "Chiết khấu cổ tức bằng chi phí vốn bình quân của cả nợ và vốn chủ sở hữu",
    ),
    p(
      "Use a rate for the stockholder's claim",
      "Dùng tỷ suất phù hợp với dòng tiền thuộc cổ đông",
    ),
  ],
  [
    p(
      "Discounts firm cash and compares the undivided result with a share price",
      "Chiết khấu dòng tiền toàn doanh nghiệp rồi so luôn số tổng với giá một cổ phiếu",
    ),
    p(
      "Bridge operating value to common equity and divide by the relevant share count",
      "Đối chiếu giá trị hoạt động về vốn phổ thông rồi chia số cổ phần phù hợp",
    ),
  ],
  [
    p(
      "Treats the year-end inventory balance as this year's increase",
      "Coi tồn kho cuối kỳ là phần tăng thêm của cả kỳ",
    ),
    p(
      "Use the change between opening and closing operating balances",
      "Dùng chênh lệch số dư hoạt động cuối kỳ và đầu kỳ",
    ),
  ],
  [
    p(
      "Calls a rise in forecast return a guaranteed profit",
      "Gọi tỷ suất dự báo tăng là khoản lời chắc chắn",
    ),
    p(
      "Separate possible outcomes from the return that actually occurs",
      "Tách các kết quả có thể xảy ra khỏi tỷ suất thực tế",
    ),
  ],
  [
    p(
      "Applies a full-year nominal rate to half-year cash without conversion",
      "Áp nguyên tỷ suất danh nghĩa cả năm cho dòng tiền nửa năm",
    ),
    p(
      "Put rates and cash timing on a consistent compounding basis",
      "Đưa tỷ suất và thời điểm dòng tiền về cùng kỳ ghép lãi",
    ),
  ],
  [
    p(
      "Ignores a valuation reversal because the base case is slightly above price",
      "Bỏ qua kết luận đảo chiều vì kịch bản cơ sở nhỉnh hơn giá",
    ),
    p(
      "Explain which changed assumptions put the estimate below price",
      "Chỉ rõ giả định thay đổi nào làm giá trị ước tính thấp hơn giá",
    ),
  ],
];

const easy: Choice[] = [
  one(
    p(
      "Which value assumes the operating system remains in use rather than being sold off?",
      "Loại giá trị nào giả định doanh nghiệp tiếp tục dùng tài sản để kinh doanh thay vì bán đi?",
    ),
    p("Going-concern value", "Giá trị khi tiếp tục hoạt động"),
    p("Forced-sale proceeds", "Tiền thu khi buộc phải bán"),
    p(
      "Liquidation proceeds net of closure costs",
      "Tiền thanh lý sau chi phí đóng cửa",
    ),
    p("The last quoted bid", "Giá mua chào gần nhất"),
  ),
  one(
    p(
      "Which measure uses accounting recognition and measurement rules?",
      "Đại lượng nào dùng quy tắc ghi nhận và đo lường kế toán?",
    ),
    p("Book equity", "Vốn chủ sở hữu trên sổ sách"),
    p("Bid price", "Giá chào mua"),
    p("Forecast sale proceeds", "Tiền bán dự kiến"),
    p("Expected holding-period return", "Tỷ suất kỳ vọng của kỳ nắm giữ"),
  ),
  one(
    p(
      "What rate should be paired with dividends to common shareholders?",
      "Nên dùng tỷ suất nào để chiết khấu cổ tức của cổ đông phổ thông?",
    ),
    p(
      "Required return on common equity",
      "Tỷ suất yêu cầu của vốn cổ phần phổ thông",
    ),
    p(
      "Coupon rate on the firm's oldest bond",
      "Lãi suất danh nghĩa của trái phiếu lâu đời nhất",
    ),
    p(
      "Expected growth in the share count",
      "Tốc độ tăng dự kiến của số cổ phần",
    ),
    p("Historical dividend payout ratio", "Tỷ lệ chi trả cổ tức trong quá khứ"),
  ),
  one(
    p("What does beta measure in CAPM?", "Beta trong CAPM đo điều gì?"),
    p(
      "Exposure to movements of the chosen market",
      "Mức độ nhạy với biến động của thị trường dùng làm chuẩn",
    ),
    p(
      "All firm-specific volatility",
      "Toàn bộ mức biến động riêng của doanh nghiệp",
    ),
    p(
      "The issuer's contractual bond coupon",
      "Lãi suất trái phiếu theo hợp đồng",
    ),
    p("A guaranteed return premium", "Phần bù sinh lời được bảo đảm"),
  ),
  one(
    p(
      "Which is the most direct one-input sensitivity?",
      "Phép thử nào chỉ thay một đầu vào?",
    ),
    p("Change the discount rate only", "Chỉ đổi tỷ suất chiết khấu"),
    p("Lower price and volume together", "Cùng giảm giá bán và sản lượng"),
    p("Raise capex and inventory together", "Cùng tăng chi đầu tư và tồn kho"),
    p(
      "Revise demand, cost and financing together",
      "Cùng sửa dự báo cầu, chi phí và tài trợ",
    ),
  ),
  one(
    p(
      "When is an asset-based estimate a useful starting point?",
      "Khi nào có thể bắt đầu từ phương pháp dựa trên tài sản?",
    ),
    p(
      "A holding company has separable assets and identifiable obligations",
      "Công ty nắm giữ các tài sản định giá riêng được và nghĩa vụ xác định được",
    ),
    p(
      "Only an unverified share-price rumor is available",
      "Chỉ có tin đồn chưa kiểm chứng về giá cổ phiếu",
    ),
    p(
      "Book values exactly equal all future profits by definition",
      "Theo định nghĩa, giá trị sổ sách đúng bằng toàn bộ lợi nhuận tương lai",
    ),
    p(
      "All cash flows are dividends and only a growth assumption is needed",
      "Mọi dòng tiền đều là cổ tức và chỉ cần giả định tăng trưởng",
    ),
  ),
  one(
    p(
      "Why use normalized rather than unusually inflated earnings in a comparable multiple?",
      "Vì sao dùng lợi nhuận đã điều chỉnh thay vì lợi nhuận tăng bất thường khi so hệ số?",
    ),
    p(
      "The earnings bases should describe comparable activity",
      "Lợi nhuận làm cơ sở tính phải phản ánh hoạt động có thể so sánh",
    ),
    p(
      "It ensures all peer stocks trade at the same price",
      "Như vậy mọi cổ phiếu so sánh sẽ cùng giá",
    ),
    p(
      "It guarantees the higher multiple is the correct one",
      "Như vậy hệ số cao hơn chắc chắn đúng",
    ),
    p(
      "It removes the need to consider differences in risk",
      "Như vậy không cần xét khác biệt về rủi ro",
    ),
  ),
  one(
    p(
      "What can cause sales growth to use cash before financing?",
      "Điều gì có thể khiến tăng doanh thu lại làm tiêu tốn tiền trước tài trợ?",
    ),
    p(
      "More unpaid customer balances and inventory",
      "Phải thu khách hàng và tồn kho tăng",
    ),
    p("A lower quoted share price alone", "Chỉ riêng giá cổ phiếu giảm"),
    p(
      "An unrelated change of exchange ticker",
      "Mã giao dịch đổi mà không liên quan đến hoạt động",
    ),
    p(
      "A change in a research report's heading",
      "Tiêu đề báo cáo phân tích thay đổi",
    ),
  ),
  one(
    p(
      "What probability condition does a discrete expected return require?",
      "Tính tỷ suất kỳ vọng theo các kịch bản rời rạc cần điều kiện nào về xác suất?",
    ),
    p(
      "All mutually exclusive outcomes used cover the model and weights sum to one",
      "Các kết quả loại trừ nhau bao quát mô hình và tổng xác suất bằng một",
    ),
    p(
      "Probabilities must equal the required return",
      "Xác suất phải bằng tỷ suất yêu cầu",
    ),
    p(
      "Every outcome must have the same weight",
      "Mọi kết quả phải có cùng trọng số",
    ),
    p(
      "The weakest outcome always has zero probability",
      "Kết quả xấu nhất luôn có xác suất bằng 0",
    ),
  ),
  one(
    p(
      "What should an analyst do before comparing a discounted equity value with a market quote?",
      "Trước khi so giá trị vốn cổ phần chiết khấu với giá chào thị trường, nên làm gì?",
    ),
    p(
      "Align the date and convert to the same amount per share class",
      "Thống nhất ngày và quy đổi về một cổ phần của đúng loại",
    ),
    p(
      "Subtract firm debt from the already-direct equity value",
      "Trừ nợ doanh nghiệp khỏi giá trị vốn cổ phần đã tính trực tiếp",
    ),
    p(
      "Compare total equity with the price of one share",
      "So tổng giá trị vốn cổ phần với giá một cổ phiếu",
    ),
    p(
      "Use whichever quote produces the largest gap",
      "Chọn giá chào nào tạo chênh lệch lớn nhất",
    ),
  ),
];

const returnCases = [
  [40, 44, 2],
  [50, 46, 3],
  [60, 66, 1],
  [70, 62, 2],
  [80, 85, 4],
  [25, 22, 1],
  [45, 49, 3],
  [32, 36, 2],
  [36, 33, 5],
  [90, 80, 2],
] as const;
const holding = returnCases.map(([initial, sale, cash]) =>
  one(
    p(
      `An investor paid ${initial} for a share, sold it for ${sale} and received a cash distribution of ${cash}, all in thousand VND. What was gross holding-period return?`,
      `Cổ phiếu mua giá ${initial}, bán giá ${sale}, trong kỳ nhận ${cash} tiền phân phối, đều tính bằng nghìn đồng. Tỷ suất cả kỳ trước phí và thuế là bao nhiêu?`,
    ),
    percent((100 * (sale - initial + cash)) / initial),
    percent((100 * (sale - initial)) / initial),
    percent((100 * cash) / initial),
    percent((100 * (sale + cash)) / initial),
  ),
);

const benchmarks = [
  [3, 80, 5, 12],
  [4, 120, 5, 9],
  [5, 90, 6, 13],
  [2, 130, 4, 8],
  [4, 90, 6, 8],
  [3, 150, 5, 16],
  [4, 110, 4, 8],
  [2, 75, 8, 9],
  [5, 160, 3, 7],
  [3, 60, 7, 8],
] as const;
const capm = benchmarks.map(([rf, betaHundredths, market, expected]) => {
  const beta = betaHundredths / 100;
  const k = rf + beta * market;
  const above = expected > k;
  return both(
    p(
      `Annual risk-free rate is ${rf}%, beta is ${fmt(beta)[0]}, and the market risk premium is ${market}%. The analyst's expected return at today's price is ${expected}%. Choose two conclusions.`,
      `Lãi suất phi rủi ro năm là ${rf}%, beta ${fmt(beta)[1]} và phần bù thị trường ${market}%. Tỷ suất nhà phân tích kỳ vọng với giá hôm nay là ${expected}%. Chọn hai kết luận đúng.`,
    ),
    p(
      `The CAPM benchmark is ${percent(k)[0]}`,
      `Tỷ suất yêu cầu theo CAPM là ${percent(k)[1]}`,
    ),
    above
      ? p(
          "The expected return is above the benchmark",
          "Tỷ suất kỳ vọng cao hơn mức yêu cầu",
        )
      : p(
          "The expected return is below the benchmark",
          "Tỷ suất kỳ vọng thấp hơn mức yêu cầu",
        ),
    p(
      `The CAPM benchmark is ${percent(rf + market)[0]}`,
      `Tỷ suất yêu cầu theo CAPM là ${percent(rf + market)[1]}`,
    ),
    p(
      "The CAPM benchmark is the return that will actually occur",
      "Tỷ suất CAPM là mức sinh lời sẽ xảy ra trong thực tế",
    ),
  );
});
const compoundCases = [
  [20, 10],
  [15, 25],
  [30, 40],
  [10, 10],
  [25, 20],
  [8, 10],
  [18, 20],
  [40, 55],
  [12, 16],
  [22, 30],
] as const;
const compound = compoundCases.map(([loss, rise]) => {
  const actual = 100 * ((1 - loss / 100) * (1 + rise / 100) - 1);
  return both(
    p(
      `With no distributions, a share price falls ${loss}% in one period and rises ${rise}% in the next. Which two statements are true?`,
      `Không có khoản phân phối. Giá cổ phiếu giảm ${loss}% kỳ đầu rồi tăng ${rise}% kỳ sau. Hai nhận định nào đúng?`,
    ),
    p(
      `The total return is ${percent(actual)[0]}`,
      `Tỷ suất cả hai kỳ là ${percent(actual)[1]}`,
    ),
    p(
      "The gain in the second period applies to a lower base",
      "Mức tăng ở kỳ sau tính trên giá đầu kỳ thấp hơn",
    ),
    p(
      `The total return is ${percent(rise - loss)[0]}`,
      `Tỷ suất cả hai kỳ là ${percent(rise - loss)[1]}`,
    ),
    p(
      "The second-period gain applies to the initial purchase price",
      "Mức tăng ở kỳ sau tính trên giá mua ban đầu",
    ),
  );
});

const valuationCases = [
  [40, 36, 54, 10, 60],
  [50, 45, 69, 8, 65],
  [60, 52, 85, 10, 62],
  [48, 40, 73, 12, 65],
  [80, 74, 109, 9, 66],
  [30, 27, 44, 8, 68],
  [63, 57, 87, 10, 64],
  [55, 49, 75, 7, 66],
  [42, 39, 60, 8, 70],
  [72, 66, 101, 11, 67],
] as const;
const valuation = valuationCases.map(([price, low, high, rate, stress]) => {
  const baseValue = (low + high) / 2 / (1 + rate / 100);
  const stressValue =
    (low * stress + high * (100 - stress)) / 100 / (1 + rate / 100);
  return both(
    p(
      `A share costs ${price}. Its year-end cash receipt including sale and dividend is ${low} in the weak outcome and ${high} otherwise, in thousand VND. Discount at ${rate}%. The original weak-outcome probability is 50%; the stress test raises it to ${stress}%. Which two statements match the calculations?`,
      `Cổ phiếu giá ${price}. Tổng tiền bán và cổ tức cuối năm là ${low} trong kịch bản yếu và ${high} trong kịch bản còn lại, tính bằng nghìn đồng. Chiết khấu theo ${rate}%. Xác suất kịch bản yếu ban đầu là 50%, khi thử sức chịu đựng tăng lên ${stress}%. Hai nhận định nào đúng theo phép tính?`,
    ),
    p(
      `Base-case value is ${fmt(baseValue)[0]} thousand VND`,
      `Giá trị theo giả định ban đầu là ${fmt(baseValue)[1]} nghìn đồng`,
    ),
    p(
      `Stressed value is ${fmt(stressValue)[0]} thousand VND`,
      `Giá trị khi tăng xác suất kịch bản yếu là ${fmt(stressValue)[1]} nghìn đồng`,
    ),
    p(
      "Changing the probabilities leaves the estimate unchanged",
      "Đổi xác suất không làm đổi giá trị ước tính",
    ),
    p(
      "The stressed model predicts a higher receipt than the original model",
      "Khi tăng xác suất kịch bản yếu, số tiền kỳ vọng cao hơn ban đầu",
    ),
  );
});
const cashCases = [
  [180, 35, 90, 22, 16],
  [200, 40, 112, 24, 25],
  [240, 50, 120, 33, 30],
  [280, 45, 150, 36, 22],
  [300, 52, 158, 39, 35],
  [160, 36, 83, 21, 28],
  [340, 60, 185, 46, 30],
  [250, 48, 142, 25, 15],
  [270, 38, 150, 30, 19],
  [320, 55, 170, 50, 27],
] as const;
const cash = cashCases.map(([ebit, depreciation, capex, working, delay]) => {
  const fcff = ebit * 0.8 + depreciation - capex - working;
  return both(
    p(
      `The operating forecast has EBIT of ${ebit}, including depreciation of ${depreciation}; cash investment is ${capex} and working capital rises ${working}. Slower payment would add another ${delay} to the working-capital increase with no sales or cost change. Figures are million VND. Assume tax of 20% of EBIT. Choose two correct results.`,
      `Dự báo EBIT ${ebit}, đã trừ khấu hao ${depreciation}; tiền chi đầu tư ${capex} và vốn lưu động tăng ${working}. Khách trả chậm sẽ làm phần vốn lưu động tăng thêm ${delay}, không đổi doanh thu hay chi phí. Đơn vị triệu đồng. Giả định thuế 20% EBIT. Chọn hai kết quả đúng.`,
    ),
    p(`Base FCFF is ${amount(fcff)[0]}`, `FCFF cơ sở là ${amount(fcff)[1]}`),
    p(
      `Slower payment reduces FCFF to ${amount(fcff - delay)[0]} without changing EBIT`,
      `Trả chậm làm FCFF còn ${amount(fcff - delay)[1]} nhưng không đổi EBIT`,
    ),
    p(
      `Base FCFF is ${amount(fcff + working)[0]}`,
      `FCFF cơ sở là ${amount(fcff + working)[1]}`,
    ),
    p(
      "Slower payment increases EBIT and FCFF",
      "Trả chậm làm cả EBIT và FCFF tăng",
    ),
  );
});

export function securitiesValuationReview() {
  return composeAssessment(
    securityValuationId + "-review",
    [
      analyticsPool(securityValuationId, {
        easy: [
          { key: "value-and-risk", cases: easy },
          { key: "holding-period", cases: holding },
        ],
        medium: [
          { key: "capm-benchmark", cases: capm },
          { key: "compound", cases: compound },
        ],
        hard: [
          { key: "probabilities", cases: valuation },
          { key: "cash-from-forecast", cases: cash },
        ],
        match: matches,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
