import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { forwardWorkshop, currencyPractice } from "./forward-workshops";
import {
  derivativeForwardId,
  derivativeForwardReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  title,
  passage,
  focus,
  theory,
  after: introKey,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: derivativeForwardId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§4.4–4.5 (pp. 101 and 104), §§5.2–5.4 (pp. 125–127), §§5.5–5.8 (pp. 130–135), §§5.9–5.11 (pp. 135–141, starting pages).",
    "Hull, ấn bản quốc tế thứ 11: mục 4.4–4.5 (tr. 101 và 104), mục 5.2–5.4 (tr. 125–127), mục 5.5–5.8 (tr. 130–135), mục 5.9–5.11 (tr. 135–141, theo trang bắt đầu từng mục).",
  ),
  map: p(
    "Build discount factors, then replicate a delivery with purchases, loans and deposits. Distinguish dated income from a proportional yield. Only then value an old position and compare two matched currency positions. Units 1–2 introduced physical settlement and basis. All examples are fictional and solvable by hand or spreadsheet.",
    "Lập hệ số chiết khấu, rồi tái tạo việc giao tài sản bằng các giao dịch mua, vay và gửi tiền. Phân biệt khoản thu theo ngày với tỷ suất thu nhập theo giá tài sản. Sau đó mới định giá hợp đồng đang giữ và so hai cách tạo cùng dòng tiền ngoại tệ. Chương 1–2 đã giới thiệu giao nhận và chênh lệch cơ sở. Số liệu giả định; có thể làm tay hoặc dùng bảng tính.",
  ),
  concepts: [
    concept(
      "dated-discount-factors",
      p(
        "Discount factors, zero rates and compounding",
        "Hệ số chiết khấu, lãi suất giao ngay và cách ghép lãi",
      ),
      r.discount,
      p(
        "Read the example comparing a stated and effective rate. Identify the number of periods before applying it to a discount factor.",
        "Đọc ví dụ so lãi suất danh nghĩa và lãi suất thực hưởng. Xác định số kỳ ghép lãi trước khi tính hệ số chiết khấu.",
      ),
      [
        [
          p(
            "Put every cash flow on a date",
            "Ghi đúng ngày của từng dòng tiền",
          ),
          p(
            "The discount factor D(t,T) is the amount needed at valuation date t to obtain one guaranteed unit of the same currency at date T. Present value is cash at T multiplied by D(t,T); the future value of one unit today is 1/D(t,T). A zero rate is a rate for a single payment at a specific maturity, not a coupon rate or the average yield of a bond with several payments. For several dated payments, discount each using its own maturity factor before adding.",
            "Hệ số chiết khấu D(t,T) là số tiền cần có tại ngày định giá t để nhận chắc chắn một đơn vị cùng đồng tiền vào ngày T. Giá trị hiện tại bằng số tiền tại T nhân D(t,T); một đơn vị tiền hôm nay tăng thành 1/D(t,T) tại T. Lãi suất giao ngay cho một kỳ hạn (zero rate) áp dụng cho một khoản thanh toán duy nhất đúng ngày đó, không phải lãi coupon hay lợi suất chung của trái phiếu trả nhiều kỳ. Nếu có nhiều khoản, chiết khấu từng khoản theo ngày tương ứng rồi mới cộng.",
          ),
        ],
        [
          p(
            "Convert rates before comparing them",
            "Quy đổi lãi suất trước khi so sánh",
          ),
          p(
            "For a year fraction τ, D=(1+r)^(−τ) with an annual effective rate r, D=(1+j/m)^(−mτ) with nominal annual j compounded m times a year, and D=exp(−cτ) with continuous annual c. At one year, nominal 12% compounded monthly means 1% per month and growth 1.01^12≈1.126825, not 1.12. These power formulas assume the stated compounding convention applies to τ; real contracts also specify day counts and treatment of partial periods. Keep the currency, horizon and basis of each quoted rate with your calculation.",
            "Gọi τ là phần năm. Với lãi suất hiệu dụng năm r, D=(1+r)^(−τ). Với lãi suất danh nghĩa năm j ghép lãi m lần mỗi năm, D=(1+j/m)^(−mτ). Với lãi suất năm c ghép liên tục, D=exp(−cτ). Trong một năm, mức danh nghĩa 12% ghép lãi hằng tháng nghĩa là 1% mỗi tháng, hệ số tăng là 1,01^12≈1,126825 chứ không phải 1,12. Các công thức lũy thừa giả sử quy ước ghép lãi áp dụng được cho τ. Hợp đồng thực tế còn quy định cách đếm ngày và xử lý kỳ lẻ. Ghi rõ đồng tiền, kỳ hạn và quy ước của từng lãi suất.",
          ),
        ],
      ],
    ),
    concept(
      "cash-and-carry",
      p(
        "No-arbitrage forward prices and cash-and-carry",
        "Giá kỳ hạn theo nguyên tắc không có cơ hội chênh lệch giá",
      ),
      r.replicate,
      p(
        "Find the spot–futures parity discussion. In the lesson below, the forward has one settlement date and the financing rate is fixed.",
        "Đọc phần quan hệ giá giao ngay và tương lai. Trong bài này, hợp đồng kỳ hạn chỉ thanh toán một lần, với lãi suất tài trợ đã cố định.",
      ),
      [
        [
          p(
            "Use two trades that deliver the same thing",
            "So hai cách nhận cùng tài sản vào cùng ngày",
          ),
          p(
            "A new forward with no upfront payment fixes a future delivery price F for a specific date and asset. To replicate delivery of a freely traded investment asset with no income or storage cost, buy and hold one now at S. The future financing cost is S/D(t,T). With the same credit terms, no fees and accessible borrowing, lending and short selling, the fair delivery price is F=S/D(t,T). This is a replication cost, not a prediction of the spot price at expiry.",
            "Hợp đồng kỳ hạn mới không trả tiền trước ấn định giá giao F cho một tài sản và một ngày cụ thể. Với tài sản đầu tư mua bán tự do, không sinh thu nhập và không tốn phí lưu giữ, có thể mua ngay một đơn vị giá S rồi giữ tới ngày giao. Khi đó chi phí tài trợ đến hạn là S/D(t,T). Nếu điều kiện tín dụng tương đương, không có phí và có thể vay, gửi, bán khống, giá giao hợp lý là F=S/D(t,T). Đây là chi phí để tạo cùng kết quả giao nhận, không phải dự báo giá giao ngay lúc đáo hạn.",
          ),
        ],
        [
          p(
            "Write the two directions separately",
            "Viết riêng dòng tiền cho từng chiều",
          ),
          p(
            "If the forward bid exceeds the financed cost of buying at the spot ask, borrow today, buy spot and sell forward. At T, deliver, collect the bid and repay the fixed debt. If the forward ask is below the future proceeds of selling spot at its bid and investing the cash, borrow the asset, sell it short, invest and buy forward. At T, receive the asset and return it to its lender. Both comparisons require matching quantity, grade, currency and date, executable quotes, and no unmodeled margin, borrow fees, short-sale restrictions or mismatched default exposures. If either direction cannot be traded, the corresponding comparison is not proof of a profit.",
            "Nếu giá có thể bán kỳ hạn cao hơn chi phí tài trợ để mua giao ngay, vay tiền hôm nay, mua tài sản và bán kỳ hạn. Đến T, giao tài sản, nhận tiền theo giá đã bán rồi trả khoản vay. Nếu giá có thể mua kỳ hạn thấp hơn số tiền thu được khi bán giao ngay rồi đem gửi đến hạn, mượn tài sản, bán khống, gửi tiền và mua kỳ hạn. Đến T, nhận tài sản để trả bên cho mượn. Hai phép so phải cùng lượng, phẩm cấp, đồng tiền, ngày và dùng giá giao dịch được. Cần kiểm tra ký quỹ, phí mượn tài sản, giới hạn bán khống và rủi ro đối tác chưa tính. Nếu không thực hiện được một chiều, chênh lệch theo công thức chưa chứng minh có lãi.",
          ),
        ],
      ],
    ),
    concept(
      "income-yield-and-storage",
      p(
        "Known income, proportional yield and storage costs",
        "Thu nhập biết trước, tỷ suất thu nhập và phí lưu kho",
      ),
      r.income,
      p(
        "Read the CNMV pricing discussion and identify where income and maintenance enter the carry comparison. Focus on the direction of each adjustment, not the guide's simple-interest example.",
        "Đọc phần định giá của CNMV, tìm xem thu nhập và chi phí giữ tài sản được tính ở đâu. Chú ý mỗi khoản làm giá tăng hay giảm, không áp cách tính lãi đơn của ví dụ vào mọi bài.",
      ),
      [
        [
          p(
            "Separate cash amounts from yields",
            "Phân biệt khoản tiền cụ thể với tỷ suất thu nhập",
          ),
          p(
            "If owning the asset produces known cash income before delivery, value each payment using its own date. Let I be their total present value. Then F=(S−I)/D(t,T): the holder receives the income, while a new forward buyer does not. When a tradable index basket instead pays a known continuous proportional yield q that can be reinvested, holding e^(−qτ) units today and reinvesting buys one unit at T. With continuous funding rate c, this gives F=S×exp((c−q)τ). Do not use a cash dividend amount as q or subtract the same income twice.",
            "Nếu giữ tài sản mang lại các khoản thu biết trước trước ngày giao, chiết khấu từng khoản theo đúng ngày nhận. Gọi I là tổng giá trị hiện tại. Khi đó F=(S−I)/D(t,T): người giữ tài sản được nhận thu nhập, còn người mới mua kỳ hạn thì không. Nếu rổ chỉ số giao dịch được trả thu nhập liên tục với tỷ suất q đã biết và tái đầu tư được, mua e^(−qτ) đơn vị hôm nay và tái đầu tư sẽ có một đơn vị tại T. Với lãi suất tài trợ liên tục c, suy ra F=S×exp((c−q)τ). Không lấy số tiền cổ tức làm q và không trừ cùng một khoản thu hai lần.",
          ),
        ],
        [
          p(
            "Do not mistake inventory benefits for cash income",
            "Đừng coi lợi ích giữ hàng là tiền thu",
          ),
          p(
            "Known storage payments with present value U raise the cost of buying and carrying to (S+U)/D(t,T). An industrial user may also benefit from holding stock to avoid a production disruption; that convenience yield is not a dividend a forward seller can collect. Shorting or transporting the required grade may be impossible. For a consumption commodity, the financed carry cost can give an upper bound when buy-and-carry is executable; do not automatically impose the reverse trade or interpret price below that bound as free money.",
            "Phí lưu kho biết trước có giá trị hiện tại U làm chi phí mua và giữ tăng lên (S+U)/D(t,T). Doanh nghiệp còn có lợi khi giữ sẵn hàng để tránh gián đoạn sản xuất. Lợi ích giữ hàng này (convenience yield) không phải cổ tức bằng tiền mà bên bán kỳ hạn thu được. Có thể không mượn được hàng đúng phẩm cấp để bán hoặc không vận chuyển được. Với hàng dùng cho sản xuất, chi phí mua và giữ có thể cho giới hạn trên nếu thực hiện được đầy đủ giao dịch; không mặc nhiên làm được chiều ngược, cũng không coi giá dưới giới hạn là cơ hội lãi chắc.",
          ),
        ],
      ],
    ),
    concept(
      "value-existing-forward",
      p(
        "Value an old forward separately from today's delivery price",
        "Tách giá trị hợp đồng đang giữ khỏi giá giao của hợp đồng mới",
      ),
      r.value,
      p(
        "Review how to discount one payment. Apply it to the locked difference between two delivery prices, not to a forecast of the future spot.",
        "Ôn cách chiết khấu một khoản thanh toán. Áp dụng cho khoản chênh đã khóa giữa hai giá giao, không dùng giá giao ngay dự báo.",
      ),
      [
        [
          p(
            "Offset an old long with a new short",
            "Bù vị thế mua cũ bằng vị thế bán mới",
          ),
          p(
            "An existing long pays its contracted K at T. A new matched short at the fair delivery price F(t,T) receives F(t,T) for delivering the same underlying at T. With equal quantity, maturity, settlement and credit terms, the assets cancel, leaving a known net receipt F(t,T)−K. The existing long's value now is D(t,T)×[F(t,T)−K] per unit; a matched short has the opposite value. If F(t,T)=K, the old position is worth zero in this model even though a delivery payment may be large. A freshly entered forward at fair F starts at zero; F is not its upfront value.",
            "Vị thế mua đang giữ trả giá K ghi trong hợp đồng khi đến T. Một vị thế bán mới theo giá hợp lý F(t,T) nhận F(t,T) khi giao cùng tài sản đúng ngày T. Nếu lượng, kỳ hạn, cách thanh toán và điều kiện tín dụng khớp, hai dòng giao tài sản triệt tiêu, còn khoản thu chắc chắn F(t,T)−K. Giá trị hiện tại của vị thế mua mỗi đơn vị là D(t,T)×[F(t,T)−K]; vị thế bán tương ứng mang dấu ngược lại. Nếu F(t,T)=K, vị thế cũ có giá trị bằng không theo mô hình dù số tiền trả khi giao có thể lớn. Hợp đồng mới ký đúng giá F có giá trị ban đầu bằng không; F không phải số tiền phải trả lúc ký.",
          ),
        ],
        [
          p(
            "A mark is not always cash you can collect",
            "Giá trị theo mô hình chưa chắc là tiền thu được",
          ),
          p(
            "To offset a long in practice, use the executable bid for a matched short, not the ask or the midpoint. Confirm netting or close-out terms; a new short can lock a spread without extinguishing the old legal obligation. The formula is for an unsettled forward, not a daily settled futures account. Under deterministic rates, comparable forward and futures delivery quotes coincide in the simple model. With stochastic rates, the timing and reinvestment of daily futures gains can matter, so the two quotations need not coincide.",
            "Khi thực tế cần bù vị thế mua, dùng giá có thể bán cho hợp đồng đối ứng, không dùng giá mua hoặc trung điểm. Kiểm tra điều khoản bù trừ hay tất toán; mở vị thế bán có thể khóa chênh lệch nhưng không tự xóa nghĩa vụ pháp lý cũ. Công thức này áp dụng cho hợp đồng kỳ hạn chưa thanh toán, không áp thẳng vào tài khoản tương lai đã ghi lãi lỗ hằng ngày. Trong mô hình đơn giản có lãi suất biết trước, hai giá giao tương ứng bằng nhau. Khi lãi suất biến động chưa biết, thời điểm nhận và tái đầu tư lãi lỗ hằng ngày có ảnh hưởng nên hai mức giá có thể khác.",
          ),
        ],
      ],
    ),
    concept(
      "currency-parity",
      p(
        "FX forwards and covered interest parity",
        "Kỳ hạn ngoại tệ và ngang giá lãi suất có phòng hộ",
      ),
      r.currency,
      p(
        "Read the CIP mechanics and the discussion of funding frictions. The article may use a different quote orientation; derive the formula for VND per USD before comparing.",
        "Đọc phần cơ chế ngang giá và phần trở ngại về nguồn vốn. Bài viết có thể yết theo chiều khác; tự suy công thức cho đồng trên mỗi USD trước khi so.",
      ),
      [
        [
          p(
            "Replicate one foreign unit at maturity",
            "Tạo một đơn vị ngoại tệ tại ngày đáo hạn",
          ),
          p(
            "Quote S as VND per USD. To deliver 1 USD at T, buy D_USD(t,T) USD now and deposit it. The VND cost today is S×D_USD(t,T). Financing to T gives F=S×D_USD(t,T)/D_VND(t,T). For matched one-year effective rates, F=S×(1+r_VND)/(1+r_USD). With a higher VND rate, F is higher than S in this quote orientation. Invert both rates of exchange, not the interest rates, if expressing USD per VND. The relationship compares covered funding costs; it does not forecast depreciation.",
            "Yết S bằng số đồng trên mỗi USD. Để giao 1 USD tại T, hôm nay mua D_USD(t,T) USD rồi gửi. Chi phí hiện tại bằng đồng là S×D_USD(t,T). Tài trợ khoản đó đến T cho F=S×D_USD(t,T)/D_VND(t,T). Với lãi suất hiệu dụng cùng kỳ một năm, F=S×(1+r_VND)/(1+r_USD). Nếu lãi VND cao hơn, F cao hơn S theo chiều yết này. Khi đổi sang USD trên mỗi đồng, lấy nghịch đảo của hai tỷ giá, không đảo các lãi suất. Quan hệ này so chi phí vốn khi đã khóa tỷ giá, không dự báo đồng tiền tăng hay mất giá.",
          ),
        ],
        [
          p(
            "Find the executable band before drawing a conclusion",
            "Tính khoảng theo giá giao dịch được trước khi kết luận",
          ),
          p(
            "For the upper edge of the band, borrow domestic currency, buy foreign currency at the spot ask, deposit it at the foreign lending-to-bank rate and sell it forward. For the lower edge, borrow foreign currency, sell it at the spot bid, deposit the domestic proceeds and buy foreign forward. Deposit and borrowing rates differ. Verify dates, credit, limits and actual access to both rates before blaming a gap on arbitrage. A measured cross-currency basis can reflect demand for hedges and the cost of balance sheet space; it is not the crop basis from Unit 2.",
            "Để tính cận trên, vay nội tệ, mua ngoại tệ theo giá bán giao ngay của ngân hàng, gửi ngoại tệ theo lãi tiền gửi rồi bán kỳ hạn. Để tính cận dưới, vay ngoại tệ, bán theo giá mua giao ngay của ngân hàng, gửi nội tệ rồi mua ngoại tệ kỳ hạn. Lãi tiền gửi khác lãi đi vay. Kiểm tra ngày, tín dụng, hạn mức và khả năng giao dịch đúng các lãi suất đó trước khi kết luận có cơ hội chênh lệch giá. Chênh lệch lãi suất hàm ý giữa hai đồng tiền có thể phản ánh nhu cầu phòng hộ và chi phí sử dụng bảng cân đối; không phải chênh lệch giá nông sản ở chương 2.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Which rate dates a known dividend?",
        "Dùng kỳ hạn lãi suất nào cho cổ tức đã biết?",
      ),
      p(
        "Use the factor from today to the dividend payment date, not the forward maturity.",
        "Dùng hệ số từ hiện tại đến ngày trả cổ tức, không dùng ngày đáo hạn kỳ hạn.",
      ),
    ],
    [
      p(
        "How does monthly compounding change a nominal 12% rate?",
        "Mức danh nghĩa 12% thay đổi thế nào khi ghép mỗi tháng?",
      ),
      p(
        "It grows to 1.01^12 over one year, an effective 12.6825%, not 12%.",
        "Sau một năm hệ số là 1,01^12, tức lãi hiệu dụng 12,6825%, không phải 12%.",
      ),
    ],
    [
      p(
        "Which liquid quote is used when buying spot to deliver into a short forward?",
        "Khi mua giao ngay để giao cho hợp đồng kỳ hạn bán, dùng giá nào?",
      ),
      p(
        "Use the spot ask and forward bid, including financing and all cash costs.",
        "Dùng giá bán giao ngay và giá mua kỳ hạn của bên báo giá; tính cả tài trợ và chi phí.",
      ),
    ],
    [
      p(
        "What does higher known cash income do to the fair asset forward price?",
        "Thu nhập bằng tiền đã biết tăng thì giá kỳ hạn hợp lý thay đổi ra sao?",
      ),
      p(
        "With spot, dates and funding unchanged, it reduces the fair price because only the spot holder receives that income.",
        "Nếu giữ nguyên giao ngay, ngày và chi phí vốn, giá kỳ hạn giảm vì chỉ bên giữ tài sản nhận thu nhập.",
      ),
    ],
    [
      p(
        "What is the long's value if F=101 and K=97 with D=0.96?",
        "Vị thế mua có giá trị bao nhiêu nếu F=101, K=97 và D=0,96?",
      ),
      p(
        "3.84 per unit today; the offset locks 4 per unit at maturity.",
        "3,84 mỗi đơn vị hôm nay; giao dịch đối ứng khóa 4 mỗi đơn vị vào ngày đáo hạn.",
      ),
    ],
    [
      p(
        "Why can a futures quote differ from a matching forward quote?",
        "Vì sao giá tương lai có thể khác giá kỳ hạn tương ứng?",
      ),
      p(
        "Daily gains and losses occur before expiry and are invested or funded at rates that may move with prices.",
        "Lãi lỗ tương lai phát sinh trước khi đáo hạn, được đem gửi hoặc phải đi vay với lãi suất có thể biến động cùng giá tài sản.",
      ),
    ],
    [
      p(
        "Which discount factor is in the numerator for VND per USD?",
        "Khi yết đồng mỗi USD, hệ số chiết khấu của đồng nào đứng ở tử số?",
      ),
      p(
        "USD: buy its discounted amount today, then carry the VND financing to maturity.",
        "USD: mua lượng USD đã chiết khấu hôm nay, rồi tính chi phí tài trợ bằng VND đến đáo hạn.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "If you have Hull, use the Chapter 4 practice on interest conventions and the Chapter 5 problems on known income, existing forward value and currency replication. The exercises here include their own data.",
    "Nếu có sách Hull, làm bài Chương 4 về quy ước lãi suất và bài Chương 5 về thu nhập biết trước, giá trị hợp đồng đang giữ và dòng tiền ngoại tệ. Các bài trên site có đủ dữ kiện để làm riêng.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Discounting, forward prices and existing positions",
  "Chiết khấu, giá kỳ hạn và định giá hợp đồng đang giữ",
);
export const derivativeForward = {
  id: derivativeForwardId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "dividend-forward-workshop",
      title: "Workshop: Price a forward on a dividend-paying share",
      titleVi: "Ví dụ có hướng dẫn: Định giá kỳ hạn cổ phiếu trả cổ tức",
      content: forwardWorkshop[0],
      contentVi: forwardWorkshop[1],
      estimatedMinutes: 28,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "currency-forward-practice",
      title: "Independent practice: Audit a VND/USD forward quote",
      titleVi: "Tự luyện: Kiểm tra báo giá kỳ hạn VND trên mỗi USD",
      content: currencyPractice[0],
      contentVi: currencyPractice[1],
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
