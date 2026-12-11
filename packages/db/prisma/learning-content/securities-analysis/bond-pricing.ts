import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type Passage,
  type TextbookSection,
} from "../textbook-path/model";
import { bondCurveWorkshop, bondQuoteWorkshop } from "./bond-pricing-workshops";
import {
  securityBondPricingId,
  securityBondPricingReadings as source,
} from "./textbook";

type Text = ReturnType<typeof p>;
const title = p(
  "Bond prices, yields and the term structure",
  "Giá trái phiếu, lợi suất và cấu trúc kỳ hạn",
);
function reading(
  key: string,
  title: Text,
  passage: Passage,
  focus: Text,
  theory: Concept["theory"],
): Concept {
  return {
    key,
    title,
    passage,
    focus,
    theory,
    after: "introduction",
    passageHeading: p("Assigned reading", "Phần đọc kèm theo"),
  };
}
const section: TextbookSection = {
  moduleId: securityBondPricingId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "CFA Institute, Fixed Income Analysis, fifth edition: Chapter 1 on bond terms, Chapter 3 on valuation and quote conventions, and Chapter 7 on spot and forward rates. Start with option-free fixed-rate bonds before extending the concepts to duration and credit.",
    "CFA Institute, Fixed Income Analysis, ấn bản thứ 5: chương 1 về điều khoản trái phiếu, chương 3 về định giá và quy ước báo giá, chương 7 về lãi suất giao ngay và kỳ hạn. Bắt đầu với trái phiếu lãi cố định không kèm quyền chọn trước khi xét độ nhạy và tín dụng.",
  ),
  map: p(
    "Write the promised cash schedule from the bond terms. Price it on a coupon date, then distinguish a market quote from full settlement price. Finally, separate a single yield to maturity from the spot, par and forward rates that describe a curve.",
    "Từ điều khoản trái phiếu, lập bảng tiền cam kết. Tính giá ngay sau ngày trả lãi, rồi phân biệt giá chào với số tiền thanh toán. Cuối cùng tách lợi suất đáo hạn của một trái phiếu khỏi lãi suất giao ngay, ngang mệnh giá và kỳ hạn trên đường cong.",
  ),
  concepts: [
    reading(
      "cash-schedule",
      p(
        "Read the terms and build the cash-flow schedule",
        "Đọc điều khoản và lập lịch dòng tiền trái phiếu",
      ),
      source.structure,
      p(
        "Find the descriptions of face value, maturity and coupon payments in Wiley's preview. Identify which items determine the size and dates of the promised payments.",
        "Trong bản đọc thử của Wiley, tìm phần về mệnh giá, đáo hạn và lãi định kỳ. Xác định điều khoản nào quyết định số tiền và ngày trả theo cam kết.",
      ),
      [
        [
          p(
            "Par, coupon and price are different",
            "Mệnh giá, lãi định kỳ và giá là ba đại lượng khác nhau",
          ),
          p(
            "Face or par value is the principal specified in the terms. A plain bullet bond returns that principal at maturity. The coupon rate sets contractual interest relative to face value. With m equal payments each year and an annual coupon rate c, each payment is face value × c ÷ m. The last payment includes both interest and remaining principal. Market price is what the security trades for; it does not reset fixed interest.",
            "Mệnh giá là số tiền gốc ghi trong điều khoản. Trái phiếu trả gốc một lần hoàn lại mệnh giá khi đáo hạn. Lãi suất danh nghĩa xác định tiền lãi theo mệnh giá. Nếu một năm có m kỳ trả bằng nhau và lãi suất năm là c, mỗi kỳ nhận mệnh giá × c ÷ m. Khoản cuối gồm lãi và phần gốc còn lại. Giá thị trường là giá giao dịch, không làm đổi lãi cố định.",
          ),
        ],
        [
          p(
            "Check which cash you may actually receive",
            "Kiểm tra số tiền có thể thực nhận",
          ),
          p(
            "A zero-coupon bond has no interim coupon. An amortizing bond returns principal along the way; do not treat it as one payment at maturity. A callable bond gives the issuer a right to repay early under specified terms; this changes possible cash dates. Write dates, currency, day-count convention, principal and expected interest from the actual terms. Promised cash can differ from cash received in default; the base examples assume no default and no embedded option.",
            "Trái phiếu không trả lãi định kỳ không có khoản lãi giữa kỳ. Trái phiếu trả gốc dần hoàn vốn qua nhiều lần; không gom gốc về cuối nếu điều khoản không nói vậy. Trái phiếu có quyền mua lại trước hạn cho phép bên phát hành trả sớm theo điều kiện đã định, nên ngày nhận tiền có thể đổi. Ghi ngày, đồng tiền, cách đếm ngày, tiền gốc và lãi theo điều khoản thực tế. Tiền cam kết có thể khác tiền thực thu khi vỡ nợ; bài cơ sở giả định không vỡ nợ và không có quyền chọn kèm theo.",
          ),
        ],
      ],
    ),
    reading(
      "price-yield",
      p(
        "Present value, premiums and discounts",
        "Hiện giá, giá cao hơn và thấp hơn mệnh giá",
      ),
      source.price,
      p(
        "Check why six years with semiannual payments means twelve periods. Find where the principal appears and how the discount rate is expressed.",
        "Kiểm tra vì sao sáu năm trả lãi nửa năm một lần có mười hai kỳ. Tìm khoản gốc nằm ở đâu và tỷ suất chiết khấu tính theo kỳ nào.",
      ),
      [
        [
          p(
            "Discount what happens at each date",
            "Chiết khấu từng khoản về đúng mốc",
          ),
          p(
            "For a coupon-date valuation immediately after payment, price is the sum of present values of the remaining coupons and principal. With a single rate y per coupon period, discount cash flow at period t by dividing by (1 + y)ᵗ. A nominal annual yield quoted with m compounding periods gives y = nominal yield ÷ m. An effective annual rate instead gives y = (1 + effective annual rate)^(1/m) − 1. Do not divide an effective annual rate as if it were nominal.",
            "Nếu định giá ngay sau lúc trả lãi, giá bằng tổng hiện giá của lãi còn lại và gốc. Với một lợi suất y cho mỗi kỳ trả lãi, chiết khấu khoản kỳ t bằng cách chia cho (1 + y)ᵗ. Nếu lợi suất danh nghĩa năm ghép lãi m lần thì y = lợi suất danh nghĩa chia m. Nếu cho lợi suất hiệu dụng năm thì y = (1 + lợi suất hiệu dụng)^(1/m) − 1. Không chia lợi suất hiệu dụng như lợi suất danh nghĩa.",
          ),
        ],
        [
          p(
            "The same coupon can trade at different prices",
            "Cùng tiền lãi cố định vẫn có thể giao dịch ở giá khác",
          ),
          p(
            "With promised cash and settlement date held constant, a higher discount rate lowers price. For a plain bullet bond on a coupon date, coupon rate and yield quoted on the same nominal basis imply par when equal, premium when coupon is higher, and discount when coupon is lower. As maturity approaches with unchanged yield and credit, the coupon-date price tends toward par. This convergence is not a guarantee of profit, and between-date full prices also carry accrued interest.",
            "Nếu giữ dòng tiền cam kết và ngày thanh toán, tăng tỷ suất chiết khấu làm giá giảm. Với trái phiếu trả gốc một lần vào ngày trả lãi, nếu lãi suất danh nghĩa và lợi suất cùng quy ước thì bằng nhau cho giá ngang mệnh giá; lãi suất cao hơn lợi suất cho giá trên mệnh giá và thấp hơn thì ngược lại. Khi gần đáo hạn mà lợi suất và tín dụng không đổi, giá tại ngày trả lãi tiến về mệnh giá. Điều này không bảo đảm có lãi; giữa kỳ giá đầy đủ còn có lãi dồn tích.",
          ),
        ],
      ],
    ),
    reading(
      "settlement-quote",
      p(
        "Clean price, full price and accrued interest",
        "Giá sạch, giá thanh toán và lãi dồn tích",
      ),
      source.quotes,
      p(
        "Find the pricing examples for settlement between coupon dates. State which price includes the accrued entitlement and which input determines the fraction of the coupon.",
        "Tìm phần về thanh toán giữa hai ngày trả lãi. Xác định giá nào đã gồm phần lãi dồn tích và dữ kiện nào quyết định tỷ lệ lãi trong kỳ.",
      ),
      [
        [
          p(
            "The quote is often not the invoice amount",
            "Giá chào thường khác số thực trả",
          ),
          p(
            "For the ordinary cum-coupon examples here, clean price excludes accrued interest and full or dirty price includes it. The buyer pays full price and receives the upcoming coupon if entitled under the terms. Accrued interest allocates the current coupon for the portion of the coupon period elapsed. If 60 days have elapsed in a period of 180 actual days and the coupon is 3 per 100, accrual is 1 per 100. Multiply the per-100 full price by face amount divided by 100 to convert to currency.",
            "Trong các ví dụ người mua có quyền nhận lãi kỳ tới, giá sạch chưa gồm lãi dồn tích, còn giá đầy đủ hay giá bẩn đã gồm khoản đó. Người mua trả giá đầy đủ và nhận lãi kỳ tới nếu đáp ứng điều khoản. Lãi dồn tích phân bổ tiền lãi theo phần kỳ đã trôi qua. Nếu đã qua 60 trong 180 ngày thực tế và lãi kỳ bằng 3 trên 100, lãi dồn tích là 1 trên 100. Muốn ra số tiền thanh toán, nhân giá đầy đủ trên 100 với mệnh giá giao dịch chia 100.",
          ),
        ],
        [
          p(
            "Use the issue and market convention",
            "Dùng quy ước của trái phiếu và thị trường",
          ),
          p(
            "Actual-day and 30/360 conventions can produce different accrual fractions. Check the settlement date rather than merely the trade date and state the convention specified in the exercise. Some issues trade without the imminent coupon entitlement, so the simple positive-accrual illustration should not be applied blindly. Changes in a full price may partly reflect accrued interest even if investors' underlying valuation is unchanged.",
            "Cách tính theo ngày thực tế và quy ước 30/360 có thể cho tỷ lệ khác nhau. Dùng ngày thanh toán, không chỉ ngày khớp lệnh, và ghi rõ quy ước của bài. Có trường hợp giao dịch không kèm quyền nhận lãi sắp tới nên không áp máy móc phép cộng lãi dương trong ví dụ. Giá đầy đủ có thể đổi một phần vì lãi dồn tích dù đánh giá cơ bản của nhà đầu tư chưa đổi.",
          ),
        ],
      ],
    ),
    reading(
      "yield-measures",
      p(
        "Coupon rate, current yield and yield to maturity",
        "Lãi suất danh nghĩa, lợi suất hiện hành và lợi suất đáo hạn",
      ),
      source.yield,
      p(
        "Compare yield conventions and fixed-rate yield measures. Explain why a quoted yield must be paired with a payment frequency and a specified cash schedule.",
        "So các quy ước và thước đo lợi suất trái phiếu lãi cố định. Giải thích vì sao một mức lợi suất cần đi kèm tần suất và lịch tiền dùng để tính.",
      ),
      [
        [
          p(
            "Different yields answer different questions",
            "Mỗi lợi suất trả lời câu hỏi khác nhau",
          ),
          p(
            "Coupon rate describes the contract. Current yield is annual coupon divided by quoted price on the convention stated; it omits redemption gain or loss and reinvestment. Yield to maturity (YTM) is the periodic internal rate that matches settlement value to promised cash, converted to the chosen quote basis. For usual positive bond receipts the price falls as yield rises, so the rate can be bracketed and solved numerically. A periodic solution of 3% semiannual means 6% nominal annual and 6.09% effective annual.",
            "Lãi suất danh nghĩa mô tả hợp đồng. Lợi suất hiện hành bằng tiền lãi hằng năm chia giá báo theo quy ước nêu rõ; nó bỏ qua lãi lỗ khi thu gốc và tái đầu tư. Lợi suất đáo hạn (YTM) là tỷ suất nội hoàn mỗi kỳ làm số tiền thanh toán bằng hiện giá dòng tiền cam kết, sau đó quy đổi theo cách báo. Với các khoản nhận dương thông thường, giá giảm khi lợi suất tăng, nên có thể tìm khoảng rồi giải số. Nếu lợi suất nửa năm là 3% thì danh nghĩa năm 6%, hiệu dụng năm 6,09%.",
          ),
        ],
        [
          p(
            "The promised rate is not a realized return",
            "Lợi suất theo cam kết không phải tỷ suất thực hiện",
          ),
          p(
            "To realize the quoted effective compound yield over a full holding horizon, promised payments must occur and coupons must be reinvested at the corresponding rate. Selling early changes the sale receipt; default changes promised cash, and any reinvestment may be at another rate. A spread is the difference from a clearly specified comparable benchmark in basis points; maturity, cash-flow structure and quote basis matter. A simple spread is not a direct estimate of default probability. When a bond can be called, separate yield to call from yield to maturity.",
            "Muốn đạt tỷ suất ghép lãi hiệu dụng đã báo khi giữ đến đáo hạn, phải nhận đủ tiền cam kết và tái đầu tư lãi ở mức tương ứng. Bán sớm làm số tiền bán thay đổi; vỡ nợ làm tiền nhận khác cam kết; lãi tái đầu tư có thể khác. Chênh lệch lợi suất là phần hơn kém một mức chuẩn tương đồng xác định rõ, đo bằng điểm cơ bản. Kỳ hạn, lịch tiền và quy ước báo ảnh hưởng phép so; một chênh lệch đơn giản không phải xác suất vỡ nợ. Nếu bên phát hành có quyền mua lại, tách lợi suất đến ngày mua lại khỏi lợi suất đáo hạn.",
          ),
        ],
      ],
    ),
    reading(
      "term-structure",
      p(
        "Spot rates, par yields and forward rates",
        "Lãi suất giao ngay, ngang mệnh giá và kỳ hạn",
      ),
      source.curve,
      p(
        "Use the comparison of the three curves. Trace the spot rate for each payment date and how two accumulation factors produce a forward rate.",
        "Đọc phần so ba loại đường cong. Xác định lãi suất giao ngay cho từng ngày nhận tiền và cách dùng hai hệ số tích lũy để tính lãi suất kỳ hạn.",
      ),
      [
        [
          p(
            "A spot rate belongs to one cash date",
            "Một lãi suất giao ngay gắn với một ngày nhận tiền",
          ),
          p(
            "A spot rate is the yield for a single maturity cash flow on the given curve. With annual compounding, the date-t discount factor is dₜ = 1 ÷ (1 + sₜ)ᵗ. Value a stream by multiplying payments by their matching factors. If factors are not given, bootstrap them from instruments on the same basis. For a two-year bond priced at P with annual coupon C and principal F, the known one-year factor gives d₂ = (P − C × d₁) ÷ (C + F). A par yield instead sets the coupon rate of a comparable bond that trades at face value.",
            "Lãi suất giao ngay là lợi suất của một khoản nhận duy nhất tại kỳ hạn trên đường cong đang xét. Với ghép lãi năm, hệ số tại mốc t là dₜ = 1 ÷ (1 + sₜ)ᵗ. Giá trị dòng tiền bằng tổng từng khoản nhân hệ số đúng ngày. Nếu chưa có hệ số, suy lần lượt từ giá các công cụ cùng cơ sở. Với trái phiếu hai năm giá P, lãi mỗi năm C, gốc F và hệ số một năm đã biết, d₂ = (P − C × d₁) ÷ (C + F). Lợi suất ngang mệnh giá lại là mức lãi suất danh nghĩa để trái phiếu tương đồng có giá đúng bằng mệnh giá.",
          ),
        ],
        [
          p(
            "A forward rate is for a future interval",
            "Lãi suất kỳ hạn gắn với một khoảng trong tương lai",
          ),
          p(
            "A forward rate links two spot maturities. With annual compounding, one year starting at year t has f = (1 + sₜ₊₁)ᵗ⁺¹ ÷ (1 + sₜ)ᵗ − 1, or dₜ ÷ dₜ₊₁ − 1. This describes the break-even accumulation implied by today's curve, not a certain future rate. Keep the currency and risk basis consistent; use an appropriate curve and spread model for credit-risky cash. A bond YTM is one rate summarizing a specific price, not an entire term structure.",
            "Lãi suất kỳ hạn nối hai kỳ hạn giao ngay. Với ghép lãi năm, lãi suất cho một năm bắt đầu từ năm t là f = (1 + sₜ₊₁)ᵗ⁺¹ ÷ (1 + sₜ)ᵗ − 1, hay dₜ ÷ dₜ₊₁ − 1. Đó là mức tích lũy hòa vốn suy từ đường cong hôm nay, không phải mức chắc chắn trong tương lai. Dùng cùng đồng tiền và cơ sở rủi ro; với dòng tiền có rủi ro tín dụng thì chọn đường cong và cách xử lý chênh lệch phù hợp. YTM chỉ là một tỷ suất tóm tắt giá một trái phiếu, không phải cả cấu trúc kỳ hạn.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "A 100-face bond pays a 6% annual coupon semiannually. How much does it pay at maturity if no principal was repaid earlier?",
        "Trái phiếu mệnh giá 100 trả lãi 6% mỗi năm theo kỳ nửa năm. Nếu chưa trả gốc trước đó, đáo hạn nhận bao nhiêu?",
      ),
      p(
        "It pays 103: principal 100 and the last half-year coupon of 3.",
        "Nhận 103: gốc 100 và lãi nửa năm cuối bằng 3.",
      ),
    ],
    [
      p(
        "Why not discount a half-year coupon with the annual nominal rate?",
        "Vì sao không chiết khấu khoản lãi nửa năm bằng lợi suất danh nghĩa năm?",
      ),
      p(
        "The rate needs to match the payment interval. Divide the annual nominal rate by two only if the quote assumes semiannual compounding.",
        "Tỷ suất phải cùng kỳ với dòng tiền. Chỉ chia mức danh nghĩa năm cho hai nếu báo theo ghép lãi nửa năm.",
      ),
    ],
    [
      p(
        "Why does a fixed-coupon bond's price fall when the discount rate rises?",
        "Vì sao giá trái phiếu lãi cố định giảm khi tăng tỷ suất chiết khấu?",
      ),
      p(
        "The cash amounts are unchanged but each is divided by a higher discount factor denominator.",
        "Tiền nhận không đổi nhưng mỗi khoản được chia cho mẫu số chiết khấu lớn hơn.",
      ),
    ],
    [
      p(
        "A quote already includes accrued interest. Should you add it again?",
        "Giá chào đã gồm lãi dồn tích. Có cộng lại không?",
      ),
      p(
        "No. That is a full price. Adding accrued interest again overstates the cash settlement.",
        "Không. Đó là giá đầy đủ. Cộng thêm sẽ làm số thanh toán bị tính cao.",
      ),
    ],
    [
      p(
        "Why can a positive YTM still be followed by a loss?",
        "Vì sao YTM dương vẫn có thể dẫn đến lỗ?",
      ),
      p(
        "YTM uses promised payments and the current price. Actual receipts can change through default, early sale or reinvestment conditions.",
        "YTM dùng dòng tiền cam kết và giá hiện tại. Tiền thực nhận có thể đổi do vỡ nợ, bán trước hạn hoặc điều kiện tái đầu tư.",
      ),
    ],
    [
      p(
        "If a bond has coupons in years 1 and 2, do both use the two-year spot rate?",
        "Trái phiếu trả lãi năm 1 và 2. Có dùng lãi suất giao ngay hai năm cho cả hai không?",
      ),
      p(
        "No. Match each receipt to its own time-to-payment on the curve.",
        "Không. Dùng lãi suất trên đường cong ứng với thời gian chờ của từng khoản.",
      ),
    ],
    [
      p(
        "What is the difference between a three-year par rate and a year-2-to-year-3 forward rate?",
        "Lợi suất ngang mệnh giá ba năm khác lãi suất kỳ hạn từ năm 2 đến năm 3 thế nào?",
      ),
      p(
        "The first sets the coupon for a three-year issue priced at par. The second describes one future year implied by today's two- and three-year spot rates.",
        "Mức đầu xác định lãi định kỳ để trái phiếu ba năm có giá ngang mệnh giá. Mức sau nói về một năm trong tương lai, suy từ lãi suất giao ngay hai và ba năm hôm nay.",
      ),
    ],
  ],
  reviewLinks: [source.practice],
  practiceSource: p(
    "Try OpenStax Chapter 10 problems 1 and 2 on semiannual bond price and yield. State the number of periods, the periodic rate and both annual conventions before comparing with another bond.",
    "Thử bài 1 và 2 chương 10 OpenStax về giá và lợi suất trái phiếu trả lãi nửa năm. Ghi số kỳ, lợi suất mỗi kỳ và hai cách quy đổi ra năm trước khi so với trái phiếu khác.",
  ),
};

const { texts, review } = lessonRows(section);
const intro = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Build and discount the promised schedule on a consistent basis.\n- Convert clean quotes to full settlement prices and explain yield limitations.\n- Price with spot rates, derive par and forward rates and distinguish them from YTM.",
        "- Lập lịch tiền cam kết và chiết khấu theo cùng quy ước.\n- Đổi giá sạch sang giá thanh toán và giải thích giới hạn của lợi suất.\n- Định giá bằng lãi suất giao ngay, suy ra mức ngang mệnh giá và kỳ hạn rồi phân biệt với YTM.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
export const securitiesBondPricing = {
  id: securityBondPricingId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "settlement-workshop",
      title: "Workshop: Price a coupon bond and reconcile settlement",
      titleVi: "Thực hành: Tính giá trái phiếu và đối chiếu số tiền thanh toán",
      content: bondQuoteWorkshop(0),
      contentVi: bondQuoteWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "curve-workshop",
      title: "Workshop: Use spot rates, par yield and the implied forward",
      titleVi: "Thực hành: Dùng lãi suất giao ngay, ngang mệnh giá và kỳ hạn",
      content: bondCurveWorkshop(0),
      contentVi: bondCurveWorkshop(1),
      estimatedMinutes: 35,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
