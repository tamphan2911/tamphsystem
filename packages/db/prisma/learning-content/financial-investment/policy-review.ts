import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentPolicyId } from "./textbook";

const money = (n: number) => p(`${n} million VND`, `${n} triệu đồng`);
const percent = (n: number) =>
  p(`${n.toFixed(2)}%`, `${n.toFixed(2).replace(".", ",")}%`);
const label = (tag: Text, value: Text) =>
  p(`${tag[0]}: ${value[0]}`, `${tag[1]}: ${value[1]}`);
const card = (
  en: string,
  vi: string,
  enAnswer: string,
  viAnswer: string,
): Pair => [p(en, vi), p(enAnswer, viAnswer)];
const cases = <T>(fn: (n: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i + 1));

const basics = [
  one(
    p(
      "What is the purpose of a written investment policy?",
      "Văn bản chính sách đầu tư dùng để làm gì?",
    ),
    p(
      "Record objectives, binding limits and decision authority",
      "Ghi mục tiêu, ràng buộc bắt buộc và thẩm quyền quyết định",
    ),
    p(
      "List only the most recent holdings",
      "Chỉ liệt kê các khoản đang nắm giữ",
    ),
    p("Guarantee the stated return", "Bảo đảm đạt tỷ suất đã nêu"),
    p(
      "Replace evidence about liabilities",
      "Thay cho dữ liệu về nghĩa vụ chi trả",
    ),
  ),
  one(
    p("What is a return forecast?", "Dự báo tỷ suất sinh lời là gì?"),
    p(
      "An estimate conditional on specified assumptions",
      "Một ước tính phụ thuộc các giả định đã nêu",
    ),
    p("The result that already occurred", "Kết quả đã xảy ra"),
    p("The benchmark rule", "Quy tắc tính danh mục chuẩn"),
    p("A contractual payment amount", "Khoản phải trả theo hợp đồng"),
  ),
  one(
    p(
      "What does the combined portfolio perspective add to individual valuation?",
      "Xem xét cả danh mục bổ sung gì cho việc định giá từng chứng khoán?",
    ),
    p(
      "How positions interact with the other holdings and obligations",
      "Các khoản đầu tư tác động thế nào đến tài sản đang có và nghĩa vụ chi trả",
    ),
    p(
      "Proof that every underpriced share should be bought",
      "Bằng chứng rằng cổ phiếu rẻ nào cũng nên mua",
    ),
    p("A guarantee against all risk of loss", "Bảo đảm không còn rủi ro lỗ"),
    p(
      "Permission to ignore concentration limits",
      "Quyền bỏ qua giới hạn tập trung",
    ),
  ),
  one(
    p(
      "Which evidence primarily concerns capacity to take risk?",
      "Dữ kiện nào phản ánh trực tiếp khả năng chịu rủi ro?",
    ),
    p(
      "A large nondeferrable payment falls due next month",
      "Tháng tới có khoản phải chi lớn, không thể lùi hạn",
    ),
    p(
      "An investor prefers exciting trades",
      "Nhà đầu tư thích giao dịch có biến động mạnh",
    ),
    p(
      "An adviser forecasts a market rally",
      "Chuyên viên dự báo thị trường sẽ tăng",
    ),
    p(
      "Last year's benchmark was published",
      "Chỉ số chuẩn năm trước đã được công bố",
    ),
  ),
  one(
    p(
      "What does a scenario return of −9% tell you?",
      "Tỷ suất −9% trong một kịch bản cho biết điều gì?",
    ),
    p(
      "The loss if the modeled movements occur",
      "Mức lỗ nếu biến động đúng theo giả định",
    ),
    p("Exactly a 9% probability of any loss", "Xác suất thua lỗ đúng bằng 9%"),
    p(
      "A guaranteed cap on all losses",
      "Mức lỗ tối đa được bảo đảm trong mọi tình huống",
    ),
    p(
      "The real return after inflation in every scenario",
      "Tỷ suất thực sau lạm phát trong mọi kịch bản",
    ),
  ),
  one(
    p(
      "Which action keeps a benchmark test fair?",
      "Cách nào giúp việc so với chuẩn công bằng?",
    ),
    p(
      "Specify a relevant benchmark before measuring outcomes",
      "Chọn chuẩn phù hợp trước khi đo kết quả",
    ),
    p(
      "Choose the lowest-performing index after year-end",
      "Cuối năm mới chọn chỉ số có kết quả thấp nhất",
    ),
    p(
      "Use equity only for every mandate",
      "Nhiệm vụ nào cũng dùng chỉ số toàn cổ phiếu",
    ),
    p(
      "Change the benchmark return to match an investor's needs",
      "Sửa tỷ suất chuẩn cho khớp nhu cầu của nhà đầu tư",
    ),
  ),
  one(
    p(
      "Which event is a strong reason to review the mandate before its routine review?",
      "Sự việc nào là căn cứ rõ ràng để xem lại chính sách trước kỳ rà soát định kỳ?",
    ),
    p(
      "A signed decision brings a material withdrawal forward",
      "Văn bản đã ký chuyển một khoản chi lớn lên sớm hơn",
    ),
    p(
      "One eligible index had a down day",
      "Một chỉ số đủ điều kiện giảm giá một ngày",
    ),
    p(
      "The manager wants to remove an unfavorable quarter",
      "Người quản lý muốn bỏ một quý có kết quả xấu",
    ),
    p(
      "An article praises this quarter's top asset",
      "Một bài báo khen nhóm tài sản dẫn đầu quý",
    ),
  ),
  one(
    p(
      "Which portfolio policy requirement is separate from beating the benchmark?",
      "Yêu cầu nào của chính sách phải kiểm tra riêng, dù danh mục có vượt chuẩn?",
    ),
    p(
      "Have spendable cash before an obligation falls due",
      "Có đủ tiền dùng được trước hạn chi trả",
    ),
    p(
      "Compute the benchmark with known weights",
      "Dùng tỷ trọng đã biết để tính chuẩn",
    ),
    p(
      "Use the same currency for the returns",
      "Dùng cùng đồng tiền để đo tỷ suất",
    ),
    p(
      "Report the comparison as a return difference",
      "Báo cáo chênh lệch giữa hai tỷ suất",
    ),
  ),
  one(
    p("What is a strategic allocation?", "Phân bổ tài sản chiến lược là gì?"),
    p(
      "The long-term target weights consistent with the mandate",
      "Cơ cấu tỷ trọng mục tiêu dài hạn phù hợp nhiệm vụ đầu tư",
    ),
    p(
      "Whatever weights were observed after today's price movements",
      "Tỷ trọng mới quan sát được sau biến động giá hôm nay",
    ),
    p(
      "The last winner sold to raise cash",
      "Khoản vừa sinh lời tốt nhất được bán để lấy tiền",
    ),
    p(
      "The same portfolio for every investor",
      "Một danh mục dùng chung cho mọi nhà đầu tư",
    ),
  ),
  one(
    p(
      "What should be done when no proposal satisfies all current binding limits?",
      "Nếu không phương án nào đáp ứng đủ các giới hạn đang áp dụng, nên làm gì?",
    ),
    p(
      "Document the conflict and present revised choices for authorized review",
      "Ghi rõ các điều kiện xung đột và trình phương án sửa cho người có thẩm quyền",
    ),
    p(
      "Mark the highest return proposal feasible",
      "Đánh dấu phương án sinh lời cao nhất là khả thi",
    ),
    p(
      "Select a different benchmark to conceal the violation",
      "Chọn chuẩn khác để che việc vi phạm",
    ),
    p(
      "Assume a future sale will meet today's cash minimum",
      "Giả sử bán tài sản sau này đủ đáp ứng mức tiền tối thiểu hôm nay",
    ),
  ),
];

const cashBasics = cases((n) => {
  const due = 100 + 10 * n,
    cash = 70 + 7 * n;
  return one(
    p(
      `A grant of ${due} million VND is due tomorrow. Available cash is ${cash} million. The fund holds other assets, but no sale can settle by tomorrow. What is the payment gap?`,
      `Ngày mai phải chi tài trợ ${due} triệu đồng. Có sẵn ${cash} triệu. Các tài sản khác không thể bán và nhận tiền kịp. Quỹ thiếu bao nhiêu?`,
    ),
    money(due - cash),
    money(due + cash),
    money(due),
    money(0),
  );
});

const meanings = [
  card(
    "Documented threshold of 6% after fees over five years",
    "Ngưỡng 6% sau phí trong năm năm được ghi trong chính sách",
    "Return objective",
    "Mục tiêu sinh lời",
  ),
  card(
    "Probability-weighted estimate based on currently stated assumptions",
    "Ước tính theo xác suất và các giả định hiện có",
    "Expected return",
    "Tỷ suất kỳ vọng",
  ),
  card(
    "Value actually earned in the quarter, measured in VND",
    "Tỷ suất đã đạt trong quý, đo bằng đồng Việt Nam",
    "Realized return",
    "Tỷ suất thực tế",
  ),
  card(
    "Maximum equity weight approved by the committee",
    "Tỷ trọng cổ phiếu tối đa do hội đồng duyệt",
    "Binding allocation constraint",
    "Giới hạn phân bổ bắt buộc",
  ),
  card(
    "Portfolio return under a specified fall in equity and bond prices",
    "Tỷ suất của danh mục nếu giá cổ phiếu và trái phiếu giảm như giả định",
    "Scenario result",
    "Kết quả theo kịch bản",
  ),
  card(
    "Predetermined weighted mix of measurable sleeve indexes",
    "Tổ hợp các chỉ số của từng nhóm tài sản với tỷ trọng định trước",
    "Policy benchmark",
    "Danh mục chuẩn theo chính sách",
  ),
];

const realReturn = cases((n) => {
  const inflation = n + 1,
    nominal = inflation + 4;
  const answer = (100 * (100 + nominal)) / (100 + inflation) - 100;
  const mark = p("Exact real return", "Tỷ suất thực chính xác");
  return both(
    p(
      `A portfolio earns ${nominal}% in VND before fees. Over that same year, prices rise ${inflation}%. Select two correct readings of these figures.`,
      `Danh mục sinh lời ${nominal}% tính bằng đồng Việt Nam, trước phí. Trong cùng năm, mức giá tăng ${inflation}%. Chọn hai nhận định đúng.`,
    ),
    label(mark, percent(answer)),
    p(
      "The result is real but still before fees",
      "Kết quả đã loại ảnh hưởng của lạm phát, nhưng vẫn chưa trừ phí",
    ),
    label(mark, percent(4)),
    p(
      "The nominal return is already net of inflation",
      "Tỷ suất danh nghĩa đã loại trừ lạm phát",
    ),
  );
});

const policyBenchmark = cases((n) => {
  const equity = 30 + 2 * n,
    bond = 80 - equity;
  const bench = (equity * 8 + bond * 4 + 20 * 2) / 100;
  const actual = bench - 0.25;
  return both(
    p(
      `The one-quarter policy weights are ${equity}% equity, ${bond}% bonds and 20% cash at the start, with no benchmark trades. Comparable sleeve total returns are 8%, 4% and 2%. The actual portfolio earns ${percent(actual)[0]}. Select two correct results.`,
      `Danh mục chuẩn đầu quý gồm ${equity}% cổ phiếu, ${bond}% trái phiếu và 20% tiền, không cân đối lại trong quý. Tỷ suất toàn phần cùng kỳ lần lượt là 8%, 4% và 2%. Danh mục thực tế sinh lời ${percent(actual)[1]}. Chọn hai kết quả đúng.`,
    ),
    label(p("Benchmark return", "Tỷ suất chuẩn"), percent(bench)),
    p(
      "Actual lags the benchmark by 0.25 percentage points",
      "Kết quả thực tế thấp hơn chuẩn 0,25 điểm phần trăm",
    ),
    label(p("Benchmark return", "Tỷ suất chuẩn"), percent(8)),
    p(
      "Actual beats the benchmark by 0.25 percentage points",
      "Kết quả thực tế cao hơn chuẩn 0,25 điểm phần trăm",
    ),
  );
});

const feasibility = cases((n) => {
  const eq = 45 + n,
    bond = 87 - eq;
  const ret = (eq * 10 + bond * 5 + 13 * 2) / 100;
  const loss = (eq * 20 + bond * 4) / 100;
  const minCash = 140 + n;
  return both(
    p(
      `A 1,000 million VND fund is considering ${eq}% equity, ${bond}% bonds and 13% cash. The three annual expected returns are 10%, 5% and 2%; stress returns are −20%, −4% and 0%. The stated model loss limit is 10%, expected return minimum 6%, and dated cash requirement ${minCash} million. Which two statements are correct?`,
      `Quỹ có 1.000 triệu đồng, xét phương án ${eq}% cổ phiếu, ${bond}% trái phiếu và 13% tiền. Tỷ suất kỳ vọng năm lần lượt là 10%, 5% và 2%; kịch bản xấu là −20%, −4% và 0%. Giới hạn lỗ là 10% trong kịch bản đó, mức sinh lời kỳ vọng tối thiểu 6% và phải có sẵn ${minCash} triệu đúng hạn. Hai nhận định nào đúng?`,
    ),
    p(
      `Expected return of ${percent(ret)[0]} clears the return threshold`,
      `Tỷ suất kỳ vọng ${percent(ret)[1]} đạt ngưỡng yêu cầu`,
    ),
    p(
      `Stress loss of ${percent(loss)[0]} and a cash gap of ${minCash - 130} million both breach the rules`,
      `Mức lỗ ${percent(loss)[1]} và khoản thiếu ${minCash - 130} triệu đều không đạt yêu cầu`,
    ),
    p(
      "No cash gap exists because the bonds have market value",
      "Không thiếu tiền vì trái phiếu có giá thị trường",
    ),
    p(
      "Approve because expected return compensates for both violations",
      "Phê duyệt vì tỷ suất kỳ vọng cao bù được cả hai vi phạm",
    ),
  );
});

const benchmarkRepair = cases((n) => {
  const a = 4 + n / 4,
    b = a + 0.5,
    fee = 0.75;
  return both(
    p(
      `The approved VND total-return benchmark earns ${percent(a)[0]}. The portfolio earns ${percent(b)[0]} gross, with a fee drag of ${fee} percentage points by assumption. Someone proposes replacing the benchmark retroactively with a lower-return series. Which two statements should the committee accept?`,
      `Danh mục chuẩn toàn phần tính bằng đồng Việt Nam sinh lời ${percent(a)[1]}. Danh mục thực tế sinh lời ${percent(b)[1]} trước phí; giả sử phí làm giảm 0,75 điểm phần trăm. Có đề xuất thay chuẩn hồi tố bằng một chỉ số cho kết quả thấp hơn. Hội đồng nên chấp nhận hai nhận định nào?`,
    ),
    p(
      "Gross excess is +0.50 points, but net excess is −0.25 points",
      "Trước phí cao hơn 0,50 điểm; sau phí thấp hơn 0,25 điểm phần trăm",
    ),
    p(
      "Keep the approved benchmark for this period",
      "Giữ chuẩn đã phê duyệt cho kỳ này",
    ),
    p(
      "Net excess is +1.25 points because fees increase the realized return",
      "Sau phí cao hơn 1,25 điểm vì phí làm tăng tỷ suất thực tế",
    ),
    p(
      "Replace the benchmark after seeing performance",
      "Đổi chuẩn sau khi đã thấy kết quả",
    ),
  );
});

const diagnose = [
  card(
    "Available cash is reported together with proceeds that settle after the obligation",
    "Báo cáo gộp tiền dùng được với tiền bán tài sản chỉ về sau hạn chi",
    "Check settlement by date before counting the proceeds",
    "Kiểm tra ngày nhận tiền trước khi tính vào nguồn chi",
  ),
  card(
    "The policy says 'reasonable risk' with no measurable threshold",
    "Chính sách chỉ ghi 'rủi ro hợp lý', không có ngưỡng đo được",
    "Name the risk metric, horizon and action on breach",
    "Ghi chỉ tiêu, thời hạn đo và cách xử lý khi vượt giới hạn",
  ),
  card(
    "VND portfolio total return is compared with a USD price index",
    "Tỷ suất toàn phần bằng đồng Việt Nam so với chỉ số giá bằng USD",
    "Align currency and income treatment",
    "Thống nhất đồng tiền và cách tính khoản được chi trả",
  ),
  card(
    "The manager treats one strong quarter as proof of repeatable skill",
    "Người quản lý dùng một quý tốt để khẳng định sẽ tiếp tục vượt chuẩn",
    "Separate one-period measurement from appraisal",
    "Tách kết quả một kỳ khỏi việc đánh giá năng lực",
  ),
  card(
    "One signed grant agreement changes the fund's near-term cash requirements",
    "Hợp đồng tài trợ đã ký làm thay đổi nhu cầu tiền sắp tới",
    "Reassess risk capacity and escalate for formal review",
    "Đánh giá lại khả năng chịu rủi ro và trình xem xét chính sách",
  ),
  card(
    "The largest eligible asset drifts beyond its band without a change in funding needs",
    "Nhóm tài sản lớn nhất lệch ra ngoài biên, nhưng nhu cầu chi không đổi",
    "Apply the existing breach rule before changing policy",
    "Xử lý theo quy tắc vượt biên hiện hành trước khi tính chuyện đổi chính sách",
  ),
];

export function investmentPolicyReview() {
  return composeAssessment(
    investmentPolicyId + "-review",
    [
      analyticsPool(investmentPolicyId, {
        easy: [
          { key: "principles", cases: basics },
          { key: "cash-deadline", cases: cashBasics },
        ],
        medium: [
          { key: "nominal-real", cases: realReturn },
          { key: "benchmark-weights", cases: policyBenchmark },
        ],
        hard: [
          { key: "constraint-screen", cases: feasibility },
          { key: "benchmark-discipline", cases: benchmarkRepair },
        ],
        match: meanings,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
