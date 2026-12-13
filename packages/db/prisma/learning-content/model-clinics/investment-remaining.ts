import { p, panel, value as v } from "../lesson-figures/model";
import {
  average,
  covariance,
  investmentDownloadRoot,
  investmentMarket,
  investmentReturnSeries,
} from "../financial-investment/vietnam-models";
import { offlineInvestmentReading } from "../financial-investment/offline-reading";
import { choice, multi, section as s, source, type Clinic } from "./model";

const read = (key: Parameters<typeof offlineInvestmentReading>[0]) => {
  const { label, href } = offlineInvestmentReading(key);
  return source(label, href);
};
const csv = source(
  p(
    "Download the Vietnam market price sample (CSV)",
    "Tải mẫu giá thị trường Việt Nam (CSV)",
  ),
  investmentDownloadRoot + "/vietnam-market-2025.csv",
);
const [fpt, , , market] = investmentReturnSeries as [
  number[],
  number[],
  number[],
  number[],
];
const beta = covariance(fpt, market) / covariance(market, market);
const alpha = average(fpt) - beta * average(market);
const render = (n: number, lang: 0 | 1, digits = 2) =>
  n.toFixed(digits).replace(".", lang ? "," : ".");
const fptHolding =
  100 * (investmentMarket.at(-1)![1] / investmentMarket[0]![1] - 1);

export const investmentRemaining = [
  {
    key: "mandate-benchmark",
    module: "financial-investment-policy",
    lesson: "textbook-benchmark-v1",
    title: p(
      "Choose a benchmark before evaluating a manager",
      "Chọn chuẩn so sánh trước khi đánh giá nhà quản lý",
    ),
    opening: p(
      "Write a policy objective with a horizon and liquidity constraint. Choose which index measures implementation and which target measures spending power.",
      "Viết mục tiêu có thời hạn và ràng buộc thanh khoản. Chọn chuẩn để đo thực hiện danh mục và mục tiêu để đo sức mua.",
    ),
    theory: [
      s(
        p(
          "A policy benchmark names the opportunity set",
          "Chuẩn chính sách phản ánh phạm vi đầu tư",
        ),
        p(
          "A portfolio mandate separates return objective, risk tolerance and binding constraints such as currencies, liquidity or eligible assets. A policy benchmark is an investable or clearly replicable yardstick consistent with that mandate. Fix weights, rebalancing, currency and return treatment in advance. A broad stock index can be a useful market reference without being the right benchmark for a constrained mixed portfolio.",
          "Nhiệm vụ đầu tư tách mục tiêu lợi suất, mức chấp nhận rủi ro và các ràng buộc bắt buộc như đồng tiền, thanh khoản hoặc tài sản được phép nắm giữ. Chuẩn chính sách cần có thể đầu tư hoặc tái lập rõ ràng và phù hợp với nhiệm vụ. Quy định trước tỷ trọng, cách tái cân bằng, đồng tiền và cách đo lợi suất. Chỉ số cổ phiếu rộng có thể giúp theo dõi thị trường nhưng không nhất thiết là chuẩn đúng cho danh mục hỗn hợp có ràng buộc.",
        ),
      ),
      s(
        p(
          "Distinguish performance comparison from success against liabilities",
          "Tách so sánh hiệu quả đầu tư khỏi khả năng đáp ứng nghĩa vụ",
        ),
        p(
          "An inflation-plus target measures growth in purchasing power, not whether implementation beat investable alternatives. A liability schedule asks whether cash will be available when needed. Report all three objects separately where relevant. Compare total with total returns, over the same dates and with fees identified; otherwise an apparent active return can be a measurement mismatch.",
          "Mục tiêu lạm phát cộng thêm một tỷ lệ đo mức tăng sức mua, không cho biết thực hiện đầu tư có vượt phương án thay thế được hay không. Lịch nghĩa vụ trả tiền cho biết đến hạn có đủ tiền không. Khi có liên quan, báo cáo riêng cả ba. So sánh tổng lợi suất với tổng lợi suất trên cùng kỳ và ghi rõ phí; nếu ghép sai cách đo, chênh lệch tưởng là vượt chuẩn có thể chỉ do cách tính.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Policy measures answer different questions",
        "Các chuẩn chính sách trả lời những câu hỏi khác nhau",
      ),
      caption: p(
        "Illustrative VND fund. The figures are not recommendations or observed returns.",
        "Quỹ VND giả định. Số liệu không phải khuyến nghị hay lợi suất thực tế.",
      ),
      corner: p("Measure", "Chỉ tiêu"),
      columns: [p("Use it to ask", "Câu hỏi phù hợp")],
      rows: [
        {
          label: p(
            "60% domestic equities / 40% short bonds",
            "60% cổ phiếu trong nước / 40% trái phiếu ngắn hạn",
          ),
          cells: [
            p(
              "Did implementation beat the policy mix?",
              "Danh mục thực hiện có vượt cơ cấu chuẩn không?",
            ),
          ],
        },
        {
          label: p("Inflation + 2 points", "Lạm phát + 2 điểm phần trăm"),
          cells: [
            p("Did purchasing power grow enough?", "Sức mua có tăng đủ không?"),
          ],
        },
        {
          label: p("Quarterly payment schedule", "Lịch chi theo quý"),
          cells: [
            p(
              "Was cash available on each due date?",
              "Có đủ tiền đúng ngày đến hạn không?",
            ),
          ],
        },
      ],
    },
    worked: p(
      "If the equity sleeve returns 8% and the bond sleeve 3%, a 60/40 opening-weight benchmark returns 6% over one period with no intra-period rebalancing. A net fund return of 5.6% is 0.4 percentage points below that benchmark. If the separate target is 5%, the same fund exceeds that target by 0.6 points.",
      "Nếu phần cổ phiếu đạt 8% và trái phiếu 3%, chuẩn tỷ trọng đầu kỳ 60/40 đạt 6% trong một kỳ không tái cân bằng giữa kỳ. Quỹ đạt 5,6% sau phí, thấp hơn chuẩn 0,4 điểm phần trăm. Nếu mục tiêu riêng là 5%, cùng quỹ đó vẫn vượt mục tiêu 0,6 điểm.",
    ),
    task: p(
      "A reviewer replaces the original benchmark with a cash index after stocks decline. Explain why that invalidates the original performance comparison and how to make a legitimate policy change.",
      "Sau khi cổ phiếu giảm, người đánh giá thay chuẩn ban đầu bằng chỉ số tiền gửi. Giải thích vì sao cách này không còn đánh giá đúng kết quả theo nhiệm vụ cũ và cách đổi chính sách hợp lệ.",
    ),
    solution: p(
      "The new yardstick changes the opportunity set after observing results. Keep the old benchmark for its effective dates. Document the reason, approval and effective date for the new benchmark, and display both regimes when reporting across the change.",
      "Chuẩn mới đổi phạm vi so sánh sau khi đã biết kết quả. Giữ chuẩn cũ cho thời gian chuẩn đó còn hiệu lực. Ghi lý do, người phê duyệt và ngày áp dụng chuẩn mới; trên báo cáo bao trùm hai giai đoạn, hiển thị rõ cả hai chế độ.",
    ),
    sources: [read("purpose"), read("benchmark")],
    check: choice(
      p(
        "When should the policy benchmark normally be fixed?",
        "Thông thường nên xác định chuẩn chính sách vào lúc nào?",
      ),
      1,
      p(
        "Once the year's best performer is known",
        "Sau khi biết tài sản tăng tốt nhất trong năm",
      ),
      p("Before the period being evaluated", "Trước kỳ sẽ đánh giá"),
      p("Only when the portfolio is liquidated", "Chỉ khi thanh lý danh mục"),
    ),
    applied: multi(
      p(
        "Which checks make a benchmark comparison meaningful?",
        "Kiểm tra nào giúp phép so sánh với chuẩn có ý nghĩa?",
      ),
      [1, 3],
      p(
        "Pick the highest standard after the fact.",
        "Sau kỳ mới chọn chuẩn có lợi suất cao nhất.",
      ),
      p(
        "Use comparable return conventions and dates.",
        "Dùng cùng ngày và cùng cách đo lợi suất.",
      ),
      p(
        "Assume an equity index matches every mandate.",
        "Mặc định chỉ số cổ phiếu phù hợp mọi nhiệm vụ.",
      ),
      p(
        "Check that the benchmark reflects permitted exposures.",
        "Kiểm tra chuẩn phản ánh các nhóm tài sản được phép nắm giữ.",
      ),
    ),
  },
  {
    key: "return-comparison",
    module: "financial-investment-returns-and-allocation",
    lesson: "textbook-compound-return-v1",
    title: p(
      "Compound wealth instead of adding periodic returns",
      "Ghép lợi suất qua giá trị tài sản, không cộng tỷ suất từng kỳ",
    ),
    opening: p(
      "Reconcile a holding-period return from closing prices with the product of daily gross returns, and keep price return separate from total return.",
      "Đối chiếu lợi suất nắm giữ tính từ giá đóng cửa với tích hệ số tăng từng ngày, đồng thời phân biệt lợi suất theo giá với tổng lợi suất.",
    ),
    theory: [
      s(
        p(
          "The wealth path multiplies",
          "Giá trị tài sản tăng giảm theo phép nhân",
        ),
        p(
          "A simple return r converts opening wealth to closing wealth through the factor 1 + r. For consecutive periods without external flows, multiply factors and subtract one to obtain the cumulative return. The arithmetic average describes an average period; the geometric mean is the constant rate that reproduces terminal wealth. They can differ even when the average return is zero.",
          "Lợi suất đơn r chuyển tài sản đầu kỳ thành cuối kỳ theo hệ số 1 + r. Với các kỳ liên tiếp không có góp hoặc rút bên ngoài, nhân các hệ số rồi trừ 1 để ra lợi suất lũy kế. Trung bình cộng mô tả kỳ trung bình; trung bình nhân cho tỷ suất đều tái tạo đúng giá trị cuối. Hai số có thể khác nhau ngay cả khi trung bình cộng bằng 0.",
        ),
      ),
      s(
        p(
          "Price, distributions and reporting units",
          "Giá, khoản phân phối và đơn vị trình bày",
        ),
        p(
          "A price-only return uses changes in the price series as supplied. A total-return calculation also accounts for cash distributions under stated reinvestment conventions; do not assume a downloaded series includes them. For values in another currency, translate both endpoints consistently. Annualization scales a dated sample under an assumption; it does not turn it into a forecast.",
          "Lợi suất theo giá đo thay đổi của chuỗi giá được cung cấp. Tổng lợi suất còn tính khoản phân phối tiền theo quy tắc tái đầu tư đã nêu; không mặc định chuỗi tải về đã tính đủ. Nếu báo cáo bằng đồng tiền khác, phải quy đổi nhất quán hai đầu kỳ. Quy đổi theo năm dựa vào giả định, không biến kết quả mẫu thành dự báo.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Equal-sized up and down returns do not cancel",
        "Lợi suất tăng và giảm cùng tỷ lệ không triệt tiêu nhau",
      ),
      caption: p(
        "Illustrative starting wealth 100. Returns are applied to the wealth available at the start of each period.",
        "Giá trị ban đầu giả định bằng 100. Mỗi tỷ suất áp dụng lên giá trị đầu kỳ tương ứng.",
      ),
      corner: p("Date", "Mốc"),
      columns: [
        p("Period factor", "Hệ số kỳ"),
        p("Ending wealth", "Giá trị cuối kỳ"),
      ],
      rows: [
        { label: p("Start", "Bắt đầu"), cells: [v("—"), v("100")] },
        {
          label: p("After +20%", "Sau khi tăng 20%"),
          cells: [p("1.20", "1,20"), v("120")],
        },
        {
          label: p("After −20%", "Sau khi giảm 20%"),
          cells: [p("0.80", "0,80"), v("96")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Example from the course data: FPT goes from 109.36 on 4 February 2025 to 87.06 on 13 June. The endpoint ratio gives " +
        render(fptHolding, 0) +
        "% over the sample. Multiplying the 89 consecutive growth factors yields the same price-only result because the intermediate prices cancel. Do not treat it as a total shareholder return.",
      "Trong dữ liệu của khóa, FPT từ 109,36 ngày 4/2/2025 xuống 87,06 ngày 13/6. Lấy giá cuối chia giá đầu rồi trừ 1 được " +
        render(fptHolding, 1) +
        "% cho cả giai đoạn. Nhân 89 hệ số tăng liên tiếp cũng cho kết quả theo giá này vì các giá trung gian triệt tiêu. Đây không phải tổng lợi suất cổ đông.",
    ),
    task: p(
      "An index falls 25% and then rises 25%. Calculate terminal wealth from 100 and the gain needed from the trough to get back to 100.",
      "Chỉ số giảm 25% rồi tăng 25%. Từ mức 100, tính giá trị cuối và mức tăng cần có từ đáy để trở về 100.",
    ),
    solution: p(
      "100 × 0.75 × 1.25 = 93.75. The trough is 75, so recovery to 100 requires 100/75 − 1 ≈ 33.33%.",
      "100 × 0,75 × 1,25 = 93,75. Đáy là 75; để trở lại 100 cần tăng 100/75 − 1 ≈ 33,33%.",
    ),
    sources: [read("assumptions"), csv],
    check: choice(
      p(
        "Wealth gains 10% in one period and loses 10% in the next. What is the cumulative return?",
        "Tài sản tăng 10% trong kỳ đầu và giảm 10% kỳ sau. Lợi suất lũy kế là bao nhiêu?",
      ),
      0,
      v("−1%"),
      v("0%"),
      v("+1%"),
    ),
    applied: multi(
      p(
        "Which reporting choices are valid for a multi-period price series?",
        "Cách nào phù hợp để báo cáo một chuỗi giá nhiều kỳ?",
      ),
      [0, 2],
      p(
        "Compound consecutive simple returns.",
        "Ghép các lợi suất đơn liên tiếp.",
      ),
      p(
        "Add simple returns to get an exact holding return.",
        "Cộng lợi suất đơn để ra chính xác lợi suất nắm giữ.",
      ),
      p(
        "State whether distributions are included.",
        "Nêu rõ có tính các khoản phân phối hay không.",
      ),
      p(
        "Treat an annualized result as a forecast.",
        "Coi kết quả quy đổi năm là dự báo.",
      ),
    ),
  },
  {
    key: "beta-evidence",
    module: "financial-investment-factor-exposures",
    lesson: "textbook-single-index-model-v1",
    title: p(
      "Interpret a historical beta without turning it into a forecast",
      "Diễn giải beta lịch sử mà không biến thành dự báo",
    ),
    opening: p(
      "Use matched return dates to estimate FPT’s sample exposure to the VN-Index and distinguish fitted beta from mean return and causation.",
      "Ghép lợi suất đúng ngày để ước lượng độ nhạy của FPT với VN-Index trong mẫu, rồi phân biệt beta với lợi suất trung bình và quan hệ nhân quả.",
    ),
    theory: [
      s(
        p(
          "Beta is the slope of a fitted relationship",
          "Beta là hệ số góc của quan hệ ước lượng",
        ),
        p(
          "With an intercept, the market-model slope is sample covariance between asset and market returns divided by sample market variance. A beta of 1.2 means the fitted asset return moves by 1.2 percentage points for a one-point change in the market return, holding the intercept fixed. Residuals are actual less fitted returns. Beta is exposure to this proxy at this frequency, not total risk.",
          "Trong mô hình có hệ số chặn, beta bằng hiệp phương sai mẫu giữa lợi suất tài sản và thị trường chia phương sai mẫu của thị trường. Beta 1,2 nghĩa là lợi suất ước lượng của tài sản đổi 1,2 điểm phần trăm khi lợi suất thị trường đổi một điểm, giữ nguyên hệ số chặn. Phần dư bằng lợi suất thực tế trừ giá trị mô hình. Beta đo độ nhạy với chuẩn đã chọn ở tần suất đã chọn, không phải toàn bộ rủi ro.",
        ),
      ),
      s(
        p(
          "Do not mistake the fit for a pricing test",
          "Đừng coi hệ số ước lượng là kiểm định định giá",
        ),
        p(
          "The raw-return regression here is descriptive. A CAPM expected-return calculation involves a risk-free rate and expected market risk premium; a raw-return intercept is not a Jensen alpha. Both the sample window and proxy matter. A high beta does not establish causality or imply a guaranteed gain in every up market.",
          "Hồi quy lợi suất chưa trừ lãi suất phi rủi ro trong bài chỉ mang tính mô tả. Tính lợi suất kỳ vọng theo CAPM cần lãi suất phi rủi ro và phần bù rủi ro thị trường kỳ vọng; hệ số chặn của hồi quy lợi suất thô không phải alpha Jensen. Giai đoạn mẫu và chuẩn thị trường đều ảnh hưởng kết quả. Beta cao không chứng minh nhân quả hay bảo đảm tăng giá mỗi khi thị trường lên.",
        ),
      ),
    ],
    figure: {
      kind: "plots",
      title: p(
        "FPT and VN-Index: same-date daily returns",
        "FPT và VN-Index: lợi suất ngày đã ghép đúng ngày",
      ),
      caption: p(
        "89 returns from the February–June 2025 classroom series. Points are observations; the line is the fitted market model, not a forecast.",
        "89 lợi suất từ mẫu tháng 2 đến tháng 6/2025. Điểm là quan sát; đường là mô hình đã ước lượng, không phải dự báo.",
      ),
      panels: [
        panel(
          [
            p("VN-Index return (%)", "Lợi suất VN-Index (%)"),
            p("FPT return (%)", "Lợi suất FPT (%)"),
          ],
          {
            points: market.map((r, i) => ({
              at: [100 * r, 100 * fpt[i]!] as const,
              tone: 0,
            })),
            lines: [
              {
                points: [Math.min(...market), Math.max(...market)].map(
                  (r) => [100 * r, 100 * (alpha + beta * r)] as const,
                ),
                tone: 1,
              },
            ],
          },
          {
            legend: [
              p("Matched returns", "Lợi suất cùng ngày"),
              p("Fitted relationship", "Đường ước lượng"),
            ],
          },
        ),
      ],
    },
    worked: p(
      "Using the CSV, divide the covariance of the FPT and VN-Index daily returns by the VN-Index return variance. The estimated beta is " +
        render(beta, 0) +
        ". For a hypothetical one-point increase in the index return, the fitted FPT return changes by the same numerical amount in percentage points; an actual FPT day can lie well away from the line.",
      "Từ tệp CSV, lấy hiệp phương sai lợi suất ngày của FPT và VN-Index chia cho phương sai lợi suất VN-Index. Beta ước lượng là " +
        render(beta, 1) +
        ". Nếu lợi suất chỉ số tăng giả định một điểm phần trăm, lợi suất FPT theo đường ước lượng đổi bằng con số đó tính theo điểm phần trăm; quan sát thực tế có thể cách xa đường.",
    ),
    task: p(
      "A classmate shifts the VN-Index return column forward by one row, then obtains a different beta. Explain why that does not answer the original exposure question and give one check before using this beta for planning.",
      "Một bạn dời cột lợi suất VN-Index đi một dòng rồi ra beta khác. Giải thích vì sao phép tính đó không trả lời câu hỏi ban đầu và nêu một kiểm tra trước khi dùng beta để lập kế hoạch.",
    ),
    solution: p(
      "Shifting the column compares different dates and estimates a lead/lag relationship, not contemporaneous exposure. Rejoin by date, then test another date window or market proxy and report how sensitive the slope is.",
      "Dời cột làm ghép lợi suất khác ngày và đo quan hệ sớm hoặc trễ, không phải độ nhạy cùng ngày. Ghép lại theo ngày, rồi thử giai đoạn hoặc chỉ số khác và báo cáo mức thay đổi của hệ số góc.",
    ),
    sources: [read("capm"), read("factors"), csv],
    check: choice(
      p(
        "In a market-model regression with an intercept, what is the denominator of beta?",
        "Trong hồi quy lợi suất có hệ số chặn, mẫu số của beta là gì?",
      ),
      2,
      p("Variance of the stock return", "Phương sai lợi suất cổ phiếu"),
      p("Mean market return", "Lợi suất thị trường trung bình"),
      p("Variance of the market return", "Phương sai lợi suất thị trường"),
    ),
    applied: multi(
      p(
        "Which statements describe a beta fitted from same-date daily raw returns?",
        "Phát biểu nào đúng về beta ước lượng từ lợi suất thô cùng ngày?",
      ),
      [1, 2],
      p(
        "It proves the market causes each daily stock movement.",
        "Nó chứng minh thị trường gây ra mọi biến động ngày của cổ phiếu.",
      ),
      p(
        "It is sensitive to the date window and market proxy.",
        "Nó có thể đổi khi thay giai đoạn và chỉ số đại diện.",
      ),
      p(
        "Residual stock movements can still be large.",
        "Biến động cổ phiếu mà mô hình không giải thích vẫn có thể lớn.",
      ),
      p(
        "Its intercept is automatically Jensen alpha.",
        "Hệ số chặn tự động là alpha Jensen.",
      ),
    ),
  },
  {
    key: "bond-rate-spread",
    module: "financial-investment-bond-and-currency-risk",
    lesson: "textbook-key-rate-exposure-v1",
    title: p(
      "Separate curve exposures before aggregating bond risk",
      "Tách rủi ro ở từng kỳ hạn trước khi cộng rủi ro trái phiếu",
    ),
    opening: p(
      "Measure approximate price changes under a nonparallel yield shock. Keep curve, spread and exchange-rate assumptions separate.",
      "Ước lượng thay đổi giá khi đường cong lợi suất dịch chuyển không song song. Tách giả định đường cong, chênh lệch tín dụng và tỷ giá.",
    ),
    theory: [
      s(
        p(
          "Parallel duration versus key-rate duration",
          "Duration khi dịch chuyển song song và duration theo nút kỳ hạn",
        ),
        p(
          "Modified duration approximates percentage price sensitivity to a small change in yield. A key-rate duration attributes local sensitivity to a specific maturity node under a defined bump and interpolation rule. A single duration conceals curve shape risk: two portfolios can have the same parallel sensitivity but different exposures at the short and long end.",
          "Duration điều chỉnh ước lượng phần trăm thay đổi giá khi lợi suất đổi nhẹ. Duration theo nút kỳ hạn đo độ nhạy khi dịch chuyển một mốc kỳ hạn theo quy tắc điều chỉnh và nội suy đã nêu. Một con số duration có thể che mất rủi ro hình dạng: hai danh mục có cùng độ nhạy khi dịch song song nhưng khác độ nhạy đầu ngắn và đầu dài.",
        ),
      ),
      s(
        p(
          "Small-shock approximation and what it omits",
          "Xấp xỉ với cú sốc nhỏ và phần chưa tính",
        ),
        p(
          "For multiple nodes use approximate ΔP/P = minus the sum of node duration × node yield change, with rates in decimals. This is linear and locally valid; larger moves require repricing, with convexity and embedded options as applicable. Widening credit spreads can depress prices even if the reference curve is unchanged. Foreign holdings may also change in value when translated into VND.",
          "Với nhiều nút, ΔP/P xấp xỉ bằng tổng duration từng nút nhân mức đổi lợi suất tại nút (viết dạng thập phân), rồi đổi dấu. Đây là xấp xỉ tuyến tính quanh mức hiện tại; biến động lớn nên định giá lại và xem độ lồi, quyền chọn gắn kèm nếu có. Chênh lệch tín dụng tăng có thể làm giảm giá dù đường tham chiếu đứng yên. Tài sản ngoại tệ còn có thể đổi giá trị khi quy về VND.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "The same total duration can hide a curve exposure",
        "Cùng tổng duration vẫn có thể chịu rủi ro đường cong khác nhau",
      ),
      caption: p(
        "Illustrative portfolios; a basis point is 0.01 percentage points of yield. Spread and exchange rates held fixed.",
        "Danh mục giả định; một điểm cơ bản bằng 0,01 điểm phần trăm lợi suất. Giữ nguyên chênh lệch tín dụng và tỷ giá.",
      ),
      corner: p("Node", "Nút kỳ hạn"),
      columns: [
        p("Portfolio A duration", "Duration danh mục A"),
        p("Portfolio B duration", "Duration danh mục B"),
        p("Rate shock", "Cú sốc lợi suất"),
      ],
      rows: [
        {
          label: p("2-year", "2 năm"),
          cells: [v("1"), v("3"), p("+20 bp", "+20 điểm cơ bản")],
        },
        {
          label: p("10-year", "10 năm"),
          cells: [v("4"), v("2"), p("+50 bp", "+50 điểm cơ bản")],
        },
        {
          label: p("Approximate price change", "Thay đổi giá xấp xỉ"),
          cells: [p("−2.2%", "−2,2%"), p("−1.6%", "−1,6%"), v("—")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Both portfolios have total key-rate duration of 5. Under a parallel +20 bp shock, both lose about 1%. Under the given steepening shock, A loses 1 × 0.002 + 4 × 0.005 = 2.2%, while B loses 1.6%. The difference comes from where the risk sits, not from the aggregate duration.",
      "Cả hai có tổng duration theo nút là 5. Nếu mọi kỳ hạn cùng tăng 20 điểm cơ bản, cả hai giảm khoảng 1%. Theo cú sốc làm đường cong dốc hơn trong bảng, A giảm 1 × 0,002 + 4 × 0,005 = 2,2%, còn B giảm 1,6%. Khác biệt do tập trung rủi ro ở kỳ hạn nào, không phải do tổng duration.",
    ),
    task: p(
      "Change only the 10-year shock to −30 bp; keep 2-year at +20 bp. Calculate both approximate price moves and identify the portfolio with the larger gain.",
      "Chỉ đổi cú sốc kỳ hạn 10 năm thành −30 điểm cơ bản, giữ kỳ hạn 2 năm tăng 20 điểm. Tính thay đổi giá xấp xỉ và cho biết danh mục nào tăng nhiều hơn.",
    ),
    solution: p(
      "A: −[1(0.002) + 4(−0.003)] = +1.0%. B: −[3(0.002) + 2(−0.003)] = 0%. A benefits more from the fall at the long end. This isolates the reference curve and omits spread and currency changes.",
      "A: −[1(0,002) + 4(−0,003)] = +1,0%. B: −[3(0,002) + 2(−0,003)] = 0%. A hưởng lợi nhiều hơn từ lợi suất dài hạn giảm. Phép tính chỉ xét đường tham chiếu, chưa tính thay đổi chênh lệch tín dụng hay tỷ giá.",
    ),
    sources: [read("duration"), read("currency")],
    check: choice(
      p(
        "What does one basis point equal in decimal yield units?",
        "Một điểm cơ bản bằng bao nhiêu nếu viết lợi suất dạng thập phân?",
      ),
      0,
      p("0.0001", "0,0001"),
      p("0.01", "0,01"),
      p("0.10", "0,10"),
    ),
    applied: multi(
      p(
        "Two funds have equal parallel duration. Which statements can still be true?",
        "Hai quỹ có cùng duration khi đường cong dịch song song. Những phát biểu nào vẫn có thể đúng?",
      ),
      [0, 3],
      p(
        "Their short-end duration exposures differ.",
        "Độ nhạy ở kỳ hạn ngắn khác nhau.",
      ),
      p(
        "They always earn the same bond return.",
        "Họ luôn có cùng lợi suất trái phiếu.",
      ),
      p(
        "Their credit spreads must be identical.",
        "Chênh lệch tín dụng của họ phải giống nhau.",
      ),
      p(
        "A steepening shock can cause different price changes.",
        "Cú sốc làm đường cong dốc hơn có thể làm giá đổi khác nhau.",
      ),
    ),
  },
  {
    key: "liquidity-coverage",
    module: "financial-investment-monitoring-governance",
    lesson: "textbook-liquidity-by-cutoff-v1",
    title: p(
      "Monitor how much cash can settle before a liability is due",
      "Theo dõi số tiền có thể về trước hạn thanh toán nghĩa vụ",
    ),
    opening: p(
      "Build a liquidity ladder using proceeds after haircuts by the actual cash deadline, then document who escalates any remaining gap.",
      "Lập bảng thanh khoản theo thời hạn tiền thực về sau điều chỉnh thận trọng, rồi xác định ai phải báo cáo nếu còn thiếu.",
    ),
    theory: [
      s(
        p(
          "Liquidity has a deadline and a price",
          "Thanh khoản phụ thuộc thời hạn và giá bán",
        ),
        p(
          "Market value measures what a position is worth at a quote, not what a large sale can raise by a deadline. Estimate sellable quantities, conservative proceeds and when cash settles. Deduct encumbered cash, expected fees and sale haircuts where applicable. A ladder is cumulative by date; do not count yesterday's available cash again as a new source.",
          "Giá trị thị trường cho biết vị thế được định giá bao nhiêu, không cho biết nếu bán lượng lớn thì tiền về kịp hạn được bao nhiêu. Ước tính khối lượng bán được, tiền thu thận trọng và ngày tiền thực về. Loại tiền bị phong tỏa và trừ phí, phần giảm giá dự phòng nếu có. Bảng theo dõi lũy kế theo ngày; không tính lại tiền đã sẵn có hôm qua như một nguồn mới.",
        ),
      ),
      s(
        p(
          "Turn monitoring into a decision rule",
          "Đưa việc theo dõi thành quy tắc xử lý",
        ),
        p(
          "Define who checks the ladder, the minimum coverage by horizon and the escalation path before the stress occurs. An exception can be authorized prospectively with an expiry and review condition; it should not silently redefine the policy. Update expected cash at each new date and retain the inputs for review.",
          "Quy định trước ai kiểm tra, mức thanh khoản tối thiểu theo từng thời hạn và phải báo cáo cho ai khi căng thẳng. Ngoại lệ có thể phê duyệt trước với ngày hết hiệu lực và điều kiện xem lại; không nên âm thầm đổi chính sách. Mỗi khi có ngày thanh toán mới, cập nhật tiền dự kiến và lưu đầu vào để đối chiếu.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Cash available by the payment cutoff",
        "Tiền sẵn có trước hạn thanh toán",
      ),
      caption: p(
        "Billion VND, hypothetical; settlement timing is an input, not a statement about market rules.",
        "Đơn vị tỷ đồng, tình huống giả định; thời hạn thanh toán là đầu vào, không phải quy định thị trường.",
      ),
      corner: p("Source", "Nguồn"),
      columns: [
        p("Gross value", "Giá trị gộp"),
        p("Counted by cutoff", "Được tính trước hạn"),
      ],
      rows: [
        {
          label: p("Unencumbered cash", "Tiền không bị hạn chế sử dụng"),
          cells: [v("20"), v("20")],
        },
        {
          label: p(
            "Sale that settles on time, 10% haircut",
            "Bán và tiền về đúng hạn, giảm trừ 10%",
          ),
          cells: [v("40"), v("36")],
        },
        {
          label: p(
            "Sale settling after the cutoff",
            "Bán nhưng tiền về sau hạn",
          ),
          cells: [v("30"), v("0")],
        },
        {
          label: p("Cash available for 60 due", "Tiền có thể dùng để trả 60"),
          cells: [v("90"), v("56")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Cash due is 60 and available by the cutoff is 56, so coverage is 56/60 ≈ 93.3% and the gap is 4. A later 30 sale does not rescue the cutoff unless the fund already has a verified bridge facility. Record who owns the response and when it must be resolved.",
      "Đến hạn phải trả 60, chỉ có 56 kịp về. Tỷ lệ bao phủ là 56/60 ≈ 93,3%, thiếu 4 tỷ. Khoản bán 30 tiền về sau không bù được, trừ khi có nguồn tài trợ tạm thời đã xác minh. Ghi ai phụ trách xử lý và hạn phải giải quyết.",
    ),
    task: p(
      "The haircut rises to 20%. Recompute coverage. Name one item that should be recorded if the manager approves a temporary exception.",
      "Mức giảm trừ tăng lên 20%. Tính lại tỷ lệ bao phủ. Nêu một thông tin cần ghi nếu nhà quản lý phê duyệt ngoại lệ tạm thời.",
    ),
    solution: p(
      "Available cash becomes 20 + 32 = 52; coverage is 86.7% and the gap is 8. A record should name the approver, reason, expiry, and the control or review condition; any one is acceptable here.",
      "Tiền dùng được là 20 + 32 = 52 tỷ; tỷ lệ bao phủ 86,7%, thiếu 8 tỷ. Hồ sơ nên ghi người phê duyệt, lý do, ngày hết hạn, và biện pháp kiểm soát hoặc điều kiện xem lại; bài hỏi chỉ cần một mục.",
    ),
    sources: [read("liquidity"), read("governance")],
    check: choice(
      p(
        "Which amount can meet an obligation due today without a bridge facility?",
        "Không có hạn mức bù tạm, khoản nào dùng được để trả nghĩa vụ đến hạn hôm nay?",
      ),
      1,
      p(
        "Market value of an illiquid position",
        "Giá thị trường của vị thế khó bán",
      ),
      p(
        "Unencumbered cash available before the cutoff",
        "Tiền không bị hạn chế và có trước hạn",
      ),
      p(
        "Receipts scheduled only after today",
        "Khoản chắc chắn chỉ về sau hôm nay",
      ),
    ),
    applied: multi(
      p(
        "Which inputs belong in a dated liquidity ladder?",
        "Đầu vào nào cần có trong bảng thanh khoản theo thời hạn?",
      ),
      [0, 2],
      p(
        "Conservative net sale proceeds",
        "Tiền thuần từ bán ước tính thận trọng",
      ),
      p(
        "All book values as if instantly sellable",
        "Toàn bộ giá trị sổ sách như thể bán được ngay",
      ),
      p(
        "Settlement dates and payment deadlines",
        "Ngày tiền thực về và hạn phải chi",
      ),
      p(
        "A duplicated opening cash balance at every date",
        "Lặp lại số dư tiền đầu kỳ như nguồn mới mỗi ngày",
      ),
    ),
  },
] satisfies readonly Clinic[];
