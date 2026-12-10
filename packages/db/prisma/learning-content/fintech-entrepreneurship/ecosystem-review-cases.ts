import { both, one } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

const en = new Intl.NumberFormat("en-US");
const vi = new Intl.NumberFormat("vi-VN");
const vnd = (value: number) =>
  t(`${en.format(value)} VND`, `${vi.format(value)} đồng`);

const accessRows = [
  [16, 13, 10, 8],
  [18, 15, 11, 7],
  [25, 20, 14, 11],
  [17, 12, 8, 6],
  [15, 11, 8, 5],
  [21, 18, 13, 9],
  [26, 20, 17, 12],
  [24, 19, 14, 9],
  [14, 10, 8, 6],
] as const;

export const ecosystemEasyCases = [
  {
    key: "name-the-verified-stage",
    cases: [
      [
        t(
          "An account is enabled, but no payment is attempted.",
          "Tài khoản đã được bật nhưng chưa thử thanh toán.",
        ),
        t("Access only", "Chỉ xác minh tiếp cận"),
        t("A completed payment", "Thanh toán hoàn tất"),
        t("A recurring purchase", "Mua định kỳ"),
        t("A verified payout", "Tiền về đã xác minh"),
      ],
      [
        t(
          "A clerk downloads an export but will not send any transfer instruction.",
          "Nhân viên tải bảng kê nhưng không gửi lệnh chuyển tiền.",
        ),
        t("Access to a record", "Tiếp cận chứng từ"),
        t("Settlement of the transfer", "Đã quyết toán khoản chuyển"),
        t("Execution of an investment order", "Đã khớp lệnh đầu tư"),
        t("Origination of a loan", "Đã cấp khoản vay"),
      ],
      [
        t(
          "An investor sees a stock price on a research app, without placing an order.",
          "Nhà đầu tư thấy giá cổ phiếu trên ứng dụng nghiên cứu nhưng không đặt lệnh.",
        ),
        t(
          "A displayed quote or information item",
          "Một mức giá hay thông tin hiển thị",
        ),
        t("An accepted trade order", "Lệnh đã được nhận"),
        t("A confirmed fill", "Lượt khớp đã xác nhận"),
        t("A transfer of securities", "Đã chuyển giao chứng khoán"),
      ],
      [
        t(
          "A bank credit is matched to the provider's payout reference.",
          "Khoản ghi có ngân hàng khớp mã chi trả của nhà cung cấp.",
        ),
        t(
          "Receipt of that matched payout",
          "Đã nhận khoản chi trả đối chiếu được",
        ),
        t(
          "Every approved payment was paid out",
          "Mọi giao dịch đã duyệt đều được trả",
        ),
        t(
          "All merchant accounts are free of exceptions",
          "Mọi tài khoản chủ quầy không có sai lệch",
        ),
        t("An investment position was sold", "Đã bán vị thế đầu tư"),
      ],
      [
        t(
          "A policy pays only after a covered event is verified.",
          "Hợp đồng chỉ chi trả sau khi xác minh sự kiện thuộc phạm vi bảo hiểm.",
        ),
        t(
          "Protection contingent on a covered event",
          "Bảo vệ với điều kiện có sự kiện được bảo hiểm",
        ),
        t("An unconditional loan", "Khoản vay không điều kiện"),
        t("A payout reconciliation alert", "Cảnh báo đối soát tiền về"),
        t("An executed securities order", "Lệnh chứng khoán đã khớp"),
      ],
      [
        t(
          "An app lists financial products but never offers instructions, holds assets or executes orders.",
          "Ứng dụng liệt kê sản phẩm tài chính nhưng không đưa lệnh, giữ tài sản hay khớp giao dịch.",
        ),
        t(
          "Information or comparison in the described workflow",
          "Thông tin hoặc so sánh trong quy trình đã nêu",
        ),
        t("Custody", "Lưu ký"),
        t("Order execution", "Khớp lệnh"),
        t("Merchant settlement", "Quyết toán cho bên bán"),
      ],
      [
        t(
          "A person acquires a residual ownership interest, with no fixed repayment promised.",
          "Một người nhận quyền sở hữu phần còn lại và không có cam kết trả tiền cố định.",
        ),
        t("Equity investment", "Đầu tư vốn cổ phần"),
        t("Fixed-term borrowing", "Vay có kỳ hạn"),
        t("A recipient fee", "Phí người nhận chịu"),
        t("A payment approval record", "Bản ghi duyệt thanh toán"),
      ],
      [
        t(
          "A transfer tool quotes a charge deducted only after converting to the receiving currency.",
          "Công cụ báo một khoản phí trừ sau khi đã đổi sang tiền bên nhận.",
        ),
        t(
          "A deduction from the amount the recipient would otherwise get",
          "Khoản trừ vào số người nhận lẽ ra nhận được",
        ),
        t(
          "The sender's pre-conversion amount",
          "Số tiền bên gửi trước khi đổi",
        ),
        t("A new share issuance", "Phát hành cổ phần mới"),
        t("A requirement to pay a loan installment", "Yêu cầu trả một kỳ nợ"),
      ],
    ].map(([prompt, correct, a, b, c]) => one(prompt!, correct!, a!, b!, c!)),
  },
  {
    key: "identify-a-valid-denominator",
    cases: accessRows.map(([invited, access, attempted, verified]) =>
      one(
        t(
          `A study finds ${access} with access among ${invited} eligible shops. ${attempted} attempt and ${verified} complete with verification. Which ratio shows end-to-end verified use among eligible shops?`,
          `Khảo sát có ${invited} quầy đủ điều kiện, ${access} quầy tiếp cận được, ${attempted} thử và ${verified} hoàn tất xác minh. Tỷ lệ dùng đã xác minh từ đầu đến cuối trong số đủ điều kiện là phép chia nào?`,
        ),
        t(`${verified}/${invited}`, `${verified}/${invited}`),
        t(`${access}/${invited}`, `${access}/${invited}`),
        t(`${attempted}/${access}`, `${attempted}/${access}`),
        t(`${verified}/${attempted}`, `${verified}/${attempted}`),
      ),
    ),
  },
];

export const ecosystemMediumCases = [
  {
    key: "distinguish-fills-from-order-size",
    cases: [
      [90, 25, 31_200, 35, 31_400],
      [120, 40, 24_500, 55, 24_800],
      [70, 20, 52_000, 30, 53_400],
      [150, 45, 18_600, 65, 18_900],
      [85, 30, 45_050, 40, 45_450],
      [110, 36, 21_800, 50, 22_100],
    ].map(([order = 0, a = 0, pa = 0, b = 0, pb = 0]) => {
      const filled = a + b;
      const value = a * pa + b * pb;
      return both(
        t(
          `A broker receives an order for ${order} units. It confirms ${a} filled at ${en.format(pa)} VND and ${b} at ${en.format(pb)} VND. Ignore fees. Which two figures can the report verify?`,
          `Môi giới nhận lệnh ${order} đơn vị. Đã xác nhận khớp ${a} ở giá ${vi.format(pa)} đồng và ${b} ở giá ${vi.format(pb)} đồng. Bỏ qua phí. Hai số nào được xác nhận?`,
        ),
        t(
          `${filled} units executed and ${order - filled} not confirmed as filled.`,
          `Đã khớp ${filled} và còn ${order - filled} đơn vị chưa xác nhận khớp.`,
        ),
        t(
          `Executed value is ${en.format(value)} VND.`,
          `Giá trị khớp là ${vi.format(value)} đồng.`,
        ),
        t(
          `All ${order} ordered units have been executed and settled.`,
          `Cả ${order} đơn vị đặt đã khớp và quyết toán.`,
        ),
        t(
          `Executed value is ${en.format(order * pa)} VND because the entire order takes the first price.`,
          `Giá trị khớp là ${vi.format(order * pa)} đồng vì cả lệnh dùng giá đầu.`,
        ),
      );
    }),
  },
  {
    key: "check-stage-specific-usage",
    cases: accessRows
      .slice(0, 6)
      .map(([invited, access, attempted, verified]) =>
        both(
          t(
            `A route study has ${invited} eligible shops, ${access} with access, ${attempted} attempts and ${verified} verified completions. Which two comparisons use the requested stages correctly?`,
            `Khảo sát kênh có ${invited} quầy đủ điều kiện, ${access} tiếp cận, ${attempted} thử và ${verified} hoàn tất xác minh. Hai phép so nào dùng đúng các bước?`,
          ),
          t(
            `Attempt among shops with access is ${attempted}/${access}.`,
            `Tỷ lệ thử trong số tiếp cận là ${attempted}/${access}.`,
          ),
          t(
            `Verified completion among attempts is ${verified}/${attempted}.`,
            `Tỷ lệ hoàn tất xác minh trong số thử là ${verified}/${attempted}.`,
          ),
          t(
            `Verified completion among attempts is ${verified}/${invited}.`,
            `Tỷ lệ hoàn tất xác minh trong số thử là ${verified}/${invited}.`,
          ),
          t(
            "Existing access proves payment completion for everyone who can log in.",
            "Có quyền vào là chứng minh mọi người đăng nhập được đều thanh toán xong.",
          ),
        ),
      ),
  },
  {
    key: "match-evidence-to-the-owner",
    cases: [
      [
        t("provider payout", "khoản nhà cung cấp chuyển về"),
        t("a dated batch reference", "mã lô kèm ngày"),
        t(
          "a matching credit on the merchant's account",
          "khoản ghi có khớp trên tài khoản bên bán",
        ),
      ],
      [
        t("partial stock execution", "khớp một phần lệnh cổ phiếu"),
        t("a broker's fill report with prices", "báo khớp có giá từ môi giới"),
        t(
          "the time and quantity recorded per fill",
          "giờ và lượng ghi theo từng lượt khớp",
        ),
      ],
      [
        t("remittance receipt", "tiền chuyển được nhận"),
        t(
          "the delivered amount in the receiving currency",
          "số thực nhận bằng tiền bên nhận",
        ),
        t(
          "the trace connecting the sender's order to the recipient's record",
          "mã đối chiếu lệnh gửi với chứng từ bên nhận",
        ),
      ],
      [
        t("paid policy claim", "khoản bồi thường bảo hiểm đã chi"),
        t(
          "the insurer's claim payment reference",
          "mã chi bồi thường của bên bảo hiểm",
        ),
        t(
          "the matched receipt in the beneficiary's account",
          "khoản nhận khớp trên tài khoản người hưởng",
        ),
      ],
      [
        t("credit disbursement", "giải ngân khoản vay"),
        t(
          "the lender's disbursement record",
          "chứng từ giải ngân của bên cho vay",
        ),
        t(
          "the matching amount and date in the borrower's account",
          "số tiền và ngày khớp trên tài khoản khách vay",
        ),
      ],
      [
        t("settled securities trade", "giao dịch chứng khoán đã quyết toán"),
        t("a cash settlement entry", "bút toán tiền khi quyết toán"),
        t(
          "the corresponding record of securities delivery",
          "chứng từ giao tài sản tương ứng",
        ),
      ],
    ].map(([[label, name], a, b]) =>
      both(
        t(
          `Which two pieces of evidence would directly support recording a ${label}?`,
          `Hai chứng từ nào trực tiếp giúp xác nhận ${name}?`,
        ),
        a,
        b,
        t(
          "How many people visited the app store page.",
          "Số người xem trang giới thiệu ứng dụng.",
        ),
        t(
          "The requested amount on an unconfirmed screen, without any dated records.",
          "Số đề nghị trên màn hình chưa xác nhận, không có chứng từ kèm ngày.",
        ),
      ),
    ),
  },
];

export const ecosystemHardCases = [
  {
    key: "equalize-net-remittance-amounts",
    cases: [
      [100, 4, 24_900, 15_000, 0, 23_800, 0],
      [150, 7, 25_000, 11_000, 2, 24_300, 0],
      [120, 2, 25_100, 12_000, 0, 24_650, 25_000],
      [250, 5, 24_800, 36_000, 0, 24_200, 19_000],
      [160, 0, 24_100, 7800, 2, 24_650, 36_000],
      [90, 3, 24_900, 12_000, 0, 23_950, 9500],
    ].map(
      ([
        budget = 0,
        sendA = 0,
        rateA = 0,
        feeA = 0,
        sendB = 0,
        rateB = 0,
        feeB = 0,
      ]) => {
        const a = (budget - sendA) * rateA - feeA;
        const b = (budget - sendB) * rateB - feeB;
        const [ansA, ansAVi] = vnd(a);
        const [ansB, ansBVi] = vnd(b);
        const winner = a > b ? "A" : "B";
        const [difference, chenh] = vnd(Math.abs(a - b));
        return both(
          t(
            `The sender can spend ${budget} USD in total. A deducts ${sendA} USD, uses ${en.format(rateA)} VND/USD, then deducts ${en.format(feeA)} VND at receipt. B deducts ${sendB} USD, uses ${en.format(rateB)} VND/USD and deducts ${en.format(feeB)} VND at receipt. Delivery dates are equal. Which two claims hold?`,
            `Người gửi được chi tổng cộng ${budget} USD. A trừ ${sendA} USD, đổi theo ${vi.format(rateA)} đồng/USD, rồi trừ ${vi.format(feeA)} đồng lúc nhận. B trừ ${sendB} USD, đổi theo ${vi.format(rateB)} đồng/USD và trừ ${vi.format(feeB)} đồng lúc nhận. Ngày giao tiền như nhau. Hai nhận định nào đúng?`,
          ),
          t(
            `The net amounts are ${ansA} with A and ${ansB} with B.`,
            `Thực nhận là ${ansAVi} với A và ${ansBVi} với B.`,
          ),
          t(
            `Quote ${winner} delivers ${difference} more.`,
            `Phương án ${winner} chuyển đến người nhận nhiều hơn ${chenh}.`,
          ),
          t(
            "The provider with the higher exchange rate always delivers more regardless of fees.",
            "Phương án có tỷ giá cao hơn luôn chuyển được nhiều hơn, bất kể phí.",
          ),
          t(
            "The sender spends the fixed budget plus both providers' quoted fees.",
            "Người gửi chi thêm phí của cả hai bên ngoài hạn mức đã cho.",
          ),
        );
      },
    ),
  },
  {
    key: "reconcile-gross-net-and-verified-receipt",
    cases: [
      [620_000, 20_000, 48_000, 480_000],
      [780_000, 34_000, 60_000, 530_000],
      [430_000, 18_000, 32_000, 290_000],
      [960_000, 55_000, 41_000, 770_000],
      [730_000, 26_000, 49_000, 620_000],
      [890_000, 42_000, 38_000, 640_000],
    ].map(([gross = 0, fee = 0, reserve = 0, bank = 0]) => {
      const net = gross - fee - reserve;
      return both(
        t(
          `A provider's dated batch shows ${en.format(gross)} VND eligible value, ${en.format(fee)} fee and ${en.format(reserve)} reserve withheld. The bank shows ${en.format(bank)} VND matched receipts at the same cutoff. Which two statements correctly isolate the issue?`,
          `Lô có ngày của nhà cung cấp ghi ${vi.format(gross)} đồng đủ điều kiện, phí ${vi.format(fee)} và giữ lại ${vi.format(reserve)} đồng dự phòng. Tại cùng mốc, ngân hàng ghi ${vi.format(bank)} đồng đã khớp. Hai nhận định nào tách đúng phần vướng?`,
        ),
        t(
          `The batch suggests a net amount of ${en.format(net)} VND.`,
          `Bảng kê lô cho thấy số ròng dự kiến ${vi.format(net)} đồng.`,
        ),
        t(
          `A difference of ${en.format(net - bank)} VND still needs item-level verification.`,
          `Chênh ${vi.format(net - bank)} đồng vẫn cần kiểm từng giao dịch.`,
        ),
        t(
          `The entire gross-minus-receipt difference is definitely a provider fee.`,
          `Toàn bộ chênh giữa giá trị gộp và thực nhận chắc chắn là phí nhà cung cấp.`,
        ),
        t(
          "The approved or eligible total is the verified bank receipt.",
          "Tổng được duyệt hoặc đủ điều kiện cũng là tiền đã xác minh vào ngân hàng.",
        ),
      );
    }),
  },
  {
    key: "compare-access-and-completion-under-selection",
    cases: [
      [12, 11, 5, 10, 8],
      [20, 17, 7, 15, 10],
      [16, 14, 5, 11, 9],
      [25, 21, 9, 18, 13],
      [18, 16, 8, 13, 11],
      [30, 27, 12, 24, 15],
      [22, 19, 7, 17, 11],
    ].map(([n = 0, a = 0, outcomeA = 0, b = 0, outcomeB = 0]) =>
      both(
        t(
          `Two non-random routes each have ${n} eligible shops. A offers access to ${a} and verifies ${outcomeA} outcomes. B offers access to ${b} and verifies ${outcomeB}. Which two observations can guide a follow-up?`,
          `Hai nhóm không chọn ngẫu nhiên, mỗi nhóm có ${n} quầy đủ điều kiện. A cho ${a} quầy tiếp cận, xác minh ${outcomeA} kết quả. B cho ${b} quầy tiếp cận, xác minh ${outcomeB}. Hai quan sát nào giúp chọn bước sau?`,
        ),
        t(
          "A has wider access on this roster; B has more verified outcomes among eligible shops.",
          "Trong danh sách này, A tiếp cận rộng hơn; B có nhiều kết quả xác minh hơn trong số đủ điều kiện.",
        ),
        t(
          "Check group composition and barriers between access and completion before attributing an effect to the route.",
          "Kiểm cơ cấu quầy và trở ngại từ tiếp cận đến hoàn thành trước khi quy tác động cho kênh.",
        ),
        t(
          "A has proven better end-to-end performance because its access count is higher.",
          "A đã chứng minh dùng từ đầu đến cuối tốt hơn vì nhiều quầy tiếp cận hơn.",
        ),
        t(
          "The observed difference is a causal effect in the full market.",
          "Chênh lệch quan sát là tác động nhân quả trên cả thị trường.",
        ),
      ),
    ),
  },
];
