import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function cashFlowReconciliationWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Firm cash flow is available to all capital providers. Equity cash flow measures what is left after paying lenders and allowing for new borrowing. This finite-life exercise uses only one year so you can compare the two value estimates without assuming a terminal growth rate.",
        "Dòng tiền của doanh nghiệp thuộc về mọi bên cấp vốn. Dòng tiền cho cổ đông là phần còn lại sau khi trả chủ nợ và tính cả tiền vay mới. Bài này chỉ xét một năm trước khi chấm dứt hoạt động để so hai cách định giá mà không phải giả định tốc độ tăng trưởng dài hạn.",
      )[lang],
      method: p(
        "Calculate firm cash without deducting loan interest. In the equity schedule, subtract interest after its tax benefit, then add new debt and subtract principal repayment. Match FCFF with WACC and FCFE with the required return on equity. Amounts are in million VND and all flows come at year-end.",
        "Tính dòng tiền doanh nghiệp trước khi trừ lãi vay. Khi chuyển sang dòng tiền cho cổ đông, trừ lãi vay sau phần thuế tiết kiệm, cộng tiền vay mới và trừ gốc đã trả. Chiết khấu FCFF bằng WACC, FCFE bằng tỷ suất yêu cầu của vốn cổ phần. Các khoản tính bằng triệu đồng, phát sinh cuối năm.",
      )[lang],
      worked: p(
        `A finite project expects **176** of FCFF, including the final release of operating assets. It has no further receipts, no excess cash and no preferred shares. Debt of 40 is worth 40 today, earns 5% and is repaid in full at year-end. Assume an immediately usable 20% interest tax benefit. Use a market funding mix of 25% debt and 75% equity, and a 12% required equity return.

| Market-value bridge | Calculation | Result |
| --- | --- | ---: |
| After-tax interest | 40 × 5% × (1 − 20%) | 1.60 |
| WACC | 75% × 12% + 25% × 5% × (1 − 20%) | 10% |
| Value of operating cash today | 176 ÷ 1.10 | 160.00 |
| Common equity from firm value | 160 − 40 | **120.00** |
| FCFE in one year | 176 − 1.60 − 40 | 134.40 |
| Common equity from FCFE | 134.40 ÷ 1.12 | **120.00** |

The 40 of debt is 25% of the 160 operating value, consistent with the input weights. The 40 is subtracted once on each path: as current debt value in the firm bridge, or as principal repayment in FCFE. No continuing cash flow or terminal value is added.`,
        `Dự án chỉ còn một năm, dự kiến tạo **176** triệu đồng FCFF, đã gồm tiền thu hồi tài sản hoạt động khi kết thúc. Sau đó không còn khoản thu, tiền dư hay cổ phần ưu đãi. Khoản vay 40 triệu có giá trị hiện tại 40 triệu, lãi 5% và trả hết gốc cuối năm. Giả định dùng được ngay phần tiết kiệm thuế 20% trên lãi vay. Theo giá trị thị trường, nợ chiếm 25%, vốn cổ phần 75%; tỷ suất yêu cầu của cổ đông là 12%.

| Bảng đối chiếu theo giá trị thị trường | Phép tính | Kết quả |
| --- | --- | ---: |
| Lãi vay sau thuế | 40 × 5% × (1 − 20%) | 1,60 |
| WACC | 75% × 12% + 25% × 5% × (1 − 20%) | 10% |
| Giá trị hiện tại của dòng tiền hoạt động | 176 ÷ 1,10 | 160,00 |
| Vốn phổ thông tính từ giá trị hoạt động | 160 − 40 | **120,00** |
| FCFE sau một năm | 176 − 1,60 − 40 | 134,40 |
| Vốn phổ thông tính từ FCFE | 134,40 ÷ 1,12 | **120,00** |

Nợ 40 triệu chiếm 25% giá trị hoạt động 160 triệu, khớp tỷ trọng đầu vào. Mỗi cách chỉ trừ 40 triệu một lần: dùng giá trị nợ hôm nay khi đi từ giá trị hoạt động, hoặc trừ gốc thực trả khi tính FCFE. Không cộng thêm dòng tiền sau năm cuối hay giá trị cuối kỳ.`,
      )[lang],
      variation: p(
        "If an analyst compares firm value of 160 directly with the common equity, the 40 of lender value is counted as if it belonged to shareholders. If the analyst subtracts that 40 again after discounting FCFE, value is understated instead. The two paths reconcile here because timings, funding weights and risk assumptions agree.",
        "So thẳng giá trị hoạt động 160 với vốn cổ phần thì coi nhầm 40 triệu thuộc chủ nợ là của cổ đông. Nếu đã chiết khấu FCFE mà trừ thêm 40 triệu thì lại đánh giá thấp vốn cổ phần. Hai cách khớp ở đây vì cùng thời điểm, cơ cấu vốn và giả định rủi ro.",
      )[lang],
      practice: [
        p(
          "A different one-year project has FCFF of 218, debt worth 50, a pretax debt rate of 5%, and an immediately usable 20% interest tax benefit. It repays the 50 at year-end with no new debt. Assume 75% equity weight and a 10.6667% required equity return (use 10⅔%). Calculate WACC, value to equity via FCFF, equity cash flow and value via FCFE. Explain why the two equity values should agree.",
          "Dự án một năm khác có FCFF 218 triệu, nợ trị giá 50 triệu, lãi suất trước thuế 5% và được dùng ngay phần tiết kiệm thuế 20% trên lãi vay. Cuối năm trả hết gốc 50 triệu, không vay thêm. Vốn cổ phần chiếm 75% theo giá trị thị trường, tỷ suất yêu cầu 10⅔%. Tính WACC, giá trị vốn cổ phần theo FCFF, dòng tiền cho cổ đông và giá trị theo FCFE. Giải thích vì sao hai mức giá trị vốn cổ phần phải khớp.",
        ),
        p(
          "WACC = 75% × 10⅔% + 25% × 4% = **9%**. Operating value is 218 ÷ 1.09 = 200; equity is **150 million VND**. FCFE is 218 − 2 − 50 = **166**; 166 ÷ (1 + 10⅔%) = **150 million VND**. Interest and repayment belong in FCFE, not in FCFF. The 50 of debt is 25% of the calculated operating value.",
          "WACC = 75% × 10⅔% + 25% × 4% = **9%**. Giá trị hoạt động bằng 218 ÷ 1,09 = 200 triệu; vốn cổ phần là **150 triệu đồng**. FCFE bằng 218 − 2 − 50 = **166 triệu**; 166 ÷ (1 + 10⅔%) = **150 triệu đồng**. Lãi và gốc trả nợ nằm trong FCFE, không trừ khỏi FCFF. Nợ 50 triệu chiếm đúng 25% giá trị hoạt động tính được.",
        ),
      ],
    },
    lang,
  );
}

export function cashFlowTerminalWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "A stable-growth terminal value needs both a growth rate and a reinvestment assumption. Faster operating growth is not the same as faster FCFF growth when the firm has to reinvest more. Estimate operating value first, then bridge to common value with prices and claims measured today.",
        "Giá trị cuối kỳ theo tăng trưởng ổn định cần giả định cả mức tăng trưởng lẫn tái đầu tư. Lợi nhuận hoạt động tăng nhanh không đồng nghĩa FCFF tăng nhanh nếu phải dành thêm tiền đầu tư. Tính giá trị hoạt động trước, rồi đối chiếu về phần cổ đông phổ thông bằng số tài sản, nghĩa vụ và giá tại hôm nay.",
      )[lang],
      method: p(
        "At the start of the stable phase, forecast next-year operating profit after tax, NOPAT. Use the simplified reinvestment rate g ÷ incremental return on capital. FCFF is next-year NOPAT less that reinvestment. Value the stable phase at the last explicit date and discount it along with explicit FCFF.",
        "Khi chuyển sang giai đoạn ổn định, dự báo lợi nhuận hoạt động sau thuế (NOPAT) của năm kế tiếp. Theo giả định giản lược, tỷ lệ tái đầu tư bằng g chia suất sinh lời trên vốn đầu tư tăng thêm. Lấy NOPAT trừ tái đầu tư để ra FCFF năm đó. Tính giá trị phần ổn định tại cuối năm dự báo cuối rồi chiết khấu cùng các dòng tiền dự báo riêng.",
      )[lang],
      worked: p(
        `A distributor forecasts FCFF of 40 and 55 million VND at the ends of years 1 and 2. Normalized year-2 NOPAT is 80. WACC is 10% in both phases. Stable growth begins in year 3. Today's excess cash is 20, market debt value is 160, preferred shares are worth 10, and there are 20 thousand common shares. No other claims or nonoperating assets; the comparable quote is 31 thousand VND per share.

| Measure | Base | Faster growth | Faster growth, less productive investment |
| --- | ---: | ---: | ---: |
| Stable growth / incremental return on capital | 3% / 12% | 4% / 12% | 4% / 8% |
| First stable-year NOPAT | 82.40 | 83.20 | 83.20 |
| Reinvestment rate | 25% | 33.33% | 50% |
| First stable-year FCFF | 61.80 | 55.47 | 41.60 |
| Terminal value at year 2 | 882.86 | 924.44 | 693.33 |
| Present operating value | 811.45 | 845.82 | 654.82 |
| Common equity value (million VND) | 661.45 | 695.82 | 504.82 |
| Common value per share (thousand VND) | **33.07** | **34.79** | **25.24** |

Base reinvestment is 82.40 × 3% ÷ 12% = 20.60. Terminal value is 61.80 ÷ (10% − 3%), discounted two years. Add 40/1.10 + 55/1.10² to that present amount. From 811.45, add 20, subtract 160 and 10, then divide by 20 thousand shares. Do not distribute the excess cash through FCFF again. All table rows use unrounded intermediate values.`,
        `Một doanh nghiệp phân phối dự báo FCFF cuối năm 1 và 2 là 40 và 55 triệu đồng. NOPAT năm 2 sau điều chỉnh là 80 triệu. WACC hai giai đoạn đều bằng 10%. Giai đoạn ổn định bắt đầu từ năm 3. Hôm nay tiền dư 20 triệu, nợ theo giá thị trường 160 triệu, vốn ưu đãi trị giá 10 triệu và có 20 nghìn cổ phần phổ thông. Không có nghĩa vụ hay tài sản ngoài hoạt động nào khác. Giá để so là 31 nghìn đồng mỗi cổ phần.

| Chỉ tiêu | Cơ sở | Tăng trưởng nhanh hơn | Tăng nhanh hơn, đầu tư kém hiệu quả |
| --- | ---: | ---: | ---: |
| Tăng trưởng dài hạn / suất sinh lời trên vốn mới | 3% / 12% | 4% / 12% | 4% / 8% |
| NOPAT năm đầu ổn định | 82,40 | 83,20 | 83,20 |
| Tỷ lệ tái đầu tư | 25% | 33,33% | 50% |
| FCFF năm đầu ổn định | 61,80 | 55,47 | 41,60 |
| Giá trị cuối kỳ tại năm 2 | 882,86 | 924,44 | 693,33 |
| Giá trị hiện tại của hoạt động | 811,45 | 845,82 | 654,82 |
| Giá trị vốn phổ thông (triệu đồng) | 661,45 | 695,82 | 504,82 |
| Giá trị mỗi cổ phần phổ thông (nghìn đồng) | **33,07** | **34,79** | **25,24** |

Tái đầu tư cơ sở bằng 82,40 × 3% ÷ 12% = 20,60. Giá trị cuối kỳ bằng 61,80 ÷ (10% − 3%), chiết khấu hai năm. Cộng với 40/1,10 + 55/1,10². Từ 811,45, cộng 20 triệu tiền dư, trừ 160 triệu nợ và 10 triệu vốn ưu đãi, rồi chia 20 nghìn cổ phần. Không tính lại tiền dư đó trong FCFF. Các kết quả trong bảng dùng số trung gian chưa làm tròn.`,
      )[lang],
      variation: p(
        "Leave base growth and reinvestment intact, but change WACC to 11% for both phases. Common value falls to **27.88** thousand per share. In the base case the discounted terminal component is 89.9% of operating value. The original comparison with 31 is fragile; the operating evidence must support both the growth economics and the rate.",
        "Giữ tăng trưởng và tái đầu tư cơ sở nhưng dùng WACC 11% cho cả hai giai đoạn. Giá trị mỗi cổ phần còn **27,88** nghìn đồng. Trong kịch bản cơ sở, giá trị cuối kỳ sau chiết khấu đóng góp 89,9% giá trị hoạt động. Kết luận ban đầu khi so với giá 31 dễ đổi; cần căn cứ cả về hiệu quả tăng trưởng lẫn tỷ suất chiết khấu.",
      )[lang],
      practice: [
        p(
          "A peer has FCFF of 30 and 45 in years 1 and 2, normalized NOPAT of 60 in year 2, WACC of 10%, market debt of 100 and excess cash of 15 (million VND). No preferred shares; 15 thousand common shares. Compare 3% stable growth with 12% return on new capital versus 4% growth with 8% return on new capital. Compute stable FCFF, terminal and per-share values. Compare both with a quote of 32 thousand and name one input to investigate.",
          "Doanh nghiệp so sánh có FCFF năm 1 và 2 là 30 và 45 triệu đồng, NOPAT năm 2 sau điều chỉnh 60 triệu, WACC 10%, nợ theo giá thị trường 100 triệu và tiền dư 15 triệu. Không có cổ phần ưu đãi, có 15 nghìn cổ phần phổ thông. So tăng trưởng 3%, sinh lời trên vốn mới 12% với tăng trưởng 4%, sinh lời trên vốn mới 8%. Tính FCFF ổn định, giá trị cuối kỳ và giá trị mỗi cổ phần. So với giá 32 nghìn đồng và nêu một đầu vào cần kiểm tra.",
        ),
        p(
          "First case: NOPAT 61.8, reinvestment 25%, FCFF 46.35, terminal value 662.14 and common value **35.11** thousand per share. Second case: NOPAT 62.4, reinvestment 50%, FCFF 31.20, terminal value 520.00 and common value **27.28** per share. The first estimate is above 32, the second is below. Investigate the incremental return and the equipment and operating working capital needed to produce it rather than assuming that more growth always adds value.",
          "Trường hợp đầu: NOPAT 61,8 triệu, tái đầu tư 25%, FCFF 46,35 triệu, giá trị cuối kỳ 662,14 triệu và giá trị mỗi cổ phần **35,11** nghìn. Trường hợp sau: NOPAT 62,4 triệu, tái đầu tư 50%, FCFF 31,20 triệu, giá trị cuối kỳ 520,00 triệu và giá trị mỗi cổ phần **27,28** nghìn. Ước tính đầu cao hơn 32, ước tính sau thấp hơn. Kiểm tra suất sinh lời của vốn mới và số vốn phải bỏ vào thiết bị, vốn lưu động; không mặc định tăng trưởng cao hơn luôn tăng giá trị.",
        ),
      ],
    },
    lang,
  );
}
