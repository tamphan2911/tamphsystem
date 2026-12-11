import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityBondPricingId } from "./textbook";

const n = (x: number) => x.toFixed(2);
const v = (x: number) => n(x).replace(".", ",");
const price = (x: number) => p(n(x) + " per 100", v(x) + " trên 100 mệnh giá");
const match: Pair[] = [
  [
    p("Face value", "Mệnh giá"),
    p(
      "Contractual principal used to calculate a fixed coupon",
      "Số gốc theo hợp đồng dùng để tính tiền lãi cố định",
    ),
  ],
  [
    p("Clean price", "Giá sạch"),
    p("Quote excluding accrued coupon", "Giá chào chưa gồm lãi dồn tích"),
  ],
  [
    p("Yield to maturity", "Lợi suất đáo hạn"),
    p(
      "Single internal rate equating promised receipts with settlement value",
      "Một tỷ suất nội hoàn làm hiện giá tiền cam kết bằng giá thanh toán",
    ),
  ],
  [
    p("Spot rate", "Lãi suất giao ngay"),
    p(
      "Discount rate for one payment at the matching maturity",
      "Tỷ suất chiết khấu cho một khoản tiền tại kỳ hạn tương ứng",
    ),
  ],
  [
    p("Par yield", "Lợi suất ngang mệnh giá"),
    p(
      "Coupon rate for an otherwise comparable bond priced at face value",
      "Lãi suất danh nghĩa của trái phiếu tương đồng có giá bằng mệnh giá",
    ),
  ],
  [
    p("Forward rate", "Lãi suất kỳ hạn"),
    p(
      "Rate implied today for a specified future interval",
      "Lãi suất suy ra hôm nay cho một khoảng thời gian trong tương lai",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "Omits principal from the final payment of a bullet bond",
      "Bỏ gốc khỏi khoản cuối của trái phiếu trả gốc một lần",
    ),
    p(
      "Include remaining face value together with the last coupon",
      "Cộng số mệnh giá còn lại vào tiền lãi kỳ cuối",
    ),
  ],
  [
    p(
      "Uses annual nominal yield directly for half-year periods",
      "Dùng trực tiếp lợi suất danh nghĩa năm cho kỳ nửa năm",
    ),
    p(
      "Convert the rate to the stated compounding interval",
      "Đổi tỷ suất về đúng kỳ ghép lãi đã nêu",
    ),
  ],
  [
    p(
      "Adds accrued interest a second time to a dirty quote",
      "Cộng lãi dồn tích lần nữa vào giá bẩn",
    ),
    p(
      "Use the stated full price without a second accrual",
      "Dùng nguyên giá đầy đủ đã cho, không cộng dồn tích lần nữa",
    ),
  ],
  [
    p(
      "Discounts early coupons with the latest spot rate",
      "Chiết khấu lãi nhận sớm bằng lãi suất giao ngay kỳ dài nhất",
    ),
    p(
      "Use the discount factors belonging to the individual cash dates",
      "Dùng hệ số chiết khấu theo từng ngày nhận tiền",
    ),
  ],
  [
    p(
      "Calls the three-year spot rate the coupon that puts a bond at par",
      "Dùng lãi suất giao ngay ba năm làm lãi định kỳ để giá ngang mệnh giá",
    ),
    p(
      "Solve the par coupon across all coupon dates",
      "Giải mức lãi ngang mệnh giá theo tất cả các mốc trả lãi",
    ),
  ],
  [
    p(
      "Treats a forward rate as certain realized future interest",
      "Coi lãi suất kỳ hạn là mức tương lai chắc chắn xảy ra",
    ),
    p(
      "Label it as implied by current spot prices, not a guaranteed forecast",
      "Ghi đó là mức hàm ý từ giá hiện tại, không phải dự báo bảo đảm",
    ),
  ],
];
const foundations = [
  one(
    p(
      "What happens to the fixed coupon if a bond's market price falls?",
      "Tiền lãi cố định thay đổi thế nào nếu giá trái phiếu giảm?",
    ),
    p(
      "The coupon is unchanged under the contract",
      "Tiền lãi theo hợp đồng không đổi",
    ),
    p(
      "The coupon always falls by the same percentage",
      "Tiền lãi luôn giảm cùng tỷ lệ với giá",
    ),
    p("The coupon becomes the new clean price", "Tiền lãi bằng giá sạch mới"),
    p(
      "The coupon becomes the principal due at maturity",
      "Tiền lãi thành số gốc phải trả khi đáo hạn",
    ),
  ),
  one(
    p(
      "What is paid at maturity of a fixed-coupon bullet bond, assuming all payments occur?",
      "Nếu trả đầy đủ, trái phiếu lãi cố định trả gốc một lần thanh toán gì khi đáo hạn?",
    ),
    p(
      "Remaining principal and the last coupon",
      "Phần gốc còn lại và lãi kỳ cuối",
    ),
    p("Only the final coupon", "Chỉ lãi kỳ cuối"),
    p("Only the next year's interest", "Chỉ lãi của năm sau"),
    p("Only the clean market price", "Chỉ giá sạch trên thị trường"),
  ),
  one(
    p(
      "With positive fixed payments and the same date, what happens to price when discount yield rises?",
      "Giữ ngày định giá và các khoản nhận dương cố định, lợi suất chiết khấu tăng thì giá thế nào?",
    ),
    p("Price falls", "Giá giảm"),
    p("Price rises", "Giá tăng"),
    p("Price is fixed at face value", "Giá giữ ở mệnh giá"),
    p("The bond's coupon date moves earlier", "Ngày trả lãi chuyển sớm hơn"),
  ),
  one(
    p(
      "What does annual coupon divided by the stated quote measure?",
      "Lấy lãi định kỳ cả năm chia giá chào đã nêu thì được gì?",
    ),
    p(
      "Current yield on that price basis",
      "Lợi suất hiện hành theo cơ sở giá đó",
    ),
    p("Yield to maturity by definition", "Theo định nghĩa là lợi suất đáo hạn"),
    p("The accrued coupon amount", "Số lãi dồn tích"),
    p("The one-year forward rate", "Lãi suất kỳ hạn một năm"),
  ),
  one(
    p(
      "What cash does a zero-coupon bullet bond pay before maturity?",
      "Trái phiếu trả gốc một lần và không có lãi định kỳ trả tiền gì trước đáo hạn?",
    ),
    p(
      "No interim contractual cash, absent other events",
      "Không có khoản cam kết giữa kỳ, nếu không có sự kiện khác",
    ),
    p(
      "A coupon equal to market yield every period",
      "Lãi mỗi kỳ bằng lợi suất thị trường",
    ),
    p("Half its face every year", "Một nửa mệnh giá mỗi năm"),
    p(
      "Its full face plus a coupon every month",
      "Cả mệnh giá và lãi mỗi tháng",
    ),
  ),
  one(
    p(
      "Which date is ordinarily used for interest accrual in the cum-coupon examples?",
      "Trong ví dụ giao dịch có quyền nhận lãi, thường dùng ngày nào để tính lãi dồn tích?",
    ),
    p("Settlement date", "Ngày thanh toán"),
    p(
      "The issuer's latest reporting date",
      "Ngày báo cáo gần nhất của bên phát hành",
    ),
    p("The investor's cash forecast date", "Ngày dự báo tiền của nhà đầu tư"),
    p(
      "The maturity date of an unrelated bond",
      "Ngày đáo hạn của trái phiếu khác",
    ),
  ),
  one(
    p(
      "When can quoted YTM differ from the investor's realized compound return?",
      "Khi nào YTM báo giá có thể khác tỷ suất ghép lãi thực hiện?",
    ),
    p(
      "Coupons are reinvested at a different rate",
      "Tiền lãi được tái đầu tư theo mức khác",
    ),
    p(
      "All promised amounts are paid and coupons earn exactly the assumed reinvestment rate to maturity",
      "Mọi khoản cam kết được trả và lãi tái đầu tư đúng mức giả định đến đáo hạn",
    ),
    p(
      "The same prices are stated using another decimal symbol",
      "Cùng mức giá dùng dấu thập phân khác",
    ),
    p(
      "The bond is described in two languages",
      "Trái phiếu được mô tả bằng hai ngôn ngữ",
    ),
  ),
  one(
    p(
      "What does a callable bond add to the promised schedule?",
      "Trái phiếu có thể bị mua lại trước hạn bổ sung gì so với lịch cam kết?",
    ),
    p(
      "A right for the issuer to repay early on specified terms",
      "Quyền cho bên phát hành trả sớm theo điều kiện đã nêu",
    ),
    p(
      "A guarantee that maturity never matters",
      "Bảo đảm ngày đáo hạn không còn quan trọng",
    ),
    p("A floating coupon in every case", "Lãi thả nổi trong mọi trường hợp"),
    p(
      "An obligation for investors to buy another bond",
      "Nghĩa vụ của nhà đầu tư mua trái phiếu khác",
    ),
  ),
  one(
    p(
      "What does a yield spread compare?",
      "Chênh lệch lợi suất dùng để so gì?",
    ),
    p(
      "Yield against a specified comparable benchmark",
      "Lợi suất so với một mức chuẩn tương đồng đã xác định",
    ),
    p(
      "Accrued interest against the face amount only",
      "Chỉ lãi dồn tích so với mệnh giá",
    ),
    p("Accounting equity against coupon cash", "Vốn sổ sách so với tiền lãi"),
    p(
      "The issuer's cash balance against operating margin",
      "Tiền của bên phát hành so với biên lợi nhuận",
    ),
  ),
  one(
    p(
      "Which rate is appropriate for discounting one certain cash flow three years from today on a spot curve?",
      "Chiết khấu một khoản chắc chắn nhận sau ba năm trên đường cong giao ngay thì dùng mức nào?",
    ),
    p(
      "The three-year spot rate on that curve",
      "Lãi suất giao ngay ba năm trên đường cong đó",
    ),
    p(
      "A one-year forward rate starting in year two by itself",
      "Chỉ lãi suất kỳ hạn một năm bắt đầu từ năm hai",
    ),
    p(
      "The three-year par coupon as a universal discount rate",
      "Lãi ở mức ngang mệnh giá ba năm dùng làm suất chung",
    ),
    p(
      "A current yield from any three-year coupon bond",
      "Lợi suất hiện hành của trái phiếu ba năm bất kỳ",
    ),
  ),
];
const couponCases = [
  [100, 6],
  [200, 5],
  [300, 8],
  [500, 4],
  [1000, 7],
  [800, 9],
  [600, 3],
  [750, 8],
  [900, 10],
  [1200, 5],
] as const;
const coupon = couponCases.map(([face, rate]) => {
  const annual = (face * rate) / 100;
  const amt = (x: number) => p(n(x) + " VND units", v(x) + " đơn vị tiền");
  return one(
    p(
      `A bond with face value ${face} has a ${rate}% annual fixed coupon, paid semiannually. What is each coupon payment?`,
      `Trái phiếu mệnh giá ${face}, lãi suất cố định ${rate}% mỗi năm, trả nửa năm một lần. Tiền lãi mỗi kỳ bằng bao nhiêu?`,
    ),
    amt(annual / 2),
    amt(annual),
    amt(annual / 4),
    amt(face + annual / 2),
  );
});
const quoteCases = [
  [98, 6, 60, 180],
  [99, 8, 45, 180],
  [101, 4, 90, 180],
  [97, 10, 75, 180],
  [103, 5, 30, 180],
  [102, 7, 60, 182],
  [95, 6, 105, 184],
  [104, 9, 28, 182],
  [96, 5, 120, 184],
  [100, 8, 59, 181],
] as const;
const quotes = quoteCases.map(([clean, coupon, elapsed, period]) => {
  const accrued = ((coupon / 2) * elapsed) / period;
  return both(
    p(
      `Clean quote is ${clean} per 100. A ${coupon}% annual fixed coupon is paid semiannually. Of ${period} actual days in this coupon period, ${elapsed} have elapsed. The buyer is entitled to the next coupon. Which two numbers follow?`,
      `Giá sạch ${clean} trên 100 mệnh giá. Lãi suất danh nghĩa năm ${coupon}%, trả theo kỳ nửa năm. Trong ${period} ngày thực của kỳ đã qua ${elapsed} ngày. Người mua được nhận lãi kỳ tới. Hai kết quả nào đúng?`,
    ),
    p(
      `Accrued interest is ${price(accrued)[0]}`,
      `Lãi dồn tích là ${price(accrued)[1]}`,
    ),
    p(
      `Full price is ${price(clean + accrued)[0]}`,
      `Giá đầy đủ là ${price(clean + accrued)[1]}`,
    ),
    p(
      `Accrued interest is ${price(2 * accrued)[0]}`,
      `Lãi dồn tích là ${price(2 * accrued)[1]}`,
    ),
    p(
      `Full price is ${price(clean - accrued)[0]}`,
      `Giá đầy đủ là ${price(clean - accrued)[1]}`,
    ),
  );
});
const annualCases = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const annual = annualCases.map((k) =>
  both(
    p(
      `The yield per half-year is ${k}%. Which annual quotes use consistent conventions?`,
      `Lợi suất mỗi nửa năm là ${k}%. Hai mức báo theo năm nào đúng quy ước?`,
    ),
    p(
      `Nominal annual yield is ${n(2 * k)}%`,
      `Lợi suất danh nghĩa năm là ${v(2 * k)}%`,
    ),
    p(
      `Effective annual yield is ${n(2 * k + (k * k) / 100)}%`,
      `Lợi suất hiệu dụng năm là ${v(2 * k + (k * k) / 100)}%`,
    ),
    p(
      `Nominal annual yield is ${n(k)}%`,
      `Lợi suất danh nghĩa năm là ${v(k)}%`,
    ),
    p(
      `Effective annual yield is ${n(2 * k)}%`,
      `Lợi suất hiệu dụng năm là ${v(2 * k)}%`,
    ),
  ),
);
const semiCases = [
  [2, 5, 8],
  [3, 6, 10],
  [4, 8, 5],
  [5, 6, 7],
  [6, 9, 7],
  [3, 4, 8],
  [5, 10, 6],
  [2, 9, 7],
  [4, 7, 9],
  [6, 5, 10],
] as const;
const semi = semiCases.map(([years, coupon, rate]) => {
  const q = 1 + rate / 200;
  const end = q ** (-years * 2);
  const value = ((coupon / 2) * (1 - end)) / (q - 1) + 100 * end;
  const classification =
    coupon > rate
      ? p("The bond trades above par", "Giá cao hơn mệnh giá")
      : p("The bond trades below par", "Giá thấp hơn mệnh giá");
  return both(
    p(
      `An option-free bond has face 100, ${years} years remaining and an annual coupon of ${coupon}%, paid semiannually. Settlement is immediately after a coupon; yield is ${rate}% nominal annual with semiannual compounding. Which two results follow?`,
      `Trái phiếu không kèm quyền chọn mệnh giá 100, còn ${years} năm, lãi suất danh nghĩa ${coupon}% mỗi năm, trả nửa năm. Thanh toán ngay sau lần trả lãi; lợi suất danh nghĩa năm ${rate}% ghép lãi nửa năm. Hai kết quả nào đúng?`,
    ),
    p(`Value is ${price(value)[0]}`, `Giá trị là ${price(value)[1]}`),
    classification,
    p(`Value is ${price(100)[0]}`, `Giá trị là ${price(100)[1]}`),
    p(
      "The note is a zero-coupon bond",
      "Đây là trái phiếu không trả lãi định kỳ",
    ),
  );
});
const curveCases = [
  [4, 6, 5],
  [3, 5, 4],
  [5, 7, 6],
  [2, 4, 3],
  [4, 7, 6],
  [5, 8, 7],
  [6, 7, 4],
  [3, 7, 5],
  [2, 6, 5],
  [7, 5, 6],
] as const;
const curve = curveCases.map(([s1, s2, coupon]) => {
  const f1 = 1 + s1 / 100,
    f2 = 1 + s2 / 100;
  const value = coupon / f1 + (100 + coupon) / f2 ** 2;
  const forward = 100 * (f2 ** 2 / f1 - 1);
  return both(
    p(
      `Annual one-year and two-year spot rates are ${s1}% and ${s2}%. A two-year bond pays ${coupon} annually per 100 of face value. Ignore credit risk and value on a coupon date. Which two calculations use the given curve?`,
      `Lãi suất giao ngay một và hai năm lần lượt ${s1}% và ${s2}%, ghép lãi năm. Trái phiếu hai năm trả ${coupon} mỗi năm trên 100 mệnh giá. Bỏ qua rủi ro tín dụng, định giá vào ngày trả lãi. Hai phép tính nào dùng đúng đường cong?`,
    ),
    p(
      `Spot-discounted price is ${price(value)[0]}`,
      `Giá chiết khấu giao ngay là ${price(value)[1]}`,
    ),
    p(
      `Year-one-to-two forward is ${n(forward)}%`,
      `Kỳ hạn năm một đến năm hai là ${v(forward)}%`,
    ),
    p(
      `Spot-discounted price is ${price(coupon / f2 + (100 + coupon) / f2 ** 2)[0]}`,
      `Giá chiết khấu giao ngay là ${price(coupon / f2 + (100 + coupon) / f2 ** 2)[1]}`,
    ),
    p(
      "The forward rate is guaranteed to be the future realized rate",
      "Mức kỳ hạn chắc chắn bằng lãi suất thực tế sau này",
    ),
  );
});
export function securitiesBondPricingReview() {
  return composeAssessment(
    securityBondPricingId + "-review",
    [
      analyticsPool(securityBondPricingId, {
        easy: [
          { key: "bond-definitions", cases: foundations },
          { key: "coupon-payment", cases: coupon },
        ],
        medium: [
          { key: "full-prices", cases: quotes },
          { key: "yield-conventions", cases: annual },
        ],
        hard: [
          { key: "coupon-date-valuation", cases: semi },
          { key: "spot-and-forward", cases: curve },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
