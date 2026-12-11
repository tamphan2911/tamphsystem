import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const uncertaintyCase = {
  initialCost: 110,
  years: 2,
  fixedCost: 24,
  discount: 0.1,
  cases: [
    { units: 200, price: 0.86, unitCost: 0.54, probability: 0.25 },
    { units: 250, price: 0.9, unitCost: 0.5, probability: 0.5 },
    { units: 280, price: 0.92, unitCost: 0.49, probability: 0.25 },
  ],
} as const;

export const returnsCase = {
  states: [
    { probability: 0.25, market: -0.02, a: -0.14, b: 0.08 },
    { probability: 0.5, market: 0.1, a: 0.06, b: 0.06 },
    { probability: 0.25, market: 0.22, a: 0.26, b: 0.04 },
  ],
  weightA: 0.25,
  riskFree: 0.04,
} as const;

export function projectUncertaintyWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Forecast a two-year production contract",
        "Lập dự báo cho hợp đồng sản xuất hai năm",
      ),
      [
        t(
          "A fabricator would spend **110 million VND today** on a machine. It earns operating cash at the end of each of two years, then stops. Assume no tax, working capital or exit proceeds. Fixed cash cost is 24 million per year; for accounting purposes depreciate the machine by 55 million each year. Use a 10% annual discount rate. Each row lists conditions that would apply in **both** years. Prices and costs are in millions of VND per unit.",
          "Xưởng dự định bỏ **110 triệu đồng hôm nay** để mua máy. Xưởng nhận dòng tiền hoạt động vào cuối mỗi năm trong hai năm rồi dừng. Không xét thuế, vốn lưu động hay tiền thanh lý. Định phí bằng tiền là 24 triệu đồng mỗi năm; khi tính lợi nhuận kế toán, khấu hao máy 55 triệu đồng mỗi năm. Dùng tỷ lệ chiết khấu 10%/năm. Mỗi dòng trong bảng là điều kiện áp dụng cho **cả hai năm**. Giá và biến phí tính bằng triệu đồng mỗi đơn vị.",
        ),
        t(
          "| Case | Units per year | Unit price | Unit variable cost |\n| --- | ---: | ---: | ---: |\n| Weak demand | 200 | 0.86 | 0.54 |\n| Base | 250 | 0.90 | 0.50 |\n| Strong demand | 280 | 0.92 | 0.49 |",
          "| Kịch bản | Số đơn vị mỗi năm | Giá bán | Biến phí đơn vị |\n| --- | ---: | ---: | ---: |\n| Nhu cầu yếu | 200 | 0,86 | 0,54 |\n| Cơ sở | 250 | 0,90 | 0,50 |\n| Nhu cầu mạnh | 280 | 0,92 | 0,49 |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Find thresholds and explain the downside",
        "Tìm ngưỡng và giải thích kịch bản bất lợi",
      ),
      t(
        "1. Find annual operating cash and NPV in all three cases. Then repeat with just the volume reduced from 250 to 200, at base price and unit cost. Why does the weak-demand case look worse?\n2. At the base price and unit cost, find cash, accounting and financial break-even volumes before rounding up to whole units. Check the first whole volume that meets the NPV threshold.\n3. Calculate cash-flow operating leverage at the base volume. Use it to check the percentage change in cash in the volume-only test. Identify what you would check first before approving the project.",
        "1. Tính dòng tiền hoạt động hằng năm và NPV trong cả ba kịch bản. Sau đó chỉ giảm sản lượng từ 250 xuống 200, giữ giá và biến phí đơn vị ở mức cơ sở. Vì sao kịch bản nhu cầu yếu cho kết quả xấu hơn?\n2. Với giá và biến phí đơn vị ở mức cơ sở, tìm sản lượng hòa vốn tiền mặt, kế toán và tài chính trước khi làm tròn lên. Kiểm tra số đơn vị nguyên nhỏ nhất đạt ngưỡng NPV.\n3. Tính hệ số đòn bẩy hoạt động theo dòng tiền tại sản lượng cơ sở. Dùng hệ số này để đối chiếu tỷ lệ thay đổi dòng tiền khi chỉ đổi sản lượng. Nêu đầu vào bạn sẽ kiểm chứng đầu tiên trước khi duyệt dự án.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Scenarios.** A = 1/1.10 + 1/1.10² ≈ 1.73554. Operating cash is volume × unit margin − 24. Weak, base and strong cases give annual cash of 40, 76 and 96.40 and NPVs of **−40.58**, **21.90** and **57.31** million VND. The volume-only test gives 200 × (0.90 − 0.50) − 24 = 56 and NPV **−12.81**. In the weak case both lower price and higher unit cost shrink the margin as well.\n\n**Thresholds.** At the base margin of 0.40, cash break-even is 24/0.40 = **60 units**. Accounting break-even is (24 + 55)/0.40 = **197.50 units**. Meeting the NPV hurdle requires (24 + 110/A)/0.40 = **218.45 units** before rounding up. At 218 units NPV is about −0.31; at 219 it is +0.38.\n\n**Cash response.** At 250 units, operating leverage is 100/76 ≈ **1.32**. Multiplying the unrounded ratio by the −20% volume change gives −26.32%, which matches (56 − 76)/76. Before approval, verify which orders are firm and whether the selling price or variable cost would change when volume drops.",
      "**Kịch bản.** Hệ số A = 1/1,10 + 1/1,10² ≈ 1,73554. Dòng tiền hoạt động bằng sản lượng nhân phần chênh trên mỗi đơn vị rồi trừ 24. Ba kịch bản yếu, cơ sở và mạnh cho dòng tiền hằng năm 40; 76; 96,40 và NPV lần lượt **−40,58**, **21,90** và **57,31** triệu đồng. Nếu chỉ đổi sản lượng, dòng tiền là 200 × (0,90 − 0,50) − 24 = 56, NPV **−12,81**. Trong kịch bản yếu, giá thấp hơn và biến phí đơn vị cao hơn còn làm phần chênh thu hẹp.\n\n**Các ngưỡng.** Với phần chênh cơ sở 0,40, hòa vốn tiền mặt tại 24/0,40 = **60 đơn vị**. Hòa vốn kế toán tại (24 + 55)/0,40 = **197,50 đơn vị**. Để NPV bằng 0 cần (24 + 110/A)/0,40 = **218,45 đơn vị** trước khi làm tròn lên. Tại 218 đơn vị NPV khoảng −0,31; tại 219 đơn vị NPV khoảng +0,38.\n\n**Mức thay đổi dòng tiền.** Tại 250 đơn vị, hệ số đòn bẩy hoạt động là 100/76 ≈ **1,32**. Lấy hệ số chưa làm tròn nhân với mức giảm sản lượng 20% được −26,32%, khớp với (56 − 76)/76. Trước khi duyệt, kiểm tra đơn hàng nào đã chắc chắn và giá bán hay biến phí đơn vị có đổi nếu sản lượng giảm không.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Only for this check, suppose the three cases are exhaustive with justified probabilities 25%, 50%, and 25%, and the same discount rate applies. Find expected NPV and the probability of a negative NPV. Explain why one cannot replace the other.",
          "Riêng câu này, giả sử ba kịch bản bao quát mọi khả năng, có xác suất lần lượt 25%, 50%, 25% và dùng cùng tỷ lệ chiết khấu. Tính NPV kỳ vọng và xác suất NPV âm. Vì sao không thể dùng một số thay cho số kia?",
        ),
        p(
          "Weight the three NPVs, retaining precision: expected NPV is **15.13 million VND**. Only the first case has negative NPV, with probability **25%**. A positive expected value does not mean the project avoids losses in every state or has enough cash at each date.",
          "Lấy NPV từng kịch bản chưa làm tròn nhân xác suất rồi cộng: NPV kỳ vọng **15,13 triệu đồng**. Chỉ kịch bản đầu có NPV âm, xác suất **25%**. Kỳ vọng dương không có nghĩa là mọi trường hợp đều tránh lỗ hay có đủ tiền tại mọi thời điểm.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function returnsWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Use the same states for both assets and the market",
        "Dùng cùng trạng thái cho hai tài sản và thị trường",
      ),
      [
        t(
          "An analyst uses three hypothetical, mutually exclusive states for one year. They cover all outcomes in this teaching model. Returns include cash distributions. Portfolio weights at the beginning are **25% asset A and 75% asset B**; no rebalancing during the year. The risk-free rate for the same year is 4%. Use these forecast states for means, covariance and beta; no historical data are needed.",
          "Chuyên viên lập ba trạng thái giả định cho một năm. Chúng không trùng nhau và bao quát mọi khả năng trong mô hình của bài. Tỷ suất đã gồm tiền nhận trong kỳ. Tỷ trọng đầu năm là **25% tài sản A và 75% tài sản B**; không đổi tỷ trọng bằng mua bán giữa năm. Lãi suất phi rủi ro cùng kỳ là 4%. Dùng các trạng thái này để tính kỳ vọng, hiệp phương sai và beta; không cần dữ liệu quá khứ.",
        ),
        t(
          "| State | Probability | Market | Asset A | Asset B |\n| --- | ---: | ---: | ---: | ---: |\n| Weak | 25% | −2% | −14% | 8% |\n| Normal | 50% | 10% | 6% | 6% |\n| Strong | 25% | 22% | 26% | 4% |",
          "| Trạng thái | Xác suất | Thị trường | Tài sản A | Tài sản B |\n| --- | ---: | ---: | ---: | ---: |\n| Yếu | 25% | −2% | −14% | 8% |\n| Bình thường | 50% | 10% | 6% | 6% |\n| Mạnh | 25% | 22% | 26% | 4% |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Separate dispersion, losses and the required return",
        "Tách độ phân tán, khả năng lỗ và tỷ suất yêu cầu",
      ),
      t(
        "1. Compute the portfolio's return in each state, then its expected return, standard deviation and probability of loss. Report the standard deviation in percentage points. Compare that spread with A and B alone.\n2. From the two extreme states, compare the change in each asset's return with the change in the market. The three points for each asset lie on a line here, so the slope is beta. Find beta for the portfolio and verify it by weighting the two betas.\n3. Use CAPM and these market states to estimate the required portfolio return. Compare this benchmark with the forecast return. Say what this gap does and does not demonstrate.",
        "1. Tính tỷ suất danh mục ở từng trạng thái, rồi tính tỷ suất kỳ vọng, độ lệch chuẩn và xác suất lỗ. Báo độ lệch chuẩn theo điểm phần trăm. So mức phân tán với trường hợp chỉ nắm A hoặc chỉ nắm B.\n2. So mức thay đổi tỷ suất của mỗi tài sản với mức thay đổi của thị trường giữa hai trạng thái ngoài cùng. Trong bài này, ba điểm của từng tài sản nằm trên một đường thẳng nên hệ số góc là beta. Tính beta danh mục và đối chiếu bằng cách lấy beta từng tài sản nhân tỷ trọng rồi cộng.\n3. Dùng CAPM và các trạng thái thị trường để ước tính tỷ suất yêu cầu của danh mục. So với tỷ suất dự báo và nói rõ có thể, không thể kết luận gì từ phần chênh lệch.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Returns and spread.** The three portfolio returns are **2.50%**, **6%**, and **9.50%**. Their weighted mean is **6%**, and the probability of a negative return is zero in this model. Variance in squared percentage points is 0.25 × (−3.50)² + 0.50 × 0² + 0.25 × 3.50² = 6.125. Its square root is **2.47 percentage points**. A and B alone have standard deviations of 14.14 and 1.41 points. The mix is less volatile than A but not less volatile than B.\n\n**Market sensitivity.** Market return changes by 24 points from weak to strong. A changes by +40 points, B by −4. Betas are 40/24 and −4/24. Portfolio beta = 0.25 × (40/24) + 0.75 × (−4/24) ≈ **0.2917**. The portfolio's own state returns change by 7 points, also giving 7/24.\n\n**Model benchmark.** Expected market return = 10%, so the premium is 10% − 4% = 6%. Required return = 4% + (7/24) × 6% = **5.75%**. The forecast exceeds the benchmark by 0.25 percentage points under these inputs. The gap is conditional on the forecasts and model, not a realized premium or proof of a dependable trading opportunity.",
      "**Tỷ suất và độ phân tán.** Tỷ suất danh mục lần lượt là **2,50%**, **6%** và **9,50%**. Bình quân theo xác suất là **6%**; xác suất tỷ suất âm bằng 0 trong mô hình này. Phương sai tính theo bình phương điểm phần trăm là 0,25 × (−3,50)² + 0,50 × 0² + 0,25 × 3,50² = 6,125. Lấy căn được **2,47 điểm phần trăm**. Nếu chỉ nắm A hoặc B, độ lệch chuẩn tương ứng là 14,14 và 1,41 điểm. Danh mục ít biến động hơn A nhưng không ít hơn B.\n\n**Độ nhạy với thị trường.** Từ trạng thái yếu sang mạnh, tỷ suất thị trường tăng 24 điểm. A tăng 40 điểm, B giảm 4 điểm. Beta lần lượt là 40/24 và −4/24. Beta danh mục = 0,25 × (40/24) + 0,75 × (−4/24) ≈ **0,2917**. Tỷ suất danh mục tăng 7 điểm giữa hai trạng thái, nên cũng tính được beta bằng 7/24.\n\n**Mức tham chiếu.** Tỷ suất thị trường kỳ vọng 10%, nên phần bù bằng 10% − 4% = 6%. Tỷ suất yêu cầu = 4% + (7/24) × 6% = **5,75%**. Với các đầu vào đã cho, dự báo cao hơn mức tham chiếu 0,25 điểm phần trăm. Phần chênh lệch phụ thuộc dự báo và mô hình, không phải tỷ suất vượt trội đã đạt hay bằng chứng có cơ hội giao dịch đáng tin cậy.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Raise the initial weight of A to 50% and leave everything else unchanged. Does the expected return change? What happens to beta and the probability of a negative return in this model?",
          "Nâng tỷ trọng A đầu kỳ lên 50%, giữ nguyên các giả định khác. Tỷ suất kỳ vọng có đổi không? Beta và xác suất tỷ suất âm thay đổi thế nào trong mô hình này?",
        ),
        p(
          "The returns become −3%, 6% and 15%, with the same **6%** expectation. Beta rises to **0.75**, because A contributes more market exposure. The probability of a loss rises to **25%**, the probability of the weak state. Equal expected returns can conceal different loss risks and market exposures.",
          "Tỷ suất theo ba trạng thái thành −3%, 6% và 15%, nhưng kỳ vọng vẫn là **6%**. Beta tăng lên **0,75** vì A làm danh mục nhạy hơn với thị trường. Xác suất lỗ tăng lên **25%**, bằng xác suất của trạng thái yếu. Hai danh mục có cùng kỳ vọng vẫn có thể khác nhau về khả năng lỗ và độ nhạy với thị trường.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
