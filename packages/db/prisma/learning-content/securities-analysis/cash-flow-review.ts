import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityCashFlowsId } from "./textbook";

const amount = (x: number) =>
  p(
    x.toFixed(2) + " million VND",
    x.toFixed(2).replace(".", ",") + " triệu đồng",
  );
const percent = (x: number) =>
  p(x.toFixed(2) + "%", x.toFixed(2).replace(".", ",") + "%");
const matches: Pair[] = [
  [
    p("Operating FCFF", "FCFF hoạt động"),
    p(
      "Cash after operating tax and reinvestment but before financing payments",
      "Dòng tiền sau thuế hoạt động và tái đầu tư, trước chi trả tài trợ",
    ),
  ],
  [
    p("Common FCFE", "FCFE của cổ đông phổ thông"),
    p(
      "Cash available to common shareholders after consistent financing adjustments",
      "Tiền còn lại cho cổ đông phổ thông sau khi điều chỉnh tài trợ nhất quán",
    ),
  ],
  [
    p("WACC", "WACC"),
    p(
      "A blended required return based on the capital providers and their weights",
      "Tỷ suất yêu cầu bình quân theo các bên cấp vốn và trọng số tương ứng",
    ),
  ],
  [
    p("Incremental return on capital", "Suất sinh lời trên vốn tăng thêm"),
    p(
      "After-tax operating return on newly invested funds",
      "Suất sinh lời hoạt động sau thuế của phần vốn đầu tư mới",
    ),
  ],
  [
    p("Excess cash", "Tiền dư"),
    p(
      "Cash not needed for the modeled operations, valued separately if excluded",
      "Tiền không cần cho hoạt động trong mô hình, được định giá riêng nếu chưa tính",
    ),
  ],
  [
    p("Terminal amount at year n", "Giá trị cuối kỳ ở năm n"),
    p(
      "Value at the explicit horizon of the modeled cash after that horizon",
      "Giá trị tại mốc dự báo cuối của dòng tiền sau mốc đó",
    ),
  ],
];
const corrections: Pair[] = [
  [
    p(
      "Deducts interest when calculating FCFF from EBIT",
      "Trừ lãi vay khi tính FCFF từ EBIT",
    ),
    p(
      "Treat lender payments in the financing bridge, not operating FCFF",
      "Xử lý khoản trả chủ nợ ở bảng tài trợ, không đưa vào FCFF hoạt động",
    ),
  ],
  [
    p(
      "Subtracts working capital again from reported cash that already reflects it",
      "Trừ thêm vốn lưu động khỏi dòng tiền theo báo cáo đã phản ánh phần đó",
    ),
    p(
      "Retain the single existing working-capital adjustment",
      "Chỉ giữ điều chỉnh vốn lưu động đã tính",
    ),
  ],
  [
    p(
      "Discounts common FCFE at the blended debt and equity rate",
      "Chiết khấu FCFE phổ thông bằng tỷ suất bình quân của nợ và vốn cổ phần",
    ),
    p(
      "Use the required return on common equity",
      "Dùng tỷ suất yêu cầu của vốn cổ phần phổ thông",
    ),
  ],
  [
    p(
      "Uses book funding amounts without comparing with market values",
      "Dùng số vốn trên sổ mà không so với giá trị thị trường",
    ),
    p(
      "Use market financing weights or justify a target market mix",
      "Dùng tỷ trọng vốn theo thị trường hoặc giải thích cơ cấu thị trường mục tiêu",
    ),
  ],
  [
    p(
      "Raises stable growth but leaves reinvestment unchanged at the same return on capital",
      "Tăng tốc độ dài hạn nhưng giữ nguyên tái đầu tư với cùng suất sinh lời vốn mới",
    ),
    p(
      "Recalculate the investment needed to support the assumed growth",
      "Tính lại phần đầu tư cần thiết để đạt mức tăng trưởng giả định",
    ),
  ],
  [
    p(
      "Adds excess cash that was already released in the forecast",
      "Cộng tiền dư dù đã đưa khoản thu hồi đó vào dự báo",
    ),
    p(
      "Count the balance in the cash forecast or asset bridge, not both",
      "Chỉ tính khoản tiền ở dự báo dòng tiền hoặc bảng đối chiếu tài sản",
    ),
  ],
];
const concepts: Choice[] = [
  one(
    p(
      "Why is depreciation added back after taxing EBIT in a simplified FCFF calculation?",
      "Vì sao cộng lại khấu hao sau khi tính thuế trên EBIT trong cách tính FCFF giản lược?",
    ),
    p(
      "It lowered EBIT without directly using cash this period",
      "Khấu hao làm giảm EBIT nhưng không trực tiếp chi tiền kỳ này",
    ),
    p("It is a new borrowing inflow", "Đó là tiền vay mới"),
    p(
      "It represents the current interest deduction",
      "Đó là khoản khấu trừ lãi vay kỳ này",
    ),
    p(
      "It offsets every equipment purchase by definition",
      "Theo định nghĩa, nó bù cho mọi khoản mua thiết bị",
    ),
  ),
  one(
    p(
      "Why can FCFE rise when FCFF is unchanged?",
      "Vì sao FCFE có thể tăng khi FCFF không đổi?",
    ),
    p(
      "More net debt issued supplies equity cash under the financing plan",
      "Vay ròng nhiều hơn làm tăng tiền còn lại cho cổ đông theo kế hoạch tài trợ",
    ),
    p(
      "Operating profit always rises with cash dividends",
      "Lợi nhuận hoạt động luôn tăng cùng cổ tức",
    ),
    p(
      "The share price is counted as annual operating cash",
      "Giá cổ phiếu được tính là dòng tiền hoạt động hằng năm",
    ),
    p(
      "Depreciation becomes a cash receipt from customers",
      "Khấu hao trở thành tiền thu của khách",
    ),
  ),
  one(
    p(
      "What is ordinarily subtracted to move from operating asset value to common equity?",
      "Thường phải trừ khoản nào khi quy giá trị tài sản hoạt động về vốn phổ thông?",
    ),
    p("Value of debt claims", "Giá trị quyền của chủ nợ"),
    p("Excess cash that was not already valued", "Tiền dư chưa được định giá"),
    p(
      "A normalized accounting revenue estimate",
      "Doanh thu kế toán đã điều chỉnh",
    ),
    p(
      "All forecast depreciation again",
      "Toàn bộ khấu hao dự báo thêm một lần",
    ),
  ),
  one(
    p(
      "Which can justify revisiting a constant WACC across forecast years?",
      "Điều gì khiến cần xem lại việc dùng một WACC cho mọi năm?",
    ),
    p(
      "A substantial change in leverage and in the available interest tax benefit",
      "Đòn bẩy và khả năng dùng lợi ích thuế lãi vay thay đổi lớn",
    ),
    p(
      "A change in the display color of the spreadsheet",
      "Thay màu hiển thị của bảng tính",
    ),
    p(
      "The expense line is labeled in both languages",
      "Tên khoản chi hiển thị bằng hai ngôn ngữ",
    ),
    p(
      "The forecast uses years instead of numbered labels",
      "Dự báo ghi năm thay vì chỉ ghi số thứ tự",
    ),
  ),
  one(
    p(
      "What is required for the stable-growth terminal formula to converge?",
      "Công thức giá trị cuối kỳ theo tăng trưởng ổn định cần điều kiện nào để hội tụ?",
    ),
    p(
      "WACC exceeds perpetual growth on a consistent basis",
      "WACC lớn hơn tăng trưởng vĩnh viễn trên cùng cơ sở",
    ),
    p(
      "WACC exactly equals perpetual growth",
      "WACC đúng bằng tăng trưởng vĩnh viễn",
    ),
    p(
      "Perpetual growth must exceed WACC",
      "Tăng trưởng vĩnh viễn phải lớn hơn WACC",
    ),
    p(
      "Reported cash must equal book equity",
      "Tiền báo cáo phải bằng vốn sổ sách",
    ),
  ),
  one(
    p(
      "Does an extra cash balance belong in the operating value and in the final equity bridge?",
      "Có nên tính một khoản tiền dư cả trong giá trị hoạt động lẫn bảng đối chiếu cuối cùng không?",
    ),
    p(
      "No, count it once according to the cash forecast boundary",
      "Không, chỉ tính một lần theo phạm vi dự báo",
    ),
    p(
      "Yes, every balance must be counted in both places",
      "Có, mọi số dư phải tính ở cả hai chỗ",
    ),
    p(
      "Only if market debt is positive",
      "Chỉ khi nợ theo giá thị trường dương",
    ),
    p(
      "Only when the firm has a positive dividend",
      "Chỉ khi doanh nghiệp có cổ tức dương",
    ),
  ),
  one(
    p(
      "Which debt amount belongs in a market-value bridge when it can be observed?",
      "Khi quan sát được, nên dùng giá trị nợ nào trong bảng đối chiếu theo thị trường?",
    ),
    p("Current market value of debt", "Giá trị thị trường hiện tại của nợ"),
    p(
      "Next year's total operating earnings",
      "Tổng lợi nhuận hoạt động năm tới",
    ),
    p(
      "Initial accounting equity at incorporation",
      "Vốn kế toán ban đầu khi thành lập",
    ),
    p("The latest coupon alone", "Chỉ tiền lãi định kỳ gần nhất"),
  ),
  one(
    p(
      "What does the cash available to common shareholders measure?",
      "Dòng tiền có thể dành cho cổ đông phổ thông đo gì?",
    ),
    p(
      "Capacity under the specified financing assumptions, not necessarily cash distributed",
      "Khả năng chi trả theo giả định tài trợ, không nhất thiết là tiền thực chia",
    ),
    p(
      "A legal guarantee of dividend payment",
      "Cam kết pháp lý phải chia cổ tức",
    ),
    p(
      "Cash promised to secured lenders only",
      "Chỉ tiền cam kết cho bên cho vay có bảo đảm",
    ),
    p(
      "The par value of all issued shares",
      "Mệnh giá toàn bộ cổ phiếu đã phát hành",
    ),
  ),
  one(
    p(
      "What must be aligned before comparing estimated common value per share to a quote?",
      "Trước khi so giá trị mỗi cổ phần phổ thông với giá chào, cần thống nhất những gì?",
    ),
    p(
      "Valuation date, currency and the common share being priced",
      "Ngày, đồng tiền và loại cổ phần phổ thông được định giá",
    ),
    p(
      "The old and new accounting template colors",
      "Màu mẫu biểu kế toán cũ và mới",
    ),
    p(
      "The stock's ticker and the name of its main lender",
      "Mã cổ phiếu và tên bên cho vay chính",
    ),
    p(
      "The total enterprise value and the next coupon",
      "Tổng giá trị doanh nghiệp và khoản lãi kỳ tới",
    ),
  ),
  one(
    p(
      "With unchanged incremental return on capital and a higher stable growth assumption, what typically happens to the reinvestment share?",
      "Nếu suất sinh lời trên vốn mới không đổi mà giả định tăng trưởng dài hạn tăng, tỷ lệ tái đầu tư thường thay đổi thế nào?",
    ),
    p("It rises", "Tăng"),
    p("It always falls to zero", "Luôn giảm về 0"),
    p("It becomes the same as the dividend yield", "Trở thành tỷ suất cổ tức"),
    p("It becomes independent of growth", "Không còn phụ thuộc tăng trưởng"),
  ),
];

const firmCases = [
  [100, 20, 35, 10],
  [150, 24, 60, 12],
  [180, 30, 65, 18],
  [200, 42, 76, 21],
  [160, 32, 52, 16],
  [230, 40, 80, 35],
  [140, 20, 54, 19],
  [250, 50, 86, 30],
  [280, 45, 98, 41],
  [300, 48, 120, 39],
] as const;
const firm = firmCases.map(([ebit, dep, capex, dwc]) => {
  const result = ebit * 0.8 + dep - capex - dwc;
  return one(
    p(
      `EBIT is ${ebit}, depreciation ${dep}, operating capital spending ${capex}, and operating working capital rises ${dwc}, in million VND. Tax on EBIT is 20%. What is FCFF?`,
      `EBIT ${ebit}, khấu hao ${dep}, chi đầu tư hoạt động ${capex} và vốn lưu động hoạt động tăng ${dwc}, tính bằng triệu đồng. Thuế trên EBIT là 20%. FCFF bằng bao nhiêu?`,
    ),
    amount(result),
    amount(result - dep),
    amount(result + dwc),
    amount(result + ebit * 0.2),
  );
});

const equityCases = [
  [74, 8, 12, 18],
  [85, 10, 14, 22],
  [126, 14, 20, 12],
  [140, 16, 9, 28],
  [112, 15, 28, 11],
  [166, 20, 18, 33],
  [180, 25, 22, 42],
  [194, 30, 29, 43],
  [210, 18, 48, 25],
  [250, 24, 37, 50],
] as const;
const equity = equityCases.map(([fcff, interest, newDebt, principal]) => {
  const net = newDebt - principal;
  const fcfe = fcff - 0.8 * interest + net;
  return both(
    p(
      `FCFF is ${fcff}. Interest is ${interest}, new borrowing is ${newDebt}, and principal repaid is ${principal}, in million VND. Assume an immediately usable 20% interest tax benefit and no preferred stock. Which two results are correct?`,
      `FCFF ${fcff}, lãi vay ${interest}, vay mới ${newDebt} và gốc đã trả ${principal}, đơn vị triệu đồng. Giả định dùng ngay lợi ích thuế 20% trên lãi vay, không có vốn ưu đãi. Hai kết quả nào đúng?`,
    ),
    p(`Net borrowing is ${amount(net)[0]}`, `Vay ròng là ${amount(net)[1]}`),
    p(`FCFE is ${amount(fcfe)[0]}`, `FCFE là ${amount(fcfe)[1]}`),
    p(`FCFE is ${amount(fcff + net)[0]}`, `FCFE là ${amount(fcff + net)[1]}`),
    p(
      "New borrowing changes operating FCFF by its entire face amount",
      "Tiền vay mới làm FCFF hoạt động đổi đúng bằng toàn bộ số vay",
    ),
  );
});
const capitalCases = [
  [20, 11, 6],
  [25, 12, 5],
  [30, 13, 7],
  [35, 14, 8],
  [40, 15, 9],
  [30, 12, 6],
  [35, 13, 5],
  [20, 14, 7],
  [25, 15, 8],
  [45, 16, 9],
] as const;
const rates = capitalCases.map(([debt, ke, kd]) => {
  const weighted = (ke * (100 - debt)) / 100 + (kd * 0.8 * debt) / 100;
  return both(
    p(
      `Debt is ${debt}% of market financing and common equity is the rest. Required equity return is ${ke}% and pretax debt cost is ${kd}%. Assume a fully usable 20% interest tax benefit. Which two statements are correct?`,
      `Theo giá trị thị trường, nợ chiếm ${debt}%, còn lại là cổ phần phổ thông. Tỷ suất yêu cầu của cổ đông ${ke}%, chi phí nợ trước thuế ${kd}%. Giả định tận dụng đủ lợi ích thuế 20% trên lãi. Hai nhận định nào đúng?`,
    ),
    p(`WACC is ${percent(weighted)[0]}`, `WACC là ${percent(weighted)[1]}`),
    p(
      `The rate for common FCFE is ${percent(ke)[0]}`,
      `Tỷ suất cho FCFE phổ thông là ${percent(ke)[1]}`,
    ),
    p(
      `WACC is ${percent((ke * (100 - debt)) / 100 + (kd * debt) / 100)[0]}`,
      `WACC là ${percent((ke * (100 - debt)) / 100 + (kd * debt) / 100)[1]}`,
    ),
    p(
      "The after-tax cost of debt by itself is the common FCFE discount rate",
      "Chỉ riêng chi phí nợ sau thuế là tỷ suất chiết khấu FCFE phổ thông",
    ),
  );
});

const terminalCases = [
  [80, 3, 12, 10],
  [92, 4, 16, 11],
  [100, 2, 10, 9],
  [105, 3, 15, 12],
  [116, 4, 8, 10],
  [128, 5, 20, 12],
  [132, 4, 10, 11],
  [144, 3, 12, 13],
  [165, 5, 10, 12],
  [180, 2, 8, 9],
] as const;
const terminal = terminalCases.map(([nopat, g, roc, w]) => {
  const cash = nopat * (1 - g / roc);
  const tail = (cash * 100) / (w - g);
  return both(
    p(
      `First stable-year NOPAT is ${nopat} million VND. Growth is ${g}%, return on incremental capital ${roc}%, and WACC ${w}%. Under the reinvestment-linked stable model, which two calculations are correct?`,
      `NOPAT năm đầu ổn định là ${nopat} triệu đồng. Tăng trưởng ${g}%, sinh lời trên vốn mới ${roc}% và WACC ${w}%. Theo mô hình ổn định có xét tái đầu tư, hai phép tính nào đúng?`,
    ),
    p(
      `First stable-year FCFF is ${amount(cash)[0]}`,
      `FCFF năm đầu ổn định là ${amount(cash)[1]}`,
    ),
    p(
      `Terminal value at the horizon is ${amount(tail)[0]}`,
      `Giá trị cuối kỳ tại mốc dự báo là ${amount(tail)[1]}`,
    ),
    p(
      `First stable-year FCFF is ${amount(nopat)[0]}`,
      `FCFF năm đầu ổn định là ${amount(nopat)[1]}`,
    ),
    p(
      `Terminal value at the horizon is ${amount((cash * 100) / w)[0]}`,
      `Giá trị cuối kỳ tại mốc dự báo là ${amount((cash * 100) / w)[1]}`,
    ),
  );
});
const bridgeCases = [
  [520, 18, 100, 12, 20],
  [610, 25, 140, 10, 25],
  [720, 32, 150, 15, 30],
  [460, 16, 90, 14, 18],
  [900, 40, 220, 20, 32],
  [850, 36, 200, 17, 28],
  [565, 24, 125, 11, 22],
  [690, 19, 165, 13, 26],
  [780, 28, 180, 18, 27],
  [980, 35, 250, 21, 36],
] as const;
const bridge = bridgeCases.map(([op, cash, debt, preferred, shares]) => {
  const common = op + cash - debt - preferred;
  const perShare = (n: number) =>
    p(
      n.toFixed(2) + " thousand VND per share",
      n.toFixed(2).replace(".", ",") + " nghìn đồng mỗi cổ phần",
    );
  return both(
    p(
      `Operating value is ${op}. Excess cash excluded from operations is ${cash}; market debt is ${debt}, and preferred equity is ${preferred}. Values are in million VND. There are ${shares} thousand common shares and no other claims. Which two statements are correct?`,
      `Giá trị hoạt động ${op}; tiền dư chưa tính vào hoạt động ${cash}; nợ thị trường ${debt}; vốn ưu đãi ${preferred}. Đơn vị triệu đồng. Có ${shares} nghìn cổ phần phổ thông và không có nghĩa vụ khác. Hai nhận định nào đúng?`,
    ),
    p(
      `Common equity value is ${amount(common)[0]}`,
      `Giá trị vốn phổ thông là ${amount(common)[1]}`,
    ),
    p(
      `The modeled common share value is ${perShare(common / shares)[0]}`,
      `Giá trị mỗi cổ phần phổ thông là ${perShare(common / shares)[1]}`,
    ),
    p(
      `Common equity value is ${amount(common + preferred)[0]}`,
      `Giá trị vốn phổ thông là ${amount(common + preferred)[1]}`,
    ),
    p(
      `The modeled common share value is ${perShare(op / shares)[0]}`,
      `Giá trị mỗi cổ phần phổ thông là ${perShare(op / shares)[1]}`,
    ),
  );
});

export function securitiesCashFlowsReview() {
  return composeAssessment(
    securityCashFlowsId + "-review",
    [
      analyticsPool(securityCashFlowsId, {
        easy: [
          { key: "cash-scope", cases: concepts },
          { key: "earnings-bridge", cases: firm },
        ],
        medium: [
          { key: "equity-financing", cases: equity },
          { key: "market-wacc", cases: rates },
        ],
        hard: [
          { key: "terminal-reinvestment", cases: terminal },
          { key: "common-equity-bridge", cases: bridge },
        ],
        match: matches,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
