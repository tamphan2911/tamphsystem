import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentPerformanceId as id } from "./textbook";

const series = <T>(build: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => build(i));
const decimal = (n: number, places = 2, unit = ""): Text =>
  p(n.toFixed(places) + unit, n.toFixed(places).replace(".", ",") + unit);
const label = ([name, nameVi]: Text, [en, vi]: Text): Text =>
  p(`${name}: ${en}`, `${nameVi}: ${vi}`);
const card = (
  en: string,
  vi: string,
  meaning: string,
  meaningVi: string,
): Pair => [p(en, vi), p(meaning, meaningVi)];

const concepts = [
  one(
    p(
      "Which item is an external flow for the portfolio?",
      "Khoản nào là dòng tiền bên ngoài của danh mục?",
    ),
    p(
      "Client sends new capital into the account",
      "Khách hàng chuyển vốn mới vào tài khoản",
    ),
    p("Account retains a bond coupon", "Tài khoản giữ lại lãi coupon"),
    p(
      "Account sells one stock to buy another",
      "Tài khoản bán một cổ phiếu để mua cổ phiếu khác",
    ),
    p(
      "A price increase raises marked value",
      "Giá tăng làm giá trị định giá cao hơn",
    ),
  ),
  one(
    p(
      "How are TWR subperiods linked?",
      "Ghép các khoảng để tính TWR bằng cách nào?",
    ),
    p(
      "Multiply the growth factors and subtract one",
      "Nhân các hệ số tăng trưởng rồi trừ một",
    ),
    p("Add all portfolio balances", "Cộng mọi số dư danh mục"),
    p("Average the deposit sizes", "Lấy bình quân các khoản nộp"),
    p(
      "Add all percentage returns without compounding",
      "Cộng các tỷ suất phần trăm, không tính ghép kỳ",
    ),
  ),
  one(
    p(
      "How does investor-perspective IRR record a new deposit?",
      "Theo góc nhìn nhà đầu tư, IRR ghi dấu khoản nộp mới thế nào?",
    ),
    p(
      "Negative, because money leaves the investor",
      "Âm, vì nhà đầu tư bỏ tiền vào tài khoản",
    ),
    p("Positive, as investment income", "Dương, vì là thu nhập đầu tư"),
    p(
      "Always zero throughout the calculation",
      "Luôn bằng không trong phép tính",
    ),
    p(
      "Only as a percentage of terminal return",
      "Chỉ ghi dưới dạng phần trăm tỷ suất cuối kỳ",
    ),
  ),
  one(
    p(
      "Which comparison describes performance against a time-weighted index?",
      "So thế nào để biết danh mục đứng đâu so với chỉ số tính theo thời gian?",
    ),
    p(
      "Portfolio TWR versus index TWR on a matched basis",
      "TWR danh mục so với TWR chỉ số dùng cùng cơ sở",
    ),
    p(
      "Portfolio MWR minus index TWR without qualification",
      "Lấy MWR danh mục trừ TWR chỉ số mà không điều chỉnh",
    ),
    p(
      "Portfolio value in VND minus index level",
      "Lấy giá trị danh mục bằng đồng trừ điểm chỉ số",
    ),
    p(
      "Portfolio fees versus the index's dividends",
      "So phí danh mục với cổ tức của chỉ số",
    ),
  ),
  one(
    p(
      "What makes a benchmark useful for evaluation?",
      "Đặc điểm nào giúp chuẩn hữu ích khi đánh giá danh mục?",
    ),
    p(
      "It is specified in advance and reflects the mandate",
      "Được chọn từ trước và phản ánh mục tiêu, ràng buộc được giao",
    ),
    p(
      "It is chosen after finding the least successful alternative",
      "Chọn sau khi biết phương án nào có kết quả thấp nhất",
    ),
    p(
      "It uses a different period but similar numbers",
      "Dùng kỳ khác nhưng có các con số gần nhau",
    ),
    p(
      "It always excludes income even for income strategies",
      "Luôn bỏ thu nhập kể cả với chiến lược tạo thu nhập",
    ),
  ),
  one(
    p(
      "Can a positive sleeve contribution accompany a loss versus its sleeve benchmark?",
      "Một nhóm đóng góp dương có thể vẫn kém chuẩn của nhóm không?",
    ),
    p(
      "Yes, if its return is positive but lower than its benchmark's",
      "Có, nếu tỷ suất của nhóm dương nhưng thấp hơn chuẩn của nhóm",
    ),
    p(
      "No, positive contribution requires positive selection",
      "Không, đóng góp dương đòi hỏi lựa chọn dương",
    ),
    p(
      "No, weights alone determine sleeve-relative return",
      "Không, chỉ tỷ trọng quyết định chênh lệch tỷ suất của nhóm",
    ),
    p(
      "Only if the portfolio holds no such sleeve",
      "Chỉ khi danh mục không nắm nhóm đó",
    ),
  ),
  one(
    p(
      "Which return belongs in the reference term of Brinson–Fachler allocation?",
      "Trong hiệu ứng phân bổ Brinson–Fachler, lấy tỷ suất chuẩn nhóm trừ đại lượng nào?",
    ),
    p("The total benchmark return", "Tỷ suất của toàn danh mục chuẩn"),
    p("The portfolio's total return", "Tỷ suất của toàn danh mục thực tế"),
    p(
      "The investor's money-weighted return",
      "Tỷ suất theo dòng tiền của nhà đầu tư",
    ),
    p("The maximum possible return", "Tỷ suất tối đa có thể đạt"),
  ),
  one(
    p(
      "When would adding a separately calculated interaction term double-count it?",
      "Khi nào cộng thêm tương tác sẽ tính trùng?",
    ),
    p(
      "When selection already uses actual weights",
      "Khi phần lựa chọn đã dùng tỷ trọng thực tế",
    ),
    p(
      "Every time both portfolios use the same currency",
      "Cứ khi hai danh mục dùng cùng đồng tiền",
    ),
    p(
      "When pure selection uses benchmark weights",
      "Khi phần lựa chọn riêng dùng tỷ trọng chuẩn",
    ),
    p("Only when the fee is exactly zero", "Chỉ khi phí đúng bằng không"),
  ),
  one(
    p(
      "Which denominator belongs in the information ratio?",
      "Mẫu số nào dùng cho hệ số thông tin?",
    ),
    p(
      "Standard deviation of paired portfolio-minus-benchmark returns",
      "Độ lệch chuẩn của chênh lệch tỷ suất danh mục và chuẩn theo từng kỳ",
    ),
    p(
      "Standard deviation of the benchmark alone",
      "Độ lệch chuẩn của riêng tỷ suất chuẩn",
    ),
    p("Total management fees", "Tổng phí quản lý"),
    p("Ending portfolio value", "Giá trị danh mục cuối kỳ"),
  ),
  one(
    p(
      "What does one strong quarter establish about persistent skill?",
      "Một quý có kết quả tốt chứng minh được gì về năng lực lâu dài?",
    ),
    p(
      "It is one observation, not proof of persistence",
      "Đó là một quan sát, chưa chứng minh kết quả lặp lại",
    ),
    p(
      "It proves the manager will outperform after fees",
      "Chứng minh sẽ vượt chuẩn sau phí",
    ),
    p(
      "It proves the benchmark never needs checking",
      "Chứng minh không bao giờ cần kiểm tra chuẩn",
    ),
    p(
      "It makes tracking error irrelevant",
      "Khiến tracking error không còn liên quan",
    ),
  ),
];

const contribution = series((i) => {
  const weight = 25 + i * 5;
  return one(
    p(
      `A sleeve opens at ${weight}% of the portfolio and earns 8% in a single period with no flows or trades. What does it contribute in percentage points?`,
      `Nhóm tài sản có tỷ trọng đầu kỳ ${weight}% và sinh lời 8% trong một kỳ không có dòng tiền hay giao dịch. Nhóm đóng góp bao nhiêu điểm phần trăm?`,
    ),
    decimal((weight * 8) / 100),
    decimal(8),
    decimal(weight),
    decimal((weight * 8) / 200),
  );
});

const cashFlows = series((i) => {
  const end = 1456 + i * 16;
  const linked = ((1.1 * end) / 1600 - 1) * 100;
  const twr = p("TWR", "TWR");
  if (i % 2) {
    const z = (-500 + Math.sqrt(500 ** 2 + 4000 * end)) / 2000;
    const mwr = p("Whole-period MWR", "MWR cả kỳ");
    return both(
      p(
        `An account starts at 1,000 million VND. At the midpoint, it is worth 1,100 just before a 500 deposit. End value is ${end} million. The two intervals are equal. Choose whole-period TWR and MWR, not the one-interval IRR.`,
        `Tài khoản bắt đầu với 1.000 triệu đồng. Giữa kỳ, ngay trước khi nộp thêm 500 triệu, tài khoản trị giá 1.100 triệu. Giá trị cuối kỳ là ${end} triệu; hai khoảng dài bằng nhau. Chọn TWR và MWR cả kỳ, không dùng IRR của một khoảng.`,
      ),
      label(twr, decimal(linked, 3, "%")),
      label(mwr, decimal((z * z - 1) * 100, 3, "%")),
      label(twr, decimal((end / 1000 - 1) * 100, 3, "%")),
      label(mwr, decimal((z - 1) * 100, 3, "%")),
    );
  }
  const dietz = (end - 1500) / 12.5;
  const md = p("Modified Dietz", "Modified Dietz");
  return both(
    p(
      `NAV starts at 1,000 million VND, reaches 1,100 before a 500 midpoint deposit, and finishes at ${end} million. No other flow. Choose the whole-period TWR and Modified Dietz (half weight on the deposit).`,
      `NAV đầu kỳ 1.000 triệu đồng, giữa kỳ đạt 1.100 triệu rồi nhận thêm 500 triệu; cuối kỳ là ${end} triệu. Không có dòng tiền khác. Chọn TWR cả kỳ và Modified Dietz, dùng trọng số một nửa cho tiền nộp.`,
    ),
    label(twr, decimal(linked, 2, "%")),
    label(md, decimal(dietz, 2, "%")),
    label(twr, decimal((end / 1000 - 1) * 100, 2, "%")),
    label(md, decimal((end - 1500) / 10, 2, "%")),
  );
});

const matchedFees = series((i) => {
  const gross = 5.35 + i * 0.1;
  const net = gross - 0.7;
  const index = 5.1;
  const netLabel = p("Net portfolio return", "Tỷ suất danh mục sau phí");
  const gap = p(
    "Net active return (points)",
    "Chênh lệch ròng so với chuẩn (điểm)",
  );
  return both(
    p(
      `A cash-flow-free portfolio reports ${gross.toFixed(2)}% total return before a management fee of 0.70% of starting value. Its matched total-return index earns 5.10% with no fee. Choose net return and net active return.`,
      `Danh mục không có dòng tiền, đạt ${gross.toFixed(2).replace(".", ",")}% tỷ suất toàn phần trước phí quản lý bằng 0,70% vốn đầu kỳ. Chỉ số toàn phần cùng cơ sở đạt 5,10%, không chịu phí. Chọn tỷ suất ròng và chênh lệch ròng so với chuẩn.`,
    ),
    label(netLabel, decimal(net, 2, "%")),
    label(gap, decimal(net - index)),
    label(netLabel, decimal(gross, 2, "%")),
    label(gap, decimal(gross - index)),
  );
});

const attribution = series((i) => {
  const stock = 5 + i;
  const actual = 0.65 * stock + 0.35;
  const netActive = actual - 0.2 - 5.3;
  const selection = 0.55 * (stock - 8) - 0.45;
  const total = p(
    "Net active return (points)",
    "Chênh lệch ròng so với chuẩn (điểm)",
  );
  const select = p(
    "Pure selection (points)",
    "Hiệu ứng lựa chọn chưa gộp tương tác (điểm)",
  );
  return both(
    p(
      `Stocks/bonds start at 65%/35% in the portfolio and 55%/45% in the benchmark. Actual stock return is ${stock}%, actual bonds 1%; benchmark stocks and bonds earn 8% and 2%. The portfolio pays a fee of 0.20% of opening value; sleeves exclude it. Find net active return and pure selection under Brinson–Fachler.`,
      `Tỷ trọng đầu kỳ cổ phiếu/trái phiếu là 65%/35% trong danh mục và 55%/45% trong chuẩn. Thực tế cổ phiếu sinh lời ${stock}%, trái phiếu 1%; trong chuẩn tương ứng 8% và 2%. Danh mục chịu phí bằng 0,20% giá trị đầu kỳ; tỷ suất từng nhóm chưa tính phí. Tìm chênh lệch ròng và hiệu ứng lựa chọn chưa gộp tương tác theo Brinson–Fachler.`,
    ),
    label(total, decimal(netActive)),
    label(select, decimal(selection)),
    label(total, decimal(actual - 5.3)),
    label(select, decimal(0.55 * (stock - 8))),
  );
});

const appraisal = series((i) => {
  const earned = 1.2 + 0.12 * i;
  const active = earned - 0.9;
  const sharpe = p("Monthly Sharpe", "Sharpe theo tháng");
  const ir = p("Monthly information ratio", "Hệ số thông tin theo tháng");
  return both(
    p(
      `Matched monthly data: mean portfolio return ${earned.toFixed(2)}%, constant cash rate 0.30%, portfolio volatility 3.00%, mean benchmark return 0.90%, tracking error 1.50%. Choose the nonannualized Sharpe and information ratios.`,
      `Số liệu tháng khớp nhau: tỷ suất bình quân danh mục ${earned.toFixed(2).replace(".", ",")}%, lãi suất tiền mặt cố định 0,30%, độ lệch chuẩn danh mục 3,00%, tỷ suất bình quân chuẩn 0,90%, tracking error 1,50%. Chọn Sharpe và hệ số thông tin chưa quy năm.`,
    ),
    label(sharpe, decimal((earned - 0.3) / 3, 3)),
    label(ir, decimal(active / 1.5, 3)),
    label(sharpe, decimal((earned - 0.3) / 1.5, 3)),
    label(ir, decimal(active / 3, 3)),
  );
});

const meanings = [
  card(
    "Geometrically linked returns between external flows",
    "Ghép hệ số tăng trưởng giữa các lần tiền vào ra",
    "Time-weighted return",
    "Tỷ suất theo thời gian",
  ),
  card(
    "Rate that discounts the investor's dated flows to a zero present-value sum",
    "Tỷ suất chiết khấu dòng tiền theo ngày của nhà đầu tư để tổng hiện giá bằng không",
    "Money-weighted return",
    "Tỷ suất theo dòng tiền",
  ),
  card(
    "Opening sleeve weight times actual sleeve return for a no-flow, no-trade period",
    "Tỷ trọng đầu kỳ nhân tỷ suất nhóm trong kỳ không có dòng tiền hay giao dịch",
    "Absolute return contribution",
    "Đóng góp vào tỷ suất danh mục",
  ),
  card(
    "Benchmark weight times the sleeve's return gap",
    "Tỷ trọng chuẩn nhân chênh lệch tỷ suất của nhóm",
    "Pure selection effect",
    "Hiệu ứng lựa chọn chưa gộp tương tác",
  ),
  card(
    "Active weight times the sleeve's return gap",
    "Chênh lệch tỷ trọng nhân chênh lệch tỷ suất của nhóm",
    "Interaction effect",
    "Hiệu ứng tương tác",
  ),
  card(
    "Mean active return divided by tracking error",
    "Chênh lệch tỷ suất bình quân so với chuẩn chia tracking error",
    "Information ratio",
    "Hệ số thông tin",
  ),
];
const corrections = [
  card(
    "A deposit raises NAV and is reported as interest earned",
    "Tiền nộp làm NAV tăng và bị báo là tiền lãi",
    "Split at the external flow and recompute linked returns",
    "Chia kỳ tại mốc nộp tiền và ghép lại tỷ suất",
  ),
  card(
    "A dividend-paying portfolio is compared with a price-only index",
    "Danh mục nhận cổ tức được so với chỉ số chỉ tính giá",
    "Use a comparable total-return benchmark",
    "Dùng chuẩn tỷ suất toàn phần phù hợp",
  ),
  card(
    "Selection uses actual weights plus a separate interaction",
    "Lựa chọn dùng tỷ trọng thực tế rồi cộng riêng tương tác",
    "Use benchmark weights for pure selection",
    "Dùng tỷ trọng chuẩn cho lựa chọn chưa gộp tương tác",
  ),
  card(
    "One residual is assigned to skill without investigation",
    "Có phần dư chưa kiểm tra mà đã quy cho năng lực",
    "Check cash, fees, marks and inputs before interpreting",
    "Kiểm tra tiền, phí, giá và dữ liệu trước khi diễn giải",
  ),
  card(
    "Raw arithmetic effects are summed across quarterly bases",
    "Cộng thẳng hiệu ứng số học của các quý với cơ sở khác nhau",
    "Use documented linking or present separate quarters",
    "Dùng cách liên kết có công bố hoặc báo từng quý",
  ),
  card(
    "Active return from one observation is advertised as persistent",
    "Dùng chênh lệch của một kỳ để khẳng định khả năng duy trì",
    "Gather matched evidence across other periods after costs",
    "Thu thập bằng chứng cùng cơ sở sau phí ở nhiều kỳ khác",
  ),
];

export function investmentPerformanceReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "measurement-principles", cases: concepts },
          { key: "absolute-contribution", cases: contribution },
        ],
        medium: [
          { key: "external-flows", cases: cashFlows },
          { key: "comparable-net-returns", cases: matchedFees },
        ],
        hard: [
          { key: "brinson-fachler", cases: attribution },
          { key: "risk-aware-appraisal", cases: appraisal },
        ],
        match: meanings,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
