import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  corporateFinanceId,
  financeTimeValueReadings as open,
} from "./textbook";
import { loanWorkshop, timelineWorkshop } from "./time-value-workshops";

export const financeTimeValueId = `${corporateFinanceId}-time-value`;
const title = p(
  "Time value of money and dated cash flows",
  "Giá trị thời gian của tiền và dòng tiền theo thời điểm",
);
const section: TextbookSection = {
  moduleId: financeTimeValueId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapters 5–6, §§5.1–5.3 and §§6.1–6.4 (printed pp. 146–201).",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 5–6, mục 5.1–5.3 và 6.1–6.4 (trang in 146–201).",
  ),
  map: p(
    "Work first with a single dated amount, then a timeline with different amounts, and only then use annuities and perpetuities. Convert quoted rates to the payment interval before building a loan schedule. You need percent conversions and basic exponents; a calculator or spreadsheet is enough.",
    "Bắt đầu với một khoản tiền có ngày xác định, rồi lập trục thời gian gồm các khoản khác nhau, sau đó mới dùng công thức niên kim và dòng tiền vĩnh viễn. Đổi lãi suất về đúng kỳ thanh toán trước khi lập lịch trả nợ. Bạn cần biết đổi phần trăm và tính lũy thừa cơ bản; có thể dùng máy tính hoặc bảng tính.",
  ),
  concepts: [
    {
      key: "one-payment",
      after: "introduction",
      title: p(
        "Compound or discount one payment",
        "Tính giá trị tương lai hoặc chiết khấu một khoản tiền",
      ),
      passage: open.single,
      focus: p(
        "Trace why two periods of compound growth apply the second rate to both original principal and the first period's interest.",
        "Tìm lý do ở kỳ hai, lãi tính trên cả gốc ban đầu và lãi của kỳ đầu.",
      ),
      theory: [
        [
          p(
            "Move value along time, not cash itself",
            "Quy đổi giá trị theo thời gian, không phải chuyển tiền thực tế",
          ),
          p(
            "Future value answers what a current amount could grow to under a stated rate. Present value answers what a future stated amount is worth at the chosen comparison date under that rate. With a constant effective rate r per period and n matching periods, FV = PV × (1 + r)ⁿ and PV = FV ÷ (1 + r)ⁿ. At zero periods the amount is not moved; do not discount it.",
            "Giá trị tương lai cho biết khoản tiền hôm nay có thể tăng đến bao nhiêu theo lãi suất đã nêu. Giá trị hiện tại cho biết khoản tiền tương lai đáng giá bao nhiêu tại ngày so sánh theo lãi suất đó. Nếu lãi suất hiệu dụng mỗi kỳ là r và có n kỳ cùng đơn vị, FV = PV × (1 + r)ⁿ và PV = FV ÷ (1 + r)ⁿ. Khoản ở ngay ngày so sánh không cần chiết khấu.",
          ),
        ],
        [
          p(
            "Compound interest earns interest on prior interest",
            "Ghép lãi là tính lãi trên cả lãi kỳ trước",
          ),
          p(
            "At 10% per year, 100 becomes 110 after one year and 121 after two years, not 120 under compound growth. Simple interest applies a rate to original principal each time; it describes a different arrangement. For a promised positive amount at a fixed future date, a higher positive discount rate lowers its present value; it does not reduce the amount due later.",
            "Với ghép lãi 10%/năm, 100 thành 110 sau năm đầu và 121 sau năm thứ hai, không phải 120. Lãi đơn tính từng kỳ trên gốc ban đầu, là một quy ước khác. Với khoản thu dương cố định ở tương lai, lãi suất chiết khấu dương càng cao thì giá trị hiện tại càng thấp; số tiền sẽ thu không đổi.",
          ),
        ],
      ],
    },
    {
      key: "dated-flows",
      after: "introduction",
      title: p(
        "Use a timeline for different amounts and dates",
        "Đặt các khoản khác nhau lên đúng mốc thời gian",
      ),
      passage: open.timeline,
      focus: p(
        "Use the formula or timeline approach. Note which expression corresponds to each date rather than copying financial-calculator keystrokes.",
        "Dùng cách tính bằng công thức hoặc trục thời gian. Chú ý biểu thức nào ứng với ngày nào, không chỉ chép thao tác máy tính tài chính.",
      ),
      theory: [
        [
          p(
            "Label the viewpoint and valuation date",
            "Xác định góc nhìn và ngày cần quy đổi",
          ),
          p(
            "Set period 0 to the comparison date. Use a positive sign for receipts and a negative sign for payments from one viewpoint, or use positive costs when comparing only outflows. Write every amount at its actual date, including deposits and additional final payments. If a particular date has no payment, leave a gap or put zero at that period; do not shift later payments forward.",
            "Đặt kỳ 0 tại ngày so sánh. Nếu tính theo góc nhìn một bên, dùng dấu dương cho khoản thu và dấu âm cho khoản chi; nếu chỉ so chi phí, có thể ghi các khoản chi bằng số dương. Đặt từng số tiền vào đúng ngày, kể cả khoản trả ngay và khoản trả thêm cuối hợp đồng. Kỳ nào không thanh toán thì để trống hoặc ghi 0, không dồn khoản sau lên trước.",
          ),
        ],
        [
          p(
            "Move each amount separately before adding",
            "Quy từng khoản về cùng ngày rồi mới cộng",
          ),
          p(
            "At a constant effective rate r, a flow at time t contributes its amount divided by (1 + r)ᵗ to present value at time 0. An amount due today contributes its full value. When comparing only costs for an otherwise equivalent acquisition, lower present cost is better under the stated rate, but affordability at each date is a separate question. A nominal total of payments cannot answer when the company needs funding.",
            "Với lãi suất hiệu dụng r không đổi, khoản tiền ở kỳ t có giá trị tại kỳ 0 bằng số tiền đó chia cho (1 + r)ᵗ. Khoản hôm nay giữ nguyên. Nếu hai cách mua cho lợi ích như nhau, chi phí hiện tại thấp hơn là có lợi hơn tại lãi suất đã cho, nhưng vẫn phải xem có đủ tiền vào từng ngày không. Cộng số tiền theo hợp đồng mà chưa chiết khấu không cho biết lúc nào doanh nghiệp cần vốn.",
          ),
        ],
      ],
    },
    {
      key: "payment-series",
      after: "introduction",
      title: p(
        "Identify annuities, payments due, and perpetuities",
        "Nhận diện niên kim, khoản trả đầu kỳ và dòng tiền vĩnh viễn",
      ),
      passage: open.annuity,
      focus: p(
        "Compare the date of the first payment in an ordinary annuity and an annuity due.",
        "So ngày trả khoản đầu tiên của niên kim cuối kỳ và niên kim đầu kỳ.",
      ),
      companion: {
        passage: open.perpetuity,
        focus: p(
          "Find the first payment date and the condition for a constant-growth perpetuity.",
          "Xem ngày nhận khoản đầu tiên và điều kiện dùng công thức dòng tiền vĩnh viễn tăng đều.",
        ),
      },
      theory: [
        [
          p(
            "Use the shortcut only for level, equally spaced payments",
            "Chỉ dùng công thức rút gọn khi trả đều và cách kỳ đều",
          ),
          p(
            "For n equal payments C starting one period later, PV = C × [1 − (1 + r)⁻ⁿ]/r at a positive effective rate r. At zero rate this is n × C. For payments at the beginning of each period, each payment is one period earlier, so multiply the ordinary annuity PV by (1 + r). If the final payment also has a balloon amount, discount that extra amount separately instead of treating every payment as the balloon amount.",
            "Với n khoản đều C, khoản đầu trả sau một kỳ, PV = C × [1 − (1 + r)⁻ⁿ]/r nếu lãi suất hiệu dụng r dương. Khi r bằng 0 thì PV = n × C. Nếu trả đầu mỗi kỳ, mọi khoản đến sớm hơn một kỳ, nên nhân giá trị của niên kim cuối kỳ với (1 + r). Nếu kỳ cuối trả thêm một khoản lớn, chiết khấu riêng phần thêm chứ không coi các kỳ trước cũng trả mức đó.",
          ),
        ],
        [
          p(
            "A perpetuity has no final payment date",
            "Dòng tiền vĩnh viễn không có ngày trả cuối cùng",
          ),
          p(
            "A level perpetuity of C starting next period has PV = C/r for r > 0. A stream whose first payment one period from now is C₁ and grows at constant rate g has PV = C₁/(r − g) when r > g and the standard positive discount and growth factors apply. Do not insert the last payment already received in place of next period's amount. If growth is at least the discount rate, this infinite-growth model has no finite present value under those assumptions; choose a defensible alternative rather than forcing a result.",
            "Dòng tiền vĩnh viễn đều C, bắt đầu sau một kỳ, có PV = C/r khi r > 0. Nếu khoản đầu sau một kỳ là C₁ và sau đó tăng đều với tốc độ g, PV = C₁/(r − g) khi r > g và các hệ số ghép, chiết khấu thỏa giả định thông thường. Không dùng khoản vừa nhận thay cho khoản sẽ nhận kỳ tới. Nếu tăng trưởng không thấp hơn lãi suất chiết khấu, mô hình tăng mãi này không cho giá trị hiện tại hữu hạn theo các giả định đó; phải chọn mô hình có căn cứ hơn, không cố thế số để lấy kết quả.",
          ),
        ],
      ],
    },
    {
      key: "rate-conventions",
      after: "introduction",
      title: p(
        "Match quoted and effective rates to the payment interval",
        "Đổi lãi suất danh nghĩa, hiệu dụng về đúng kỳ thanh toán",
      ),
      passage: open.rates,
      focus: p(
        "Compare the annual quoted rate, the periodic rate, and the effective annual rate in a compound-rate example.",
        "So lãi suất công bố theo năm, lãi suất mỗi kỳ và lãi suất hiệu dụng năm trong ví dụ ghép lãi.",
      ),
      theory: [
        [
          p(
            "A nominal annual rate needs its compounding frequency",
            "Lãi suất danh nghĩa năm cần đi kèm số lần ghép lãi",
          ),
          p(
            "For a stated nominal annual rate j compounded m times per year, the rate per compounding interval is j/m. The effective annual rate is (1 + j/m)ᵐ − 1. So 12% nominal compounded monthly means exactly 1% per month and about 12.68% effective annually under this definition. Do not assume all real-world loan disclosures use this convention or omit fees.",
            "Nếu lãi suất danh nghĩa năm là j và ghép lãi m lần trong năm, lãi suất mỗi kỳ ghép bằng j/m. Lãi suất hiệu dụng năm là (1 + j/m)ᵐ − 1. Vì vậy 12% danh nghĩa ghép hằng tháng là 1% mỗi tháng và khoảng 12,68% hiệu dụng năm theo cách công bố này. Không mặc định mọi hợp đồng thật đều công bố theo quy ước đó hay không có phí.",
          ),
        ],
        [
          p(
            "Do not divide an effective annual rate by twelve to get the exact month rate",
            "Không lấy lãi suất hiệu dụng năm chia 12 để ra đúng lãi suất tháng",
          ),
          p(
            "From an effective annual rate R, the equivalent monthly rate under a constant monthly factor is (1 + R)^(1/12) − 1. If payments are quarterly but the quote compounds monthly, compound the monthly factor through three months before discounting quarterly payments. Use the same unit for the exponent and the rate; a payment two years out is 24 months, not two months.",
            "Nếu biết lãi suất hiệu dụng năm R, lãi suất tháng tương đương theo hệ số tháng không đổi là (1 + R)^(1/12) − 1. Nếu trả theo quý nhưng ghép lãi theo tháng, ghép hệ số tháng qua ba tháng để ra lãi suất quý rồi mới chiết khấu. Số kỳ và lãi suất phải cùng đơn vị: hai năm là 24 tháng, không phải hai tháng.",
          ),
        ],
      ],
    },
    {
      key: "loan-schedule",
      after: "introduction",
      title: p(
        "Separate interest and principal in a loan schedule",
        "Tách lãi và gốc trong lịch trả nợ",
      ),
      passage: open.loan,
      focus: p(
        "Follow the opening balance, current interest, principal repaid, and closing principal for the first two rows.",
        "Theo dõi gốc đầu kỳ, lãi kỳ này, phần gốc trả và gốc cuối kỳ ở hai dòng đầu của lịch.",
      ),
      theory: [
        [
          p(
            "A level payment can contain changing amounts of interest and principal",
            "Khoản trả đều nhưng phần gốc và lãi thay đổi",
          ),
          p(
            "When a loan is fully amortized by equal end-of-period payments, their present value at the loan's effective periodic rate equals the amount borrowed if there are no fees. Solve the ordinary annuity expression for the payment. In each row, interest equals opening principal times the periodic rate. Principal repaid equals payment less interest, and closing principal equals opening principal less that principal repayment. Reuse closing principal as the next row's opening balance.",
            "Với khoản vay trả hết bằng các khoản bằng nhau cuối kỳ, giá trị hiện tại của lịch trả tại lãi suất hiệu dụng mỗi kỳ bằng số tiền vay nếu không có phí. Đổi vế công thức niên kim cuối kỳ để tìm khoản trả. Ở mỗi dòng, lãi bằng gốc đầu kỳ nhân lãi suất kỳ đó. Gốc đã trả bằng khoản trả trừ lãi, còn gốc cuối kỳ bằng gốc đầu kỳ trừ gốc đã trả. Dùng gốc cuối kỳ làm gốc đầu dòng tiếp theo.",
          ),
        ],
        [
          p(
            "Check the ending balance and distinguish other contracts",
            "Kiểm tra số dư cuối và phân biệt với lịch vay khác",
          ),
          p(
            "With constant rate and payment, interest usually declines and principal repaid rises as the outstanding balance falls. Check that the final balance is close to zero and total payments less original principal gives total interest in the no-fee exercise. An interest-only loan instead pays interest periodically with principal still due later. Preserve precision until reporting; small rounding residuals are not new borrowing.",
            "Khi lãi suất và khoản trả cố định, lãi thường giảm còn gốc trả mỗi kỳ tăng khi dư nợ giảm. Kiểm tra cuối lịch gần bằng 0 và tổng tiền trả trừ số vay ban đầu bằng tổng lãi trong bài không có phí. Khoản vay chỉ trả lãi lại có lãi trả định kỳ, gốc còn phải trả sau. Giữ độ chính xác khi tính và chỉ làm tròn lúc trình bày; dư nhỏ do làm tròn không phải khoản vay mới.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "What changes when compounding a fixed 100 for two years at 10% instead of using simple interest?",
        "Ghép lãi 10% trong hai năm trên 100 khác cách tính lãi đơn ở điểm nào?",
      ),
      p(
        "The second year earns interest on 110, not 100, so the compound value is 121 instead of 120.",
        "Năm hai tính lãi trên 110, không phải 100, nên giá trị theo ghép lãi là 121 thay vì 120.",
      ),
    ],
    [
      p(
        "Why can't a down payment today be included as the first year-end instalment?",
        "Vì sao không thể coi khoản trả trước hôm nay là khoản trả cuối năm đầu?",
      ),
      p(
        "It is due at period 0 and has no discount factor from a later date. Treating it as year-end understates the cost when the rate is positive.",
        "Khoản đó phải trả ở kỳ 0 nên không chiết khấu. Nếu coi là cuối năm thì tại lãi suất dương, chi phí hiện tại sẽ bị tính thấp.",
      ),
    ],
    [
      p(
        "At equal positive rates, why is a stream of beginning-of-year costs more expensive in PV?",
        "Cùng lãi suất dương, vì sao lịch trả đầu năm có chi phí hiện tại cao hơn?",
      ),
      p(
        "Each equal payment comes one period earlier and is therefore discounted for one period less. The nominal amounts have not changed.",
        "Mỗi khoản bằng nhau đến sớm hơn một kỳ nên chiết khấu ít hơn một kỳ. Số tiền phải trả từng khoản không đổi.",
      ),
    ],
    [
      p(
        "When does a growing perpetuity formula cease to give a valid finite PV?",
        "Khi nào công thức dòng tiền vĩnh viễn tăng đều không còn cho PV hữu hạn hợp lệ?",
      ),
      p(
        "Under the usual positive-factor assumptions it requires r > g. If growth reaches or exceeds the discount rate, changing the sign or using zero in the denominator does not solve the model.",
        "Theo các giả định thông thường, cần r > g. Nếu tốc độ tăng đạt hoặc vượt lãi suất chiết khấu, đổi dấu hay đặt mẫu số bằng 0 không làm mô hình có nghiệm hữu hạn.",
      ),
    ],
    [
      p(
        "Why do two equal loan payments not contain the same interest?",
        "Vì sao hai khoản trả bằng nhau không nhất thiết có cùng phần lãi?",
      ),
      p(
        "Interest is based on each period's opening principal, which may fall after each payment, so the split can change even with a fixed payment and rate.",
        "Lãi tính trên gốc đầu mỗi kỳ. Khi gốc giảm sau từng lần trả, phần lãi và gốc trong khoản trả thay đổi dù tổng trả và lãi suất giữ nguyên.",
      ),
    ],
  ],
  reviewLinks: [open.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Compare dated amounts at one valuation date.\n- Identify which level or growing payment formula fits, and when it fails.\n- Convert rates and reconcile payment, interest and principal on a simple loan.",
        "- Quy các khoản tiền ở nhiều thời điểm về cùng ngày để so sánh.\n- Chọn công thức phù hợp cho dòng tiền đều hoặc tăng đều và nhận ra khi không dùng được.\n- Đổi lãi suất và đối chiếu khoản trả, lãi và gốc của một khoản vay đơn giản.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceTimeValue = {
  id: financeTimeValueId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 7,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "payment-timeline-workshop",
      title: "Workshop: Compare two payment timelines",
      titleVi: "Thực hành: So sánh hai lịch thanh toán",
      content: timelineWorkshop(0),
      contentVi: timelineWorkshop(1),
      estimatedMinutes: 26,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "loan-schedule-workshop",
      title: "Workshop: Build and verify a monthly loan schedule",
      titleVi: "Thực hành: Lập và kiểm tra lịch trả nợ hằng tháng",
      content: loanWorkshop(0),
      contentVi: loanWorkshop(1),
      estimatedMinutes: 26,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
