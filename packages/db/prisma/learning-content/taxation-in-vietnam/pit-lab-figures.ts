import { node, type ReadingFigure } from "../lesson-figures/model";
import { p, type Text } from "./sources";

const target = (slug: string) => ({ id: `taxation-in-vietnam-pit-${slug}` });
const step = (en: string, vi: string, bodyEn: string, bodyVi: string) =>
  node(p(en, vi), p(bodyEn, bodyVi));
const row = (label: Text, ...cells: Text[]) => ({ label, cells });

export const pitLabFigures = {
  "pit-lab-residence": {
    kind: "flow",
    inline: true,
    target: target("pit-residency-tax-period"),
    title: p(
      "Residence first, then source and tax period",
      "Xác định cư trú trước, rồi đến nguồn thu nhập và kỳ tính thuế",
    ),
    steps: [
      step(
        "Check presence and regular abode",
        "Kiểm tra ngày có mặt và nơi ở thường xuyên",
        "Calculate both relevant day counts. Check the abode rule and evidence from the other country when applicable.",
        "Tính số ngày theo cả hai khoảng cần xét. Kiểm tra điều kiện nơi ở và chứng cứ cư trú ở nước khác nếu có.",
      ),
      step(
        "Select income within scope",
        "Chọn khoản thu nhập thuộc phạm vi",
        "Resident: generally Vietnam and foreign-source income. Nonresident: Vietnam-source income.",
        "Cư trú: thường xét nguồn trong và ngoài Việt Nam. Không cư trú: xét nguồn tại Việt Nam.",
      ),
      step(
        "Fix the tax period and wage rule",
        "Chốt kỳ và cách tính thuế lương",
        "Check the first rolling 12-month period if applicable; for a confirmed nonresident, use the ordinary 20% Vietnam-work wage rule.",
        "Xét kỳ 12 tháng đầu nếu áp dụng; nếu xác định không cư trú thì dùng mức 20% thông thường cho công việc tại Việt Nam.",
      ),
    ],
    caption: p(
      "A foreign payroll account does not decide where the work was performed.",
      "Tài khoản trả lương ở nước ngoài không xác định công việc được thực hiện ở đâu.",
    ),
  },
  "pit-lab-bands": {
    kind: "matrix",
    inline: true,
    target: target("pit-payroll-deduction-ledger"),
    title: p(
      "Use the bands on taxable wages, after deductions",
      "Dùng từng bậc trên thu nhập tính thuế sau giảm trừ",
    ),
    corner: p("Rate", "Thuế suất"),
    columns: [
      p("Annual slice, million VND", "Phần thu nhập năm, triệu đồng"),
      p("Monthly slice, million VND", "Phần thu nhập tháng, triệu đồng"),
      p("Annual cumulative tax at upper edge", "Thuế năm lũy kế tại cận trên"),
    ],
    rows: [
      row(
        p("5%", "5%"),
        p("Up to 120", "Đến 120"),
        p("Up to 10", "Đến 10"),
        p("6", "6"),
      ),
      row(
        p("10%", "10%"),
        p("Above 120 through 360", "Trên 120 đến 360"),
        p("Above 10 through 30", "Trên 10 đến 30"),
        p("30", "30"),
      ),
      row(
        p("20%", "20%"),
        p("Above 360 through 720", "Trên 360 đến 720"),
        p("Above 30 through 60", "Trên 30 đến 60"),
        p("102", "102"),
      ),
      row(
        p("30%", "30%"),
        p("Above 720 through 1,200", "Trên 720 đến 1.200"),
        p("Above 60 through 100", "Trên 60 đến 100"),
        p("246", "246"),
      ),
      row(
        p("35%", "35%"),
        p("Above 1,200", "Trên 1.200"),
        p("Above 100", "Trên 100"),
        p("No upper edge", "Không có cận trên"),
      ),
    ],
    caption: p(
      "The cumulative column sums earlier bands; it is not a surcharge or a withholding percentage.",
      "Cột lũy kế cộng thuế các bậc trước, không phải phụ thu hay tỷ lệ khấu trừ.",
    ),
  },
  "pit-lab-filing": {
    kind: "branches",
    inline: true,
    target: target("pit-withholding-and-filing"),
    title: p(
      "Which annual wage filing route fits?",
      "Chọn cách quyết toán thuế lương cuối năm",
    ),
    source: step(
      "Check the annual position",
      "Rà soát thuế cả năm",
      "Read contracts, withholding records and the deductions to be claimed.",
      "Xem hợp đồng, chứng từ khấu trừ và các khoản muốn giảm trừ.",
    ),
    branches: [
      step(
        "Authorization may apply",
        "Có thể ủy quyền",
        "Check the qualifying main employer and any properly withheld occasional income left out.",
        "Kiểm tra nơi làm chính đủ điều kiện và khoản vãng lai đã giữ đúng thuế được để ngoài.",
      ),
      step(
        "Direct finalization",
        "Cá nhân tự quyết toán",
        "Where filing is required, use direct filing if authorization does not apply. An Article 49 claim requires direct filing.",
        "Nếu phải quyết toán mà không đủ điều kiện ủy quyền thì tự nộp. Yêu cầu giảm trừ Điều 49 cũng phải tự quyết toán.",
      ),
      step(
        "Check exception",
        "Kiểm tra ngoại lệ",
        "An overpayment with no refund or offset request can be outside the filing requirement.",
        "Nộp thừa và không yêu cầu hoàn hoặc bù trừ có thể thuộc diện không phải quyết toán.",
      ),
    ],
    caption: p(
      "If income is left outside the wage settlement, its withholding also stays outside.",
      "Khoản thu để ngoài quyết toán thì thuế đã khấu trừ của khoản đó cũng không đưa vào.",
    ),
  },
  "pit-lab-investments": {
    kind: "matrix",
    inline: true,
    target: target("pit-investment-and-property"),
    title: p(
      "The legal category determines the base",
      "Nhóm thu nhập quyết định căn cứ tính thuế",
    ),
    corner: p(
      "Ordinary resident event",
      "Tình huống thông thường của cá nhân cư trú",
    ),
    columns: [p("Base", "Căn cứ"), p("Treatment", "Cách tính")],
    rows: [
      row(
        p(
          "Cash dividend or company-loan interest",
          "Cổ tức tiền mặt hoặc lãi cho công ty vay",
        ),
        p(
          "Taxable investment amount received",
          "Khoản đầu tư vốn chịu thuế đã nhận",
        ),
        p("5%", "5%"),
      ),
      row(
        p(
          "Qualifying personal deposit interest",
          "Lãi tiền gửi cá nhân đủ điều kiện",
        ),
        p(
          "Credit institution and qualifying deposit",
          "Tổ chức tín dụng và khoản gửi đủ điều kiện",
        ),
        p("Exempt", "Được miễn"),
      ),
      row(
        p("Listed share sale", "Bán cổ phiếu niêm yết"),
        p("Transfer price per transaction", "Giá chuyển nhượng từng lần"),
        p("0.1% even if there is a trading loss", "0,1% kể cả giao dịch bị lỗ"),
      ),
      row(
        p(
          "Non-securities capital transfer",
          "Chuyển nhượng phần vốn góp không phải chứng khoán",
        ),
        p(
          "Documented gain; otherwise applicable statutory fallback",
          "Chênh lệch có hồ sơ; nếu không xác định được thì xét căn cứ thay thế theo luật",
        ),
        p(
          "20% of gain or 2% of price as prescribed",
          "20% trên chênh lệch hoặc 2% trên giá theo quy định",
        ),
      ),
      row(
        p("Ordinary home sale", "Bán nhà ở thông thường"),
        p(
          "Legally determined transfer price",
          "Giá chuyển nhượng xác định theo luật",
        ),
        p(
          "2% unless a verified exemption applies",
          "2% nếu không có căn cứ miễn",
        ),
      ),
    ],
    caption: p(
      "No wage deduction is applied to the transaction tax bases in this table.",
      "Không áp giảm trừ dành cho tiền lương vào căn cứ tính thuế theo giao dịch trong bảng.",
    ),
  },
  "pit-lab-business": {
    kind: "matrix",
    inline: true,
    target: target("pit-business-and-rental"),
    title: p(
      "Compare turnover, profit and ordinary rental",
      "So sánh căn cứ doanh thu, thu nhập và cho thuê thông thường",
    ),
    corner: p("2026 method", "Cách tính năm 2026"),
    columns: [
      p("PIT base when chargeable", "Căn cứ TNCN khi phát sinh thuế"),
      p("Rate", "Thuế suất"),
    ],
    rows: [
      row(
        p(
          "Eligible business on turnover",
          "Kinh doanh đủ điều kiện tính trên doanh thu",
        ),
        p(
          "Relevant annual business turnover above the threshold",
          "Phần doanh thu kinh doanh tính thuế năm vượt ngưỡng",
        ),
        p(
          "By activity, e.g. 2% for ordinary services without materials",
          "Theo ngành, ví dụ 2% cho dịch vụ thông thường không bao thầu vật tư",
        ),
      ),
      row(
        p("Business on profit", "Kinh doanh tính trên thu nhập"),
        p(
          "Relevant revenue less documented allowable expenses",
          "Doanh thu tính thuế trừ chi phí hợp lệ có hồ sơ",
        ),
        p(
          "15%, 17% or 20% depending on annual revenue",
          "15%, 17% hoặc 20% tùy doanh thu năm",
        ),
      ),
      row(
        p(
          "Property rental, not accommodation",
          "Cho thuê bất động sản, không phải lưu trú",
        ),
        p(
          "Aggregated annual rental turnover above VND 1bn",
          "Phần tổng doanh thu cho thuê trong năm vượt 1 tỷ",
        ),
        p(
          "5%; rental VAT has a different base",
          "5%; GTGT cho thuê có căn cứ riêng",
        ),
      ),
    ],
    caption: p(
      "Calculate business PIT before testing the temporary 30% reduction. Do not reduce wage PIT or VAT.",
      "Tính TNCN kinh doanh trước rồi xét giảm 30%. Không giảm thuế lương hay GTGT.",
    ),
  },
  "pit-lab-close": {
    kind: "flow",
    inline: true,
    target: target("pit-multisource-capstone"),
    title: p(
      "Reconcile liabilities and credits by income stream",
      "Đối chiếu số phải nộp và số đã giữ theo từng nhóm",
    ),
    steps: [
      step(
        "Classify receipts",
        "Phân loại các khoản nhận",
        "Separate wages, business rental, investment income, securities transfers and exempt income.",
        "Tách tiền lương, kinh doanh cho thuê, đầu tư vốn, chuyển nhượng chứng khoán và thu nhập miễn.",
      ),
      step(
        "Compute tax per schedule",
        "Tính thuế theo từng bảng",
        "Apply the relevant base, rate and adjustments; do not consolidate different legal bases.",
        "Dùng đúng căn cứ, thuế suất và điều chỉnh; không gộp các căn cứ khác nhau.",
      ),
      step(
        "Match payments",
        "Đối chiếu số đã nộp",
        "Match withholding per category. Sum only to check, not to create a combined return.",
        "Gắn tiền đã khấu trừ với đúng nhóm. Chỉ cộng để kiểm tra, không lập tờ khai chung.",
      ),
    ],
    caption: p(
      "Use a separate line for rental VAT. It is not another component of personal income tax.",
      "GTGT cho thuê theo dõi ở dòng riêng, không phải thành phần của thuế TNCN.",
    ),
  },
} satisfies Record<string, ReadingFigure>;
