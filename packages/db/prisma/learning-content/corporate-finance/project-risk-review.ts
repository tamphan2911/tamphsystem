import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Bank,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeRiskId } from "./project-risk";

const cases = [
  [
    p("a food processor", "một xưởng chế biến thực phẩm"),
    250,
    24,
    0.4,
    55,
    0.8,
    4,
    6,
  ],
  [p("a printing company", "một công ty in"), 180, 18, 0.5, 32, 1.2, 3, 5],
  [
    p("a packaging supplier", "một nhà cung cấp bao bì"),
    300,
    21,
    0.3,
    33,
    0.7,
    3,
    7,
  ],
  [
    p("a parts maker", "một xưởng sản xuất linh kiện"),
    400,
    28,
    0.35,
    52,
    1.5,
    5,
    4,
  ],
  [
    p("a furniture factory", "một nhà máy nội thất"),
    160,
    20,
    0.65,
    42,
    0.5,
    4,
    8,
  ],
] as const;

const fmt = (v: number, lang: 0 | 1) =>
  v.toFixed(2).replace(".", lang ? "," : ".");
const amount = (v: number) => p(fmt(v, 0), fmt(v, 1));
const percent = (v: number) => p(`${fmt(v, 0)}%`, `${fmt(v, 1)}%`);

const match: Pair[] = [
  [
    p(
      "A model varies only unit price, holding other inputs fixed",
      "Mô hình chỉ đổi giá bán mỗi đơn vị, giữ nguyên các đầu vào khác",
    ),
    p("One-variable sensitivity analysis", "Phân tích độ nhạy theo một biến"),
  ],
  [
    p(
      "A weak-demand case changes price, volume and unit cost together",
      "Kịch bản nhu cầu yếu đổi đồng thời giá, sản lượng và biến phí đơn vị",
    ),
    p(
      "Scenario analysis with linked assumptions",
      "Phân tích kịch bản với các giả định có liên hệ",
    ),
  ],
  [
    p(
      "Revenue less variable costs just covers annual fixed cash costs",
      "Doanh thu trừ biến phí vừa đủ bù định phí bằng tiền mỗi năm",
    ),
    p("Cash break-even", "Hòa vốn tiền mặt"),
  ],
  [
    p(
      "The contribution after variable costs covers fixed costs and depreciation, so EBIT is zero",
      "Doanh thu trừ biến phí đủ bù định phí và khấu hao, nên EBIT bằng 0",
    ),
    p("Accounting break-even", "Hòa vốn kế toán"),
  ],
  [
    p(
      "Forecast cash flows recover the full upfront investment in PV terms",
      "Giá trị hiện tại của dòng tiền dự báo bù đúng vốn bỏ ra ban đầu",
    ),
    p("Financial break-even", "Hòa vốn tài chính"),
  ],
  [
    p(
      "The regression slope compares the asset's response with market movements",
      "Hệ số góc hồi quy cho biết tài sản phản ứng thế nào khi thị trường biến động",
    ),
    p(
      "Beta, a measure of market sensitivity",
      "Beta, thước đo độ nhạy với thị trường",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A volume sensitivity changes revenue but leaves total variable cost unchanged",
      "Phép thử sản lượng đổi doanh thu nhưng giữ nguyên cả tổng biến phí",
    ),
    p(
      "Recalculate total variable cost at each volume while holding unit cost fixed",
      "Tính lại tổng biến phí theo từng mức sản lượng, giữ nguyên biến phí đơn vị",
    ),
  ],
  [
    p(
      "A base case and a downside case are treated as equally likely just because there are two rows",
      "Coi kịch bản cơ sở và bất lợi có xác suất bằng nhau chỉ vì bảng có hai dòng",
    ),
    p(
      "Keep the results conditional unless the probabilities can be justified",
      "Chỉ trình bày kết quả theo điều kiện nếu chưa có căn cứ gán xác suất",
    ),
  ],
  [
    p(
      "An analyst calls zero EBIT proof that the project earns the required return",
      "Chuyên viên coi EBIT bằng 0 là bằng chứng dự án đạt tỷ suất yêu cầu",
    ),
    p(
      "Solve for zero NPV using the dated outlay and the required rate",
      "Tìm ngưỡng NPV bằng 0, tính cả ngày bỏ vốn và tỷ suất yêu cầu",
    ),
  ],
  [
    p(
      "Percentage cash sensitivity is reported at a base with zero operating cash",
      "Báo tỷ lệ thay đổi dòng tiền khi dòng tiền hoạt động cơ sở bằng 0",
    ),
    p(
      "Show changes in money because a percentage relative to zero is undefined",
      "Trình bày mức thay đổi bằng tiền vì không tính được tỷ lệ so với số 0",
    ),
  ],
  [
    p(
      "An analyst averages standard deviations to claim the portfolio has no benefit from diversification",
      "Chuyên viên lấy trung bình độ lệch chuẩn rồi cho rằng đa dạng hóa không có lợi",
    ),
    p(
      "Use matched-state portfolio returns or include the covariance term",
      "Tính tỷ suất danh mục trong cùng trạng thái hoặc xét số hạng hiệp phương sai",
    ),
  ],
  [
    p(
      "A model subtracts the risk-free rate from a figure already labeled market risk premium",
      "Mô hình trừ lãi suất phi rủi ro khỏi số đã ghi là phần bù rủi ro thị trường",
    ),
    p(
      "Use the stated premium directly in the beta term",
      "Dùng trực tiếp phần bù đã cho ở số hạng nhân với beta",
    ),
  ],
];

const bank: Bank = {
  match,
  diagnose,
  easy: [
    {
      key: "cash-and-accrual",
      cases: cases.map(([site, , fixed, margin, dep]) =>
        one(
          p(
            `At ${site[0]}, annual fixed cash cost is ${fixed} million VND, depreciation is ${dep}, and contribution is ${fmt(margin, 0)} million per unit. What is the cash break-even volume before rounding up?`,
            `Tại ${site[1]}, định phí bằng tiền là ${fixed} triệu đồng mỗi năm, khấu hao ${dep}, và mỗi đơn vị bán ra đóng góp ${fmt(margin, 1)} triệu. Sản lượng hòa vốn tiền mặt là bao nhiêu trước khi làm tròn lên?`,
          ),
          amount(fixed / margin),
          amount((fixed + dep) / margin),
          amount(dep / margin),
          amount(fixed * margin),
        ),
      ),
    },
    {
      key: "capm",
      cases: cases.map(([site, , , , , beta, rf, premium]) =>
        one(
          p(
            `For ${site[0]}, a valuation model assumes beta ${beta}, a risk-free rate of ${rf}%, and a market risk premium of ${premium}%. What required return does CAPM give?`,
            `Khi định giá ${site[1]}, giả định beta ${fmt(beta, 1)}, lãi suất phi rủi ro ${rf}% và phần bù rủi ro thị trường ${premium}%. CAPM cho tỷ suất yêu cầu bao nhiêu?`,
          ),
          percent(rf + beta * premium),
          percent(beta * premium),
          percent(rf + beta * (rf + premium)),
          percent(rf + beta * (premium - rf)),
        ),
      ),
    },
    {
      key: "compound-growth",
      cases: [10, 15, 20, 25, 30].map((r) =>
        one(
          p(
            `An asset rises ${r}% in year 1 and falls ${r}% in year 2. Starting wealth is 100. What is ending wealth, ignoring distributions?`,
            `Một tài sản tăng ${r}% năm đầu và giảm ${r}% năm sau. Giá trị ban đầu bằng 100. Bỏ qua tiền nhận thêm, giá trị cuối kỳ bằng bao nhiêu?`,
          ),
          amount(100 * (1 + r / 100) * (1 - r / 100)),
          amount(100),
          amount(100 + (r * r) / 100),
          amount(100 - r),
        ),
      ),
    },
    {
      key: "expected-npv",
      cases: [20, 25, 35, 40, 60].map((probability) => {
        const w = probability / 100;
        return one(
          p(
            `Two exhaustive cases give NPV −20 and +40 million VND. The negative case has probability ${probability}%. What is expected NPV?`,
            `Hai kịch bản bao quát mọi khả năng có NPV −20 và +40 triệu đồng. Kịch bản NPV âm có xác suất ${probability}%. NPV kỳ vọng bằng bao nhiêu?`,
          ),
          amount(w * -20 + (1 - w) * 40),
          amount(10),
          amount(40),
          amount(-20),
        );
      }),
    },
  ],
  medium: [
    {
      key: "volume-test",
      cases: cases.map(([site, q, fixed, margin]) =>
        both(
          p(
            `At ${site[0]}, the forecast reduces volume from ${q} to ${q - 20}. The unit margin is fixed at ${fmt(margin, 0)}, and fixed cash costs are ${fixed}. Which two treatments fit a volume-only test?`,
            `Tại ${site[1]}, dự báo giảm sản lượng từ ${q} xuống ${q - 20}. Mức đóng góp mỗi đơn vị giữ ở ${fmt(margin, 1)}, định phí bằng tiền là ${fixed}. Hai cách xử lý nào phù hợp khi chỉ thử thay đổi sản lượng?`,
          ),
          p(
            "Recalculate total contribution using the new volume",
            "Tính lại tổng mức đóng góp theo sản lượng mới",
          ),
          p(
            "Keep total fixed costs unchanged here",
            "Giữ nguyên tổng định phí theo giả định này",
          ),
          p(
            "Keep total variable costs unchanged even though the unit cost is positive",
            "Giữ nguyên tổng biến phí dù biến phí mỗi đơn vị dương",
          ),
          p(
            "Assign the lower-volume case a 50% probability without evidence",
            "Tự gán xác suất 50% cho mức sản lượng thấp hơn",
          ),
        ),
      ),
    },
    {
      key: "mean-and-loss",
      cases: [10, 20, 25, 30, 40].map((prob) =>
        both(
          p(
            `A forecast gives a ${prob}% chance of a negative return, a positive expected return, and a standard deviation of 12 points. Which two readings are valid?`,
            `Dự báo cho xác suất tỷ suất âm ${prob}%, tỷ suất kỳ vọng dương và độ lệch chuẩn 12 điểm phần trăm. Hai cách hiểu nào đúng?`,
          ),
          p(
            "A loss is possible despite the positive expectation",
            "Vẫn có khả năng lỗ dù kỳ vọng dương",
          ),
          p(
            "The standard deviation measures spread, not the loss probability",
            "Độ lệch chuẩn đo độ phân tán, không phải xác suất lỗ",
          ),
          p(
            "A positive mean guarantees a gain in every state",
            "Kỳ vọng dương bảo đảm lãi trong mọi trạng thái",
          ),
          p("The loss probability must be 12%", "Xác suất lỗ phải bằng 12%"),
        ),
      ),
    },
    {
      key: "operating-commitment",
      cases: cases.map(([site, q, fixed, margin]) =>
        both(
          p(
            `At ${site[0]}, the base case sells ${q} units, with fixed cash costs ${fixed} and unit margin ${fmt(margin, 0)}. A supervisor suggests abandoning if sales fall. Which two checks matter before giving value to that option?`,
            `Tại ${site[1]}, phương án cơ sở bán ${q} đơn vị, định phí bằng tiền ${fixed}, mức đóng góp mỗi đơn vị ${fmt(margin, 1)}. Quản lý đề xuất dừng dự án nếu bán chậm. Cần kiểm tra hai điều nào trước khi tính giá trị của quyền dừng?`,
          ),
          p(
            "Check which committed payments actually stop",
            "Xem khoản thanh toán đã cam kết nào thực sự ngừng",
          ),
          p(
            "Check the timing and net cash from closing or selling the equipment",
            "Xem thời điểm và số tiền ròng khi đóng cửa hoặc bán máy",
          ),
          p(
            "Assume all payments stop immediately under every contract",
            "Coi mọi khoản chi đều ngừng ngay bất kể hợp đồng",
          ),
          p(
            "Add the original purchase price as guaranteed sale proceeds",
            "Cộng giá mua ban đầu như tiền bán chắc chắn thu được",
          ),
        ),
      ),
    },
    {
      key: "imperfect-diversification",
      cases: [2, 3, 5, 7, 9].map((n) =>
        both(
          p(
            `A portfolio holds ${n} companies exposed to the same freight-price shock. Which two statements about adding another company with similar exposure are defensible?`,
            `Danh mục có ${n} công ty cùng chịu cú sốc giá cước. Khi thêm một công ty chịu ảnh hưởng tương tự, hai nhận định nào có cơ sở?`,
          ),
          p(
            "Firm-specific losses may still partly offset each other",
            "Rủi ro riêng từng công ty vẫn có thể bù trừ một phần",
          ),
          p(
            "Exposure to the shared shock may remain",
            "Ảnh hưởng từ cú sốc chung vẫn có thể còn",
          ),
          p(
            "The count of holdings proves systematic risk is gone",
            "Số lượng mã chứng minh đã loại bỏ rủi ro hệ thống",
          ),
          p(
            "Portfolio volatility is always lower than that of its safest holding",
            "Danh mục luôn ít biến động hơn mã ít rủi ro nhất",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "break-even-cash-depreciation",
      cases: cases.map(([site, , fixed, margin, dep]) => {
        const cash = fixed / margin;
        const book = (fixed + dep) / margin;
        return both(
          p(
            `At ${site[0]}, annual fixed cash expenses are ${fixed}, depreciation is ${dep}, and unit contribution is ${fmt(margin, 0)}. Ignore taxes. Which two thresholds are correct before rounding to whole units?`,
            `Tại ${site[1]}, định phí bằng tiền mỗi năm là ${fixed}, khấu hao ${dep}, mức đóng góp mỗi đơn vị ${fmt(margin, 1)}. Bỏ qua thuế. Hai ngưỡng nào đúng trước khi làm tròn sản lượng?`,
          ),
          p(
            `Cash break-even: ${fmt(cash, 0)}`,
            `Hòa vốn tiền mặt: ${fmt(cash, 1)}`,
          ),
          p(
            `Accounting break-even: ${fmt(book, 0)}`,
            `Hòa vốn kế toán: ${fmt(book, 1)}`,
          ),
          p(
            `Cash break-even: ${fmt(book, 0)}`,
            `Hòa vốn tiền mặt: ${fmt(book, 1)}`,
          ),
          p(
            `Accounting break-even: ${fmt(cash, 0)}`,
            `Hòa vốn kế toán: ${fmt(cash, 1)}`,
          ),
        );
      }),
    },
    {
      key: "operating-leverage",
      cases: cases.map(([site, q, fixed, margin]) => {
        const ratio = (q * margin) / (q * margin - fixed);
        return both(
          p(
            `At ${site[0]}, annual sales are ${q} units, unit contribution is ${fmt(margin, 0)}, and fixed cash expense is ${fixed}. Volume falls 10%; no price or cost assumptions change. Ignore taxes. Which two statements follow?`,
            `Tại ${site[1]}, bán ${q} đơn vị mỗi năm, mức đóng góp mỗi đơn vị ${fmt(margin, 1)}, định phí bằng tiền ${fixed}. Sản lượng giảm 10%, các giả định về giá và chi phí giữ nguyên. Bỏ qua thuế. Hai nhận định nào đúng?`,
          ),
          p(
            `Cash-flow operating leverage is ${fmt(ratio, 0)}`,
            `Hệ số đòn bẩy hoạt động theo dòng tiền là ${fmt(ratio, 1)}`,
          ),
          p(
            `Operating cash falls about ${fmt(10 * ratio, 0)}%`,
            `Dòng tiền hoạt động giảm khoảng ${fmt(10 * ratio, 1)}%`,
          ),
          p(
            "Operating cash necessarily falls exactly 10%",
            "Dòng tiền hoạt động chắc chắn giảm đúng 10%",
          ),
          p("Fixed cash expense falls by 10%", "Định phí bằng tiền giảm 10%"),
        );
      }),
    },
    {
      key: "portfolio-beta",
      cases: [20, 25, 40, 60, 80].map((share) => {
        const beta = (share / 100) * 1.5 + (1 - share / 100) * -0.5;
        return both(
          p(
            `A portfolio holds ${share}% in A (beta 1.5), and the rest in B (beta −0.5). Risk-free return is 4%, the market premium is 6%. Which beta and CAPM benchmark are correct?`,
            `Danh mục có ${share}% ở A (beta 1,5), phần còn lại ở B (beta −0,5). Lãi suất phi rủi ro 4%, phần bù thị trường 6%. Beta và mức tham chiếu CAPM nào đúng?`,
          ),
          p(`Beta: ${fmt(beta, 0)}`, `Beta: ${fmt(beta, 1)}`),
          p(
            `Required return: ${fmt(4 + beta * 6, 0)}%`,
            `Tỷ suất yêu cầu: ${fmt(4 + beta * 6, 1)}%`,
          ),
          p(`Beta: ${fmt(beta + 1, 0)}`, `Beta: ${fmt(beta + 1, 1)}`),
          p(
            `Required return: ${fmt(4 + (beta + 1) * 6, 0)}%`,
            `Tỷ suất yêu cầu: ${fmt(4 + (beta + 1) * 6, 1)}%`,
          ),
        );
      }),
    },
    {
      key: "state-weights",
      cases: [20, 30, 40, 50, 60].map((share) => {
        const w = share / 100;
        const weak = w * -20 + (1 - w) * 10;
        const strong = w * 30 + (1 - w) * 0;
        const probability = weak < 0 ? 25 : 0;
        return both(
          p(
            `In a portfolio, A has weight ${share}% and B holds the rest. In the weak state (25% chance), A returns −20% and B +10%; in the strong state (75%), A returns +30% and B 0%. What are the portfolio's expected return and loss probability?`,
            `Trong danh mục, A chiếm ${share}% và B chiếm phần còn lại. Ở trạng thái yếu (xác suất 25%), A sinh lời −20% và B +10%; ở trạng thái mạnh (75%), A +30% và B 0%. Tỷ suất kỳ vọng và xác suất lỗ của danh mục bằng bao nhiêu?`,
          ),
          p(
            `Expected return: ${fmt(0.25 * weak + 0.75 * strong, 0)}%`,
            `Tỷ suất kỳ vọng: ${fmt(0.25 * weak + 0.75 * strong, 1)}%`,
          ),
          p(
            `Loss probability: ${probability}%`,
            `Xác suất lỗ: ${probability}%`,
          ),
          p(
            `Expected return: ${fmt((weak + strong) / 2, 0)}%`,
            `Tỷ suất kỳ vọng: ${fmt((weak + strong) / 2, 1)}%`,
          ),
          p(
            `Loss probability: ${probability === 0 ? 25 : 0}%`,
            `Xác suất lỗ: ${probability === 0 ? 25 : 0}%`,
          ),
        );
      }),
    },
  ],
};

export const financeRiskPool = () => analyticsPool(financeRiskId, bank);
export const financeRiskReview = () =>
  composeAssessment(
    `${financeRiskId}-review`,
    [financeRiskPool()],
    "SECTION_REVIEW",
  );
