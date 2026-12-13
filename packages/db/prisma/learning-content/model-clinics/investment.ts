import { p, panel, value } from "../lesson-figures/model";
import {
  investmentDownloadRoot,
  investmentMarketSource,
  observedCorrelation,
  vietnamMix,
} from "../financial-investment/vietnam-models";
import { section, type Clinic } from "./model";

const book = {
  label: p("Portfolio management textbook", "Giáo trình quản lý danh mục"),
  url: "https://doi.org/10.1007/978-3-032-36706-8",
};
const workbook = (lang: "en" | "vi", version: "starter" | "solution") =>
  investmentDownloadRoot +
  "/vietnam-portfolio-" +
  version +
  "-" +
  lang +
  ".xlsx";
const fixed = (x: number, vi: boolean) =>
  x.toFixed(2).replace(".", vi ? "," : ".");
const vols = [observedCorrelation, 0.9].map((rho) => vietnamMix(0.5, rho).sd);
const points = (rho: number) =>
  Array.from(
    { length: 11 },
    (_, i) => [i * 10, vietnamMix(i / 10, rho).sd] as const,
  );

export const investmentClinics = [
  {
    key: "correlation-stress",
    module: "financial-investment-diversification",
    lesson: "textbook-assumption-stress-v1",
    title: p(
      "Stress the correlation, not the historical prices",
      "Kiểm tra sức chịu đựng khi tương quan thay đổi",
    ),
    opening: p(
      "Separate estimates from scenarios: compute everyday volatility using the FPT/VCB price sample, then test a common-market shock without calling it a forecast.",
      "Phân biệt ước lượng với kịch bản: dùng mẫu giá FPT và VCB để đo độ biến động, rồi kiểm tra kịch bản hai cổ phiếu biến động đồng thời mà không gọi đó là dự báo.",
    ),
    theory: [
      section(
        p(
          "Why covariance belongs in the model",
          "Vì sao mô hình cần hiệp phương sai?",
        ),
        p(
          "Portfolio mean is a weighted average of component means. Portfolio variance instead includes the variance of each weighted exposure and a covariance term. For two assets it is w²σ₁² + (1 − w)²σ₂² + 2w(1 − w)σ₁σ₂ρ. Correlation ρ measures linear co-movement on the return scale; it does not say that one stock causes the other to move. For long-only weights and fixed individual volatilities, raising ρ raises portfolio volatility whenever both weights are positive.",
          "Lợi suất kỳ vọng của danh mục là bình quân có trọng số của từng tài sản. Phương sai danh mục còn có phần hiệp phương sai, phản ánh mức độ lợi suất biến động cùng nhau. Với hai tài sản: w²σ₁² + (1 − w)²σ₂² + 2w(1 − w)σ₁σ₂ρ. Tương quan ρ đo mức độ hai lợi suất biến động tuyến tính cùng nhau, không cho thấy giá cổ phiếu này làm giá cổ phiếu kia thay đổi. Nếu không bán khống, cả hai tỷ trọng đều dương và độ biến động riêng không đổi, ρ tăng sẽ làm danh mục biến động mạnh hơn.",
        ),
      ),
      section(
        p(
          "An estimate and a stress scenario answer different questions",
          "Ước lượng và kịch bản trả lời hai câu hỏi khác nhau",
        ),
        p(
          "The observed correlation summarizes this dated sample. A scenario sets correlation deliberately to ask how much risk would change under a specified assumption. Keep the return frequency, weight and measurement units fixed when comparing the two. In a full stress test, also consider higher individual volatilities, liquidity and trading costs; holding those fixed isolates one mechanism, not the whole risk.",
          "Tương quan quan sát tóm tắt quan hệ trong mẫu và giai đoạn cụ thể. Tương quan kịch bản do ta chủ động đặt ra để xem rủi ro thay đổi bao nhiêu nếu giả định đó xảy ra. Khi so sánh, giữ nguyên tần suất đo lợi suất, tỷ trọng và đơn vị. Một bài kiểm tra đầy đủ còn xét độ biến động riêng, thanh khoản và chi phí giao dịch; ở đây cố định những yếu tố đó để thấy riêng tác động của tương quan.",
        ),
      ),
    ],
    figure: {
      kind: "plots",
      title: p(
        "Daily volatility of two-stock mixes",
        "Độ biến động theo ngày của danh mục hai cổ phiếu",
      ),
      caption: p(
        "FPT and VCB daily sample, 4 February to 13 June 2025. The two lines differ only in the correlation input. Closing-price returns are not total returns; the scenario line is not a forecast.",
        "Mẫu giá đóng cửa FPT và VCB từ 4/2 đến 13/6/2025. Hai đường chỉ khác nhau về giả định tương quan. Lợi suất theo giá đóng cửa không phải tổng lợi suất; đường kịch bản không phải dự báo.",
      ),
      panels: [
        panel(
          [
            p("FPT weight (%)", "Tỷ trọng FPT (%)"),
            p("Daily volatility (%)", "Độ biến động ngày (%)"),
          ],
          {
            lines: [
              { points: points(observedCorrelation), tone: 0 },
              { points: points(0.9), tone: 1 },
            ],
          },
          {
            xDomain: [0, 100],
            xTicks: [0, 25, 50, 75, 100].map((n) => [n, value(String(n))]),
            legend: [
              p("Sample correlation", "Tương quan quan sát"),
              p("Scenario: 0.90", "Kịch bản: 0,90"),
            ],
          },
        ),
      ],
    },
    lab: "portfolio-correlation",
    worked: p(
      "At 50% FPT and 50% VCB, the observed correlation is about " +
        fixed(observedCorrelation, false) +
        " and estimated daily volatility is " +
        fixed(vols[0]!, false) +
        "%. Raising correlation to 0.90, with the same individual volatilities, increases daily volatility to " +
        fixed(vols[1]!, false) +
        "%. This isolates shared risk; it does not measure the probability of a market sell-off.",
      "Với danh mục 50% FPT và 50% VCB, tương quan quan sát xấp xỉ " +
        fixed(observedCorrelation, true) +
        ", độ biến động ngày ước tính " +
        fixed(vols[0]!, true) +
        "%. Nâng tương quan lên 0,90 mà giữ nguyên độ biến động từng cổ phiếu thì độ biến động danh mục lên " +
        fixed(vols[1]!, true) +
        "%. Ta đang tách riêng rủi ro biến động cùng chiều, không ước tính xác suất thị trường giảm mạnh.",
    ),
    task: p(
      "Move the FPT weight to 100%. Set correlation first to the sample estimate and then to 0.90. Explain why the two portfolio volatility readings match at that weight. To reproduce the comparison in Excel, [download the starter](" +
        workbook("en", "starter") +
        "), complete the daily returns on `Returns`, then compare the two volatility columns at 50% and 100% on `Frontier`. Use cell B9 to change the scenario correlation.",
      "Kéo tỷ trọng FPT lên 100%. Lần lượt đặt tương quan bằng số ước lượng từ mẫu và 0,90. Giải thích vì sao độ biến động danh mục lúc này không thay đổi. Để làm lại trên Excel, [tải tệp thực hành](" +
        workbook("vi", "starter") +
        "), tính lợi suất ngày ở trang `Returns`, rồi so hai cột độ biến động tại tỷ trọng 50% và 100% ở trang `Frontier`. Dùng ô B9 để đổi tương quan kịch bản.",
    ),
    solution: p(
      "At w = 1, the VCB weight and the covariance term are both zero. The two-stock equation reduces to FPT's own volatility. The same logic applies to VCB alone at w = 0. [Download the completed Excel workbook](" +
        workbook("en", "solution") +
        ") to compare the formulas and results.",
      "Khi w = 1, tỷ trọng VCB bằng 0 nên hạng tử hiệp phương sai cũng bằng 0. Phương sai danh mục chỉ còn phương sai của FPT. Lập luận tương tự với danh mục chỉ có VCB khi w = 0. [Tải tệp Excel đã giải](" +
        workbook("vi", "solution") +
        ") để đối chiếu công thức và kết quả.",
    ),
    sources: [
      book,
      {
        label: p(
          "CafeF historical quotes: source for the course price sample",
          "Dữ liệu giá lịch sử CafeF: nguồn của mẫu giá trong khóa học",
        ),
        url: investmentMarketSource,
      },
    ],
    check: {
      prompt: p(
        "Two positions are both long. Their individual daily volatilities and weights stay fixed. What does a rise in return correlation do to portfolio variance?",
        "Danh mục nắm giữ hai cổ phiếu, không bán khống. Giữ nguyên tỷ trọng và độ biến động ngày của từng mã. Nếu tương quan lợi suất tăng thì phương sai danh mục thay đổi ra sao?",
      ),
      options: [
        p("Increases", "Tăng"),
        p("Decreases", "Giảm"),
        p(
          "Cannot change if weights stay fixed",
          "Không đổi vì tỷ trọng không đổi",
        ),
      ],
      correct: 0,
    },
  },
  {
    key: "execution-bridge",
    module: "financial-investment-rebalancing",
    lesson: "textbook-execution-shortfall-v1",
    title: p(
      "Record the cost of fills and of shares left unfilled",
      "Tính chi phí của phần đã khớp và phần chưa khớp",
    ),
    opening: p(
      "Separate the decision price from the price of actual fills and the end-of-window price. Use a partial fill to distinguish explicit costs, slippage and opportunity cost.",
      "Phân biệt giá tại lúc quyết định, giá thực tế khớp và giá tại cuối thời hạn giao dịch. Dùng ví dụ khớp một phần để tách phí, chênh lệch giá và chi phí cơ hội.",
    ),
    theory: [
      section(
        p(
          "Build a paper portfolio before measuring cost",
          "Lập danh mục giả định trước khi đo chi phí",
        ),
        p(
          "Implementation shortfall compares a paper trade of the intended quantity at the decision price with what was achieved over the specified execution window. For a buy, higher execution prices are a cost; for a sell, lower execution prices are a cost. Explicit fees add to either side. Use one recorded decision timestamp and one documented end price so another analyst can reproduce the benchmark.",
          "Chi phí thực hiện lệnh đo chênh lệch giữa giao dịch giả định toàn bộ khối lượng ở giá tại lúc ra quyết định và kết quả thực hiện trong thời hạn đã chọn. Với lệnh mua, khớp giá cao hơn là bất lợi; với lệnh bán, khớp giá thấp hơn mới là bất lợi. Phí làm tăng chi phí ở cả hai chiều. Ghi rõ thời điểm ra quyết định và giá cuối thời hạn để người khác tái lập được phép tính.",
        ),
      ),
      section(
        p(
          "The missing shares still matter",
          "Phần chưa khớp vẫn ảnh hưởng kết quả",
        ),
        p(
          "For a buy, multiply each filled quantity by its execution premium to the decision price. Then multiply unfilled shares by the end price minus the decision price, and add fees. The unfilled term is a benchmark opportunity cost, not a fee or cash payment. If prices fall after a buy limit remains unfilled, this term can be negative. The metric does not by itself tell you whether waiting was a sound policy.",
          "Với lệnh mua, nhân từng lượng đã khớp với phần giá khớp chênh so với giá lúc quyết định. Tính tiếp lượng chưa khớp nhân với giá cuối thời hạn trừ giá lúc quyết định, rồi cộng phí. Phần chưa khớp là chi phí cơ hội so với mốc so sánh, không phải phí hay khoản tiền thực chi. Nếu giá giảm trong thời gian lệnh mua còn treo, phần này có thể âm. Chỉ tiêu không tự cho biết việc chờ khớp lệnh có hợp lý hay không.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Implementation shortfall for a partly filled buy",
        "Chi phí thực hiện lệnh mua chỉ khớp một phần",
      ),
      caption: p(
        "Hypothetical Vietnam equity order: 1,000 shares at a recorded decision price of VND 50,000. Execution ends at VND 50,500.",
        "Lệnh mua cổ phiếu giả định ở Việt Nam: dự định mua 1.000 cổ phiếu khi giá là 50.000 đồng. Hết thời hạn giao dịch, giá là 50.500 đồng.",
      ),
      corner: p("Component", "Thành phần"),
      columns: [p("Quantity", "Khối lượng"), p("Cost (VND)", "Chi phí (đồng)")],
      rows: [
        {
          label: p("First fill at 50,100", "Khớp lần đầu giá 50.100"),
          cells: [value("600"), value("+60 000")],
        },
        {
          label: p("Second fill at 50,200", "Khớp lần hai giá 50.200"),
          cells: [value("200"), value("+40 000")],
        },
        {
          label: p(
            "Unfilled at the end of the window",
            "Chưa khớp khi hết thời hạn",
          ),
          cells: [value("200"), value("+100 000")],
        },
        {
          label: p("Explicit fees", "Phí giao dịch"),
          cells: [value("—"), value("+20 000")],
        },
        {
          label: p("Total", "Tổng"),
          cells: [value("1 000"), value("+220 000")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The total is VND 220,000. Relative to the intended VND 50 million notional, that is 0.44%, or 44 basis points. Measuring only fees and fill-price slippage gives VND 120,000 and misses the cost of not buying the last 200 shares at the decision price.",
      "Tổng chi phí là 220.000 đồng. So với giá trị lệnh dự định 50 triệu đồng, tỷ lệ là 0,44%, tức 44 điểm cơ bản. Nếu chỉ tính phí và chênh lệch giá của phần đã khớp, ta được 120.000 đồng và bỏ qua phần bất lợi do không mua được 200 cổ phiếu cuối ở giá lúc ra quyết định.",
    ),
    task: p(
      "Keep both fills and fees unchanged, but let the price end at VND 49,600. Recompute the shortfall. Do not enter a fictitious cash fill for the last 200 shares.",
      "Giữ nguyên hai lần khớp và phí, nhưng đổi giá cuối thời hạn thành 49.600 đồng. Hãy tính lại chi phí thực hiện lệnh. Không giả định thêm giao dịch thực tế cho 200 cổ phiếu chưa khớp.",
    ),
    solution: p(
      "The unfilled term is 200 × (49,600 − 50,000) = −80,000 VND. Total is 60,000 + 40,000 + 20,000 − 80,000 = 40,000 VND, or 8 basis points of the intended trade value.",
      "Phần chưa khớp là 200 × (49.600 − 50.000) = −80.000 đồng. Tổng là 60.000 + 40.000 + 20.000 − 80.000 = 40.000 đồng, tức 8 điểm cơ bản so với giá trị lệnh dự định.",
    ),
    sources: [
      book,
      {
        label: p(
          "CFA Institute: Trade Strategy and Execution",
          "CFA Institute: Chiến lược và thực hiện giao dịch",
        ),
        url: "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/trade-strategy-execution",
      },
    ],
    check: {
      prompt: p(
        "A buy order leaves 300 shares unfilled. Decision price was 40,000 VND and the end price is 40,200 VND. What is the unfilled term?",
        "Lệnh mua còn 300 cổ phiếu chưa khớp. Giá lúc quyết định là 40.000 đồng, giá cuối thời hạn là 40.200 đồng. Phần chi phí cơ hội của lượng chưa khớp là bao nhiêu?",
      ),
      options: [
        p("Zero because no cash changed hands", "Bằng 0 vì không có giao dịch"),
        p("−60,000 VND", "−60.000 đồng"),
        p("+60,000 VND", "+60.000 đồng"),
      ],
      correct: 2,
    },
  },
  {
    key: "attribution-bridge",
    module: "financial-investment-performance-attribution",
    lesson: "textbook-brinson-fachler-v1",
    title: p(
      "Reconcile active return before assigning credit",
      "Đối chiếu lợi suất chênh lệch trước khi đánh giá quyết định đầu tư",
    ),
    opening: p(
      "Use a two-sector portfolio to separate allocation, selection and interaction. Reconcile the three effects to active return before interpreting the manager’s choices.",
      "Dùng danh mục hai ngành để tách tác động phân bổ, lựa chọn và tương tác. Đối chiếu tổng ba tác động với phần lợi suất chênh lệch rồi mới đánh giá quyết định của người quản lý.",
    ),
    theory: [
      section(
        p(
          "Match weights, returns, and benchmark",
          "Ghép đúng tỷ trọng, lợi suất và chuẩn so sánh",
        ),
        p(
          "For single-period Brinson–Fachler attribution, use comparable opening portfolio and benchmark weights and the same period return conventions per segment. Let wP and wB be the segment weights, rP and rB the segment returns, and RB the total benchmark return. Active return is portfolio return minus total benchmark return, not the relative wealth ratio.",
          "Khi dùng Brinson–Fachler cho một kỳ, lấy tỷ trọng đầu kỳ của danh mục và chuẩn so sánh, đồng thời dùng cùng cách đo lợi suất cho các nhóm. Gọi wP và wB là tỷ trọng của nhóm, rP và rB là lợi suất nhóm, RB là lợi suất toàn chuẩn so sánh. Phần lợi suất chênh lệch là lợi suất danh mục trừ lợi suất toàn chuẩn, không phải tỷ số giá trị tài sản cuối kỳ.",
        ),
      ),
      section(
        p("Three effects, one total", "Ba tác động phải cộng về một tổng"),
        p(
          "Allocation = (wP − wB)(rB − RB), selection = wB(rP − rB), and interaction = (wP − wB)(rP − rB). For allocation, overweighting a sector helps only if its benchmark return beats the whole benchmark. Selection describes security performance inside the sector at benchmark weight; interaction captures combining a different weight with a different return. A one-period decomposition accounts for return differences; it is not causal evidence of skill.",
          "Tác động phân bổ = (wP − wB)(rB − RB), lựa chọn = wB(rP − rB), tương tác = (wP − wB)(rP − rB). Tăng tỷ trọng một ngành đem lại tác động phân bổ dương khi lợi suất ngành trong chuẩn cao hơn lợi suất toàn chuẩn. Tác động lựa chọn đo kết quả chọn chứng khoán trong ngành ở tỷ trọng chuẩn; tương tác phản ánh trường hợp cả tỷ trọng và lợi suất nhóm đều khác chuẩn. Phân rã một kỳ giúp giải thích chênh lệch lợi suất, không chứng minh năng lực theo quan hệ nhân quả.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Attribution of a 1 percentage-point lead",
        "Phân rã mức vượt chuẩn 1 điểm phần trăm",
      ),
      caption: p(
        "Illustrative percentages for one period. Effects are additive percentage points, not percentages of portfolio value.",
        "Số liệu giả định cho một kỳ. Các tác động cộng lại theo đơn vị điểm phần trăm, không phải tỷ lệ trên giá trị danh mục.",
      ),
      corner: p("Sector", "Ngành"),
      columns: [
        p("Allocation", "Phân bổ"),
        p("Selection", "Lựa chọn"),
        p("Interaction", "Tương tác"),
      ],
      rows: [
        {
          label: p("Banks", "Ngân hàng"),
          cells: [value("+0.30"), value("+0.50"), value("+0.10")],
        },
        {
          label: p("Industrials", "Công nghiệp"),
          cells: [value("+0.30"), value("−0.25"), value("+0.05")],
        },
        {
          label: p("Total per effect", "Tổng từng tác động"),
          cells: [value("+0.60"), value("+0.25"), value("+0.15")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The benchmark weights banks and industrials at 50/50, with returns 8% and 2%, so RB = 5%. The portfolio weights are 60/40 with returns 9% and 1.5%. Portfolio return is 6%, so active return is +1 point. For banks, allocation is (0.60 − 0.50)(8% − 5%) = +0.30 points. Reconcile all table entries: +0.60 + 0.25 + 0.15 = +1 point.",
      "Chuẩn so sánh phân bổ 50/50 vào ngân hàng và công nghiệp, lợi suất lần lượt 8% và 2%, nên RB = 5%. Danh mục phân bổ 60/40, lợi suất lần lượt 9% và 1,5%. Danh mục đạt 6%, vượt chuẩn 1 điểm phần trăm. Riêng ngân hàng, tác động phân bổ bằng (0,60 − 0,50)(8% − 5%) = +0,30 điểm. Cộng các tác động trong bảng: +0,60 + 0,25 + 0,15 = +1 điểm.",
    ),
    task: p(
      "Hold segment returns fixed and move both portfolio weights to benchmark weights. Which two effects disappear and how far does the portfolio still beat the benchmark?",
      "Giữ nguyên lợi suất mỗi ngành, đưa hai tỷ trọng danh mục về tỷ trọng chuẩn. Hai tác động nào biến mất và danh mục còn vượt chuẩn bao nhiêu?",
    ),
    solution: p(
      "Allocation and interaction are zero for both sectors because weight differences are zero. Portfolio return becomes 0.5 × 9% + 0.5 × 1.5% = 5.25%. Active return of +0.25 points is selection only.",
      "Phân bổ và tương tác bằng 0 ở cả hai ngành vì tỷ trọng không còn chênh lệch. Lợi suất danh mục là 0,5 × 9% + 0,5 × 1,5% = 5,25%. Danh mục vượt chuẩn 0,25 điểm phần trăm hoàn toàn nhờ tác động lựa chọn.",
    ),
    sources: [
      book,
      {
        label: p(
          "CFA Institute Research Foundation: Performance Attribution",
          "CFA Institute Research Foundation: Phân rã kết quả danh mục",
        ),
        url: "https://www.cfainstitute.org/sites/default/files/-/media/documents/book/rf-lit-review/2019/rflr-performance-attribution.pdf#page=18",
      },
    ],
    check: {
      prompt: p(
        "A manager overweights a segment by 5 percentage points. The segment’s benchmark return is 3% and the total benchmark return is 7%. What is the segment's allocation effect?",
        "Danh mục đầu tư vào một ngành cao hơn tỷ trọng chuẩn 5 điểm phần trăm. Lợi suất ngành trong chuẩn là 3%, còn lợi suất toàn chuẩn là 7%. Tác động phân bổ của ngành là bao nhiêu?",
      ),
      options: [
        p("+0.20 percentage points", "+0,20 điểm phần trăm"),
        p("−0.20 percentage points", "−0,20 điểm phần trăm"),
        p("−4.00 percentage points", "−4,00 điểm phần trăm"),
      ],
      correct: 1,
    },
  },
] satisfies readonly Clinic[];
