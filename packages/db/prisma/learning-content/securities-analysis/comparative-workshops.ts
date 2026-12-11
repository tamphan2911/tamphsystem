import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function peerValuationWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "An enterprise multiple gives the value of operating assets before deducting claims on them. Compare businesses with the same operating scope and denominator period. All data here are hypothetical.",
        "Hệ số giá trị doanh nghiệp cho giá trị phần hoạt động trước khi trừ quyền của các bên trên phần đó. Hãy so doanh nghiệp có cùng phạm vi hoạt động và kỳ tính mẫu số. Toàn bộ số liệu trong bài là giả định.",
      )[lang],
      method: p(
        "Take the median peer EV/normalized trailing EBITDA and apply it to the target's equivalent EBITDA. Add uncounted excess cash, remove senior claims and divide by common shares. Peer EVs already exclude excess cash and use the same lease treatment.",
        "Lấy trung vị EV/EBITDA 12 tháng đã điều chỉnh của các bên so sánh rồi nhân với EBITDA cùng cơ sở của doanh nghiệp cần định giá. Cộng tiền dư chưa tính, trừ quyền ưu tiên và chia số cổ phần phổ thông. EV của các bên đã loại tiền dư và xử lý thuê tài sản theo cùng cách.",
      )[lang],
      worked: p(
        `A distributor reports 100 million VND of trailing EBITDA, including a documented asset-sale gain of 20 and a nonrecurring expense of 10 from closing its only old depot. Keep ordinary operating costs. Excess cash is 30, market debt is 160, preferred shares are worth 20, and there are 20 thousand common shares. The quote is 30 thousand VND per common share.

| Peer | Operating EV (million VND) | Normalized trailing EBITDA (million VND) | EV/EBITDA |
| --- | ---: | ---: | ---: |
| A | 810 | 90 | 9.0× |
| B | 700 | 100 | 7.0× |
| C | 1,040 | 130 | 8.0× |

Median is **8.0×**. Target EBITDA is 100 − 20 + 10 = **90**. Operating value is 8 × 90 = 720; common equity is 720 + 30 − 160 − 20 = **570 million VND**, or **28.50 thousand VND per share**. Using reported EBITDA instead yields **32.50**, reversing the comparison with 30. This shows why a consistent denominator matters, not that the observed market price is wrong.`,
        `Một doanh nghiệp phân phối báo EBITDA 12 tháng là 100 triệu đồng, gồm 20 triệu lãi bán tài sản có chứng từ và 10 triệu chi phí không lặp lại do đóng kho cũ duy nhất. Giữ nguyên chi phí hoạt động thông thường. Tiền dư là 30 triệu, nợ theo giá thị trường 160 triệu, vốn ưu đãi 20 triệu và có 20 nghìn cổ phần phổ thông. Giá thị trường 30 nghìn đồng mỗi cổ phần.

| Bên so sánh | EV hoạt động (triệu đồng) | EBITDA 12 tháng đã điều chỉnh (triệu đồng) | EV/EBITDA |
| --- | ---: | ---: | ---: |
| A | 810 | 90 | 9,0 lần |
| B | 700 | 100 | 7,0 lần |
| C | 1.040 | 130 | 8,0 lần |

Trung vị là **8,0 lần**. EBITDA của doanh nghiệp cần định giá bằng 100 − 20 + 10 = **90 triệu đồng**. Giá trị hoạt động là 8 × 90 = 720 triệu; vốn phổ thông bằng 720 + 30 − 160 − 20 = **570 triệu đồng**, hay **28,50 nghìn đồng mỗi cổ phần**. Nếu dùng EBITDA theo báo cáo thì ra **32,50**, đổi phía so với giá 30. Kết quả cho thấy cần thống nhất mẫu số, chưa chứng minh giá thị trường sai.`,
      )[lang],
      variation: p(
        "If closures are a regular cost, keep the 10 expense, giving EBITDA of 80 and value of 24.50 per share at the same median. Separately, if records show that peer A needs materially less capital, test excluding it: the median of 7× and 8× gives 26.25 on the original normalized EBITDA of 90. Do not exclude a peer simply because its multiple is high.",
        "Nếu đóng kho là chi phí thường xuyên, giữ khoản 10 triệu. EBITDA còn 80 triệu và cùng trung vị cho 24,50 nghìn đồng mỗi cổ phần. Xét riêng trường hợp hồ sơ cho thấy A cần ít vốn hơn đáng kể: bỏ A thì trung vị của 7 và 8 lần cho giá trị 26,25 nghìn với EBITDA đã điều chỉnh ban đầu là 90 triệu. Không loại một bên chỉ vì hệ số của họ cao.",
      )[lang],
      practice: [
        p(
          "A target reports EBITDA of 86 million VND, including a 14 million one-off gain and a 6 million expense that may recur. Peer multiples are 6.5×, 7.0× and 8.0× normalized trailing EBITDA. The target has 14 million of excess cash, 90 million of debt, no preferred shares and 15 thousand common shares. Compare per-share values if you retain or add back the expense against a 30 thousand quote. What evidence would justify the add-back?",
          "Doanh nghiệp báo EBITDA 86 triệu đồng, gồm 14 triệu lãi một lần và 6 triệu chi phí có thể lặp lại. Hệ số EV/EBITDA 12 tháng đã điều chỉnh là 6,5; 7,0 và 8,0 lần. Doanh nghiệp có 14 triệu tiền dư, 90 triệu nợ, không có vốn ưu đãi và có 15 nghìn cổ phần. Tính giá trị khi giữ hoặc cộng lại chi phí rồi so với giá 30 nghìn đồng. Cần căn cứ nào để cộng lại?",
        ),
        p(
          "The median is 7.0×. Keeping the expense gives EBITDA 72 and equity 428, or **28.53** thousand per share. Adding back the expense gives EBITDA 78 and an estimate of **31.33**. The second case needs evidence that the expense does not belong in a recurring earnings base, such as a completed one-time closure with no similar planned closures.",
          "Trung vị là 7,0 lần. Giữ chi phí thì EBITDA là 72 triệu và vốn cổ phần là 428 triệu, bằng **28,53** nghìn mỗi cổ phần. Cộng lại chi phí thì EBITDA là 78 triệu và giá trị là **31,33** nghìn. Cách thứ hai cần bằng chứng khoản mục này không thuộc mức chi phí thường xuyên, chẳng hạn đã hoàn tất đóng một cơ sở mà không có kế hoạch tương tự.",
        ),
      ],
    },
    lang,
  );
}

export function residualIncomeWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "Residual income deducts the equity capital charge from common earnings. With consistent assumptions it expresses shareholder value in another way; it is not a premium to add to a dividend valuation.",
        "Thu nhập thặng dư lấy lợi nhuận thuộc cổ đông phổ thông trừ chi phí vốn của cổ đông. Với giả định nhất quán, đây là cách khác để tính giá trị cổ đông, không phải khoản cộng thêm vào giá trị theo cổ tức.",
      )[lang],
      method: p(
        "Roll forward book equity with earnings less dividends. Charge the required return to beginning book equity each year. Add discounted residual incomes to today's book equity. Assume clean surplus, no issues or buybacks and no other direct equity changes.",
        "Tính vốn cuối kỳ bằng vốn đầu kỳ cộng lợi nhuận trừ cổ tức. Nhân tỷ suất yêu cầu với vốn sổ sách đầu mỗi kỳ để tính chi phí vốn. Cộng thu nhập thặng dư sau chiết khấu vào vốn sổ sách hôm nay. Giả định không phát hành, mua lại hay có biến động vốn trực tiếp khác.",
      )[lang],
      worked: p(
        `Opening common book equity is 500 million VND and the required return is 12%. All amounts in the table are million VND.

| Item | Year 1 | Year 2 |
| --- | ---: | ---: |
| Opening book equity | 500.00 | 540.00 |
| Common earnings | 78.00 | 81.60 |
| Dividend | 38.00 | 36.00 |
| Closing book equity | 540.00 | 585.60 |
| Equity charge at 12% | 60.00 | 64.80 |
| Residual income | **18.00** | **16.80** |

If future ROE equals 12%, residual income is zero after year 2 and continuing equity value at year 2 is 585.60. Today's value is 500 + 18/1.12 + 16.8/1.12² = **529.46**. The dividend cross-check, 38/1.12 + (36 + 585.60)/1.12², agrees. Do not add year-2 book equity to the residual income estimate again.`,
        `Vốn phổ thông đầu kỳ theo sổ là 500 triệu đồng, tỷ suất yêu cầu 12%. Các khoản trong bảng đều tính bằng triệu đồng.

| Chỉ tiêu | Năm 1 | Năm 2 |
| --- | ---: | ---: |
| Vốn đầu kỳ theo sổ | 500,00 | 540,00 |
| Lợi nhuận thuộc cổ đông phổ thông | 78,00 | 81,60 |
| Cổ tức | 38,00 | 36,00 |
| Vốn cuối kỳ theo sổ | 540,00 | 585,60 |
| Chi phí vốn ở mức 12% | 60,00 | 64,80 |
| Thu nhập thặng dư | **18,00** | **16,80** |

Nếu ROE từ năm 3 đúng bằng 12%, thu nhập thặng dư sau năm 2 bằng 0 và giá trị vốn tại cuối năm 2 bằng 585,60 triệu. Giá trị hôm nay là 500 + 18/1,12 + 16,8/1,12² = **529,46** triệu. Đối chiếu theo cổ tức, 38/1,12 + (36 + 585,60)/1,12², cũng cho cùng số. Không cộng lại vốn sổ sách cuối năm 2 vào ước tính theo thu nhập thặng dư.`,
      )[lang],
      variation: p(
        "Suppose residual income next year is 60% of year 2's and then 60% of the preceding year's amount each year. The time-2 value of that stream is 16.8 × 0.60 ÷ (1.12 − 0.60) = 19.38. Discount it two years: equity rises to 544.92. The difference depends on how long the firm can earn more than the equity charge.",
        "Giả sử thu nhập thặng dư năm sau bằng 60% năm 2, rồi mỗi năm bằng 60% năm liền trước. Tại cuối năm 2, dòng thặng dư đó có giá trị 16,8 × 0,60 ÷ (1,12 − 0,60) = 19,38 triệu. Chiết khấu hai năm thì giá trị vốn lên 544,92 triệu. Chênh lệch phụ thuộc việc doanh nghiệp còn sinh lời vượt chi phí vốn trong bao lâu.",
      )[lang],
      practice: [
        p(
          "Another issuer starts with 320 million VND of book equity and a 10% required return. Earnings are 48 and 49 in years 1 and 2; dividends are 32 and 30. Calculate the ending book amounts and residual incomes. Compare current value with total market equity of 350 when no excess remains after year 2, and when residual income thereafter falls by 50% each year.",
          "Doanh nghiệp khác có vốn sổ sách đầu kỳ 320 triệu đồng và tỷ suất yêu cầu 10%. Lợi nhuận hai năm là 48 và 49 triệu; cổ tức 32 và 30 triệu. Tính vốn cuối từng năm và thu nhập thặng dư. So giá trị hôm nay với vốn hóa 350 triệu khi không còn thặng dư sau năm 2, và khi thặng dư về sau giảm 50% mỗi năm.",
        ),
        p(
          "End book amounts: 336 and 355. Residual incomes: 16 and 15.4. With no later residual income, value is **347.27**. The gradual fade adds a time-2 amount of 15.4 × 0.50 ÷ (1.10 − 0.50) = 12.83; after discounting, equity is **357.88**. Evidence about how long the competitive advantage lasts can change the comparison with 350.",
          "Vốn cuối kỳ lần lượt 336 và 355 triệu; thu nhập thặng dư 16 và 15,4 triệu. Nếu không còn thặng dư về sau, giá trị là **347,27** triệu. Nếu giảm dần thì phần về sau tại cuối năm 2 là 15,4 × 0,50 ÷ (1,10 − 0,50) = 12,83 triệu. Cộng phần này sau chiết khấu cho giá trị **357,88** triệu. Bằng chứng về độ bền của lợi thế cạnh tranh có thể đổi kết luận khi so với 350.",
        ),
      ],
    },
    lang,
  );
}
