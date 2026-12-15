import { node, p, panel, value, type ReadingFigure } from "./model";
import { readingSampleFigures } from "./reading-sample-figures";
import { scienceAuditFigures } from "../data-science-audit-figures";
import { ethicsFigures } from "../professional-ethics/figures";
import { structuredReadingFigures } from "./structured-reading-figures";
import { chartCosts } from "../uel/r-foundations-explorations";
import { dataVisualizationFigures } from "../data-visualization/encodings-figures";
import { comparisonFigures } from "../data-visualization/comparisons-figures";
import { distributionFigures } from "../data-visualization/distributions-figures";
import { relationshipFigures } from "../data-visualization/relationships-figures";
import { timeSeriesFigures } from "../data-visualization/time-series-figures";
import { readabilityFigures } from "../data-visualization/readability-figures";
import { handoffFigures } from "../data-visualization/handoff-depth";
import { randomizationFigures } from "../econometrics-2/randomization-figures";
import { graphFigures } from "../econometrics-2/graphs-figures";
import { overlapFigures } from "../econometrics-2/overlap-figures";
import { discontinuityFigures } from "../econometrics-2/discontinuity-figures";
import { instrumentsFigures } from "../econometrics-2/instruments-figures";
import { panelFigures } from "../econometrics-2/panel-figures";
import { didFigures } from "../econometrics-2/did-figures";
import { staggeredFigures } from "../econometrics-2/staggered-figures";
import { syntheticFigures } from "../econometrics-2/synthetic-figures";
import { econometricsTimeSeriesFigures } from "../econometrics-2/time-series-figures";
import { microFoundationsFigures } from "../microeconomics/foundations-figures";
import { marketConsumerFigures } from "../microeconomics/market-consumer-figures";
import { productionCostFigures } from "../microeconomics/production-cost-figures";
import { competitionMonopolyFigures } from "../microeconomics/competition-monopoly-figures";
import { imperfectFactorsReviewFigures } from "../microeconomics/imperfect-factors-review-figures";
import { microOpeningFigures } from "../microeconomics/section-opening-figures";
import { sectionOpeningFigures } from "../section-openings/figures";
import { macroInheritedFigures, macroTextbookFigures } from "../macroeconomics/textbook-depth";
import { macroCaseFigures } from "../macroeconomics/case-depth";
import { theoryDepthFigures } from "../theory-depth/figures";
import { businessSystemsFigures } from "../theory-depth/business-systems-figures";
import { securitiesFigures } from "../theory-depth/securities-figures";
import { securitiesVietnamFigures } from "../securities-analysis/vietnam-figures";
import { securitiesValuationFigures } from "../securities-analysis/valuation-figures";
import { investmentFigures } from "../theory-depth/investment-figures";
import { remasteredInvestmentFigures } from "../financial-investment/remaster-figures";
import { derivativesFigures } from "../theory-depth/derivatives-figures";
import { vietnamMarketFigures } from "../vietnam-securities-markets/figures";
import { derivativesVietnamFigures } from "../derivatives-analysis/vietnam-figures";
import { miningFigures } from "../theory-depth/mining-figures";
import { dataFoundationsFigures } from "../theory-depth/data-foundations-figures";
import { researchMethodsFigures } from "../theory-depth/research-methods-figures";
import { crowdfundingFigures } from "../theory-depth/crowdfunding-figures";
import { businessAnalysisFigures } from "../theory-depth/business-analysis-figures";
import { fintechFigures } from "../theory-depth/fintech-figures";
import { introCodeStructures } from "../python-finance-lessons/code-structure";
import { financeLabFigures } from "../uel/finance-python-lab-structure";
import { appliedRCodeFigures } from "../uel/r-applied/companions";
import { scienceCodingFigures } from "../data-science-coding-companions";
import { mlCodeStructures } from "../uel/ml-code-structure";
import { mlEvaluationFigures } from "../uel/ml-evaluation-figures";
import { chartAuditFigureEntry } from "../data-visualization/chart-audit-reference";
import { dispatchProjectFigures } from "../large-scale-data-analytics/capstone-companion";
import { econometricsCapstoneFigures } from "../econometrics/capstone-companions";
import { sqlProjectFigures } from "../sql/project-companion";
import { sqlLocalFigures } from "../sql/local-companions";
import { statisticsAuditFigures } from "../statistics/audit-figures";
import { fintechAuditFigures } from "../fintech-entrepreneurship/audit-figures";
import { directoryCapstoneFigures } from "../web-design-and-security/capstone-kit";
import { modelClinicFigures } from "../model-clinics";
import { vizFigures } from "../mining-depth/visualization";
import { methodFigures } from "../mining-depth/methods";
import { revisionFigures } from "../mining-depth/revision/figures";
import { continuityFigures } from "../mining-depth/continuity/figures";
import { taxExamFigures } from "../taxation-in-vietnam/exam-figures";
import { taxDepthFigures } from "../taxation-in-vietnam/depth-figures";
import { customsLabFigures } from "../taxation-in-vietnam/customs-lab-figures";
import { exciseLabFigures } from "../taxation-in-vietnam/excise-lab-figures";
import { vatLabFigures } from "../taxation-in-vietnam/vat-lab-figures";
import { citLabFigures } from "../taxation-in-vietnam/cit-lab-figures";
import { pitLabFigures } from "../taxation-in-vietnam/pit-lab-figures";

const periods = [1, 2, 3, 4, 5, 6, 7, 8];
const trend = [100, 104, 108, 112, 116, 120, 124, 128];
const seasonal = [-6, 6, -6, 6, -6, 6, -6, 6];
const remainder = [-1, 2, 0, -2, 1, -1, 1, 0];
const observed = trend.map((t, i) => t + seasonal[i]! + remainder[i]!);
const numericPoints = (
  values: readonly number[],
  xs: readonly number[] = periods,
) => values.map((y, i) => [xs[i]!, y] as const);
const ordered = (values: readonly number[], tone = 0) => ({
  points: numericPoints(values),
  tone,
});

import { commerceFigures } from "../ecommerce/figures";

export const readingFigureCatalog = {
  ...commerceFigures,
  ...statisticsAuditFigures,
  ...fintechAuditFigures,
  ...handoffFigures,
  ...taxExamFigures,
  ...taxDepthFigures,
  ...customsLabFigures,
  ...exciseLabFigures,
  ...vatLabFigures,
  ...citLabFigures,
  ...pitLabFigures,
  ...modelClinicFigures,
  ...vizFigures,
  ...methodFigures,
  ...revisionFigures,
  ...continuityFigures,
  ...introCodeStructures,
  ...financeLabFigures,
  ...appliedRCodeFigures,
  ...scienceCodingFigures,
  ...mlCodeStructures,
  ...mlEvaluationFigures,
  ...chartAuditFigureEntry,
  ...dispatchProjectFigures,
  ...econometricsCapstoneFigures,
  ...sqlProjectFigures,
  ...sqlLocalFigures,
  ...directoryCapstoneFigures,
  ...microFoundationsFigures,
  ...marketConsumerFigures,
  ...productionCostFigures,
  ...competitionMonopolyFigures,
  ...imperfectFactorsReviewFigures,
  ...microOpeningFigures,
  ...sectionOpeningFigures,
  ...macroTextbookFigures,
  ...macroInheritedFigures,
  ...macroCaseFigures,
  ...theoryDepthFigures,
  ...businessSystemsFigures,
  ...securitiesFigures,
  ...securitiesVietnamFigures,
  ...securitiesValuationFigures,
  ...investmentFigures,
  ...remasteredInvestmentFigures,
  ...derivativesFigures,
  ...derivativesVietnamFigures,
  ...vietnamMarketFigures,
  ...miningFigures,
  ...dataFoundationsFigures,
  ...researchMethodsFigures,
  ...crowdfundingFigures,
  ...businessAnalysisFigures,
  ...fintechFigures,
  ...dataVisualizationFigures,
  ...comparisonFigures,
  ...distributionFigures,
  ...relationshipFigures,
  ...timeSeriesFigures,
  ...readabilityFigures,
  ...randomizationFigures,
  ...graphFigures,
  ...overlapFigures,
  ...discontinuityFigures,
  ...instrumentsFigures,
  ...panelFigures,
  ...didFigures,
  ...staggeredFigures,
  ...syntheticFigures,
  ...econometricsTimeSeriesFigures,
  ...readingSampleFigures,
  ...structuredReadingFigures,
  ...scienceAuditFigures,
  ...ethicsFigures,
  "crowd-risk-calibration": {
    kind: "plots",
    title: p("Predicted and observed late-payment rates", "Tỷ lệ trả trễ: dự báo và quan sát"),
    caption: p(
      "The diagonal is equal predicted and observed frequency. The 10% band is above it; the 30% and 60% bands are below it. The points are separate groups of 40, 30 and 10 loans, not a fitted curve or a time series.",
      "Đường chéo là nơi xác suất dự báo bằng tỷ lệ quan sát. Nhóm 10% ở trên đường; nhóm 30% và 60% ở dưới. Ba điểm là ba nhóm riêng gồm 40, 30 và 10 khoản, không phải đường mô hình hay dãy thời gian.",
    ),
    target: {
      id: "crowdfunding-and-crowd-markets-outcomes-and-network-evidence-check-risk-probabilities-before-using-them-in-a-budget",
    },
    panels: [
      panel(
        [
          p("Predicted late (%)", "Dự báo trễ (%)"),
          p("Observed late (%)", "Quan sát trễ (%)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 0],
                [70, 70],
              ],
              tone: 0,
            },
          ],
          points: [
            { at: [10, 15], tone: 1 },
            { at: [30, 20], tone: 1 },
            { at: [60, 50], tone: 1 },
          ],
        },
        {
          xDomain: [0, 70],
          yDomain: [0, 70],
          equalUnits: true,
          xTicks: [0, 10, 30, 60].map((i) => [i, value(String(i))]),
          yTicks: [0, 15, 20, 50, 70].map((i) => [i, value(String(i))]),
          legend: [
            p("Equal rates", "Hai tỷ lệ bằng nhau"),
            p("Observed band", "Nhóm quan sát"),
          ],
        },
      ),
    ],
  },
  "crowd-underwriting-cash-timing": {
    kind: "plots",
    title: p(
      "Same final cash, different interim shortfall",
      "Cùng số dư cuối kỳ, khác khoản thiếu giữa kỳ",
    ),
    caption: p(
      "Both revised schedules finish at 4 million VND with the same opening reserve. When the receipt moves to month 3, the stressed balance falls 2 million below zero in month 2. A negative point is a funding gap, not a payment already made.",
      "Hai kịch bản theo lịch sửa đều kết thúc với 4 triệu đồng, cùng mức dự phòng đầu kỳ. Nếu khoản thu dời sang tháng 3, số dư tháng 2 xuống âm 2 triệu. Điểm âm chỉ mức thiếu tiền, không có nghĩa khoản nợ đã được trả.",
    ),
    target: {
      id: "crowdfunding-and-crowd-markets-lending-and-investment-stress-test-an-underwriting-payment-calendar",
    },
    panels: [
      panel(
        [
          p("Month", "Tháng"),
          p("Closing cash (million VND)", "Số dư cuối tháng (triệu đồng)"),
        ],
        {
          lines: [
            {
              points: [
                [1, 4],
                [2, 2],
                [3, 0],
                [4, 4],
              ],
              tone: 0,
            },
            {
              points: [
                [1, 4],
                [2, -2],
                [3, 0],
                [4, 4],
              ],
              tone: 1,
            },
          ],
        },
        {
          xDomain: [1, 4],
          yDomain: [-3, 5],
          xTicks: [1, 2, 3, 4].map((i) => [i, value(String(i))]),
          yTicks: [-2, 0, 2, 4].map((i) => [i, value(String(i))]),
          legend: [
            p("Revised, no delay", "Lịch sửa, thu đúng hạn"),
            p("Revised, receipt delayed", "Lịch sửa, thu chậm"),
          ],
        },
        undefined,
        "time-series",
      ),
    ],
  },
  "r-explore-expense-bars": {
    kind: "plots",
    title: p("Expenses by category", "Chi phí theo nhóm"),
    caption: p(
      "Food is the tallest bar at 42 thousand VND. Each bar starts at zero so the heights can be compared directly.",
      "Ăn uống là nhóm chi nhiều nhất, ở mức 42 nghìn đồng. Các cột đều bắt đầu từ 0 để có thể so sánh chiều cao trực tiếp.",
    ),
    target: { id: "financial-software-r-r-basics-explore-chart-types" },
    panels: [
      panel(
        [p("Category", "Nhóm chi"), p("Thousand VND", "Nghìn đồng")],
        { rects: chartCosts.map(({ amount }, i) => [i - 0.3, i + 0.3, 0, amount, 0]) },
        {
          xDomain: [-0.5, 2.5],
          yDomain: [0, 50],
          xTicks: chartCosts.map(({ label }, i) => [i, label]),
        },
      ),
    ],
  },
  "python-fee-boundaries": {
    kind: "plots",
    title: p(
      "The fee changes only at the two thresholds",
      "Phí chỉ thay đổi tại hai ngưỡng",
    ),
    caption: p(
      "The three flat segments show the fee below 1,000, from 1,000 up to but not including 2,000, and at 2,000 or more. The filled dots show where the exact thresholds belong: 1,000 costs 2 and 2,000 costs 0.",
      "Ba đoạn ngang biểu thị phí khi số dư dưới 1.000, từ 1.000 đến dưới 2.000, và từ 2.000 trở lên. Chấm đặc cho biết trường hợp đúng tại ngưỡng thuộc đoạn nào: 1.000 chịu phí 2 và 2.000 chịu phí 0.",
    ),
    target: { id: "python-finance-control-tiered-rules" },
    before: p("## Trace the boundaries", "## Theo dõi ranh giới"),
    panels: [
      panel(
        [
          p("Balance (units)", "Số dư (đơn vị)"),
          p("Fee (units)", "Phí (đơn vị)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 5],
                [1000, 5],
              ],
              tone: 0,
            },
            {
              points: [
                [1000, 2],
                [2000, 2],
              ],
              tone: 0,
            },
            {
              points: [
                [2000, 0],
                [3000, 0],
              ],
              tone: 0,
            },
          ],
          points: [
            { at: [1000, 5], tone: 2 },
            { at: [2000, 2], tone: 2 },
            { at: [1000, 2], tone: 0 },
            { at: [2000, 0], tone: 0 },
          ],
        },
        {
          xDomain: [0, 3000],
          yDomain: [-0.35, 6],
          xTicks: [
            [0, value("0")],
            [1000, p("1,000", "1.000")],
            [2000, p("2,000", "2.000")],
            [3000, p("3,000", "3.000")],
          ],
          yTicks: [
            [0, value("0")],
            [2, value("2")],
            [5, value("5")],
          ],
        },
      ),
    ],
  },
  "python-csv-fields": {
    kind: "flow",
    title: p("One CSV record, three fields", "Một bản ghi CSV, ba trường"),
    caption: p(
      "Commas outside quotation marks separate fields. The comma inside the quoted memo stays in the memo; the amount still belongs to the third field.",
      "Dấu phẩy ngoài dấu nháy phân cách các trường. Dấu phẩy trong phần ghi chú được trích dẫn vẫn thuộc ghi chú; số tiền vẫn nằm ở trường thứ ba.",
    ),
    target: { id: "python-finance-files-csv-schema" },
    before: p("**Try it:**", "**Thử:**"),
    steps: [
      node(value("id"), value("TX-01")),
      node(value("memo"), value('"Lunch, client"')),
      node(value("amount_cents"), p("1,200 cents", "1.200 xu")),
    ],
  },
  "micro-supply-shift": {
    kind: "plots",
    title: p(
      "Higher input costs shift supply left",
      "Chi phí đầu vào cao hơn làm cung dịch trái",
    ),
    caption: p(
      "At price 6, read horizontally across the two schedules: quantity falls from 16 to 8. Following one schedule from price 6 to 8 instead is a movement along that schedule.",
      "Tại giá 6, đọc theo phương ngang qua hai đường: lượng cung giảm từ 16 xuống 8. Đi theo cùng một đường từ giá 6 lên giá 8 là di chuyển dọc đường.",
    ),
    target: { id: "microeconomics-markets-supply-shifts" },
    before: p("## Try a variation", "## Tự áp dụng"),
    panels: [
      panel(
        [
          p("Quantity supplied (units)", "Lượng cung (đơn vị)"),
          p("Price per unit", "Giá mỗi đơn vị"),
        ],
        {
          lines: [
            {
              points: [
                [0, 2],
                [32, 10],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 4],
                [24, 10],
              ],
              tone: 1,
              dashed: true,
            },
            {
              points: [
                [0, 6],
                [16, 6],
              ],
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [16, 6], tone: 0 },
            { at: [8, 6], tone: 1 },
            { at: [24, 8], tone: 0 },
            { at: [16, 8], tone: 1 },
          ],
        },
        {
          xDomain: [0, 32],
          yDomain: [0, 10],
          xTicks: [0, 8, 16, 24, 32].map((x) => [x, value(String(x))] as const),
          yTicks: [0, 2, 4, 6, 8, 10].map(
            (y) => [y, value(String(y))] as const,
          ),
          legend: [
            p("Original supply", "Cung ban đầu"),
            p("After input costs rise", "Sau khi chi phí đầu vào tăng"),
          ],
        },
      ),
    ],
  },
  "micro-elastic-revenue": {
    kind: "plots",
    title: p(
      "The lost sales area is larger than the gain",
      "Phần doanh thu mất lớn hơn phần thu thêm",
    ),
    caption: p(
      "Read the rectangles as price × quantity, not as a demand curve. At 40 units, the price rise from 6 to 8 adds 80. Losing 20 sales at the old price of 6 removes 120. Revenue changes by 80 − 120 = −40.",
      "Đọc mỗi hình chữ nhật là giá × lượng, không phải đường cầu. Với 40 đơn vị, giá tăng từ 6 lên 8 làm thu thêm 80. Mất 20 đơn vị ở giá cũ 6 làm giảm 120. Doanh thu đổi 80 − 120 = −40.",
    ),
    target: { id: "microeconomics-markets-price-elasticity" },
    before: p("## Try a variation", "## Tự áp dụng"),
    panels: [
      panel(
        [
          p("Quantity (units)", "Lượng (đơn vị)"),
          p("Price per unit", "Giá mỗi đơn vị"),
        ],
        {
          rects: [
            [0, 40, 0, 6, 0],
            [40, 60, 0, 6, 1],
            [0, 40, 6, 8, 2],
          ],
        },
        {
          xDomain: [0, 60],
          yDomain: [0, 10],
          xTicks: [0, 40, 60].map((x) => [x, value(String(x))] as const),
          yTicks: [0, 6, 8, 10].map((y) => [y, value(String(y))] as const),
          legend: [
            p("Revenue retained", "Doanh thu giữ lại"),
            p("Lost from lower quantity", "Mất do lượng giảm"),
            p("Gained from higher price", "Thu thêm do giá tăng"),
          ],
        },
      ),
    ],
  },
  "macro-labor-denominators": {
    kind: "matrix",
    title: p(
      "Employment is unchanged when jobseekers leave",
      "Việc làm không đổi khi người tìm việc rời lực lượng lao động",
    ),
    caption: p(
      "Five people move from unemployed to outside the labor force. Unemployment falls from 10/100 = 10% to 5/95 ≈ 5.26%; nobody gained a job. The working-age population stays at 125.",
      "Năm người chuyển từ thất nghiệp sang ngoài lực lượng lao động. Tỷ lệ thất nghiệp giảm từ 10/100 = 10% xuống 5/95 ≈ 5,26%; không ai có thêm việc làm. Dân số trong độ tuổi lao động vẫn là 125.",
    ),
    target: { id: "macroeconomics-1-measurement-jobs" },
    corner: p("Status", "Trạng thái"),
    columns: [p("Before", "Trước"), p("After", "Sau")],
    rows: [
      {
        label: p("Employed", "Có việc làm"),
        cells: [value("90"), value("90")],
      },
      {
        label: p("Unemployed", "Thất nghiệp"),
        cells: [value("10"), value("5")],
      },
      {
        label: p("Outside labor force", "Ngoài lực lượng lao động"),
        cells: [value("25"), value("30")],
      },
      {
        label: p("Labor force", "Lực lượng lao động"),
        cells: [value("100"), value("95")],
        tone: "result",
      },
    ],
  },
  "macro-money-transmission": {
    kind: "flow",
    title: p(
      "From real money supply to planned investment",
      "Từ cung tiền thực đến đầu tư dự kiến",
    ),
    caption: p(
      "This is the fixed-income, fixed-price calculation in the reading, not a general policy forecast. The two steps use different equations; a later change in output can feed back into money demand.",
      "Đây là phép tính trong bài khi giữ thu nhập và giá cố định, không phải dự báo chính sách tổng quát. Hai bước dùng hai phương trình khác nhau; sản lượng đổi sau đó có thể tác động ngược đến cầu tiền.",
    ),
    target: { id: "macroeconomics-1-money-transmission" },
    before: p("Further reading:", "Đọc thêm:"),
    steps: [
      node(p("Real money supply", "Cung tiền thực"), value("100 → 120")),
      node(p("Interest rate", "Lãi suất"), value("6% → 4%")),
      node(p("Planned investment", "Đầu tư dự kiến"), value("70 → 80")),
    ],
  },
  "research-mechanisms": {
    kind: "branches",
    title: p(
      "Two mechanisms can predict the same outcome",
      "Hai cơ chế có thể dự đoán cùng một kết quả",
    ),
    caption: p(
      "Both branches predict more saving. Measure intermediate outcomes to distinguish the stories. Even if both intermediate measures change, the diagram does not prove either causal pathway.",
      "Cả hai nhánh đều dự đoán tiết kiệm tăng. Đo kết quả trung gian để phân biệt hai cách giải thích. Ngay cả khi cả hai phép đo đổi, sơ đồ không chứng minh nhánh nào có tác động nhân quả.",
    ),
    target: { id: "research-methods-finance-banking-design-mechanism" },
    source: node(
      p("Budgeting prompt", "Lời nhắc lập ngân sách"),
      p(
        "Two proposed pathways to higher savings",
        "Hai cơ chế giả thuyết dẫn đến tiết kiệm cao hơn",
      ),
    ),
    branches: [
      node(
        p("Attention", "Sự chú ý"),
        p(
          "More attention → opens the budget page → may save more.",
          "Chú ý hơn → mở trang ngân sách → có thể tiết kiệm hơn.",
        ),
      ),
      node(
        p("Confidence", "Sự tự tin"),
        p(
          "More confidence → reports higher confidence → may save more.",
          "Tự tin hơn → báo cáo tự tin hơn → có thể tiết kiệm hơn.",
        ),
      ),
    ],
  },
  "research-screening-flow": {
    kind: "flow",
    title: p(
      "Reconcile the record counts at every step",
      "Đối chiếu số bản ghi ở mỗi bước",
    ),
    caption: p(
      "Of 60 unique records, 46 do not pass the abstract screen. Five of the 14 full texts fail the eligibility rules. Log the reasons for those five exclusions so someone can audit the final nine.",
      "Trong 60 bản ghi duy nhất, 46 không qua sàng lọc tóm tắt. Năm trong 14 bài toàn văn không đáp ứng tiêu chí. Ghi lý do loại năm bài đó để người khác có thể kiểm tra chín bài cuối.",
    ),
    target: { id: "research-methods-finance-banking-search-screening" },
    before: p("Further reading:", "Đọc thêm:"),
    steps: [
      node(p("Search exports", "Tệp xuất từ tìm kiếm"), value("40 + 30 = 70")),
      node(p("Remove duplicates", "Loại bản ghi trùng"), value("70 − 10 = 60")),
      node(
        p("Pass abstract screening", "Qua sàng lọc tóm tắt"),
        value("60 − 46 = 14"),
      ),
      node(
        p("Include after full text", "Giữ lại sau đọc toàn văn"),
        value("14 − 5 = 9"),
      ),
    ],
  },
  "science-array-axis": {
    kind: "matrix",
    title: p(
      "Axis 0 removes the store dimension",
      "Trục 0 loại chiều cửa hàng",
    ),
    caption: p(
      "Sum down each column: 14 + 18 + 21 = 53 for Monday, and 10 + 9 + 13 = 32 for Tuesday. You get one total per day, not one total per store.",
      "Cộng dọc từng cột: thứ Hai 14 + 18 + 21 = 53, thứ Ba 10 + 9 + 13 = 32. Kết quả là một tổng mỗi ngày, không phải một tổng mỗi cửa hàng.",
    ),
    target: { suffix: "-study-studios-v1-ds-axis-reading" },
    before: p("## Notebook example", "## Ví dụ trong notebook"),
    corner: p("Store (rows)", "Cửa hàng (hàng)"),
    columns: [p("Monday", "Thứ Hai"), p("Tuesday", "Thứ Ba")],
    highlightColumn: 0,
    rows: [
      { label: value("A"), cells: [value("14"), value("10")] },
      { label: value("B"), cells: [value("18"), value("9")] },
      { label: value("C"), cells: [value("21"), value("13")] },
      {
        label: value("sum(axis=0)"),
        cells: [value("53"), value("32")],
        tone: "result",
      },
    ],
  },
  "science-missing-zero": {
    kind: "branches",
    title: p(
      "Zero is an observation; the missing marker is not",
      "Số không là một quan sát; mã thiếu thì không",
    ),
    caption: p(
      "The sum is 12 and the observed count is 2, so the mean is 6. Filling missing with zero would change the count to 3; throwing out the genuine zero would change it to 1.",
      "Tổng là 12 và có 2 quan sát, nên trung bình bằng 6. Thay giá trị thiếu bằng không làm số quan sát thành 3; loại số không đã quan sát làm số quan sát còn 1.",
    ),
    target: { suffix: "-study-studios-v1-ds-nan-mean-reading" },
    before: p("## Notebook example", "## Ví dụ trong notebook"),
    source: node(p("Raw readings", "Số đo thô"), value("0, 12, −99")),
    branches: [
      node(
        p("Keep: 0 and 12", "Giữ: 0 và 12"),
        p(
          "Both are observed and count toward the mean.",
          "Cả hai là số đo đã quan sát và được tính vào trung bình.",
        ),
      ),
      node(
        p("Exclude: −99", "Loại: −99"),
        p(
          "This is the agreed missing-data marker, not a measurement.",
          "Đây là mã đã quy ước cho dữ liệu thiếu, không phải số đo.",
        ),
      ),
    ],
  },
  "mining-generalization": {
    kind: "plots",
    title: p(
      "A lower training error can hide worse validation",
      "Sai số huấn luyện giảm có thể che giấu xác thực kém hơn",
    ),
    caption: p(
      "In this simulated example, training error falls from 8 to 1 as complexity increases, while validation error reaches 5 at level 3 and then rises to 7. Compare both on the same scale; the final gap is evidence to investigate, not proof of the cause.",
      "Trong ví dụ giả lập này, sai số huấn luyện giảm từ 8 xuống 1 khi độ phức tạp tăng, còn sai số xác thực giảm đến 5 ở mức 3 rồi tăng lên 7. So trên cùng thang đo; khoảng cách cuối là dấu hiệu cần kiểm tra, không chứng minh nguyên nhân.",
    ),
    target: { id: "data-mining-generalization-errors-concept" },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    panels: [
      panel(
        [
          p("Illustrative model complexity", "Mức phức tạp mô hình minh họa"),
          p(
            "Mean absolute error (units)",
            "Sai số tuyệt đối trung bình (đơn vị)",
          ),
        ],
        {
          lines: [
            { points: numericPoints([8, 5, 2, 1], [1, 2, 3, 4]), tone: 0 },
            {
              points: numericPoints([9, 6, 5, 7], [1, 2, 3, 4]),
              tone: 1,
              dashed: true,
            },
          ],
          points: [
            ...numericPoints([8, 5, 2, 1], [1, 2, 3, 4]).map((at) => ({
              at,
              tone: 0,
            })),
            ...numericPoints([9, 6, 5, 7], [1, 2, 3, 4]).map((at) => ({
              at,
              tone: 1,
            })),
          ],
        },
        {
          xDomain: [0.8, 4.2],
          xTicks: [1, 2, 3, 4].map((x) => [x, value(String(x))] as const),
          yDomain: [0, 10],
          legend: [p("Training", "Huấn luyện"), p("Validation", "Xác thực")],
        },
      ),
    ],
  },
  "mining-residual-spread": {
    kind: "plots",
    title: p(
      "Average residual near zero does not mean small errors",
      "Phần dư trung bình gần không không có nghĩa sai số nhỏ",
    ),
    caption: p(
      "Synthetic residuals come in positive and negative pairs, so their mean is zero. Their magnitudes increase from 1 at fitted value 10 to 6 at fitted value 50. Check spread across the fitted range, not just the mean.",
      "Phần dư giả lập có từng cặp dương và âm nên trung bình bằng không. Độ lớn tăng từ 1 tại giá trị dự báo 10 đến 6 tại giá trị dự báo 50. Kiểm tra độ phân tán trên dải dự báo, không chỉ giá trị trung bình.",
    ),
    target: { id: "data-mining-evaluation-regression-concept" },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    panels: [
      panel(
        [
          p("Fitted value (units)", "Giá trị dự báo (đơn vị)"),
          p("Observed − fitted (units)", "Quan sát − dự báo (đơn vị)"),
        ],
        {
          points: [1, 2, 3, 4, 6].flatMap((residual, i) => [
            { at: [10 * (i + 1), residual], tone: 0 },
            { at: [10 * (i + 1), -residual], tone: 0 },
          ]),
        },
        { xDomain: [5, 55], yDomain: [-7, 7] },
        undefined,
        "coordinate-diagram",
      ),
    ],
  },
  "finance-r-missing-period": {
    kind: "plots",
    title: p(
      "A missing trading observation is a gap",
      "Quan sát phiên giao dịch bị thiếu tạo ra khoảng trống",
    ),
    caption: p(
      "These simulated prices use planned trading sessions, not calendar days. Session 3 is missing. Joining sessions 2 and 4 would conceal a two-session gap; the row difference 106 − 102 is not a known one-session change.",
      "Giá giả lập theo các phiên giao dịch dự kiến, không theo ngày lịch. Phiên 3 bị thiếu. Nối phiên 2 với 4 sẽ che mất khoảng cách hai phiên; chênh lệch giữa hai hàng 106 − 102 không phải mức đổi đã biết của một phiên.",
    ),
    target: { id: "financial-software-r-r-series-time-index-concept" },
    panels: [
      panel(
        [
          p("Planned trading session", "Phiên giao dịch dự kiến"),
          p("Price (units)", "Giá (đơn vị)"),
        ],
        {
          lines: [
            {
              points: [
                [1, 100],
                [2, 102],
              ],
              tone: 0,
            },
            {
              points: [
                [4, 106],
                [5, 105],
              ],
              tone: 0,
            },
          ],
          points: [
            [1, 100],
            [2, 102],
            [4, 106],
            [5, 105],
          ].map(([x, y]) => ({ at: [x!, y!], tone: 0 })),
        },
        {
          xDomain: [0.8, 5.2],
          yDomain: [99, 107],
          xTicks: [1, 2, 3, 4, 5].map((x) => [x, value(String(x))] as const),
        },
        undefined,
        "time-series",
      ),
    ],
  },
  "finance-r-histogram": {
    kind: "plots",
    title: p(
      "Use the same bins to compare return tails",
      "Dùng cùng lớp để so sánh phần đuôi tỷ suất sinh lợi",
    ),
    caption: p(
      "Two synthetic samples have 10 returns each. The bins are all 2 percentage points wide and share the same count scale. Sample B has 4 observations below −2%, versus 1 in A. The chart compares frequencies, not probabilities for future returns.",
      "Hai mẫu giả lập đều có 10 tỷ suất. Các lớp cùng rộng 2 điểm phần trăm và dùng chung thang tần số. Mẫu B có 4 quan sát dưới −2%, còn A có 1. Biểu đồ so sánh tần số, không dự đoán xác suất của tỷ suất tương lai.",
    ),
    target: { id: "financial-software-r-r-charts-hist-concept" },
    panels: [
      [1, 2, 5, 2],
      [4, 1, 3, 2],
    ].map((counts, index) =>
      panel(
        [p("Return (%)", "Tỷ suất sinh lợi (%)"), p("Count", "Tần số")],
        {
          rects: counts.map((count, i) => [
            2 * i - 4,
            2 * i - 2,
            0,
            count,
            i === 0 ? 1 : 0,
          ]),
        },
        {
          xDomain: [-4, 4],
          yDomain: [0, 5],
          xTicks: [-4, -2, 0, 2, 4].map((x) => [x, value(String(x))] as const),
        },
        [p("Sample A", "Mẫu A"), p("Sample B", "Mẫu B")][index],
        "bin-density",
      ),
    ),
  },
  "finance-python-panel-grain": {
    kind: "matrix",
    title: p(
      "An entity–time grid shows the observation grain",
      "Ma trận đơn vị–thời gian cho thấy cấp quan sát",
    ),
    caption: p(
      "Read down 2024 for a cross section, or across Firm A for its time series. The panel takes both dimensions together. The missing Firm B record in 2023 is not a zero and does not require deleting the other observations.",
      "Đọc dọc năm 2024 để xem dữ liệu chéo, hoặc đọc ngang Doanh nghiệp A để xem chuỗi thời gian. Dữ liệu bảng dùng cả hai chiều. Bản ghi thiếu của Doanh nghiệp B năm 2023 không phải là số không và không buộc phải xóa các quan sát khác.",
    ),
    target: {
      id: "financial-software-python-collections-temporal-grain-concept",
    },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    corner: p("Reported sales (million ₫)", "Doanh thu ghi nhận (triệu ₫)"),
    columns: [value("2022"), value("2023"), value("2024")],
    highlightColumn: 2,
    rows: [
      {
        label: p("Firm A", "Doanh nghiệp A"),
        cells: [value("36"), value("41"), value("44")],
      },
      {
        label: p("Firm B", "Doanh nghiệp B"),
        cells: [value("27"), p("Missing", "Thiếu"), value("31")],
      },
      {
        label: p("Firm C", "Doanh nghiệp C"),
        cells: [value("18"), value("22"), value("20")],
      },
    ],
  },
  "finance-python-decomposition": {
    kind: "plots",
    title: p(
      "Separate the trend, repeating pattern, and remainder",
      "Tách xu thế, mẫu lặp và phần dư",
    ),
    caption: p(
      "The synthetic series adds a trend, alternating seasonality, and a small remainder at each period. In period 2: 104 + 6 + 2 = 112 exactly. The components are given for illustration; no smoothing method was fitted to these points.",
      "Chuỗi giả lập cộng xu thế, mùa vụ luân phiên và phần dư nhỏ ở mỗi kỳ. Tại kỳ 2: 104 + 6 + 2 = 112. Các thành phần được cho để minh họa; không ước lượng phương pháp làm trơn trên các điểm này.",
    ),
    target: { id: "financial-software-python-series-decomposition-concept" },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    panels: [
      panel(
        [p("Period", "Kỳ"), p("Level (units)", "Mức (đơn vị)")],
        { lines: [ordered(observed), { ...ordered(trend, 1), dashed: true }] },
        {
          xDomain: [0.8, 8.2],
          yDomain: [90, 138],
          legend: [p("Observed", "Quan sát"), p("Trend", "Xu thế")],
        },
        p("Observed and trend", "Quan sát và xu thế"),
        "time-series",
      ),
      panel(
        [p("Period", "Kỳ"), p("Component (units)", "Thành phần (đơn vị)")],
        {
          lines: [
            ordered(seasonal),
            { ...ordered(remainder, 1), dashed: true },
          ],
        },
        {
          xDomain: [0.8, 8.2],
          yDomain: [-7, 7],
          legend: [p("Seasonality", "Mùa vụ"), p("Remainder", "Phần dư")],
        },
        p("Seasonality and remainder", "Mùa vụ và phần dư"),
        "time-series",
      ),
    ],
  },
  "ml-nearest-neighbors": {
    kind: "plots",
    title: p(
      "Which three labeled points are closest?",
      "Ba điểm có nhãn nào gần nhất?",
    ),
    caption: p(
      "The circle marks the distance to the third nearest point in this synthetic example. The three neighbors are A at (1, 2), A at (2, 1), and B at (3, 3), so an unweighted vote predicts A for the query at (2, 2). The axes use equal scales.",
      "Vòng tròn đánh dấu khoảng cách đến điểm gần thứ ba trong ví dụ giả lập. Ba láng giềng là A tại (1, 2), A tại (2, 1) và B tại (3, 3), nên bỏ phiếu không trọng số dự đoán A cho điểm cần dự đoán (2, 2). Hai trục dùng cùng thang đo.",
    ),
    target: { id: "machine-learning-neighbors-example-based-concept" },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    panels: [
      panel(
        [
          p("Scaled feature 1", "Đặc trưng 1 đã đổi thang"),
          p("Scaled feature 2", "Đặc trưng 2 đã đổi thang"),
        ],
        {
          lines: [
            {
              points: Array.from(
                { length: 65 },
                (_, i) =>
                  [
                    2 + Math.SQRT2 * Math.cos((i * Math.PI) / 32),
                    2 + Math.SQRT2 * Math.sin((i * Math.PI) / 32),
                  ] as const,
              ),
              tone: 2,
              dashed: true,
            },
          ],
          points: [
            { at: [1, 2], tone: 0 },
            { at: [2, 1], tone: 0 },
            { at: [0, 4], tone: 0 },
            { at: [3, 3], tone: 1 },
            { at: [4, 3], tone: 1 },
            { at: [4, 1], tone: 1 },
            { at: [2, 2], tone: 2 },
          ],
        },
        {
          xDomain: [-0.5, 4.5],
          yDomain: [-0.5, 4.5],
          equalUnits: true,
          legend: [
            p("Class A", "Lớp A"),
            p("Class B", "Lớp B"),
            p("Query and distance", "Điểm cần dự đoán và khoảng cách"),
          ],
        },
        undefined,
        "coordinate-diagram",
      ),
    ],
  },
  "ml-tree-boundary": {
    kind: "branches",
    title: p(
      "A decision split sends equality to exactly one leaf",
      "Điều kiện chia đưa trường hợp bằng ngưỡng vào đúng một lá",
    ),
    caption: p(
      "This synthetic support-ticket tree predicts the share of tickets reopened in each leaf. A ticket with wait time exactly 20 minutes goes to the first leaf because the condition is ≤. The leaves describe observed training shares, not guaranteed outcomes.",
      "Cây giả lập cho yêu cầu hỗ trợ dự đoán tỷ phần yêu cầu mở lại ở mỗi lá. Yêu cầu chờ đúng 20 phút vào lá đầu vì điều kiện dùng ≤. Lá mô tả tỷ phần trong mẫu huấn luyện, không bảo đảm kết quả.",
    ),
    target: { id: "machine-learning-trees-split-concept" },
    before: p("## Evidence to look for", "## Dấu hiệu để kiểm tra"),
    source: node(
      p("Wait time ≤ 20 minutes?", "Thời gian chờ ≤ 20 phút?"),
      p(
        "12 training tickets reach this split",
        "12 yêu cầu huấn luyện đến nút chia này",
      ),
    ),
    branches: [
      node(
        p("Yes: wait ≤ 20", "Có: chờ ≤ 20"),
        p(
          "8 tickets, 2 reopened. Leaf estimate: 2/8 = 25%.",
          "8 yêu cầu, 2 mở lại. Ước lượng ở lá: 2/8 = 25%.",
        ),
      ),
      node(
        p("No: wait > 20", "Không: chờ > 20"),
        p(
          "4 tickets, 3 reopened. Leaf estimate: 3/4 = 75%.",
          "4 yêu cầu, 3 mở lại. Ước lượng ở lá: 3/4 = 75%.",
        ),
      ),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;

export function readingFigure(key: string): ReadingFigure | undefined {
  return Object.hasOwn(readingFigureCatalog, key)
    ? readingFigureCatalog[key as keyof typeof readingFigureCatalog]
    : undefined;
}
