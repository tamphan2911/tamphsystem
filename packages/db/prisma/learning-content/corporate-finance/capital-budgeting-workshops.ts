import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const projectOffers = {
  early: [-80, 112, 0],
  late: [-160, 0, 220],
  rates: [0.08, 0.1, 0.15],
} as const;
export const replacementCase = {
  hurdle: 0.1,
  tax: 0.2,
  purchase: 180,
  workingCapital: 12.4,
  yearlyCostBeforeDepreciation: [83, 20],
  old: { saleNow: 42, basisNow: 30, annualDep: 10, saleAtEnd: 15 },
  new: { annualDep: 50, saleAtEnd: 32 },
  years: 3,
} as const;

export function projectChoiceWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p("One site, two proposals", "Hai đề xuất cho cùng một địa điểm"),
      [
        t(
          "A distributor has one site for either of two nonrepeatable projects of comparable risk. It can fund either one and does not need to replace either after it ends. No extra cash flows occur after year 2. All amounts below are signed project cash flows in **millions of VND**; later flows occur at year-end. The firm can also choose neither.",
          "Doanh nghiệp phân phối chỉ có một địa điểm, có thể dùng cho một trong hai dự án có rủi ro tương đương. Cả hai đều làm được về vốn, chỉ thực hiện một lần và không cần dự án thay thế khi kết thúc. Sau năm 2 không phát sinh dòng tiền. Bảng ghi dòng tiền dự án, thu dương và chi âm, đơn vị **triệu đồng**. Các khoản sau hôm nay phát sinh vào cuối năm. Doanh nghiệp cũng có thể không chọn phương án nào.",
        ),
        t(
          "| Date | Early receipt | Late receipt |\n| --- | ---: | ---: |\n| Today | −80 | −160 |\n| End of year 1 | 112 | 0 |\n| End of year 2 | 0 | 220 |",
          "| Thời điểm | Thu sớm | Thu muộn |\n| --- | ---: | ---: |\n| Hôm nay | −80 | −160 |\n| Cuối năm 1 | 112 | 0 |\n| Cuối năm 2 | 0 | 220 |",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p("Compare the rates and the ranking", "So tỷ suất và kiểm tra thứ hạng"),
      t(
        "1. Calculate the standalone IRR of each project. Which ranks higher by IRR?\n2. At 8%, 10%, and 15%, calculate both NPVs. Show which is higher at each rate and explain why changing the required return can change your recommendation. Keep the cash flows fixed.\n3. Write the late-minus-early timeline and explain why its NPV at 10% is zero. Does that mean either project's NPV is zero?",
        "1. Tính IRR riêng cho từng dự án. Phương án nào có IRR cao hơn?\n2. Tại 8%, 10% và 15%, tính NPV của cả hai. Chỉ ra NPV nào cao hơn ở mỗi mức và vì sao thay tỷ suất yêu cầu có thể đổi khuyến nghị. Chỉ thay lãi suất chiết khấu, giữ nguyên dòng tiền.\n3. Lập dòng tiền phương án thu muộn trừ phương án thu sớm. Giải thích vì sao NPV của phần chênh lệch bằng 0 tại 10%. Có phải NPV của từng dự án cũng bằng 0 không?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**IRR.** Early receipt: 112/80 − 1 = **40%**. Late receipt: (220/160)¹ᐟ² − 1 ≈ **17.26%** per year. The early project can earn a higher percentage on the smaller outlay and still generate less added value.\n\n| Rate | Early NPV | Late NPV | Higher NPV |\n| --- | ---: | ---: | --- |\n| 8% | 23.70 | 28.61 | Late |\n| 10% | 21.82 | 21.82 | Equal |\n| 15% | 17.39 | 6.35 | Early |\n\n**Incremental check.** The late-minus-early series is −80, −112, +220. At 10%, its NPV is −80 − 112/1.10 + 220/1.10² = **0**. Both standalone NPVs are positive, not zero. At 8% the firm should choose the later project under the stated assumptions, even though its IRR is lower. At 15% the second-year payoff loses more value under discounting and the early project wins.",
      "**IRR.** Thu sớm: 112/80 − 1 = **40%**. Thu muộn: (220/160)¹ᐟ² − 1 ≈ **17,26%** mỗi năm. Phương án thu sớm có tỷ suất cao hơn trên số vốn nhỏ hơn, nên chưa chắc tạo thêm nhiều giá trị hơn.\n\n| Lãi suất | NPV thu sớm | NPV thu muộn | NPV cao hơn |\n| --- | ---: | ---: | --- |\n| 8% | 23,70 | 28,61 | Thu muộn |\n| 10% | 21,82 | 21,82 | Bằng nhau |\n| 15% | 17,39 | 6,35 | Thu sớm |\n\n**Kiểm tra phần chênh lệch.** Lấy thu muộn trừ thu sớm được −80, −112, +220. Tại 10%, NPV phần này là −80 − 112/1,10 + 220/1,10² = **0**. NPV riêng của cả hai đều dương, không phải bằng 0. Tại 8%, với các giả định đã cho, nên chọn thu muộn dù IRR thấp hơn. Tại 15%, khoản thu cuối năm 2 bị chiết khấu mạnh hơn và phương án thu sớm có lợi hơn.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Keep the 8% hurdle but suppose the distributor has only 100 million VND at signing and cannot raise more. What should it choose? Did the constraint change the projects' NPVs?",
          "Giữ tỷ suất yêu cầu 8%, nhưng lúc ký chỉ có 100 triệu đồng và không thể huy động thêm. Nên chọn gì? Hạn chế vốn có làm đổi NPV của hai dự án không?",
        ),
        p(
          "Choose the early project if no other constraint matters: it is feasible and adds 23.70 million VND. The late project still has NPV 28.61, but it is not feasible at signing. The funding constraint changes the choice without changing either given cash-flow forecast or hurdle rate.",
          "Nếu không có ràng buộc nào khác, chọn thu sớm: phương án này đủ vốn và tạo thêm 23,70 triệu đồng giá trị. Phương án thu muộn vẫn có NPV 28,61 nhưng không đủ vốn lúc ký. Hạn chế vốn làm đổi lựa chọn, không làm đổi dòng tiền dự báo hay tỷ suất yêu cầu đã cho.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}

export function replacementWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  return [
    readingSection(
      p(
        "Use the existing machine as the baseline",
        "Dùng phương án giữ máy cũ làm mốc so sánh",
      ),
      [
        t(
          "A workshop needs the same production capacity for exactly three years. Keep the old machine for those years or replace it today. Both choices generate identical revenues and end at the same date. Amounts are in **millions of VND**. The project discount rate is 10% per year. Use a hypothetical 20% tax rate on incremental operating profit and disposal gains, with immediate use of any tax loss. Tax depreciation and tax bases below are teaching assumptions, not legal rules.",
          "Xưởng cần cùng một công suất trong đúng ba năm. Xưởng có thể giữ máy cũ hoặc thay ngay hôm nay. Hai phương án có cùng doanh thu và cùng ngày kết thúc. Đơn vị: **triệu đồng**. Tỷ lệ chiết khấu là 10%/năm. Giả định thuế suất 20% áp dụng cho phần lợi nhuận hoạt động tăng thêm và khoản lãi khi bán tài sản; khoản lỗ được bù trừ thuế ngay. Khấu hao và giá trị còn lại để tính thuế dưới đây chỉ là giả định của bài.",
        ),
        t(
          "| Item | Keep old machine | Buy new machine |\n| --- | ---: | ---: |\n| Equipment paid for today | 0 | 180 |\n| Cash operating cost each year | 83 | 20 |\n| Tax depreciation each year | 10 | 50 |\n| Sale price at end of year 3 | 15 | 32 |\n| Tax basis at end of year 3 | 0 | 30 |",
          "| Khoản mục | Giữ máy cũ | Mua máy mới |\n| --- | ---: | ---: |\n| Tiền mua và lắp máy hôm nay | 0 | 180 |\n| Chi phí vận hành bằng tiền mỗi năm | 83 | 20 |\n| Khấu hao tính thuế mỗi năm | 10 | 50 |\n| Giá bán máy cuối năm 3 | 15 | 32 |\n| Giá trị còn lại để tính thuế cuối năm 3 | 0 | 30 |",
        ),
        t(
          "Replace today and the old machine is sold now for 42 against tax basis 30. Replacing also requires 12.4 of extra operating working capital today. Assume that all 12.4 is recovered at the end of year 3 and neither alternative requires additional working capital during operation. A feasibility study cost 7 last month and cannot be refunded. A loan offer is available but is not part of project cash flows discounted at 10%.",
          "Nếu thay ngay, xưởng bán máy cũ hôm nay được 42; giá trị còn lại để tính thuế là 30. Phương án thay máy cũng phải bỏ thêm 12,4 vốn lưu động hoạt động ngay hôm nay. Giả định thu hồi đủ 12,4 cuối năm 3 và không phương án nào cần bổ sung vốn lưu động trong lúc vận hành. Tháng trước đã chi 7 cho khảo sát, không hoàn lại. Có đề nghị cho vay nhưng không đưa khoản vay vào dòng tiền dự án chiết khấu ở 10%.",
        ),
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Prepare a dated investment recommendation",
        "Lập khuyến nghị dựa trên dòng tiền theo từng mốc",
      ),
      t(
        "1. Construct the initial cash flow. Explain why the old machine's sale counts but the study and loan do not.\n2. Show annual operating cash: compute incremental EBIT, taxes, and the depreciation adjustment.\n3. At the end of year 3, add the difference between the two after-tax sale amounts and recoverable working capital. Combine it with the year-3 operating cash and compute replacement NPV. Round the final answer, not each line.\n4. Give a recommendation and name one input that would need verification before approval.",
        "1. Lập dòng tiền ban đầu. Giải thích vì sao tính tiền bán máy cũ nhưng bỏ qua khoản khảo sát và khoản vay.\n2. Tính dòng tiền vận hành từng năm: lập EBIT tăng thêm, tính thuế và điều chỉnh khấu hao.\n3. Cuối năm 3, tính chênh lệch tiền bán sau thuế giữa hai phương án rồi cộng vốn lưu động thu hồi. Cộng vào dòng tiền vận hành năm 3 và tính NPV của việc thay máy. Chỉ làm tròn kết quả cuối.\n4. Nêu khuyến nghị và một đầu vào cần kiểm chứng trước khi duyệt.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Today.** The old asset sale nets 42 − 0.20 × (42 − 30) = **39.60**. Record −180 + 39.60 − 12.40 = **−152.80**. The nonrefundable study does not change between choices; neither loan cash nor interest belongs in this pre-financing project comparison.\n\n**Operations.** Annual cash cost savings = 83 − 20 = 63. Incremental depreciation = 50 − 10 = 40, so incremental EBIT = 63 − 40 = 23. Income tax rises by 4.60. Add back 40 to the 18.40 after-tax profit difference: annual operating cash rises **58.40**.\n\n**Exit.** New machine sale nets 32 − 0.20 × (32 − 30) = 31.60. Keeping the old machine would yield 15 − 0.20 × (15 − 0) = 12.00. Add the **19.60** sale difference and **12.40** working capital recovery, so year 3 totals **90.40**. Do not omit the sale in the baseline just because the new machine has a resale value.\n\n**Decision.** NPV = −152.80 + 58.40/1.10 + 58.40/1.10² + 90.40/1.10³ = **16.47 million VND**. Replace under these inputs if funding and execution are feasible. Verify cost savings at this capacity and whether the estimated working capital can actually be recovered.",
      "**Hôm nay.** Bán máy cũ thu sau thuế 42 − 0,20 × (42 − 30) = **39,60**. Dòng tiền ban đầu là −180 + 39,60 − 12,40 = **−152,80**. Tiền khảo sát không lấy lại được ở cả hai phương án; tiền vay và lãi vay không đưa vào phép so sánh dự án trước tài trợ.\n\n**Vận hành.** Tiết kiệm tiền chi mỗi năm 83 − 20 = 63. Khấu hao tăng thêm 50 − 10 = 40, nên EBIT tăng 63 − 40 = 23. Thuế tăng 4,60. Cộng lại 40 vào chênh lệch lợi nhuận sau thuế 18,40: dòng tiền hoạt động tăng **58,40** mỗi năm.\n\n**Kết thúc.** Bán máy mới thu sau thuế 32 − 0,20 × (32 − 30) = 31,60. Nếu giữ máy cũ, cuối năm 3 sẽ thu 15 − 0,20 × (15 − 0) = 12,00. Cộng chênh lệch tiền bán **19,60** và vốn lưu động thu hồi **12,40** vào dòng tiền vận hành, tổng năm 3 là **90,40**. Không bỏ qua tiền bán máy cũ cuối kỳ của phương án giữ máy.\n\n**Quyết định.** NPV = −152,80 + 58,40/1,10 + 58,40/1,10² + 90,40/1,10³ = **16,47 triệu đồng**. Theo các đầu vào này, nên thay nếu đủ vốn và có thể triển khai. Cần kiểm chứng mức tiết kiệm tại công suất dự kiến và khả năng thu hồi vốn lưu động.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "Only the replacement option now requires an additional year-3 cleanup payment of 14 million VND after tax. Recalculate NPV and explain whether the initial funding need changes.",
          "Giả sử chỉ phương án thay máy phải chi thêm 14 triệu đồng sau thuế để xử lý cuối năm 3. Tính lại NPV và giải thích nhu cầu tiền ban đầu có thay đổi không.",
        ),
        p(
          "Reduce the last flow from 90.40 to 76.40. The change today is −14/1.10³ ≈ −10.52. Using full precision, NPV falls to **5.96 million VND** and remains positive. The treatment bill is in year 3, so the time-zero outlay stays **152.80 million VND**.",
          "Giảm dòng tiền cuối từ 90,40 xuống 76,40. Phần thay đổi quy về hôm nay là −14/1,10³ ≈ −10,52. Tính từ số chưa làm tròn, NPV còn **5,96 triệu đồng**, vẫn dương. Khoản xử lý phát sinh ở năm 3, nên mức chi ròng ban đầu vẫn là **152,80 triệu đồng**.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
