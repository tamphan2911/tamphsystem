import { node, p, panel, value, type ReadingFigure } from "../lesson-figures/model";

export const theoryDepthFigures = {
  "depth-macro-labor-denominators": {
    kind: "matrix",
    inline: true,
    target: { id: "macroeconomics-2-labor-textbook-labor-force-denominators-v1" },
    title: p("Leaving the labor force changes two rates, not three", "Rời lực lượng lao động làm đổi hai tỷ lệ"),
    caption: p("Illustrative counts, with working-age population held at 100. Employment stays at 72. Unemployment falls from 10% to 5.3% without any additional employment.", "Số liệu minh họa, giữ dân số trong độ tuổi lao động ở mức 100. Số người làm việc vẫn là 72. Tỷ lệ thất nghiệp giảm từ 10% xuống 5,3% mà không có thêm người nào có việc."),
    corner: p("Rate", "Tỷ lệ"),
    columns: [p("Before", "Trước"), p("After four people stop looking", "Sau khi bốn người ngừng tìm việc")],
    rows: [
      {label: p("Participation", "Tham gia"), cells: [value("80/100 = 80%"), value("76/100 = 76%")]},
      {label: p("Employment", "Có việc làm"), cells: [value("72/100 = 72%"), value("72/100 = 72%")]},
      {label: p("Unemployment", "Thất nghiệp"), cells: [value("8/80 = 10%"), p("4/76 ≈ 5.3%", "4/76 ≈ 5,3%")], tone: "result"},
    ],
  },
  "depth-macro-debt": {
    kind: "matrix",
    inline: true,
    target: { id: "macroeconomics-2-fiscal-debt-ratio-reconciliation" },
    title: p("The same debt stock can produce different debt ratios", "Cùng dư nợ nhưng tỷ lệ nợ có thể khác"),
    caption: p("Debt and GDP start at 60 and 100. The interest rate is 5%, the primary balance is zero, and there are no stock-flow adjustments. Only nominal GDP growth changes.", "Nợ và GDP ban đầu lần lượt là 60 và 100. Lãi suất 5%, cán cân sơ cấp bằng 0 và không có khoản điều chỉnh dư nợ ngoài thu chi. Chỉ tốc độ tăng GDP danh nghĩa thay đổi."),
    corner: p("Closing measure", "Chỉ tiêu cuối kỳ"),
    columns: [p("GDP grows 2%", "GDP tăng 2%"), p("GDP grows 8%", "GDP tăng 8%")],
    rows: [
      {label: p("Nominal debt", "Nợ danh nghĩa"), cells: [value("63"), value("63")]},
      {label: p("Nominal GDP", "GDP danh nghĩa"), cells: [value("102"), value("108")]},
      {label: p("Debt / GDP", "Nợ / GDP"), cells: [p("61.76%", "61,76%"), p("58.33%", "58,33%")], tone: "result"},
    ],
  },
  "depth-macro-settlement": {
    kind: "matrix",
    inline: true,
    target: { id: "macroeconomics-2-banking-payments-and-reserves" },
    title: p("A payment of 10 between customers at different banks", "Khoản thanh toán 10 giữa khách hàng của hai ngân hàng"),
    caption: p("Show changes only. Across both banks, reserves and deposits are unchanged in total. The movement is a redistribution, not new lending.", "Bảng chỉ ghi phần thay đổi. Tính chung hai ngân hàng, tổng dự trữ và tổng tiền gửi không đổi. Đây là chuyển số dư, không phải cho vay mới."),
    corner: p("Change in the entry", "Thay đổi khoản mục"),
    columns: [p("Payer's bank", "Ngân hàng bên trả"), p("Recipient's bank", "Ngân hàng bên nhận")],
    rows: [
      {label: p("Reserves (asset)", "Dự trữ (tài sản)"), cells: [value("−10"), value("+10")]},
      {label: p("Deposits (liability)", "Tiền gửi (nợ phải trả)"), cells: [value("−10"), value("+10")]},
      {label: p("Equity", "Vốn chủ sở hữu"), cells: [value("0"), value("0")], tone: "result"},
    ],
  },
  "depth-macro-fire-sale": {
    kind: "flow",
    inline: true,
    target: { id: "macroeconomics-2-crisis-fire-sale-feedback" },
    title: p("Funding stress can feed back through collateral prices", "Căng thẳng nguồn vốn có thể phản hồi qua giá tài sản bảo đảm"),
    caption: p("The last step can restart the sequence at the first. That loop requires constraints to bind and markets to have limited capacity to absorb sales.", "Bước cuối có thể khởi động lại chuỗi từ đầu. Vòng lặp này cần bên vay thực sự vướng hạn mức và thị trường khó hấp thụ lượng bán."),
    steps: [
      node(p("Borrowing capacity falls", "Khả năng vay giảm"), p("Lower value or larger haircut", "Giá trị thấp hơn hoặc tỷ lệ khấu trừ cao hơn")),
      node(p("Forced sales increase", "Lượng buộc bán tăng"), p("Debt due exceeds funds available", "Nợ đến hạn vượt nguồn vốn có thể dùng")),
      node(p("Collateral prices fall", "Giá tài sản bảo đảm giảm"), p("Other holders face tighter funding limits", "Bên nắm giữ khác cũng bị siết hạn mức vay")),
    ],
  },
  "depth-macro-capital": {
    kind: "plots",
    inline: true,
    target: { id: "macroeconomics-2-growth-capital-replacement" },
    title: p("Capital grows only when investment exceeds replacement", "Vốn chỉ tăng khi đầu tư vượt phần thay thế"),
    caption: p("Illustrative curves: investment per worker is √k and depreciation per worker is 0.25k. At k = 16 the two flows equal 4. For positive k below 16 the net change is positive; above it the net change is negative.", "Đường minh họa: đầu tư trên mỗi lao động bằng √k, còn hao mòn bằng 0,25k. Tại k = 16 hai dòng cùng bằng 4. Vốn ròng tăng khi 0 < k < 16 và giảm khi k > 16."),
    panels: [panel(
      [p("Capital per worker (k)", "Vốn trên mỗi lao động (k)"), p("Flow per worker", "Dòng vốn trên mỗi lao động")],
      {
        lines: [
          { points: Array.from({length: 31}, (_, k) => [k, Math.sqrt(k)] as const), tone: 0 },
          { points: [[0, 0], [30, 7.5]], tone: 1, dashed: true },
        ],
        points: [{at: [16, 4], tone: 0}],
      },
      {xDomain: [0, 30], yDomain: [0, 8], legend: [p("Investment", "Đầu tư"), p("Replacement", "Thay thế vốn hao mòn")]},
    )],
  },
  "depth-stats-sampling": {
    kind: "branches", inline: true,
    target: {id: "statistics-data-and-study-design-textbook-random-sampling-methods-v1"},
    title: p("Sample within every group or select groups first?", "Lấy mẫu trong mọi nhóm hay chọn nhóm trước?"),
    caption: p("The same frame could support either design. In this example each geographic district is a stratum in the first design and a candidate cluster in the second.", "Cùng một khung lấy mẫu có thể dùng cho cả hai thiết kế. Trong ví dụ này, mỗi quận là một tầng ở thiết kế thứ nhất và là một cụm có thể chọn ở thiết kế thứ hai."),
    source: node(p("School register", "Danh sách trường"), p("Schools grouped by district", "Các trường được nhóm theo địa bàn")),
    branches: [
      node(p("Stratified sample", "Mẫu phân tầng"), p("Randomly select schools in every district.", "Chọn ngẫu nhiên một số trường trong từng quận.")),
      node(p("Cluster sample", "Mẫu theo cụm"), p("Randomly select districts, then include all schools there.", "Chọn ngẫu nhiên một số quận, rồi lấy tất cả trường thuộc các quận đó.")),
    ],
  },
  "depth-stats-standard-error": {
    kind: "plots", inline: true,
    target: {id: "statistics-foundations-for-inference-textbook-sampling-distribution-and-standard-error-v1"},
    title: p("The mean gets more precise at the square-root rate", "Độ bất định của trung bình giảm theo căn bậc hai cỡ mẫu"),
    caption: p("Illustrative population standard deviation is 12 units. For independent draws, standard error equals 12/√n. Quadrupling n from 9 to 36 cuts standard error in half, from 4 to 2.", "Độ lệch chuẩn tổng thể minh họa bằng 12 đơn vị. Với quan sát độc lập, sai số chuẩn là 12/√n. Tăng cỡ mẫu gấp bốn từ 9 lên 36 làm sai số chuẩn giảm một nửa, từ 4 xuống 2."),
    panels: [panel([p("Sample size (n)", "Cỡ mẫu (n)"), p("Standard error (units)", "Sai số chuẩn (đơn vị)")], {
      lines: [{points: Array.from({length: 81}, (_, i) => [i + 1, 12 / Math.sqrt(i + 1)] as const), tone: 0}],
      points: [{at: [9, 4], tone: 1}, {at: [36, 2], tone: 1}],
    }, {xDomain: [0, 82], yDomain: [0, 12.5], xTicks: [0, 9, 36, 81].map(x => [x, value(String(x))])})],
  },
  "depth-econ-ols": {
    kind: "plots", inline: true,
    target: {id: "econometrics-ols-textbook-least-squares-criterion-v1"},
    title: p("Read a residual vertically at fixed X", "Đọc phần dư theo phương dọc khi giữ X cố định"),
    caption: p("For these four artificial points, the OLS line is Ŷ = 2 + X. The dashed segments show residuals of +1, −1, −1 and +1. The squared residuals sum to 4.", "Với bốn điểm giả lập này, đường OLS là Ŷ = 2 + X. Các nét đứt chỉ phần dư +1, −1, −1 và +1. Tổng bình phương phần dư bằng 4."),
    panels: [panel([p("Predictor X", "Biến giải thích X"), p("Outcome Y", "Kết quả Y")], {
      lines: [
        {points: [[0, 2], [5, 7]], tone: 0},
        ...[1, -1, -1, 1].map((e, i) => ({points: [[i + 1, i + 3], [i + 1, i + 3 + e]] as const, tone: 1, dashed: true})),
      ],
      points: [4, 3, 4, 7].map((y, i) => ({at: [i + 1, y] as const, tone: 1})),
    }, {xDomain: [0, 5], yDomain: [0, 8], legend: [p("Fitted line", "Đường ước lượng"), p("Observed points and residuals", "Quan sát và phần dư")]})],
  },
  "depth-econ-did": {
    kind: "plots", inline: true,
    target: {id: "econometrics-2-difference-in-differences-textbook-parallel-trends-v1"},
    title: p("The counterfactual inherits the comparison group's change", "Kết quả phản thực dùng mức thay đổi của nhóm đối chứng"),
    caption: p("Synthetic data: control increases from 4 to 6. Under parallel untreated trends, the treated baseline of 7 would reach 9. The treated outcome is 12, so the estimated effect is 3 units.", "Số liệu giả lập: nhóm đối chứng tăng từ 4 lên 6. Theo giả định xu hướng song song, nhóm can thiệp từ mức ban đầu 7 sẽ đạt 9 nếu không can thiệp. Kết quả thực tế là 12, nên tác động ước tính bằng 3 đơn vị."),
    panels: [panel([p("Study period", "Kỳ nghiên cứu"), p("Mean outcome", "Kết quả trung bình")], {
      lines: [
        {points: [[0, 4], [1, 6]], tone: 0},
        {points: [[0, 7], [1, 12]], tone: 1},
        {points: [[0, 7], [1, 9]], tone: 2, dashed: true},
      ],
    }, {xDomain: [-0.2, 1.2], yDomain: [0, 13], xTicks: [[0, p("Before", "Trước")], [1, p("After", "Sau")]], legend: [p("Control", "Đối chứng"), p("Treated, observed", "Can thiệp, quan sát"), p("Treated if untreated", "Nhóm can thiệp nếu không can thiệp")]})],
  },
  "depth-accounting-debit-credit": {
    kind: "matrix", inline: true,
    target: {id: "principles-of-accounting-transactions-textbook-debit-credit-v1"},
    title: p("Normal balances tell you where increases go", "Số dư thông thường cho biết bên ghi tăng"),
    caption: p("Debit and credit are sides of the ledger, not signs by themselves. Contra accounts use the opposite convention from the related account.", "Nợ và Có là hai bên của sổ, tự chúng không có nghĩa tăng hoặc giảm. Tài khoản điều chỉnh giảm dùng quy ước ngược với tài khoản liên quan."),
    corner: p("Account family", "Loại tài khoản"),
    columns: [p("Increase", "Ghi tăng"), p("Decrease", "Ghi giảm")],
    rows: [
      {label: p("Assets and expenses", "Tài sản và chi phí"), cells: [p("Debit", "Nợ"), p("Credit", "Có")]},
      {label: p("Liabilities, equity and revenue", "Nợ phải trả, vốn chủ sở hữu và doanh thu"), cells: [p("Credit", "Có"), p("Debit", "Nợ")]},
    ],
  },
  "depth-accounting-accruals": {
    kind: "matrix", inline: true,
    target: {id: "principles-of-accounting-adjustments-textbook-accruals-deferrals-v1"},
    title: p("Four timing patterns at the reporting date", "Bốn trường hợp lệch thời điểm vào ngày lập báo cáo"),
    caption: p("The table identifies what is recognized at cut-off. In each case, adjust for the portion earned or incurred through that date.", "Bảng cho biết khoản mục cần ghi tại ngày khóa sổ. Mỗi trường hợp chỉ điều chỉnh cho phần doanh thu đã thực hiện hoặc chi phí đã phát sinh đến ngày đó."),
    corner: p("Cash timing", "Thời điểm thu chi tiền"),
    columns: [p("Revenue", "Doanh thu"), p("Expense", "Chi phí")],
    rows: [
      {label: p("Cash later", "Tiền chuyển sau"), cells: [p("Revenue and receivable", "Doanh thu và khoản phải thu"), p("Expense and payable", "Chi phí và khoản phải trả")]},
      {label: p("Cash earlier", "Tiền chuyển trước"), cells: [p("Reduce unearned revenue as performance occurs", "Giảm doanh thu chưa thực hiện khi hoàn thành nghĩa vụ"), p("Reduce prepaid asset as benefit is used", "Giảm tài sản trả trước khi đã sử dụng phần lợi ích")]},
    ],
  },
  "depth-finance-discount": {
    kind: "plots", inline: true,
    target: {id: "corporate-finance-time-value-textbook-one-payment-v1"},
    title: p("The same future payment has a lower present value at a higher rate", "Cùng khoản thu tương lai có giá trị hiện tại thấp hơn khi lãi suất cao hơn"),
    caption: p("Payment is 100 units in year 5, whatever the rate. At 5% the present value is about 78.35; at 10% it is about 62.09. The curve compares valuations, not changes in the promised payment.", "Khoản thu là 100 đơn vị vào năm thứ 5 ở mọi lãi suất. Với 5%, giá trị hiện tại khoảng 78,35; với 10%, khoảng 62,09. Đường cong so giá trị hiện tại, không phải số tiền đã hứa trả."),
    panels: [panel([p("Annual effective rate (%)", "Lãi suất hiệu dụng năm (%)"), p("Present value (units)", "Giá trị hiện tại (đơn vị)")], {
      lines: [{points: Array.from({length: 21}, (_, r) => [r, 100 / (1 + r / 100) ** 5] as const), tone: 0}],
      points: [5, 10].map(r => ({at: [r, 100 / (1 + r / 100) ** 5] as const, tone: 1})),
    }, {xDomain: [0, 20], yDomain: [35, 105]})],
  },
  "depth-finance-npv-profile": {
    kind: "plots", inline: true,
    target: {id: "corporate-finance-capital-budgeting-textbook-irr-v1"},
    title: p("The higher IRR can belong to the smaller project", "Dự án nhỏ hơn có thể có IRR cao hơn"),
    caption: p("Illustrative one-period projects: small pays 13 on an investment of 10; large pays 120 on an investment of 100. The zeros are 30% and 20%. At a 10% required rate, the large project has higher NPV (9.09 versus 1.82).", "Hai dự án một kỳ: phương án nhỏ bỏ 10 thu 13; phương án lớn bỏ 100 thu 120. NPV bằng không lần lượt tại 30% và 20%. Nếu tỷ suất yêu cầu là 10%, dự án lớn có NPV cao hơn (9,09 so với 1,82)."),
    panels: [panel([p("Discount rate (%)", "Lãi suất chiết khấu (%)"), p("NPV (units)", "NPV (đơn vị)")], {
      lines: [
        {points: Array.from({length: 36}, (_, r) => [r, 13 / (1 + r / 100) - 10] as const), tone: 0},
        {points: Array.from({length: 36}, (_, r) => [r, 120 / (1 + r / 100) - 100] as const), tone: 1},
        {points: [[0, 0], [35, 0]], tone: 2, dashed: true},
      ],
    }, {xDomain: [0, 35], yDomain: [-12, 22], legend: [p("Small project", "Dự án nhỏ"), p("Large project", "Dự án lớn"), value("NPV = 0")]})],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
