import { fintechLesson, fintechPractice, t } from "./model";

export const financingWorkshop = fintechLesson({
  key: "compare-three-financing-offers-against-a-pilot-cash-floor",
  title: t(
    "Which financing covers the pilot on time?",
    "Phương án vốn nào đủ tiền đúng lúc cho đợt thử?",
  ),
  concept: t(
    "Funding adequacy means being able to pay at the required dates while maintaining a reserve. It is not the same as receiving more total capital, minimizing dilution, or ending with a positive balance. A financing can look sufficient only because the forecast treats an unearned tranche as cash or hides a gap before the receipt.",
    "Đủ vốn nghĩa là trả được đúng hạn mà vẫn giữ mức dự phòng. Điều đó khác với nhận tổng vốn nhiều hơn, giảm pha loãng hoặc còn tiền ở cuối kỳ. Một phương án có thể trông đủ chỉ vì bảng tính đã cộng khoản chưa đủ điều kiện giải ngân, hoặc đã bỏ qua lúc thiếu tiền trước khi vốn về.",
  ),
  method: t(
    "Make one column for each offer and scenario. Carry the prior week's closing balance forward, add receipts and net funding, then subtract pilot costs and scheduled loan payments. Keep the pilot's end date separate from the last financing obligation. Compare columns first on minimum cash and binding dates, then on ownership changes or other commitments. A weekly table alone does not establish the order of receipts and bills within each week.",
    "Tạo một cột cho từng phương án, từng kịch bản. Lấy số dư cuối tuần trước, cộng tiền thu và vốn thực nhận rồi trừ chi phí thử nghiệm và tiền trả nợ đến hạn. Tách ngày kết thúc đợt thử khỏi ngày hết nghĩa vụ tài chính. Trước hết, so số dư thấp nhất và thời điểm thiếu; sau đó mới so tỷ lệ sở hữu bị giảm hoặc các ràng buộc khác. Bảng theo tuần chưa cho biết trong tuần tiền về trước hay hóa đơn đến hạn trước.",
  ),
  worked: t(
    "A smaller rehearsal starts with 14 million VND and requires a 10 million reserve. Two weeks of net pilot spending are 9 and 8 million. One offer pays 15 million during week 2; the balances are 5 and 12 million. Moving just 5 million of that offer into week 1 changes the balances to 10 and 12 million. The last balance is identical, but the modified timing reaches the reserve at both dates.",
    "Một đợt thử nhỏ bắt đầu với 14 triệu đồng, cần giữ 10 triệu dự phòng. Hai tuần lần lượt chi ròng 9 và 8 triệu. Nếu nhận 15 triệu trong tuần 2, số dư cuối hai tuần là 5 và 12 triệu. Chỉ cần chuyển 5 triệu trong số đó sang tuần 1 thì số dư thành 10 và 12 triệu. Số dư cuối kỳ không đổi, nhưng lịch đã chỉnh giữ đủ dự phòng ở cả hai mốc.",
  ),
  variation: t(
    "If the first payment is due Monday and the funding arrives Friday, the Friday balance can pass while Monday fails. Ask for a daily schedule at that point rather than treating the weekly result as approval to spend.",
    "Nếu hóa đơn đầu tiên đến hạn thứ Hai mà vốn về thứ Sáu, cuối tuần có thể đủ nhưng đầu tuần vẫn thiếu. Khi đó hãy lập lịch theo ngày, không dùng kết quả theo tuần để duyệt chi ngay.",
  ),
  practice: [
    t(
      `Open [the financing offers and weekly cash inputs](${fintechPractice}/financing-offers.csv). All values are in VND, and rows are ordered by week. Begin with 32 million spendable cash and require at least 12 million at each week-end of the five-week pilot. Columns ending in \`_vnd\` contain receipts, costs, or financing amounts for that week. In A, use the three \`loan_\` columns: gross less fee at receipt and all dated payments. In B, use \`staged_confirmed_vnd\` and include \`staged_conditional_vnd\` in a separate accepted-milestone scenario only. B is a fictional equity issue for 10% if both installments close; do not infer the stake if the deal stops halfway. In C, use \`single_equity_vnd\`; that equity issue buys 8%. Plot closing balances through week 5, including the 12 million line. Mark the first breach and largest gap for each path. Then delay 10 million of week-1 customer receipts until week 3 for C only. Identify the smallest timing fix needed for C in that scenario, any loan payment after week 5, and what must be confirmed before committing to any option. Week 6 contains only the remaining loan obligation, not a complete forecast.`,
      `Mở [bảng đề nghị cấp vốn và dòng tiền theo tuần](${fintechPractice}/financing-offers.csv). Mọi số đều tính bằng đồng; mỗi dòng là một tuần. Đầu kỳ có 32 triệu đồng được dùng. Đợt thử kéo dài năm tuần, cần giữ ít nhất 12 triệu vào cuối mỗi tuần. Các cột kết thúc bằng \`_vnd\` ghi thu, chi hoặc số tiền cấp vốn trong tuần. Phương án A dùng ba cột \`loan_\`: lúc nhận vốn, lấy tiền vay trừ phí; sau đó trừ các khoản trả đúng tuần. Phương án B dùng \`staged_confirmed_vnd\`, chỉ cộng \`staged_conditional_vnd\` trong kịch bản riêng khi đã nghiệm thu. B là phương án phát hành giả định để bán 10% nếu hoàn tất cả hai đợt; đề bài không quy định tỷ lệ nếu chỉ xong một đợt. Phương án C dùng \`single_equity_vnd\`, đổi lấy 8%. Vẽ số dư cuối từng tuần đến hết tuần 5 và thêm đường ngang ở mức 12 triệu. Đánh dấu tuần đầu thiếu dự phòng và số thiếu lớn nhất của mỗi kịch bản. Sau đó chỉ với C, dời 10 triệu tiền khách trả từ tuần 1 sang tuần 3. Tìm số tiền tối thiểu cần chuyển về sớm hơn cho C trong kịch bản đó, khoản nợ còn phải trả sau tuần 5, và điều cần xác nhận trước khi cam kết. Dòng tuần 6 chỉ ghi khoản vay còn đến hạn, không phải dự báo đầy đủ.`,
    ),
    t(
      "In million VND: A closes at 65, 41, 8, −19 and −17. It first breaches in week 3, with the largest gap of 31 in week 4. A receives 45 from a 48 loan, repays 56 in full, including 14 due in week 6, and costs 11 in undiscounted cash. B confirmed only closes at 59, 35, 16, 3 and 19: first and largest gap, 9 in week 4. B with the 36 accepted tranche closes at 59, 35, 16, 39 and 55: no gap. C closes at 20, 51, 32, 19 and 35: no gap. With customer receipts delayed, C closes at 10, 41, 32, 19 and 35: first and largest gap, 2 in week 1. Moving 2 million of C's week-2 equity receipt into week 1 would fill it without changing the total. C is worth pursuing on these assumptions only after confirming the earlier receipt or another clean bridge and the exact daily cash dates. B could be reworked to bring forward or otherwise confirm the missing 9; do not choose it on the conditional balance alone. A requires a larger change, including cash for debt after week 5.",
      "Theo triệu đồng: A lần lượt còn 65, 41, 8, −19 và −17. Thiếu lần đầu ở tuần 3; thiếu nhiều nhất 31 ở tuần 4. Khoản vay 48 nhưng thực nhận 45, cả kỳ trả 56 gồm 14 đến hạn tuần 6, chi phí bằng tiền chưa chiết khấu là 11. B nếu chỉ tính đợt xác nhận: 59, 35, 16, 3 và 19; thiếu lần đầu và nhiều nhất 9 ở tuần 4. B nếu nhận thêm 36 sau nghiệm thu: 59, 35, 16, 39 và 55, không thiếu. C theo lịch gốc: 20, 51, 32, 19 và 35, không thiếu. C khi khách trả chậm: 10, 41, 32, 19 và 35; thiếu lần đầu và nhiều nhất 2 ở tuần 1. Chuyển 2 triệu vốn của C từ tuần 2 về tuần 1 là đủ bù mà không đổi tổng vốn. Có thể xem xét C nếu xác nhận tiền về sớm hơn hoặc có khoản bù phù hợp, đồng thời kiểm ngày thu chi trong tuần. Với B, có thể đàm phán nhận sớm hoặc xác nhận cách bù 9 triệu; đừng chọn chỉ vì số dư đẹp trong kịch bản đạt điều kiện. A cần điều chỉnh lớn hơn và phải tính cả tiền trả nợ sau tuần 5.",
    ),
  ],
  check: [
    t(
      "Two offers end the pilot above the reserve. One misses the reserve in week 2 before its capital arrives. What should the comparison show?",
      "Hai phương án đều kết thúc đợt thử với số dư trên dự phòng. Một phương án thiếu dự phòng ở tuần 2 trước khi vốn về. Bảng so sánh cần cho thấy gì?",
    ),
    t(
      "The week-2 shortfall, the earliest usable receipt and a confirmed way to cover the gap.",
      "Số thiếu ở tuần 2, lúc sớm nhất có thể dùng khoản vốn và cách đã xác nhận để bù thiếu.",
    ),
    t(
      "Only the final balance, because both offers pass at that date.",
      "Chỉ số dư cuối kỳ vì cả hai phương án đều đạt ở mốc đó.",
    ),
    t(
      "The total amount named in the offer, ignoring when it is usable.",
      "Tổng tiền ghi trên đề nghị, không cần biết lúc nào dùng được.",
    ),
  ],
  explanation: t(
    "The company must meet obligations at their due dates. A stronger end balance does not fund a shortfall that occurred earlier.",
    "Doanh nghiệp phải trả tiền đúng hạn. Số dư cuối kỳ cao hơn không bù được khoản thiếu đã xảy ra trước đó.",
  ),
  minutes: 31,
  workshop: true,
});
