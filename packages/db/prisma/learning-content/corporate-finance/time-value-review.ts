import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeTimeValueId } from "./time-value";

const vals = [
  [90, 8, 3],
  [120, 10, 4],
  [80, 6, 2],
  [135, 12, 3],
  [150, 9, 5],
] as const;
const fixed = (n: number) => n.toFixed(2);
const number = (n: number) => p(fixed(n), fixed(n).replace(".", ","));
const line = (en: string, vi: string, v: number) =>
  p(`${en} ${fixed(v)}`, `${vi} ${fixed(v).replace(".", ",")}`);
const amounts = (en: string, vi: string) =>
  p(
    `${en} Amounts are in millions of VND; round final amounts to two decimals.`,
    `${vi} Đơn vị: triệu đồng; làm tròn kết quả đến hai chữ số thập phân.`,
  );
const ordinary = p("Ordinary annuity", "Niên kim cuối kỳ");
const due = p("Annuity due", "Niên kim đầu kỳ");
const perpetuity = p("Level perpetuity", "Dòng tiền vĩnh viễn đều");
const dated = p(
  "Uneven dated cash flows",
  "Dòng tiền theo lịch, số tiền không đều",
);
const match: Pair[] = [
  [
    ordinary,
    p(
      "Equal finite payments starting one period from today",
      "Số hữu hạn khoản trả đều, bắt đầu sau một kỳ",
    ),
  ],
  [
    due,
    p(
      "Equal finite payments starting today",
      "Số hữu hạn khoản trả đều, bắt đầu hôm nay",
    ),
  ],
  [
    perpetuity,
    p(
      "Equal payments starting next period and continuing without a final date",
      "Các khoản bằng nhau bắt đầu kỳ sau và không có kỳ cuối",
    ),
  ],
  [
    dated,
    p(
      "Discount each individual payment at its stated date",
      "Chiết khấu từng khoản riêng theo đúng ngày",
    ),
  ],
  [
    p("Effective annual rate", "Lãi suất hiệu dụng năm"),
    p(
      "Growth over one full year including compounding under the convention",
      "Mức tăng trong cả năm có tính ghép lãi theo quy ước",
    ),
  ],
  [
    p("Loan principal repaid", "Phần gốc đã trả"),
    p(
      "The part of a loan payment remaining after subtracting interest for that period",
      "Khoản trả còn lại sau khi trừ số lãi của kỳ",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A deposit due at signing is discounted one year",
      "Chiết khấu một năm khoản phải trả khi ký hôm nay",
    ),
    p(
      "Keep the time-zero amount at full value",
      "Giữ nguyên toàn bộ giá trị khoản tại kỳ 0",
    ),
  ],
  [
    p(
      "The balloon amount at maturity is used for every regular instalment",
      "Dùng số trả lớn khi đáo hạn cho mọi kỳ trả đều",
    ),
    p(
      "Discount only the extra maturity amount separately",
      "Chiết khấu riêng phần trả thêm lúc đáo hạn",
    ),
  ],
  [
    p(
      "A model discounts monthly payments using an effective annual rate directly",
      "Dùng trực tiếp lãi suất hiệu dụng năm để chiết khấu khoản trả tháng",
    ),
    p(
      "Convert to the matching monthly effective rate before discounting",
      "Đổi về lãi suất hiệu dụng tháng trước khi chiết khấu",
    ),
  ],
  [
    p(
      "A growing perpetuity uses a growth rate higher than its discount rate",
      "Dòng tiền vĩnh viễn có tốc độ tăng cao hơn lãi suất chiết khấu",
    ),
    p(
      "Do not report a finite PV from the formula under those assumptions",
      "Không báo PV hữu hạn theo công thức với những giả định đó",
    ),
  ],
  [
    p(
      "Month-two interest uses principal before the first amortizing payment",
      "Tính lãi tháng hai trên số gốc trước lần trả đầu",
    ),
    p(
      "Use the first month's ending principal as the next opening balance",
      "Dùng gốc cuối tháng đầu làm số dư đầu tháng hai",
    ),
  ],
  [
    p(
      "The present-cost winner requires more cash today than is available",
      "Phương án có chi phí hiện tại thấp hơn cần nhiều tiền ngay hơn ngân sách cho phép",
    ),
    p(
      "Distinguish economic cost from the dated funding constraint",
      "Tách kết quả so chi phí với giới hạn vốn tại từng thời điểm",
    ),
  ],
];

const easy = [
  {
    key: "single-pv",
    cases: vals.map(([cash, percent, years]) => {
      const r = percent / 100;
      return one(
        amounts(
          `Receive ${cash} in ${years} years. At an effective annual rate of ${percent}%, what is the value today?`,
          `Sẽ nhận ${cash} sau ${years} năm. Tại lãi suất hiệu dụng năm ${percent}%, giá trị hôm nay bao nhiêu?`,
        ),
        number(cash / (1 + r) ** years),
        number(cash * (1 + r) ** years),
        number(cash / (1 + r)),
        number(cash),
      );
    }),
  },
  {
    key: "single-fv",
    cases: vals.map(([cash, percent, years]) => {
      const r = percent / 100;
      return one(
        amounts(
          `Invest ${cash} now at ${percent}% effective per year for ${years} full years. What is its value then?`,
          `Đầu tư ${cash} hôm nay với lãi suất hiệu dụng ${percent}%/năm trong ${years} năm trọn vẹn. Cuối thời gian đó, khoản tiền có giá trị bao nhiêu?`,
        ),
        number(cash * (1 + r) ** years),
        number(cash * (1 + r * years)),
        number(cash / (1 + r) ** years),
        number(cash),
      );
    }),
  },
  {
    key: "timing",
    cases: [
      one(
        p(
          "Five equal payments are made at year-end beginning one year from now. What series is it?",
          "Có năm khoản trả đều cuối năm, bắt đầu sau một năm. Đây là dòng tiền nào?",
        ),
        ordinary,
        due,
        perpetuity,
        dated,
      ),
      one(
        p(
          "Four equal payments are made at the beginning of four years, including today. What series is it?",
          "Có bốn khoản trả bằng nhau vào đầu bốn năm, khoản đầu trả hôm nay. Đây là dòng tiền nào?",
        ),
        due,
        ordinary,
        perpetuity,
        dated,
      ),
      one(
        p(
          "Equal payments start next year and continue with no specified last date. What is the model?",
          "Các khoản bằng nhau bắt đầu năm sau và không có ngày trả cuối. Đây là mô hình gì?",
        ),
        perpetuity,
        ordinary,
        due,
        dated,
      ),
      one(
        p(
          "A contract has a down payment now and different payments in years 1 and 3. How should it be modeled?",
          "Hợp đồng có khoản trả trước hôm nay và hai khoản khác mức vào năm 1, năm 3. Dùng mô hình nào?",
        ),
        dated,
        ordinary,
        due,
        perpetuity,
      ),
      one(
        p(
          "A comparison is made at signing and a fee is due immediately. How is the fee valued there?",
          "So sánh tại ngày ký và phí phải trả ngay. Tính giá trị của khoản phí tại ngày ký thế nào?",
        ),
        p("At its full amount", "Giữ nguyên số tiền"),
        p("Discount it for one year", "Chiết khấu một năm"),
        p("Discount it for two months", "Chiết khấu hai tháng"),
        p(
          "Exclude it because it is not future cash",
          "Bỏ qua vì không phải dòng tiền tương lai",
        ),
      ),
    ],
  },
  {
    key: "rates",
    cases: [
      one(
        p(
          "12% nominal per year, compounded monthly, gives which periodic rate?",
          "Lãi suất danh nghĩa năm 12%, ghép lãi tháng, tương ứng lãi suất mỗi tháng bao nhiêu?",
        ),
        p("1% per month", "1% mỗi tháng"),
        p("12% per month", "12% mỗi tháng"),
        p("3% per month", "3% mỗi tháng"),
        p("12.68% per month", "12,68% mỗi tháng"),
      ),
      one(
        p(
          "Which action gives the monthly equivalent of an effective annual rate?",
          "Cách nào cho lãi suất tháng tương đương lãi suất hiệu dụng năm?",
        ),
        p(
          "Take the twelfth root of the annual growth factor, then subtract one",
          "Lấy căn bậc 12 của hệ số tăng năm rồi trừ 1",
        ),
        p(
          "Divide the annual rate by twelve exactly in every case",
          "Luôn chia lãi suất năm đúng cho 12",
        ),
        p(
          "Raise the annual rate itself to the twelfth power",
          "Lấy lũy thừa bậc 12 của riêng lãi suất năm",
        ),
        p(
          "Use the annual rate directly each month",
          "Dùng thẳng lãi suất năm cho từng tháng",
        ),
      ),
      one(
        p(
          "Which balance determines interest this month in an ordinary amortizing schedule?",
          "Trong lịch trả nợ đều, dùng số dư nào để tính lãi tháng này?",
        ),
        p("Opening principal for the month", "Dư nợ gốc đầu tháng"),
        p("Always the original amount borrowed", "Luôn dùng gốc vay ban đầu"),
        p(
          "The final balance after full repayment",
          "Dư nợ cuối cùng sau khi trả hết",
        ),
        p(
          "Total payments over the entire contract",
          "Tổng tiền trả trong cả hợp đồng",
        ),
      ),
      one(
        p(
          "What condition must hold in the unit's growing perpetuity formula?",
          "Công thức dòng tiền vĩnh viễn tăng đều trong bài cần điều kiện nào?",
        ),
        p(
          "Discount rate exceeds growth",
          "Lãi suất chiết khấu lớn hơn tốc độ tăng",
        ),
        p(
          "Growth equals discount rate",
          "Tốc độ tăng bằng lãi suất chiết khấu",
        ),
        p(
          "Growth exceeds discount rate",
          "Tốc độ tăng lớn hơn lãi suất chiết khấu",
        ),
        p(
          "The first payment was already received and omitted from the model",
          "Khoản đầu đã nhận và bị bỏ khỏi mô hình",
        ),
      ),
      one(
        p(
          "Which method leaves the principal outstanding until a final payment?",
          "Lịch trả nào giữ nguyên nợ gốc đến lần trả cuối?",
        ),
        p(
          "Interest-only before maturity, with principal due at maturity",
          "Chỉ trả lãi trước đáo hạn, trả gốc khi đáo hạn",
        ),
        p(
          "Fully amortizing equal payments in the stated example",
          "Trả đều và giảm dần gốc đến hết như ví dụ",
        ),
        p("Pay every instalment as principal only", "Mỗi kỳ chỉ trả gốc"),
        p("Pay the full principal at the start", "Trả hết gốc ngay ban đầu"),
      ),
    ],
  },
];

const medium = [
  {
    key: "rate-pair",
    cases: vals.map(([, percent]) => {
      const month = percent / 12;
      return both(
        p(
          `A ${percent}% nominal annual rate is compounded monthly. Which two approximate percentage rates are right?`,
          `Lãi suất danh nghĩa năm ${percent}%, ghép lãi tháng. Hai mức phần trăm gần đúng nào đúng?`,
        ),
        line(
          "The monthly percent rate is",
          "Lãi suất tháng tính theo phần trăm là",
          month,
        ),
        line(
          "The effective annual percent rate is",
          "Lãi suất hiệu dụng năm tính theo phần trăm là",
          100 * ((1 + month / 100) ** 12 - 1),
        ),
        line(
          "The monthly percent rate is",
          "Lãi suất tháng tính theo phần trăm là",
          percent,
        ),
        line(
          "The effective annual percent rate is",
          "Lãi suất hiệu dụng năm tính theo phần trăm là",
          percent,
        ),
      );
    }),
  },
  {
    key: "annuity-timing",
    cases: vals.map(([base, percent, n]) => {
      const r = percent / 100,
        c = base / 10,
        pv = (c * (1 - (1 + r) ** -n)) / r;
      return both(
        amounts(
          `${n} equal payments of ${c} are due either at year-end or at the start of each year. The rate is ${percent}% effective annually. Which two present costs are correct?`,
          `Có ${n} khoản bằng nhau ${String(c).replace(".", ",")}, trả vào cuối năm hoặc đầu năm. Lãi suất hiệu dụng năm ${percent}%. Hai chi phí hiện tại nào đúng?`,
        ),
        line("End-of-year plan:", "Phương án cuối năm:", pv),
        line("Beginning-of-year plan:", "Phương án đầu năm:", pv * (1 + r)),
        line("End-of-year plan:", "Phương án cuối năm:", pv * (1 + r)),
        line("Beginning-of-year plan:", "Phương án đầu năm:", pv),
      );
    }),
  },
  {
    key: "loan-row",
    cases: vals.map(([principal, percent, payment]) => {
      const rate = percent / 100 / 12,
        interest = principal * rate;
      return both(
        amounts(
          `Loan opening principal is ${principal}; the rate is ${percent}% nominal, compounded monthly. This month's end payment is ${payment}. Which two amounts are correct?`,
          `Gốc đầu tháng ${principal}; lãi suất danh nghĩa năm ${percent}%, ghép lãi tháng. Cuối tháng trả ${payment}. Hai khoản nào đúng?`,
        ),
        line("Interest is", "Lãi tháng là", interest),
        line("Principal repaid is", "Gốc đã trả là", payment - interest),
        line("Interest is", "Lãi tháng là", (principal * percent) / 100),
        line("Principal repaid is", "Gốc đã trả là", payment),
      );
    }),
  },
  {
    key: "models",
    cases: [
      both(
        p(
          "What belongs on a timeline for uneven payments? Choose two.",
          "Khi lập trục thời gian cho lịch trả không đều, cần ghi hai điều nào?",
        ),
        p("Each amount's actual date", "Ngày thực trả của từng khoản"),
        p("The comparison date", "Ngày quy đổi để so sánh"),
        p(
          "Always the same amount regardless of contract",
          "Luôn ghi cùng một số tiền dù hợp đồng thế nào",
        ),
        p(
          "A fictional payment in every gap",
          "Thêm khoản thanh toán không có thật vào mỗi kỳ trống",
        ),
      ),
      both(
        p(
          "What changes when equal payments move from year-end to the year's start at a positive discount rate?",
          "Khi chuyển khoản trả đều từ cuối năm sang đầu năm với lãi suất chiết khấu dương, hai nhận định nào đúng?",
        ),
        p(
          "Each payment has one fewer discount period",
          "Mỗi khoản bớt một kỳ chiết khấu",
        ),
        p("The present cost rises", "Chi phí hiện tại tăng"),
        p("Each nominal amount doubles", "Số tiền theo hợp đồng tăng gấp đôi"),
        p(
          "The comparison date moves later by one year",
          "Ngày so sánh lùi thêm một năm",
        ),
      ),
      both(
        p(
          "What two checks help verify a fully amortizing no-fee loan?",
          "Hai phép kiểm tra nào phù hợp với khoản vay trả hết gốc, không phí?",
        ),
        p(
          "Closing balance is near zero at maturity",
          "Dư nợ cuối lịch gần bằng 0",
        ),
        p(
          "Total payments minus original principal equals interest",
          "Tổng tiền trả trừ gốc ban đầu bằng tổng lãi",
        ),
        p(
          "Each payment pays exactly the same interest",
          "Mỗi kỳ trả đúng cùng một số lãi",
        ),
        p(
          "Month-two interest uses month-zero principal",
          "Lãi tháng hai dùng gốc lúc bắt đầu vay",
        ),
      ),
      both(
        p(
          "What are two things a higher discount rate does for a plan with a positive immediate payment and fixed later costs?",
          "Lãi suất chiết khấu cao hơn ảnh hưởng thế nào đến lịch có khoản dương trả ngay và các khoản chi sau cố định?",
        ),
        p(
          "Reduces the PV of later positive costs",
          "Giảm giá trị hiện tại của khoản chi sau",
        ),
        p(
          "Leaves the immediate amount at full value",
          "Giữ nguyên giá trị khoản trả ngay",
        ),
        p(
          "Reduces contractual future prices",
          "Làm giảm số tiền phải trả theo hợp đồng",
        ),
        p(
          "Makes the plan automatically affordable",
          "Tự động làm doanh nghiệp đủ tiền trả",
        ),
      ),
      both(
        p(
          "Which two pieces of information are necessary to read a nominal rate in this unit?",
          "Hai thông tin nào cần để đọc lãi suất danh nghĩa trong bài?",
        ),
        p("The quoted annual percentage", "Tỷ lệ phần trăm năm công bố"),
        p(
          "The number of compounding periods per year",
          "Số kỳ ghép lãi trong năm",
        ),
        p("The loan officer's name", "Tên cán bộ tín dụng"),
        p(
          "The borrower's accounting profit alone",
          "Chỉ lợi nhuận kế toán của bên vay",
        ),
      ),
    ],
  },
];

const hard = [
  {
    key: "balloon",
    cases: vals.map(([deposit, percent, years]) => {
      const c = 21,
        extra = 13,
        r = percent / 100,
        base = (c * (1 - (1 + r) ** -years)) / r,
        balloon = extra / (1 + r) ** years;
      return both(
        amounts(
          `Pay ${deposit} today, ${c} at the end of each of ${years} years, and an extra ${extra} at the final date. At ${percent}% annually, which two values are correct?`,
          `Trả ${deposit} hôm nay, trả đều ${c} cuối mỗi năm trong ${years} năm, và trả thêm ${extra} ở kỳ cuối. Tại ${percent}%/năm, hai giá trị nào đúng?`,
        ),
        line(
          "Total present cost is",
          "Tổng chi phí hiện tại là",
          deposit + base + balloon,
        ),
        line(
          "The extra final amount has present value",
          "Giá trị hiện tại của phần trả thêm là",
          balloon,
        ),
        line(
          "Total present cost is",
          "Tổng chi phí hiện tại là",
          deposit + base + extra,
        ),
        line(
          "The extra final amount has present value",
          "Giá trị hiện tại của phần trả thêm là",
          extra,
        ),
      );
    }),
  },
  {
    key: "perpetuity-growth",
    cases: vals.map(([base, percent]) => {
      const g = 0.025,
        r = percent / 100,
        c = base / 10;
      return both(
        amounts(
          `A perpetuity first pays ${c} in one year, then grows at 2.5% per year. Discount rate is ${percent}%. Which two statements are correct?`,
          `Dòng tiền vĩnh viễn trả lần đầu ${String(c).replace(".", ",")} sau một năm, rồi tăng 2,5% mỗi năm. Lãi suất chiết khấu ${percent}%. Hai nhận định nào đúng?`,
        ),
        line("Present value is", "Giá trị hiện tại là", c / (r - g)),
        p(
          "At growth equal to this discount rate the model would not have a finite present value",
          "Nếu tốc độ tăng bằng lãi suất chiết khấu này, mô hình không có giá trị hiện tại hữu hạn",
        ),
        line("Present value is", "Giá trị hiện tại là", c / r),
        p(
          "The model still gives the same finite value if growth rises above the discount rate",
          "Mô hình vẫn cho cùng giá trị hữu hạn nếu tốc độ tăng vượt lãi suất chiết khấu",
        ),
      );
    }),
  },
  {
    key: "loan-two-months",
    cases: vals.map(([principal, percent, monthPay]) => {
      const i = percent / 1200,
        first = principal * i,
        remaining = principal + first - monthPay;
      return both(
        amounts(
          `A loan starts at ${principal} with a ${percent}% nominal annual rate compounded monthly. Month-end payment is ${monthPay}. There are no fees or other payments. Which two outcomes are correct?`,
          `Gốc vay ban đầu ${principal}, lãi suất danh nghĩa năm ${percent}%, ghép lãi tháng. Cuối tháng trả ${monthPay}. Không có phí hay khoản trả khác. Hai kết quả nào đúng?`,
        ),
        line("Principal after month 1 is", "Gốc sau tháng 1 là", remaining),
        line(
          "Interest charged for month 2 is",
          "Lãi phát sinh tháng 2 là",
          remaining * i,
        ),
        line(
          "Principal after month 1 is",
          "Gốc sau tháng 1 là",
          principal - monthPay,
        ),
        line(
          "Interest charged for month 2 is",
          "Lãi phát sinh tháng 2 là",
          first,
        ),
      );
    }),
  },
  {
    key: "decisions",
    cases: [
      both(
        p(
          "At the stated rate, a down payment today was included at year-end. What two effects follow after correcting it?",
          "Tại lãi suất dương đã cho, khoản trả ngay bị đưa vào cuối năm. Sửa lại có hai ảnh hưởng nào?",
        ),
        p("Present cost increases", "Chi phí hiện tại tăng"),
        p(
          "The contractual amount paid is unchanged",
          "Số tiền phải trả theo hợp đồng không đổi",
        ),
        p(
          "The firm pays less in total nominal terms",
          "Tổng số tiền thực trả giảm",
        ),
        p(
          "The corrected payment is discounted for two years",
          "Khoản sửa được chiết khấu hai năm",
        ),
      ),
      both(
        p(
          "The nominal rate is compounded monthly but payments are quarterly. What two steps fit the comparison?",
          "Ghép lãi tháng nhưng trả theo quý. Hai bước nào phù hợp khi so sánh?",
        ),
        p(
          "First derive the monthly periodic rate",
          "Tính lãi suất mỗi tháng trước",
        ),
        p(
          "Compound the monthly growth factor for three months",
          "Ghép hệ số tăng tháng qua ba tháng",
        ),
        p(
          "Use the nominal annual quote for each quarter",
          "Dùng lãi suất danh nghĩa năm cho mỗi quý",
        ),
        p(
          "Use the annual effective rate once for each month",
          "Dùng lãi suất hiệu dụng năm cho từng tháng",
        ),
      ),
      both(
        p(
          "Two offers have the same positive amounts, except one shifts each later payment six months earlier. At a positive rate, which two conclusions are right?",
          "Hai lịch có cùng số tiền dương, nhưng một lịch đưa từng khoản trả sau về sớm hơn sáu tháng. Tại lãi suất dương, hai nhận định nào đúng?",
        ),
        p(
          "Earlier cash needs are larger at at least one date",
          "Có ít nhất một thời điểm cần tiền sớm hơn",
        ),
        p(
          "Present cost of the earlier plan is higher",
          "Chi phí hiện tại của lịch trả sớm cao hơn",
        ),
        p("The nominal totals change", "Tổng số tiền theo hợp đồng thay đổi"),
        p(
          "The later plan necessarily costs more today",
          "Lịch trả muộn chắc chắn đắt hơn khi quy về hôm nay",
        ),
      ),
      both(
        p(
          "A spreadsheet gives a lower present cost to an early-payment plan, but the firm lacks funds at signing. What two actions are appropriate?",
          "Bảng tính cho thấy trả sớm có chi phí hiện tại thấp hơn, nhưng lúc ký không đủ tiền. Hai việc nào phù hợp?",
        ),
        p(
          "Show the dated funding shortfall",
          "Chỉ ra thiếu bao nhiêu tiền ở ngày nào",
        ),
        p(
          "Assess any feasible financing separately on its terms",
          "Đánh giá riêng nguồn vốn khả thi theo điều khoản của nó",
        ),
        p(
          "Declare the cash shortage impossible because PV is lower",
          "Bác bỏ thiếu tiền chỉ vì PV thấp hơn",
        ),
        p(
          "Drop the down payment from every timeline",
          "Bỏ khoản trả ngay khỏi mọi lịch",
        ),
      ),
      both(
        p(
          "A loan schedule rounds the displayed rows but calculates from unrounded values. What two observations are correct?",
          "Lịch trả nợ làm tròn số trình bày nhưng tính từ số chưa làm tròn. Hai nhận định nào đúng?",
        ),
        p(
          "The calculation can close near zero even if displayed rows show rounding differences",
          "Số tính có thể về gần 0 dù các dòng hiển thị lệch nhẹ do làm tròn",
        ),
        p(
          "Contractual currency rounding can require a final payment adjustment",
          "Làm tròn theo đơn vị tiền của hợp đồng có thể cần sửa khoản trả cuối",
        ),
        p(
          "The first month's interest must be repeated unchanged",
          "Lãi tháng đầu phải lặp y nguyên mọi tháng",
        ),
        p(
          "Any visible rounding difference is new borrowing",
          "Mọi chênh lệch làm tròn đều là vay thêm",
        ),
      ),
    ],
  },
];

export const financeTimeValuePool = () =>
  analyticsPool(financeTimeValueId, { easy, medium, hard, match, diagnose });
export const financeTimeValueReview = () =>
  composeAssessment(
    `${financeTimeValueId}-review`,
    [financeTimeValuePool()],
    "SECTION_REVIEW",
  );
