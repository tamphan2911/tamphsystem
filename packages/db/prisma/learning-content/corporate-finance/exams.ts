import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { corporateFinanceId as id } from "./textbook";

export type FinanceExamKind = "MIDTERM" | "FINAL";
export const financeFinalScope = [
  "foundations",
  "time-value",
  "capital-budgeting",
  "project-risk",
  "valuation",
  "financing-structure",
  "liquidity",
].map((key) => `${id}-${key}`);
export const financeMidtermScope = financeFinalScope.slice(0, 5);
export const financeExamId = (kind: FinanceExamKind) =>
  `${id}-${kind.toLowerCase()}`;

const fmt = (n: number) => p(n.toFixed(2), n.toFixed(2).replace(".", ","));
const pct = (n: number) => {
  const [en, vi] = fmt(n);
  return p(`${en}%`, `${vi}%`);
};
const money = (n: number) => {
  const [en, vi] = fmt(n);
  return p(`${en} million VND`, `${vi} triệu đồng`);
};
const attach = (label: Text, value: Text) =>
  p(`${label[0]}: ${value[0]}`, `${label[1]}: ${value[1]}`);
const card = (en: string, vi: string, result: Text): Pair => [
  p(en, vi),
  result,
];
const questions = (fn: (n: number) => ReturnType<typeof one>) =>
  Array.from({ length: 10 }, (_, i) => fn(i + 1));
const cards = (fn: (n: number) => Pair) =>
  Array.from({ length: 5 }, (_, i) => fn(i + 1));

function pools(kind: FinanceExamKind) {
  const final = kind === "FINAL";
  const a = final ? 2 : 1;
  const names = final
    ? p("an equipment dealer", "một doanh nghiệp bán thiết bị")
    : p("a packaging workshop", "một xưởng đóng gói");
  const bank = (
    i: number,
    easy: ReturnType<typeof questions>,
    medium: Pair[],
    hard: ReturnType<typeof questions>,
    diagnose: Pair[],
  ) =>
    analyticsPool(financeFinalScope[i]!, {
      easy: [{ key: "interpret", cases: easy }],
      medium: [],
      hard: [{ key: "apply", cases: hard }],
      match: medium,
      diagnose,
    });

  const foundations = bank(
    0,
    questions((n) => {
      const inventory = 3 * n + 30 * a,
        receivables = 2 * n + 12,
        payable = n + 10;
      return one(
        p(
          `At ${names[0]}, operating inventory is ${inventory}, trade receivables ${receivables}, and trade payables ${payable}. Cash and bank debt are excluded. What is operating working capital?`,
          `Tại ${names[1]}, tồn kho hoạt động ${inventory}, phải thu khách hàng ${receivables}, phải trả người bán ${payable}. Không tính tiền và nợ ngân hàng. Vốn lưu động hoạt động là bao nhiêu?`,
        ),
        money(inventory + receivables - payable),
        money(inventory + receivables),
        money(inventory - receivables - payable),
        money(inventory + receivables + payable),
      );
    }),
    cards((n) => {
      const sales = 80 * a + 10 * n,
        collections = sales - 4 * n;
      return card(
        `Credit sales ${sales}; collections ${collections}; no write-offs or other receivable changes`,
        `Bán chịu ${sales}; thu ${collections}; không xóa nợ hay thay đổi phải thu khác`,
        attach(p("Receivables increase", "Phải thu tăng"), money(4 * n)),
      );
    }),
    questions((n) => {
      const afterTax = 70 * a + n,
        dep = 16,
        capex = 23,
        change = 2 * n + 3;
      return both(
        p(
          `At ${names[0]}, after-tax operating profit is ${afterTax}, depreciation ${dep}, cash capex ${capex}, and operating working capital rises ${change}. With no other adjustments, which two conclusions fit?`,
          `Tại ${names[1]}, lợi nhuận hoạt động sau thuế ${afterTax}, khấu hao ${dep}, chi đầu tư ${capex}, vốn lưu động hoạt động tăng ${change}. Không điều chỉnh khoản khác. Hai kết luận nào đúng?`,
        ),
        attach(
          p("Free cash flow to the firm", "Dòng tiền tự do cho doanh nghiệp"),
          money(afterTax + dep - capex - change),
        ),
        p(
          "The working capital increase absorbs cash",
          "Vốn lưu động tăng làm giảm tiền",
        ),
        attach(
          p("Free cash flow to the firm", "Dòng tiền tự do cho doanh nghiệp"),
          money(afterTax - dep - capex + change),
        ),
        p(
          "The purchase of long-lived assets is already deducted from after-tax operating profit as a cash payment",
          "Tiền mua tài sản dài hạn đã được trừ khỏi lợi nhuận sau thuế như một khoản chi",
        ),
      );
    }),
    cards((n) => {
      const amount = 8 + n;
      return card(
        `Cash equipment spending of ${amount} and a new loan of ${amount + 5 * a}; all else unchanged`,
        `Chi mua thiết bị ${amount} và vay mới ${amount + 5 * a}; các khoản khác không đổi`,
        attach(p("FCFF decreases", "FCFF giảm"), money(amount)),
      );
    }),
  );

  const time = bank(
    1,
    questions((n) => {
      const principal = a * 100 + 8 * n;
      return one(
        p(
          `A fund starts at ${principal} million and earns an effective 8% in each of two years. No extra cash moves. What is the final value?`,
          `Quỹ có ${principal} triệu ban đầu, sinh lời hiệu dụng 8% mỗi năm trong hai năm. Không nộp hay rút thêm. Giá trị cuối kỳ là bao nhiêu?`,
        ),
        money(principal * 1.08 ** 2),
        money(principal * 1.16),
        money(principal * 1.08),
        money(principal / 1.08 ** 2),
      );
    }),
    cards((n) => {
      const principal = 110 * a + 10 * n;
      return card(
        `Pay ${principal} one year from now; the annual effective rate is 10%`,
        `Trả ${principal} sau một năm; lãi suất hiệu dụng năm 10%`,
        attach(p("Present cost", "Chi phí hiện tại"), money(principal / 1.1)),
      );
    }),
    questions((n) => {
      const principal = (final ? 210 : 50) + 10 * n,
        payment = principal * 0.1;
      return both(
        p(
          `A loan of ${principal} million charges 1% per month. The first payment is ${payment} at the end of month 1. Which principal and month-2 interest figures are correct?`,
          `Khoản vay ${principal} triệu chịu lãi 1%/tháng. Cuối tháng 1 trả ${payment}. Gốc cuối tháng 1 và lãi tháng 2 nào đúng?`,
        ),
        attach(
          p("Ending principal", "Gốc cuối tháng 1"),
          money(principal * 1.01 - payment),
        ),
        attach(
          p("Month-2 interest", "Lãi tháng 2"),
          money((principal * 1.01 - payment) * 0.01),
        ),
        attach(
          p("Ending principal", "Gốc cuối tháng 1"),
          money(principal - payment),
        ),
        attach(p("Month-2 interest", "Lãi tháng 2"), money(principal * 0.01)),
      );
    }),
    cards((n) => {
      const coupon = 4 * a + n;
      return card(
        `A level perpetuity pays ${coupon} first at year-end; effective annual discount rate 10%`,
        `Dòng tiền vĩnh viễn trả đều ${coupon}, lần đầu cuối năm; tỷ lệ chiết khấu hiệu dụng năm 10%`,
        attach(p("Present value", "Giá trị hiện tại"), money(coupon / 0.1)),
      );
    }),
  );

  const investment = bank(
    2,
    questions((n) => {
      const initial = 60 * a + 5 * n;
      const pay = initial + 22;
      return one(
        p(
          `A project spends ${initial} now and receives ${pay} in one year, with no other flows. Its required return is 10%. What is NPV?`,
          `Dự án chi ${initial} hôm nay, thu ${pay} sau một năm, không có dòng khác. Tỷ suất yêu cầu 10%. NPV bằng bao nhiêu?`,
        ),
        money(pay / 1.1 - initial),
        money(pay - initial),
        money((pay - initial) / 1.1),
        money(pay / 1.1),
      );
    }),
    cards((n) => {
      const price = 30 * a + n * 5;
      return card(
        `Asset sale at ${price} with a zero tax basis and a 20% tax on the gain`,
        `Bán tài sản giá ${price}, giá trị còn lại tính thuế bằng 0, thuế trên lãi bán là 20%`,
        attach(
          p("After-tax proceeds", "Tiền bán sau thuế"),
          money(price * 0.8),
        ),
      );
    }),
    questions((n) => {
      const price = 20 * a + n * 4,
        recovery = 8 + n;
      return both(
        p(
          `The project releases working capital of ${recovery} and sells a zero-basis asset for ${price} in year 3. Tax on gain is 20%. Which two additions to recurring year-3 operating cash belong?`,
          `Ở năm 3, dự án thu hồi vốn lưu động ${recovery} và bán tài sản có giá trị tính thuế bằng 0 với giá ${price}. Thuế trên lãi bán 20%. Cộng thêm hai khoản nào vào dòng tiền hoạt động thường xuyên năm 3?`,
        ),
        attach(p("Net sale", "Tiền bán ròng"), money(price * 0.8)),
        attach(
          p("Working capital recovery", "Vốn lưu động thu hồi"),
          money(recovery),
        ),
        attach(p("Net sale", "Tiền bán ròng"), money(price)),
        p(
          "A second deduction for the original time-zero working capital",
          "Trừ một lần nữa khoản vốn lưu động đã ghi ở kỳ 0",
        ),
      );
    }),
    cards((n) => {
      const sales = 2 * a * n + 20;
      return card(
        `Replacement saves ${sales} annually but gives up rent of ${a + n}; both amounts are before tax and exclude depreciation`,
        `Thay thiết bị tiết kiệm ${sales} mỗi năm nhưng mất tiền thuê ${a + n}; cả hai khoản trước thuế, chưa tính khấu hao`,
        attach(
          p("Increase in pretax cash margin", "Phần tăng dòng tiền trước thuế"),
          money(sales - (a + n)),
        ),
      );
    }),
  );

  const risk = bank(
    3,
    questions((n) => {
      const cash = 40 * a + 4 * n;
      return one(
        p(
          `A project has NPV ${cash} with probability 75% and NPV −${cash} with probability 25%. What is expected NPV?`,
          `Dự án có NPV ${cash} với xác suất 75% và NPV −${cash} với xác suất 25%. NPV kỳ vọng bằng bao nhiêu?`,
        ),
        money(cash / 2),
        money(0),
        money(cash * 0.75),
        money(cash),
      );
    }),
    cards((n) => {
      const price = n + 5 * a;
      return card(
        `Fixed cash cost ${price * 26}, contribution ${price} per unit; depreciation ${price * n}`,
        `Định phí bằng tiền ${price * 26}, đóng góp mỗi đơn vị ${price}, khấu hao ${price * n}`,
        attach(
          p("Accounting break-even units", "Sản lượng hòa vốn kế toán"),
          fmt(26 + n),
        ),
      );
    }),
    questions((n) => {
      const beta = 0.5 + 0.1 * n;
      const premium = a + 5;
      return both(
        p(
          `The market risk premium is ${premium}%, the risk-free rate is 4%, and asset beta is ${beta.toFixed(1)}. A supervisor calls this beta the probability of a loss. Which two conclusions are correct?`,
          `Phần bù rủi ro thị trường ${premium}%, lãi suất phi rủi ro 4%, beta tài sản ${beta.toFixed(1).replace(".", ",")}. Có ý kiến coi beta là xác suất lỗ. Hai kết luận nào đúng?`,
        ),
        attach(
          p("CAPM required return", "Tỷ suất yêu cầu theo CAPM"),
          pct(4 + beta * premium),
        ),
        p(
          "Beta measures market sensitivity, not loss probability",
          "Beta đo độ nhạy với thị trường, không phải xác suất lỗ",
        ),
        attach(
          p("CAPM required return", "Tỷ suất yêu cầu theo CAPM"),
          pct(beta * premium),
        ),
        p(
          "Beta is the fraction of states where realized return is negative",
          "Beta là tỷ lệ trạng thái có tỷ suất thực tế âm",
        ),
      );
    }),
    cards((n) => {
      const expectedMarket = 7 + n + a;
      return card(
        `Risk-free rate 3%; market expected return ${expectedMarket}%; portfolio beta 0.8`,
        `Lãi suất phi rủi ro 3%; tỷ suất thị trường kỳ vọng ${expectedMarket}%; beta danh mục 0,8`,
        attach(
          p("CAPM required return", "Tỷ suất yêu cầu theo CAPM"),
          pct(3 + 0.8 * (expectedMarket - 3)),
        ),
      );
    }),
  );

  const valuation = bank(
    4,
    questions((n) => {
      const operating = a * 150 + n * 20,
        cash = n + 12,
        debt = 40 + n;
      return one(
        p(
          `Operating assets at ${names[0]} are valued at ${operating}, excluding ${cash} of excess cash. Market debt is ${debt}; no other claims exist. What is common equity worth?`,
          `Tài sản hoạt động tại ${names[1]} trị giá ${operating}, chưa gồm ${cash} tiền dư. Giá trị thị trường của nợ là ${debt}; không có quyền đòi khác. Vốn cổ phần thường trị giá bao nhiêu?`,
        ),
        money(operating + cash - debt),
        money(operating - debt),
        money(operating + cash),
        money(operating - cash - debt),
      );
    }),
    cards((n) => {
      const w = 0.1 + 0.05 * n;
      const weight = (w * 100).toFixed(0);
      return card(
        `Debt weight ${weight}%, after-tax debt cost 6%, equity cost ${11 + a}%`,
        `Tỷ trọng nợ ${weight}%, chi phí nợ sau thuế 6%, chi phí vốn cổ phần ${11 + a}%`,
        attach(p("WACC", "WACC"), pct(w * 6 + (1 - w) * (11 + a))),
      );
    }),
    questions((n) => {
      const latest = n + 10 * a;
      const g = final ? 0.03 : 0.02;
      const rate = 0.12;
      return both(
        p(
          `The explicit FCFF ends in year 4 at ${latest}, then grows ${g * 100}% per year perpetually. WACC is 12%. Which two steps are correct?`,
          `FCFF dự báo chi tiết đến năm 4 là ${latest}, sau đó tăng đều ${g * 100}% mỗi năm. WACC 12%. Hai bước nào đúng?`,
        ),
        attach(
          p("Terminal value at year 4", "Giá trị cuối năm 4"),
          money((latest * (1 + g)) / (rate - g)),
        ),
        p(
          "Discount terminal value for four periods and keep year-4 cash separate",
          "Chiết khấu giá trị cuối kỳ qua bốn kỳ, tính riêng dòng tiền năm 4",
        ),
        attach(
          p("Terminal value at year 4", "Giá trị cuối năm 4"),
          money(latest / (rate - g)),
        ),
        p(
          "Add year-5 cash again as an explicit flow",
          "Cộng riêng dòng tiền năm 5 một lần nữa",
        ),
      );
    }),
    cards((n) => {
      const rate = 5 + n + 2 * a;
      return card(
        `New debt cost ${rate}% before tax; a deduction is fully usable at 25%`,
        `Chi phí vay mới trước thuế ${rate}%; dùng được đầy đủ khoản khấu trừ tại thuế suất 25%`,
        attach(
          p("After-tax debt cost", "Chi phí nợ sau thuế"),
          pct(rate * 0.75),
        ),
      );
    }),
  );

  if (!final) return [foundations, time, investment, risk, valuation];

  const structure = bank(
    5,
    questions((n) => {
      const gross = 100 + 25 * n;
      return one(
        p(
          `An equity issue raises gross proceeds ${gross} million and incurs a 4% upfront fee. What net cash can the company use?`,
          `Đợt phát hành thu ${gross} triệu trước phí và chịu phí ban đầu 4%. Công ty dùng được bao nhiêu tiền ròng?`,
        ),
        money(gross * 0.96),
        money(gross),
        money(gross * 1.04),
        money(gross * 0.04),
      );
    }),
    cards((n) => {
      const borrowed = 50 * n + 100;
      return card(
        `Loan principal ${borrowed}; annual interest 8%; full tax deduction at 25% this year`,
        `Nợ gốc ${borrowed}; lãi năm 8%; dùng đầy đủ khoản khấu trừ năm nay tại thuế suất 25%`,
        attach(
          p("Tax cash saved this year", "Tiền thuế giảm năm nay"),
          money(borrowed * 0.08 * 0.25),
        ),
      );
    }),
    questions((n) => {
      const principal = 25 + n,
        cash = 30 + n;
      return both(
        p(
          `EBIT is 30 and interest is 8. The business has ${cash} million cash before interest and principal; ${principal} of principal is due. Which two conclusions fit?`,
          `EBIT bằng 30, lãi vay bằng 8. Tiền trước trả lãi và gốc là ${cash} triệu; phải trả gốc ${principal}. Hai kết luận nào đúng?`,
        ),
        p("EBIT covers interest 3.75 times", "EBIT gấp 3,75 lần lãi vay"),
        attach(p("Cash shortfall", "Tiền thiếu"), money(principal + 8 - cash)),
        p(
          "Positive interest coverage guarantees payment",
          "Trang trải được lãi theo EBIT bảo đảm trả đúng hạn",
        ),
        p(
          "Exclude principal because it is not an income-statement expense",
          "Bỏ qua tiền gốc vì đó không phải chi phí trong báo cáo kết quả",
        ),
      );
    }),
    cards((n) => {
      const issued = 20 * n;
      return card(
        `A holder owns 15% before a ${issued}-share rights issue and wants the same share afterward`,
        `Cổ đông nắm 15% trước khi phát hành quyền mua ${issued} cổ phiếu và muốn giữ nguyên tỷ lệ`,
        attach(
          p(
            "Pro rata subscription in shares",
            "Số cổ phiếu đăng ký theo tỷ lệ",
          ),
          fmt(0.15 * issued),
        ),
      );
    }),
  );

  const liquidity = bank(
    6,
    questions((n) => {
      const opening = 14 + 2 * n,
        required = 25;
      return one(
        p(
          `Opening cash is ${opening}. Collections are 32 and payments total 48. The minimum ending cash is 25. No debt or fees are outstanding. What draw hits the minimum?`,
          `Tiền đầu kỳ ${opening}, tiền thu 32, tổng tiền trả 48. Số dư cuối kỳ tối thiểu 25. Chưa có dư nợ hay phí. Cần rút bao nhiêu để đạt mức tối thiểu?`,
        ),
        money(required - opening - 32 + 48),
        money(opening - 16),
        money(required - opening + 48),
        money(required + 48),
      );
    }),
    cards((n) => {
      const sales = 80 + 10 * n;
      return card(
        `This month's credit sales are ${sales}; last month 100; collect 60% now and 40% one month after sale`,
        `Tháng này bán chịu ${sales}; tháng trước 100; thu 60% trong tháng bán và 40% tháng sau`,
        attach(
          p("Total collections this month", "Tổng thu tháng này"),
          money(0.6 * sales + 0.4 * 100),
        ),
      );
    }),
    questions((n) => {
      const opening = 20 + n;
      return both(
        p(
          `Cash is ${opening} before financing; required reserve is 30. The committed line has 5 undrawn. Which two values follow if the firm draws to reach the minimum where possible?`,
          `Tiền trước tài trợ ${opening}; dự trữ yêu cầu 30. Hạn mức còn rút 5. Nếu cố rút đủ đạt mức tối thiểu trong phạm vi hạn mức, hai kết quả nào đúng?`,
        ),
        attach(
          p("Actual draw", "Số thực rút"),
          money(Math.min(5, 30 - opening)),
        ),
        attach(
          p("Remaining reserve gap", "Thiếu so với dự trữ"),
          money(Math.max(0, 30 - opening - 5)),
        ),
        attach(p("Actual draw", "Số thực rút"), money(6)),
        attach(
          p("Remaining reserve gap", "Thiếu so với dự trữ"),
          money(30 - opening + 5),
        ),
      );
    }),
    cards((n) => {
      const cost = 60 + 2 * n;
      return card(
        `Opening cash 25; collect 40; repay ${cost}, with no other flows or new funding`,
        `Tiền đầu kỳ 25; thu 40; trả ${cost}; không có dòng khác hay vay mới`,
        attach(
          p(
            "Ending cash before extra funding",
            "Tiền cuối kỳ trước khi huy động thêm",
          ),
          money(65 - cost),
        ),
      );
    }),
  );
  return [foundations, time, investment, risk, valuation, structure, liquidity];
}

export function corporateFinanceExam(kind: FinanceExamKind) {
  return composeAssessment(financeExamId(kind), pools(kind), kind);
}
