import type { LocalText } from "../microeconomics/types";
import type { MacroStudioKey } from "./studio-interpretation";

type Check = readonly [LocalText, LocalText];

export const studioAuditChecks = {
  "macro-gap": [
    [
      "Real output falls from 510 to 505. New potential output is estimated at 500. Report both growth and the gap, and explain how their signs can differ.",
      "Sản lượng thực giảm từ 510 xuống 505. Sản lượng tiềm năng kỳ này ước tính là 500. Tính tăng trưởng và khoảng cách sản lượng, rồi giải thích vì sao hai kết quả có thể trái dấu.",
    ],
    [
      "Growth is (505 − 510)/510 ≈ −0.98%; the gap is (505 − 500)/500 = +1%. Output fell relative to last period but is still above this period's benchmark.",
      "Tăng trưởng là (505 − 510)/510 ≈ −0,98%; khoảng cách sản lượng là (505 − 500)/500 = +1%. Sản lượng thấp hơn kỳ trước nhưng vẫn cao hơn tiềm năng của kỳ này.",
    ],
  ],
  "macro-stocks": [
    [
      "Debt is 200 on 1 January. During the year the government issues 70 of new debt and repays 90 in principal. Find closing debt. A colleague says gross issuance proves the debt stock increased. What did they omit?",
      "Dư nợ ngày 1/1 là 200. Trong năm, chính phủ vay mới 70 và trả gốc 90. Tính dư nợ cuối năm. Một bạn cho rằng cứ có vay mới là dư nợ tăng. Bạn ấy bỏ sót khoản nào?",
    ],
    [
      "Closing debt is 200 + 70 − 90 = 180 if there are no other adjustments. The 70 measures only new borrowing. After principal repayment, the debt stock falls by 20.",
      "Nếu không có điều chỉnh khác, dư nợ cuối năm là 200 + 70 − 90 = 180. Khoản 70 chỉ phản ánh số vay mới. Tính cả trả gốc thì dư nợ giảm 20.",
    ],
  ],
  "macro-deflate": [
    [
      "Nominal GDP changes from 500 to 550; the GDP deflator changes from 100 to 125. Convert both to the same base prices and determine whether the nominal and real changes point in the same direction.",
      "GDP danh nghĩa tăng từ 500 lên 550; chỉ số giảm phát GDP tăng từ 100 lên 125. Quy cả hai kỳ về cùng mặt bằng giá kỳ gốc. GDP danh nghĩa và GDP thực biến động cùng chiều không?",
    ],
    [
      "Real GDP goes from 500/1.00 = 500 to 550/1.25 = 440. Nominal GDP increases 10%, but real GDP declines 12%. At base prices, the decline in production is visible.",
      "GDP thực giảm từ 500/1,00 = 500 xuống 550/1,25 = 440. GDP danh nghĩa tăng 10% nhưng GDP thực giảm 12%. Dùng giá kỳ gốc mới thấy lượng sản xuất đã giảm.",
    ],
  ],
  "macro-participation": [
    [
      "Of 160 working-age adults, 100 have a job, 20 are unemployed and 40 are outside the labor force. Five of the unemployed find work. Which denominator stays at 120, and which rate falls?",
      "Trong 160 người ở độ tuổi lao động, 100 người có việc, 20 người thất nghiệp và 40 người ngoài lực lượng lao động. Năm người thất nghiệp tìm được việc. Mẫu số nào vẫn là 120 và tỷ lệ nào giảm?",
    ],
    [
      "The labor force is still 120, the denominator of the unemployment rate. Unemployment falls from 20/120 ≈ 16.67% to 15/120 = 12.5%. Participation stays at 120/160 = 75% because nobody joins or leaves the labor force.",
      "Lực lượng lao động vẫn có 120 người, cũng là mẫu số của tỷ lệ thất nghiệp. Tỷ lệ thất nghiệp giảm từ 20/120 ≈ 16,67% xuống 15/120 = 12,5%. Tỷ lệ tham gia vẫn là 120/160 = 75% vì không ai gia nhập hay rời lực lượng lao động.",
    ],
  ],
  "macro-inventory": [
    [
      "A plant makes 75 units. It plans to draw down inventories by 6 units, but sells 78. Determine the actual inventory change and the unplanned change. Did stock increase, or simply fall by less than planned?",
      "Một nhà máy sản xuất 75 đơn vị, dự kiến rút kho 6 đơn vị nhưng bán được 78. Tính mức thay đổi tồn kho thực tế và phần ngoài kế hoạch. Tồn kho tăng hay chỉ giảm ít hơn dự kiến?",
    ],
    [
      "Actual stocks fall by 75 − 78 = −3. The unplanned change is −3 − (−6) = +3: the plant drew down three fewer units than planned. A positive surprise does not mean stocks actually rose.",
      "Tồn kho thực tế thay đổi 75 − 78 = −3. Phần ngoài kế hoạch là −3 − (−6) = +3, tức lượng rút kho ít hơn kế hoạch 3 đơn vị. Phần lệch dương không có nghĩa tồn kho thực tế tăng.",
    ],
  ],
  "macro-leakage": [
    [
      "In a fixed-price model, each extra unit of income generates 0.65 of extra purchases before imports. Compare a 30 spending injection with marginal import propensities of 0.15 and 0.25. Which case yields the smaller output change?",
      "Trong mô hình giá cố định, mỗi đơn vị thu nhập tăng thêm làm chi mua tăng 0,65 trước khi trừ nhập khẩu. Khoản chi ban đầu tăng 30. Xét hai mức nhập khẩu cận biên 0,15 và 0,25. Trường hợp nào cho mức tăng sản lượng nhỏ hơn?",
    ],
    [
      "The domestic slopes are 0.50 and 0.40; output increases by 30/(1 − 0.50) = 60 and 30/(1 − 0.40) = 50. The larger import leakage leaves less spending on domestic output in subsequent rounds.",
      "Độ dốc chi tiêu trong nước lần lượt là 0,50 và 0,40. Sản lượng tăng 30/(1 − 0,50) = 60 và 30/(1 − 0,40) = 50. Nhập khẩu tăng nhiều hơn khiến phần chi cho hàng hóa trong nước ở các vòng sau nhỏ đi.",
    ],
  ],
  "macro-primary": [
    [
      "Receipts are 86, noninterest expenditure is 78, and net interest is 13. Is there a primary surplus, an overall surplus, both, or neither? What must net interest be for overall balance to equal zero?",
      "Thu ngân sách là 86, chi chưa kể lãi là 78 và chi lãi ròng là 13. Ngân sách thặng dư sơ cấp, thặng dư tổng thể, cả hai hay không có thặng dư? Chi lãi ròng phải bằng bao nhiêu để ngân sách tổng thể cân bằng?",
    ],
    [
      "The primary balance is 86 − 78 = +8, but the overall balance is 8 − 13 = −5. At net interest of 8, the primary surplus would exactly pay the interest bill.",
      "Cán cân sơ cấp là 86 − 78 = +8 nhưng cán cân tổng thể là 8 − 13 = −5. Nếu chi lãi ròng bằng 8 thì thặng dư sơ cấp vừa đủ trả lãi và ngân sách tổng thể cân bằng.",
    ],
  ],
  "macro-stabilizer": [
    [
      "Gross household income falls by 40. A standing 25% proportional tax stays in force and a standing benefit rule pays 6 more; no new measure passes. By how much does disposable income fall? Is the response discretionary?",
      "Thu nhập trước thuế của hộ giảm 40. Thuế suất 25% vẫn áp dụng và hộ được nhận thêm 6 trợ cấp theo quy định hiện hành. Không có biện pháp mới. Thu nhập khả dụng giảm bao nhiêu? Đây có phải chính sách tùy nghi không?",
    ],
    [
      "Taxes paid fall by 10, so the after-tax loss is 30. Extra benefits offset another 6: disposable income falls by 24. Both offsets arise automatically under existing rules; no discretionary change is specified.",
      "Thuế phải nộp giảm 10 nên thu nhập sau thuế giảm 30. Trợ cấp bù thêm 6, vì vậy thu nhập khả dụng giảm 24. Cả hai khoản bù phát sinh theo quy định sẵn có, không phải do một quyết định chính sách mới.",
    ],
  ],
  "macro-real-rate": [
    [
      "A one-period loan charges 6% nominal interest. The borrower expected 2% inflation, but actual inflation is 8%. Calculate the exact realized real rate. Did the surprise raise or lower the borrower's real cost?",
      "Khoản vay một kỳ có lãi suất danh nghĩa 6%. Người vay dự kiến lạm phát 2% nhưng thực tế là 8%. Tính lãi suất thực đã phát sinh theo công thức chính xác. Lạm phát bất ngờ làm chi phí thực của người vay tăng hay giảm?",
    ],
    [
      "The realized rate is 1.06/1.08 − 1 ≈ −1.85%, below the expected 1.06/1.02 − 1 ≈ 3.92%. The cash payment stays at 1.06 per unit borrowed; its purchasing power falls relative to what the borrower expected.",
      "Lãi suất thực đã phát sinh là 1,06/1,08 − 1 ≈ −1,85%, thấp hơn mức kỳ vọng 1,06/1,02 − 1 ≈ 3,92%. Mỗi đơn vị tiền vay vẫn phải trả 1,06, nhưng số tiền trả mua được ít hàng hóa hơn dự kiến.",
    ],
  ],
  "macro-reserves": [
    [
      "Under an illustrative 12% requirement, a bank holds reserves of 105 against 900 of reservable deposits. Is it short? If it adds 8 to actual reserves with deposits unchanged, what is its new buffer?",
      "Giả sử tỷ lệ dự trữ bắt buộc là 12%. Ngân hàng thực giữ 105 dự trữ trên 900 tiền gửi thuộc diện tính dự trữ. Ngân hàng có thiếu dự trữ không? Nếu bổ sung 8 mà tiền gửi không đổi, phần dự trữ vượt mức là bao nhiêu?",
    ],
    [
      "The floor is 0.12 × 900 = 108, so the bank is initially short by 3. Holding 113 raises reserves to 5 above the floor. This calculation does not tell us how much the bank can or will lend.",
      "Mức bắt buộc là 0,12 × 900 = 108 nên ban đầu thiếu 3. Sau khi bổ sung, dự trữ thực là 113, vượt mức bắt buộc 5. Phép tính này không cho biết ngân hàng có thể hay sẽ cho vay bao nhiêu.",
    ],
  ],
  "macro-is-interest": [
    [
      "Goods-market equilibrium implies Y = 640 + G − 15i, where i is in percentage points and G is the model's spending contribution. Begin with G = 45 and i = 4. Find the output change if G rises by 30, first at unchanged i, then if i also rises by two points.",
      "Cân bằng thị trường hàng hóa cho Y = 640 + G − 15i. Trong đó i tính bằng điểm phần trăm, G là phần đóng góp của chi tiêu trong mô hình. Ban đầu G = 45 và i = 4. Nếu G tăng 30, sản lượng thay đổi bao nhiêu khi i giữ nguyên? Nếu i đồng thời tăng 2 điểm phần trăm thì sao?",
    ],
    [
      "Output starts at 625. It rises to 655 when only G changes, a shift in IS. With i = 6, output is 625 again: moving along the new IS offsets the shift by 15 × 2 = 30. The model does not explain why i changed.",
      "Sản lượng ban đầu là 625. Chỉ tăng G thì sản lượng lên 655 do đường IS dịch chuyển. Khi i = 6, sản lượng trở lại 625: di chuyển dọc đường IS mới làm sản lượng giảm 15 × 2 = 30, bù hết phần tăng. Mô hình này chưa giải thích vì sao i thay đổi.",
    ],
  ],
  "macro-lm-balance": [
    [
      "Money is 600 in nominal terms, and the price index is 125 with base 100. At the current interest rate and output, desired real balances are 510. Find the supply gap and the nominal money stock that would close it at the same rate and output.",
      "Lượng tiền danh nghĩa là 600, chỉ số giá bằng 125 với kỳ gốc 100. Tại lãi suất và sản lượng đang xét, cầu tiền thực là 510. Tính chênh lệch cung trừ cầu và lượng tiền danh nghĩa cần có để cân bằng ngay tại điểm đó.",
    ],
    [
      "Real supply is 600/1.25 = 480, so supply minus demand is −30. With price and demand fixed, nominal money must be 510 × 1.25 = 637.5. The 30-unit gap is measured in real units, not nominal ones.",
      "Cung tiền thực là 600/1,25 = 480 nên cung trừ cầu bằng −30. Giữ giá và cầu tiền thực không đổi, lượng tiền danh nghĩa cần là 510 × 1,25 = 637,5. Khoản thiếu 30 tính theo đơn vị thực, không phải đơn vị danh nghĩa.",
    ],
  ],
  "macro-disinflation": [
    [
      "The price index starts at 200. Inflation is 5% in the first year and 2% in the second. Compute the ending index and classify year two as disinflation or deflation.",
      "Chỉ số giá ban đầu là 200. Năm đầu lạm phát 5%, năm sau lạm phát 2%. Tính chỉ số cuối năm thứ hai. Năm đó là giảm tốc lạm phát hay giảm phát?",
    ],
    [
      "The index rises to 210, then to 210 × 1.02 = 214.2. Year two is disinflation: prices still rise, but the inflation rate is three percentage points lower than in year one.",
      "Chỉ số lên 210 rồi lên 210 × 1,02 = 214,2. Năm thứ hai là giảm tốc lạm phát: giá vẫn tăng, nhưng tỷ lệ lạm phát thấp hơn năm đầu ba điểm phần trăm.",
    ],
  ],
  "macro-phillips-shock": [
    [
      "Use π = πᵉ − 0.5(u − u*) + s, with all rates expressed in percentage points. Expected inflation is 2%, the unemployment gap is +1 point, and the cost shock is +2 points. Find inflation and identify what changes if the shock ends while everything else stays fixed.",
      "Dùng π = πᵉ − 0,5(u − u*) + s, với các tỷ lệ tính bằng điểm phần trăm. Lạm phát kỳ vọng là 2%, khoảng cách thất nghiệp là +1 điểm và cú sốc chi phí là +2 điểm. Tính lạm phát, rồi cho biết điều gì thay đổi nếu cú sốc chấm dứt còn các yếu tố khác giữ nguyên.",
    ],
    [
      "With the shock, inflation is 2 − 0.5 × 1 + 2 = 3.5%. Without it, inflation is 1.5%. At unchanged unemployment, removing the shock shifts the short-run curve down rather than moving the economy along it.",
      "Có cú sốc, lạm phát là 2 − 0,5 × 1 + 2 = 3,5%. Hết cú sốc, lạm phát còn 1,5%. Thất nghiệp không đổi nên đường Phillips ngắn hạn dịch xuống, không phải điểm quan sát di chuyển dọc đường cũ.",
    ],
  ],
  "macro-exchange-quote": [
    [
      "An illustrative quote goes from 25 to 24 thousand VND per USD. A shipment invoices USD 2,000 and there are no fees. Find the domestic payment before and after and say which currency appreciates against the other.",
      "Giả sử tỷ giá giảm từ 25 xuống 24 nghìn đồng cho mỗi USD. Hóa đơn lô hàng là 2.000 USD, không tính phí. Tính số tiền phải trả bằng đồng Việt Nam trước và sau, rồi cho biết đồng tiền nào lên giá so với đồng kia.",
    ],
    [
      "The invoice falls from 50 million to 48 million VND. Fewer VND buy one USD, so the VND appreciates against the USD under this quote. The invoice amount in dollars is unchanged.",
      "Số tiền quy đổi giảm từ 50 triệu xuống 48 triệu đồng. Cần ít đồng Việt Nam hơn để mua 1 USD, tức đồng Việt Nam lên giá so với USD. Số tiền ghi trên hóa đơn bằng USD không đổi.",
    ],
  ],
  "macro-saving-investment": [
    [
      "Private saving is 95, public saving is −8, and domestic investment is 100. Calculate the current account using national saving minus investment. If investment falls to 84 while both saving amounts hold, does the balance change sign?",
      "Tiết kiệm tư nhân là 95, tiết kiệm của khu vực công là −8 và đầu tư trong nước là 100. Tính cán cân vãng lai bằng tiết kiệm quốc gia trừ đầu tư. Nếu đầu tư giảm xuống 84 còn hai khoản tiết kiệm không đổi, cán cân có đổi dấu không?",
    ],
    [
      "National saving is 95 − 8 = 87. The initial current account is 87 − 100 = −13; after the investment decline it is 87 − 84 = +3. This accounting improvement alone does not tell us whether other economic outcomes improved.",
      "Tiết kiệm quốc gia là 95 − 8 = 87. Cán cân vãng lai ban đầu là 87 − 100 = −13; đầu tư giảm thì cán cân thành 87 − 84 = +3. Chỉ riêng mức cải thiện trên sổ sách này không cho biết các kết quả kinh tế khác có tốt lên hay không.",
    ],
  ],
} as const satisfies Record<MacroStudioKey, Check>;
