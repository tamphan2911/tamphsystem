import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const hurdleCase = {
  tax: 0.25,
  riskFree: 0.04,
  premium: 0.06,
  firm: {
    marketDebt: 300,
    marketEquity: 600,
    costOfDebt: 0.072,
    equityBeta: 1.1,
  },
  project: {
    debtWeight: 0.25,
    costOfDebt: 0.08,
    equityBeta: 1.8,
    outlay: 128,
    receipts: [45, 45, 70],
  },
  issueFee: 0.03,
} as const;

export const operatingValueCase = {
  forecast: [28, 33],
  rate: 0.102,
  growth: 0.03,
  excessCash: 36,
  debt: 110,
  higherRate: 0.112,
  lowerGrowth: 0.02,
} as const;

export function hurdleWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Two financing mixes for different operating exposures",
        "Hai cơ cấu vốn cho hai mức rủi ro hoạt động",
      ),
      [
        t(
          "A packaging company is considering a new line with more cyclical demand than its current business. It must invest **128 million VND today**. Forecast pre-financing cash flows after operating taxes and reinvestment are 45, 45 and 70 million VND at the next three year-ends, with nothing after year 3. The project inputs come from relevant comparables and already reflect the stated target mix. Treat all rates as comparable effective annual VND rates. The risk-free rate is 4%; the market risk premium is 6%. Both cases use a hypothetical 25% corporate tax rate, full use of interest deductions, and no preferred equity.",
          "Công ty bao bì xem xét dây chuyền mới có nhu cầu biến động theo chu kỳ mạnh hơn hoạt động hiện tại. Khoản đầu tư là **128 triệu đồng hôm nay**. Dòng tiền dự báo sau thuế hoạt động và tái đầu tư, trước tài trợ, lần lượt là 45, 45 và 70 triệu đồng vào cuối ba năm tới. Sau năm 3 không còn dòng tiền. Các đầu vào của dự án lấy từ hoạt động tương đồng và đã phản ánh cơ cấu vốn mục tiêu. Mọi tỷ suất đều là tỷ suất hiệu dụng năm bằng đồng Việt Nam. Lãi suất phi rủi ro 4%; phần bù rủi ro thị trường 6%. Cả hai trường hợp giả định thuế suất 25%, sử dụng được toàn bộ khoản khấu trừ lãi vay và không có cổ phần ưu đãi.",
        ),
        t(
          "| Input | Existing business | New project |\n| --- | ---: | ---: |\n| Equity beta | 1.10 | 1.80 |\n| Pre-tax debt cost | 7.20% | 8.00% |\n| Debt weight | From market values | 25% |",
          "| Đầu vào | Hoạt động hiện tại | Dự án mới |\n| --- | ---: | ---: |\n| Beta cổ phiếu | 1,10 | 1,80 |\n| Chi phí nợ trước thuế | 7,20% | 8,00% |\n| Tỷ trọng nợ | Tính theo giá trị thị trường | 25% |",
        ),
        t(
          "Company market values: debt 300 million and common equity 600 million; use those weights as its long-run benchmark. The average coupon rate on old debt is 5%; the 7.20% input is the applicable current borrowing cost. The project rate assumes a stable target mix, not that the entire outlay will be funded at the debt rate.",
          "Giá trị thị trường của công ty: nợ 300 triệu, vốn cổ phần thường 600 triệu. Dùng tỷ trọng theo hai giá trị này làm mức tham chiếu dài hạn. Lãi suất coupon bình quân của nợ cũ là 5%; 7,20% mới là chi phí vay hiện tại phù hợp. Tỷ suất của dự án giả định cơ cấu vốn mục tiêu ổn định, không có nghĩa toàn bộ khoản đầu tư được tài trợ với lãi suất vay.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Show which rate changes the decision",
        "Chỉ ra tỷ suất nào làm thay đổi quyết định",
      ),
      t(
        "1. Compute both costs of equity using CAPM, then both after-tax debt costs and WACCs. Keep the market weights separate from the project targets.\n2. Discount the same three flows at each rate. Compare each PV with 128 and explain which decision applies to the project.\n3. Explain why substituting the old coupon for today's borrowing cost can mislead even if the company still pays that coupon.",
        "1. Tính chi phí vốn cổ phần theo CAPM, chi phí nợ sau thuế và WACC cho cả hai trường hợp. Phân biệt tỷ trọng thị trường của công ty với tỷ trọng mục tiêu của dự án.\n2. Chiết khấu cùng ba dòng tiền với từng tỷ suất. So mỗi giá trị hiện tại với 128 và giải thích nên chọn kết luận nào cho dự án.\n3. Giải thích vì sao dùng lãi suất coupon cũ thay chi phí vay hiện nay có thể làm sai kết quả, dù công ty vẫn trả lãi coupon đó.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Company.** Equity cost = 4% + 1.10 × 6% = **10.60%**. After-tax debt cost = 7.20% × (1 − 0.25) = **5.40%**. Debt is one third of total value, not one half. WACC = (1/3) × 5.40% + (2/3) × 10.60% = **8.87%** rounded.\n\n**Project.** Equity cost = 4% + 1.80 × 6% = **14.80%**. After-tax debt cost = 8% × (1 − 0.25) = **6.00%**. WACC = 0.25 × 6.00% + 0.75 × 14.80% = **12.60%**.\n\n**Decision.** Using the company's unrounded rate, the PV of 45, 45 and 70 is **133.56** million VND and NPV is **+5.56**. At the project rate, PV is **124.49** and NPV **−3.51**. Reject on these assumptions: the lower company rate gives too much weight to the new line's expected future cash relative to its risk. The 5% coupon describes payments on old debt; it does not measure the current financing opportunity cost.",
      "**Công ty.** Chi phí vốn cổ phần = 4% + 1,10 × 6% = **10,60%**. Chi phí nợ sau thuế = 7,20% × (1 − 0,25) = **5,40%**. Nợ chiếm một phần ba tổng giá trị, không phải một nửa. WACC = (1/3) × 5,40% + (2/3) × 10,60% ≈ **8,87%**.\n\n**Dự án.** Chi phí vốn cổ phần = 4% + 1,80 × 6% = **14,80%**. Chi phí nợ sau thuế = 8% × (1 − 0,25) = **6,00%**. WACC = 0,25 × 6,00% + 0,75 × 14,80% = **12,60%**.\n\n**Quyết định.** Dùng WACC công ty chưa làm tròn, giá trị hiện tại của 45, 45 và 70 là **133,56** triệu đồng, NPV **+5,56**. Dùng tỷ suất dự án, giá trị hiện tại là **124,49**, NPV **−3,51**. Với các giả định này, không nên đầu tư: tỷ suất công ty thấp hơn làm dòng tiền kỳ vọng của dây chuyền có giá trị hiện tại quá cao so với rủi ro. Coupon 5% mô tả khoản trả theo hợp đồng nợ cũ, không đo chi phí cơ hội của vốn vay hiện nay.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "For a separate funding check, a one-time issue fee is 3% of gross proceeds and the firm needs 128 million VND net. What gross amount is required? Would this fee justify raising WACC for every year?",
          "Xét riêng việc huy động vốn: phí phát hành trả một lần bằng 3% số tiền huy động, còn doanh nghiệp cần nhận ròng 128 triệu đồng. Phải huy động bao nhiêu? Có cần tăng WACC cho mọi năm vì khoản phí này không?",
        ),
        p(
          "Gross proceeds = 128/0.97 = **131.96 million VND**, and the fee is **3.96**. If relevant to the decision and not counted elsewhere, treat it as a dated extra cost. Do not increase the discount rate permanently to represent a cost paid once.",
          "Số cần huy động = 128/0,97 = **131,96 triệu đồng**, phí **3,96 triệu**. Nếu phát sinh do quyết định này và chưa được tính ở nơi khác, ghi thêm chi phí tại đúng ngày trả. Không tăng vĩnh viễn tỷ lệ chiết khấu chỉ vì một khoản phí trả một lần.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function operatingValueWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Put the operating forecast and other claims on one date",
        "Đặt dự báo hoạt động và các khoản điều chỉnh tại cùng ngày",
      ),
      [
        t(
          "A separate company has estimated FCFF of **28 and 33 million VND** at the ends of years 1 and 2, after operating taxes and reinvestment but before debt payments. FCFF excludes interest on excess cash. Assume cash flow grows 3% per year indefinitely from the year-2 level, with reinvestment already reflected. The operating WACC is 10.2% in all years. At the valuation date the company's excess cash is 36 million and the market value of interest-bearing debt is 110 million. There are no other nonoperating assets or claims. All amounts use the same currency.",
          "Một doanh nghiệp khác dự báo FCFF **28 và 33 triệu đồng** vào cuối năm 1 và năm 2. Các số này đã trừ thuế hoạt động và tái đầu tư, nhưng chưa trả nợ; không tính lãi từ tiền dư. Giả định dòng tiền tiếp tục tăng 3%/năm từ mức năm 2, đã tính nhu cầu tái đầu tư. WACC của hoạt động là 10,2% cho mọi năm. Tại ngày định giá, tiền dư là 36 triệu, giá trị thị trường của nợ chịu lãi là 110 triệu. Không có tài sản ngoài hoạt động hay khoản phải trừ nào khác. Tất cả số liệu cùng đồng tiền.",
        ),
        t(
          "| Amount | Date | Purpose |\n| --- | --- | --- |\n| 28 and 33 | Ends of years 1 and 2 | Explicit operating forecast |\n| 36 and 110 | Today | Excess cash and debt bridge |",
          "| Số tiền | Thời điểm | Vai trò |\n| --- | --- | --- |\n| 28 và 33 | Cuối năm 1 và 2 | Dự báo dòng tiền hoạt động |\n| 36 và 110 | Hôm nay | Điều chỉnh tiền dư và nợ |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Calculate value, then test the key assumption",
        "Tính giá trị rồi thử giả định quan trọng",
      ),
      t(
        "1. Forecast year-3 cash and compute terminal value at the end of year 2. Discount it back with the two explicit cash flows.\n2. Find common equity value. Show why cash is added and debt is subtracted, and calculate what percentage of operating value comes from the discounted terminal amount.\n3. Keep the explicit flows and growth unchanged but use a WACC of 11.2% for all years. Recompute equity value and explain why the estimate changes substantially.",
        "1. Dự báo tiền năm 3 và tính giá trị cuối năm 2. Chiết khấu giá trị đó cùng hai dòng tiền dự báo chi tiết.\n2. Tính giá trị vốn cổ phần thường. Giải thích vì sao cộng tiền dư, trừ nợ và tính tỷ lệ giá trị hoạt động đến từ giá trị cuối kỳ đã chiết khấu.\n3. Giữ nguyên hai dòng tiền dự báo và tốc độ tăng trưởng, nhưng dùng WACC 11,2% cho mọi năm. Tính lại vốn cổ phần thường và giải thích vì sao kết quả thay đổi nhiều.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Terminal and operating value.** FCFF₃ = 33 × 1.03 = **33.99**. Terminal value at year 2 = 33.99/(0.102 − 0.03) = **472.08**. Its PV today is **388.74**. Add 28/1.102 and 33/1.102² to obtain operating value **441.32 million VND**. Do not include FCFF₃ separately: it starts the terminal series.\n\n**Equity bridge.** Excess cash was not in the operating forecast. Add 36 and subtract 110 in market debt to obtain **367.32 million VND** for common equity. The terminal amount contributes **88.09%** of operating value. This is a warning to check assumptions, not proof that the terminal value is wrong.\n\n**Higher-rate test.** At 11.2%, recompute terminal value with the smaller valuation multiple and discount both explicit cash and the terminal amount at the new rate. Operating value is **387.09** and equity is **313.09 million VND**. A higher WACC reduces terminal value at year 2 and discounts that smaller value more heavily to today, as well as reducing the PV of years 1 and 2 cash.",
      "**Giá trị cuối kỳ và hoạt động.** FCFF₃ = 33 × 1,03 = **33,99**. Giá trị cuối năm 2 = 33,99/(0,102 − 0,03) = **472,08**. Quy về hôm nay được **388,74**. Cộng 28/1,102 và 33/1,102², giá trị hoạt động là **441,32 triệu đồng**. Không cộng riêng FCFF₃ vì nó đã là khoản đầu của dòng tiền sau năm 2.\n\n**Từ hoạt động sang vốn cổ phần.** Tiền dư không có trong dự báo hoạt động, nên cộng 36; trừ 110 là giá trị thị trường của nợ. Vốn cổ phần thường còn **367,32 triệu đồng**. Phần giá trị cuối kỳ chiếm **88,09%** giá trị hoạt động. Tỷ lệ cao là lý do cần kiểm tra giả định, không chứng minh kết quả sai.\n\n**Thử WACC cao hơn.** Với WACC 11,2%, giá trị cuối kỳ giảm vì mẫu số lớn hơn; dùng lãi suất mới để chiết khấu cả dòng tiền dự báo và giá trị cuối kỳ. Giá trị hoạt động là **387,09**, vốn cổ phần thường **313,09 triệu đồng**. WACC cao hơn vừa làm giảm giá trị tại cuối năm 2, vừa chiết khấu phần giá trị đó mạnh hơn khi quy về hôm nay, đồng thời làm giảm giá trị hiện tại của dòng tiền năm 1 và năm 2.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Restore the original 10.2% WACC but reduce perpetual growth to 2%, leaving years 1 and 2 unchanged. Find equity value and explain what would be wrong with using a growth rate of 10.2%.",
          "Dùng lại WACC 10,2% nhưng giảm tốc độ tăng trưởng dài hạn còn 2%, giữ nguyên năm 1 và năm 2. Tính giá trị vốn cổ phần thường và giải thích vì sao không thể dùng tốc độ tăng trưởng 10,2%.",
        ),
        p(
          "FCFF₃ is 33.66 and terminal value is 410.49 at year 2. Operating value is **390.60** and equity **316.60 million VND**. With g = 10.2%, WACC − g would be zero and the stable-growth formula does not give a finite value. Revise the long-run assumptions rather than dividing by zero.",
          "FCFF₃ là 33,66; giá trị cuối năm 2 là 410,49. Giá trị hoạt động **390,60**, vốn cổ phần thường **316,60 triệu đồng**. Nếu g = 10,2% thì WACC − g bằng 0; mô hình tăng trưởng đều không cho giá trị hữu hạn. Cần sửa giả định dài hạn, không chia cho 0.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
