import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function dividendConstantGrowthWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "A constant-growth model treats regular dividends as a growing perpetuity. Leaving out a nonrecurring payment from the growth base does not mean ignoring a special dividend that the buyer will actually receive. This exercise assumes the last special payment is already past, all future amounts are annual, and figures are in thousand VND per share.",
        "Mô hình tăng trưởng đều xem cổ tức thường kỳ là dòng tiền tăng đều vĩnh viễn. Loại cổ tức đặc biệt khỏi mức nền tăng trưởng không có nghĩa là bỏ qua khoản đặc biệt mà người mua sẽ thực nhận. Trong bài này, khoản đặc biệt đã trả trước ngày mua, mọi khoản tương lai trả mỗi năm và số tiền tính bằng nghìn đồng mỗi cổ phần.",
      )[lang],
      method: p(
        "Find next year's regular dividend, divide it by the equity required return less sustainable dividend growth, then compare with the same-date share price. Reverse the calculation for implied growth while keeping the next dividend fixed.",
        "Tính cổ tức thường kỳ năm tới, chia cho chênh lệch giữa tỷ suất yêu cầu và tốc độ tăng cổ tức dài hạn rồi so với giá cổ phiếu cùng ngày. Muốn tìm tốc độ tăng hàm ý từ giá, giải ngược công thức và giữ nguyên cổ tức năm tới.",
      )[lang],
      worked: p(
        `A utility just paid a regular dividend of **2.40** and a one-off **0.80** after selling land. Regular dividends are expected to grow at **4%**; the equity required return is **10%** and the stock quote is **45**.

1. Next year's dividend is 2.40 × 1.04 = **2.496**. The expected dividend excludes the prior special payment.
2. Value is 2.496 ÷ (0.10 − 0.04) = **41.60**. Treating the past one-off as annually repeatable would give 3.20 × 1.04 ÷ 0.06 = **55.47**, reversing the comparison for the wrong reason.
3. Holding 2.496 fixed as the forward dividend, the growth implied by 45 is 0.10 − 2.496 ÷ 45 = **4.45%**. That number describes what this model needs to match the price. It is not the issuer's actual growth forecast.`,
        `Một công ty tiện ích vừa trả cổ tức thường kỳ **2,40** và cổ tức đặc biệt **0,80** từ bán đất. Cổ tức thường kỳ dự kiến tăng đều **4%**; tỷ suất yêu cầu là **10%** và giá cổ phiếu là **45**.

1. Cổ tức năm tới bằng 2,40 × 1,04 = **2,496**. Không đưa khoản đặc biệt đã trả vào cổ tức dự báo.
2. Giá trị bằng 2,496 ÷ (0,10 − 0,04) = **41,60**. Nếu nhầm khoản đặc biệt là khoản trả hằng năm, kết quả sẽ là 3,20 × 1,04 ÷ 0,06 = **55,47**. Khi đó kết luận so với giá đổi vì đưa sai dòng tiền vào.
3. Giữ cổ tức năm tới bằng 2,496, tốc độ tăng hàm ý từ giá 45 là 0,10 − 2,496 ÷ 45 = **4,45%**. Đây là mức mô hình cần để khớp với giá, không phải dự báo thực tế của doanh nghiệp.`,
      )[lang],
      variation: p(
        "Raise only the required return from 10% to 11%. With next dividend 2.496 and growth 4%, value falls from 41.60 to 35.66. Changing the price is not part of this sensitivity. Ask whether the growth and risk assumptions can be supported together.",
        "Chỉ tăng tỷ suất yêu cầu từ 10% lên 11%. Với cổ tức năm tới 2,496 và tăng trưởng 4%, giá trị giảm từ 41,60 còn 35,66. Phép thử này giữ nguyên giá thị trường. Cần hỏi liệu có căn cứ đồng thời cho giả định về tăng trưởng và rủi ro không.",
      )[lang],
      practice: [
        p(
          "Another issuer projects a regular dividend of 1.80 next year. Long-run growth is 3%, required return is 9%, and today's quote is 32. Find the value and the growth implied by the quote. Then hold the next payment and rate fixed but use 4% long-run growth. What makes the comparison reverse, and why is 9% growth not an admissible sensitivity?",
          "Doanh nghiệp khác dự báo cổ tức thường kỳ năm tới là 1,80. Tăng trưởng dài hạn 3%, tỷ suất yêu cầu 9% và giá hôm nay là 32. Tính giá trị và tốc độ tăng hàm ý từ giá. Sau đó giữ khoản trả năm tới và tỷ suất yêu cầu, nhưng dùng tăng trưởng dài hạn 4%. Vì sao kết luận đổi chiều? Vì sao không thể thử tốc độ tăng 9% trong mô hình này?",
        ),
        p(
          "Base value is 1.80 ÷ 0.06 = **30**. Implied growth is 0.09 − 1.80 ÷ 32 = **3.375%**. At 4%, value is **36**, above the price because the gap between required return and growth shrinks. At 9% the gap is zero and the discounted dividend series does not converge. The reversed comparison shows how much weight rests on the long-run growth estimate.",
          "Giá trị cơ sở là 1,80 ÷ 0,06 = **30**. Tăng trưởng hàm ý là 0,09 − 1,80 ÷ 32 = **3,375%**. Với 4%, giá trị là **36**, cao hơn giá vì chênh lệch giữa tỷ suất yêu cầu và tăng trưởng thu hẹp. Nếu dùng 9%, chênh lệch bằng 0 và tổng cổ tức chiết khấu không hội tụ. Kết luận đổi chiều cho thấy ước tính phụ thuộc nhiều vào tăng trưởng dài hạn.",
        ),
      ],
    },
    lang,
  );
}

export function dividendStagesWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "A two-stage model spells out early dividends and values the dividends after that horizon at the end of the last explicit year. This exercise assumes constant equity risk across stages. All amounts are thousand VND per share. Keep full precision until producing the report.",
        "Mô hình hai giai đoạn dự báo riêng cổ tức các năm đầu. Tại cuối năm dự báo chi tiết cuối cùng, tính giá trị của các khoản cổ tức từ năm sau trở đi. Bài này giả định rủi ro vốn cổ phần không đổi qua hai giai đoạn. Đơn vị là nghìn đồng mỗi cổ phần. Giữ số chưa làm tròn cho đến lúc trình bày.",
      )[lang],
      method: p(
        "Grow the last dividend to forecast each explicit payment. Grow the final explicit dividend once at the stable rate to get the first payment in the continuing phase. Compute terminal value at the boundary, discount it and all explicit cash amounts to today, and report the terminal share of the estimated value.",
        "Tăng cổ tức đã trả để dự báo từng năm đầu. Từ cổ tức của năm dự báo cuối, tăng một lần theo mức ổn định để ra khoản đầu tiên của giai đoạn dài hạn. Tính giá trị cuối kỳ tại mốc chuyển giai đoạn, chiết khấu số đó và từng khoản cổ tức dự báo về hôm nay, rồi tính tỷ trọng giá trị cuối kỳ trong tổng ước tính.",
      )[lang],
      worked: p(
        `A supplier just paid **1.80**. It is expected to grow dividends by 14% annually for three years, then by 3.5% thereafter. Required return is 11% and the quote is 31.

| Receipt or value | Date | Undiscounted | Present value |
| --- | ---: | ---: | ---: |
| Dividend 1 | 1 | 2.0520 | 1.8486 |
| Dividend 2 | 2 | 2.3393 | 1.8986 |
| Dividend 3 | 3 | 2.6668 | 1.9499 |
| Dividends from year 4 onward, valued at year 3 | 3 | 36.8016 | 26.9090 |

Year-4 dividend is 2.6667792 × 1.035 = 2.760116472. Terminal value is 2.760116472 ÷ (0.11 − 0.035), discounted three years, not four. Explicit dividends contribute **5.70**; the discounted terminal amount contributes **26.91**. Estimated value is **32.61**, with **82.5%** coming from the terminal amount. Do not add dividend 4 again; it is already included.`,
        `Một nhà cung cấp vừa trả cổ tức **1,80**. Dự kiến cổ tức tăng 14% mỗi năm trong ba năm đầu, sau đó tăng 3,5% mỗi năm. Tỷ suất yêu cầu là 11% và giá thị trường là 31.

| Khoản nhận hoặc giá trị | Cuối năm | Chưa chiết khấu | Giá trị hiện tại |
| --- | ---: | ---: | ---: |
| Cổ tức năm 1 | 1 | 2,0520 | 1,8486 |
| Cổ tức năm 2 | 2 | 2,3393 | 1,8986 |
| Cổ tức năm 3 | 3 | 2,6668 | 1,9499 |
| Cổ tức từ năm 4 trở đi, định giá tại cuối năm 3 | 3 | 36,8016 | 26,9090 |

Cổ tức năm 4 bằng 2,6667792 × 1,035 = 2,760116472. Giá trị cuối kỳ bằng 2,760116472 ÷ (0,11 − 0,035), chiết khấu ba năm chứ không phải bốn. Cổ tức dự báo riêng góp **5,70**; phần giá trị cuối kỳ sau chiết khấu góp **26,91**. Tổng là **32,61**, trong đó **82,5%** đến từ phần cuối kỳ. Không cộng thêm cổ tức năm 4 vì đã nằm trong phần này.`,
      )[lang],
      variation: p(
        "Keep all dividends and growth assumptions unchanged and raise the required return to 12%. Recompute the terminal amount and discount all amounts at the new rate. Value becomes 28.71, below the same quote of 31. A case initially above price need not survive a modest change in risk assumptions.",
        "Giữ nguyên cổ tức và các mức tăng trưởng, tăng tỷ suất yêu cầu lên 12%. Tính lại giá trị cuối kỳ rồi chiết khấu mọi khoản theo tỷ suất mới. Giá trị còn 28,71, thấp hơn giá 31. Ước tính ban đầu cao hơn giá không nhất thiết giữ được khi điều chỉnh nhẹ giả định rủi ro.",
      )[lang],
      practice: [
        p(
          "Another firm just paid 1.60. Dividends grow by 12.5% for two years and then 4% forever. The required return is 10% and the quote is 31. List both explicit payments, the first stable payment, terminal value, and present value split. Now try 3% long-run growth. Identify one piece of operating or payout evidence that would help decide which growth assumption is defensible.",
          "Doanh nghiệp khác vừa trả 1,60. Cổ tức tăng 12,5% trong hai năm rồi tăng đều 4%. Tỷ suất yêu cầu 10% và giá thị trường 31. Tính hai khoản trả đầu, cổ tức đầu tiên của giai đoạn ổn định, giá trị cuối kỳ và phần đóng góp của từng giai đoạn sau chiết khấu. Thử lại với tăng trưởng dài hạn 3%. Nêu một bằng chứng về hoạt động hoặc chi trả giúp chọn giả định hợp lý.",
        ),
        p(
          "D₁ = 1.80, D₂ = 2.025 and D₃ = 2.106 in the 4% case. Terminal value at year 2 is 35.10; discounted, it contributes 29.01. Explicit dividends contribute 3.31, giving **32.32**. At 3%, the first stable dividend is 2.08575; the resulting present value is **27.94**. Evidence could include a sustainable return on reinvested earnings and the portion of earnings management can retain without contradicting its payout plan. The model crosses the price of 31 between the two assumptions.",
          "Với 4%, D₁ = 1,80, D₂ = 2,025 và D₃ = 2,106. Giá trị tại cuối năm 2 là 35,10, chiết khấu về hiện tại còn 29,01. Cổ tức hai năm đầu đóng góp 3,31, tổng **32,32**. Với 3%, cổ tức đầu giai đoạn ổn định là 2,08575; giá trị hiện tại còn **27,94**. Có thể kiểm tra suất sinh lời có thể duy trì trên phần lợi nhuận tái đầu tư và tỷ lệ lợi nhuận giữ lại phù hợp với kế hoạch cổ tức. Hai giả định cho giá trị nằm ở hai phía của giá 31.",
        ),
      ],
    },
    lang,
  );
}
