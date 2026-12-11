import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Bank,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeValuationId } from "./valuation";

const cases = [
  [p("a packaging company", "một công ty bao bì"), 200, 300, 7, 12, 20, 30, 3],
  [
    p("a logistics company", "một doanh nghiệp logistics"),
    180,
    420,
    8,
    14,
    25,
    40,
    4,
  ],
  [
    p("a food producer", "một nhà sản xuất thực phẩm"),
    120,
    360,
    6,
    11,
    20,
    25,
    2,
  ],
  [p("a repair business", "một cơ sở sửa chữa"), 90, 210, 9, 15, 25, 60, 5],
  [
    p("an equipment supplier", "một nhà cung cấp thiết bị"),
    250,
    500,
    6,
    13,
    20,
    36,
    3,
  ],
] as const;
const fmt = (value: number, locale: 0 | 1) =>
  value.toFixed(2).replace(".", locale ? "," : ".");
const money = (v: number) => p(fmt(v, 0), fmt(v, 1));
const pct = (v: number) => p(`${fmt(v, 0)}%`, `${fmt(v, 1)}%`);
const labelled = (label: Text, v: Text) =>
  p(`${label[0]}: ${v[0]}`, `${label[1]}: ${v[1]}`);

const match: Pair[] = [
  [
    p(
      "The annual coupon divided by the face value",
      "Tiền lãi định kỳ cả năm chia cho mệnh giá",
    ),
    p("Coupon rate, a contractual rate", "Lãi suất coupon theo hợp đồng"),
  ],
  [
    p(
      "The rate that discounts all promised bond flows to today's bond price",
      "Tỷ suất chiết khấu toàn bộ tiền cam kết trả về đúng giá trái phiếu hôm nay",
    ),
    p("Yield to maturity", "Lợi suất đến đáo hạn"),
  ],
  [
    p(
      "The return shareholders demand on company funds they could have received",
      "Tỷ suất cổ đông yêu cầu đối với số tiền lẽ ra có thể nhận từ công ty",
    ),
    p(
      "Opportunity cost of retained earnings",
      "Chi phí cơ hội của lợi nhuận giữ lại",
    ),
  ],
  [
    p(
      "Cash after operating taxes and reinvestment, before debt flows",
      "Tiền sau thuế hoạt động và tái đầu tư, trước các khoản vay và trả nợ",
    ),
    p(
      "FCFF, discounted at an appropriate WACC",
      "FCFF, chiết khấu theo WACC phù hợp",
    ),
  ],
  [
    p(
      "Cash after reinvestment and debt flows that is available to common shareholders",
      "Tiền còn cho cổ đông thường sau tái đầu tư và các dòng tiền liên quan đến nợ",
    ),
    p(
      "FCFE, discounted at the cost of equity",
      "FCFE, chiết khấu theo chi phí vốn cổ phần",
    ),
  ],
  [
    p(
      "The end-of-forecast value of post-forecast operating cash flows",
      "Giá trị tại cuối giai đoạn dự báo của các dòng tiền hoạt động đến sau đó",
    ),
    p(
      "Terminal value, still to be discounted to today",
      "Giá trị cuối kỳ, còn phải chiết khấu về hôm nay",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "The worksheet uses a coupon set years ago although current borrowing rates are higher",
      "Bảng tính dùng lãi suất coupon của nhiều năm trước dù hiện nay chi phí đi vay đã tăng",
    ),
    p(
      "Estimate the current marginal borrowing cost using comparable debt",
      "Ước tính chi phí vay thêm hiện nay từ khoản nợ tương đồng",
    ),
  ],
  [
    p(
      "Debt/equity of 0.5 is entered directly as the debt weight",
      "Nhập tỷ lệ nợ trên vốn cổ phần 0,5 trực tiếp vào ô tỷ trọng nợ",
    ),
    p(
      "Divide debt by the sum of debt and equity to get its share",
      "Lấy nợ chia tổng nợ và vốn cổ phần mới ra tỷ trọng",
    ),
  ],
  [
    p(
      "A high-cyclicality project is always evaluated at the existing low-risk division's rate",
      "Dự án chịu chu kỳ mạnh luôn được định giá theo tỷ suất của bộ phận hiện tại ít rủi ro",
    ),
    p(
      "Estimate a hurdle from comparable activities and suitable financing",
      "Ước tính tỷ suất yêu cầu từ hoạt động tương đồng và cơ cấu vốn phù hợp",
    ),
  ],
  [
    p(
      "The model adds the PV of an explicit year-3 flow and also includes that same flow in the terminal series",
      "Mô hình tính riêng PV dòng tiền năm 3 nhưng lại đưa chính dòng đó vào giai đoạn sau dự báo",
    ),
    p(
      "Start the terminal series after the final explicit flow and count each flow once",
      "Bắt đầu giai đoạn sau dự báo từ dòng tiền kế tiếp và chỉ tính mỗi khoản một lần",
    ),
  ],
  [
    p(
      "An analyst subtracts market debt after directly valuing FCFE",
      "Chuyên viên trừ giá trị thị trường của nợ sau khi đã định giá trực tiếp bằng FCFE",
    ),
    p(
      "Remove the second debt deduction because FCFE gives equity value directly",
      "Bỏ khoản trừ nợ lần nữa vì FCFE cho giá trị vốn cổ phần trực tiếp",
    ),
  ],
  [
    p(
      "A one-time issue fee is represented by a permanent increase in the rate",
      "Một khoản phí phát hành trả một lần được mô hình hóa bằng cách tăng tỷ suất mãi mãi",
    ),
    p(
      "Show the incremental economic fee at its actual date instead",
      "Ghi phần phí phát sinh do quyết định vào đúng ngày trả",
    ),
  ],
];

const bank: Bank = {
  match,
  diagnose,
  easy: [
    {
      key: "debt-cost",
      cases: cases.map(([site, , , r, , tax]) =>
        one(
          p(
            `For ${site[0]}, current pre-tax borrowing cost is ${r}% and the firm can use the full interest deduction at tax rate ${tax}%. What after-tax debt rate should the simple WACC use?`,
            `Với ${site[1]}, chi phí vay hiện tại trước thuế là ${r}%. Doanh nghiệp được sử dụng toàn bộ khoản khấu trừ lãi vay tại thuế suất ${tax}%. WACC đơn giản dùng chi phí nợ sau thuế nào?`,
          ),
          pct(r * (1 - tax / 100)),
          pct(r),
          pct((r * tax) / 100),
          pct(r * (1 + tax / 100)),
        ),
      ),
    },
    {
      key: "market-weight",
      cases: cases.map(([site, debt, equity]) =>
        one(
          p(
            `For ${site[0]}, market debt is ${debt} and market equity is ${equity} million VND. With no preferred shares, what is debt's share of total financing value?`,
            `Tại ${site[1]}, giá trị thị trường của nợ là ${debt} triệu đồng, vốn cổ phần thường là ${equity} triệu. Không có cổ phần ưu đãi. Nợ chiếm bao nhiêu phần trăm tổng giá trị nguồn vốn?`,
          ),
          pct((100 * debt) / (debt + equity)),
          pct((100 * debt) / equity),
          pct((100 * equity) / (debt + equity)),
          pct(100),
        ),
      ),
    },
    {
      key: "equity-bridge",
      cases: cases.map(([site, debt, , , , , cash]) =>
        one(
          p(
            `The operating value of ${site[0]} is 700 million VND and excludes ${cash} in excess cash. Market debt is ${debt}, with no other claims or nonoperating assets. What is common equity worth?`,
            `Giá trị hoạt động của ${site[1]} là 700 triệu đồng, chưa gồm ${cash} tiền dư. Giá trị thị trường của nợ là ${debt}; không có tài sản ngoài hoạt động hay quyền đòi khác. Vốn cổ phần thường trị giá bao nhiêu?`,
          ),
          money(700 + cash - debt),
          money(700 - debt),
          money(700 - cash - debt),
          money(700 + cash),
        ),
      ),
    },
    {
      key: "dividend-growth",
      cases: cases.map(([site, , , , , , dividend, growth]) =>
        one(
          p(
            `A firm such as ${site[0]} has price 1,000 per share, expected next dividend ${dividend} per share and defensible perpetual growth of ${growth}%. What equity cost does the constant-growth model imply?`,
            `Một doanh nghiệp như ${site[1]} có giá 1.000 mỗi cổ phiếu, cổ tức kỳ tới dự kiến ${dividend} mỗi cổ phiếu và tăng trưởng dài hạn có cơ sở ${growth}%. Mô hình tăng trưởng đều cho chi phí vốn cổ phần bao nhiêu?`,
          ),
          pct(dividend / 10 + growth),
          pct(dividend / 10),
          pct(dividend / 10 - growth),
          pct(dividend / 10 + 2 * growth),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "debt-price",
      cases: cases.map(([site, , , coupon]) =>
        both(
          p(
            `A fixed-rate annual coupon bond issued by ${site[0]} pays ${coupon}% of par and trades at 96 per 100 of par on a coupon date. It is redeemed at par. Which two statements hold for its promised payments?`,
            `Trái phiếu của ${site[1]} trả coupon cố định ${coupon}% mệnh giá mỗi năm, giao dịch giá 96 trên mệnh giá 100 tại ngày trả lãi và hoàn gốc theo mệnh giá. Hai nhận định nào đúng với lịch chi trả cam kết?`,
          ),
          p(
            "Yield to maturity is above the coupon rate",
            "Lợi suất đến đáo hạn cao hơn lãi suất coupon",
          ),
          p(
            "Use coupons and face value to obtain yield from the price",
            "Dùng tiền lãi định kỳ và mệnh giá để suy ra lợi suất từ giá",
          ),
          p(
            "Use 96 as the promised principal repayment",
            "Dùng 96 làm số gốc cam kết hoàn trả",
          ),
          p(
            "Current price changes the contractual coupon",
            "Giá hiện tại làm đổi tiền lãi theo hợp đồng",
          ),
        ),
      ),
    },
    {
      key: "risk-comparison",
      cases: cases.map(([site, , , , equity]) =>
        both(
          p(
            `For ${site[0]}, the existing equity cost is ${equity}%, but a new division has different operating exposure and financing. What two checks are appropriate before using a comparable equity beta?`,
            `Chi phí vốn cổ phần hiện tại của ${site[1]} là ${equity}%, nhưng bộ phận mới có rủi ro hoạt động và cơ cấu vốn khác. Cần kiểm tra hai điều nào trước khi dùng beta cổ phiếu của doanh nghiệp so sánh?`,
          ),
          p(
            "Check whether the comparable's operations face similar risks",
            "Xem hoạt động của doanh nghiệp so sánh có rủi ro tương đồng không",
          ),
          p(
            "Check whether financial leverage differs",
            "Xem mức đòn bẩy tài chính có khác không",
          ),
          p(
            "Assume the same beta for every project with the same sponsor",
            "Coi mọi dự án cùng chủ đầu tư có cùng beta",
          ),
          p(
            "Use the smallest beta available without examining its business",
            "Chọn beta nhỏ nhất mà không xem hoạt động kinh doanh",
          ),
        ),
      ),
    },
    {
      key: "claim-treatment",
      cases: cases.map(([site, debt, , , , , cash]) =>
        both(
          p(
            `For ${site[0]}, FCFF excludes income on excess cash of ${cash}, and financing has market debt of ${debt}. When bridging from the PV of operating FCFF, what two steps are appropriate?`,
            `FCFF của ${site[1]} không tính thu nhập từ ${cash} tiền dư; giá trị thị trường của nợ là ${debt}. Khi chuyển từ PV của FCFF hoạt động, thực hiện hai bước nào?`,
          ),
          p(`Add excess cash of ${cash}`, `Cộng tiền dư ${cash}`),
          p(
            `Deduct market debt of ${debt}`,
            `Trừ nợ theo giá trị thị trường ${debt}`,
          ),
          p(
            `Add market debt of ${debt}`,
            `Cộng nợ theo giá trị thị trường ${debt}`,
          ),
          p(
            "Add the full book value of operating assets again",
            "Cộng lại toàn bộ giá trị ghi sổ của tài sản đang vận hành",
          ),
        ),
      ),
    },
    {
      key: "currency-and-inflation",
      cases: [2, 3, 4, 5, 6].map((years) =>
        both(
          p(
            `A ${years}-year VND cash forecast includes expected inflation. What two conditions should the discount rate meet?`,
            `Dự báo dòng tiền ${years} năm bằng đồng Việt Nam đã tính lạm phát kỳ vọng. Tỷ suất chiết khấu cần đáp ứng hai điều nào?`,
          ),
          p(
            "Use a nominal rate for the nominal flows",
            "Dùng tỷ suất danh nghĩa cho dòng tiền danh nghĩa",
          ),
          p(
            "Use a rate consistent with the cash-flow currency",
            "Dùng tỷ suất phù hợp với đồng tiền của dòng tiền",
          ),
          p(
            "Use a real rate without adjusting the cash flows for inflation",
            "Dùng tỷ suất thực mà không quy dòng tiền về sức mua cố định",
          ),
          p(
            "Choose a foreign-currency rate solely because it is lower",
            "Chọn tỷ suất ngoại tệ chỉ vì mức đó thấp hơn",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "wacc-and-tax",
      cases: cases.map(([site, debt, equity, rd, re, tax]) => {
        const w = debt / (debt + equity),
          adjusted = rd * (1 - tax / 100);
        return both(
          p(
            `For ${site[0]}, market debt and equity are ${debt} and ${equity}. Their costs are ${rd}% pre-tax and ${re}% respectively, with full interest deductibility at ${tax}%. Which debt cost and WACC are correct?`,
            `Với ${site[1]}, giá trị thị trường của nợ và vốn cổ phần lần lượt là ${debt} và ${equity}. Chi phí nợ trước thuế ${rd}%, chi phí vốn cổ phần ${re}%. Lãi vay được khấu trừ toàn bộ tại thuế suất ${tax}%. Chọn chi phí nợ sau thuế và WACC đúng.`,
          ),
          labelled(
            p("After-tax debt cost", "Chi phí nợ sau thuế"),
            pct(adjusted),
          ),
          labelled(p("WACC", "WACC"), pct(w * adjusted + (1 - w) * re)),
          labelled(p("After-tax debt cost", "Chi phí nợ sau thuế"), pct(rd)),
          labelled(p("WACC", "WACC"), pct(w * rd + (1 - w) * re)),
        );
      }),
    },
    {
      key: "terminal-dates",
      cases: cases.map(([site, , , , , , fcff, g], i) => {
        const n = i + 2,
          rate = 10;
        const terminal = (fcff * (1 + g / 100)) / ((rate - g) / 100);
        return both(
          p(
            `For ${site[0]}, the final explicit FCFF is ${fcff} million VND in year ${n}, growing at ${g}% forever thereafter. WACC is ${rate}%. Which value at year ${n} and present-value timing are correct?`,
            `Với ${site[1]}, dòng FCFF dự báo chi tiết cuối cùng là ${fcff} triệu đồng ở năm ${n}, sau đó tăng đều ${g}% mỗi năm. WACC là ${rate}%. Giá trị cuối năm ${n} và số kỳ chiết khấu nào đúng?`,
          ),
          labelled(p("Terminal value", "Giá trị cuối kỳ"), money(terminal)),
          p(
            `Discount terminal value for ${n} years`,
            `Chiết khấu giá trị cuối kỳ qua ${n} năm`,
          ),
          labelled(
            p("Terminal value", "Giá trị cuối kỳ"),
            money(fcff / ((rate - g) / 100)),
          ),
          p(
            `Discount terminal value for ${n + 1} years`,
            `Chiết khấu giá trị cuối kỳ qua ${n + 1} năm`,
          ),
        );
      }),
    },
    {
      key: "gross-proceeds",
      cases: cases.map(([site, net, , , , , , fee]) => {
        const gross = net / (1 - fee / 100);
        return both(
          p(
            `For ${site[0]}, an issue must deliver net funds of ${net} million VND. A fee of ${fee}% of gross proceeds is paid once. Which two treatments are right?`,
            `Đợt phát hành của ${site[1]} cần thu ròng ${net} triệu đồng. Phí trả một lần bằng ${fee}% tổng số huy động. Hai cách xử lý nào đúng?`,
          ),
          labelled(
            p("Gross proceeds needed", "Số tiền cần huy động"),
            money(gross),
          ),
          p(
            "Record any incremental fee once at issuance",
            "Ghi phí tăng thêm một lần tại ngày phát hành",
          ),
          labelled(
            p("Gross proceeds needed", "Số tiền cần huy động"),
            money(net * (1 + fee / 100)),
          ),
          p(
            "Increase each future year's WACC by the fee percentage",
            "Cộng tỷ lệ phí vào WACC của mọi năm",
          ),
        );
      }),
    },
    {
      key: "fcfe-bridge",
      cases: cases.map(([site, , , , , , borrowing, interest]) => {
        const principal = 12,
          fcff = 70;
        return both(
          p(
            `At ${site[0]}, FCFF is ${fcff}, after-tax interest is ${interest}, new debt is ${borrowing}, and principal repaid is ${principal} million VND. There is no preferred equity. Which FCFE and valuation rate are correct?`,
            `Tại ${site[1]}, FCFF là ${fcff}, lãi vay sau thuế ${interest}, vay mới ${borrowing}, trả gốc ${principal} triệu đồng. Không có cổ phần ưu đãi. FCFE và tỷ suất dùng để định giá nào đúng?`,
          ),
          labelled(
            p("FCFE", "FCFE"),
            money(fcff - interest + borrowing - principal),
          ),
          p(
            "Discount FCFE at cost of equity",
            "Chiết khấu FCFE theo chi phí vốn cổ phần",
          ),
          labelled(
            p("FCFE", "FCFE"),
            money(fcff + interest + borrowing - principal),
          ),
          p("Discount FCFE at WACC", "Chiết khấu FCFE theo WACC"),
        );
      }),
    },
  ],
};

export const financeValuationPool = () =>
  analyticsPool(financeValuationId, bank);
export const financeValuationReview = () =>
  composeAssessment(
    `${financeValuationId}-review`,
    [financeValuationPool()],
    "SECTION_REVIEW",
  );
