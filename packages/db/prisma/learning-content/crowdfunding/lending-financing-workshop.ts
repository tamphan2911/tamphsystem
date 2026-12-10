import { crowdLesson, crowdPractice, t } from "./model";

export const financingOffersFile =
  crowdPractice + "/workshop-financing-offers.csv";

export const readingFinancingOffers = crowdLesson({
  key: "compare-funding-offers-under-liquidity-and-ownership-constraints",
  title: t(
    "Pick a financing offer that fits cash and ownership constraints",
    "Chọn phương án huy động vốn phù hợp với dòng tiền và tỷ lệ sở hữu",
  ),
  concept: t(
    "The most money raised and the least ownership given away are different objectives. Test the company's actual cash by each due date, as well as the founder's post-issue stake. Equity brings in cash without installments in this case, but that does not make it free.",
    "Huy động được nhiều tiền nhất và giữ được nhiều cổ phần nhất là hai mục tiêu khác nhau. Hãy kiểm tra số tiền công ty thực có vào từng hạn trả, rồi tính tỷ lệ sở hữu của người sáng lập sau phát hành. Trong bài này phát hành cổ phần không phải trả theo kỳ, nhưng không có nghĩa là công ty nhận vốn mà không đánh đổi.",
  ),
  method: t(
    "Open the original [financing offers CSV](" +
      financingOffersFile +
      "). Each row is an alternative for the same ceramic workshop. Columns B–E are loan gross, cash paid for newly issued shares, closing fees and new shares. F–H are total debt payments for months 1–3, including all principal and interest. Money is in million VND. Each offer closes on day 0, before a 72 equipment bill. The company starts with 8 usable cash and all 1,000 original shares are held by the founder. Operating cash after essential expenses is 12, 20 and 38 before the three debt due dates. There are no other cash flows, share changes or preferred rights.",
    "Mở [CSV các phương án huy động vốn](" +
      financingOffersFile +
      "). Mỗi dòng là một phương án cho cùng một xưởng gốm. Cột B–E lần lượt là số tiền vay trước phí, tiền mua cổ phần phát hành mới, phí trả khi nhận vốn và số cổ phần mới. Cột F–H là tổng gốc và lãi phải trả ở tháng 1–3. Đơn vị tiền là triệu đồng. Cả ba phương án đều nhận vốn vào ngày 0, trước khi phải trả 72 tiền thiết bị. Công ty có sẵn 8 tiền dùng được và người sáng lập nắm toàn bộ 1.000 cổ phần cũ. Dòng tiền hoạt động sau chi thiết yếu, trước ba kỳ trả nợ, lần lượt là 12, 20 và 38. Không có dòng tiền khác, thay đổi cổ phần khác hay quyền ưu đãi.",
  ),
  worked: t(
    "In I2 enter =B2+C2-D2 for net financing; in J2 enter =8+I2-72 for cash after buying equipment. Carry cash forward: K2 is =J2+12-F2, L2 is =K2+20-G2 and M2 is =L2+38-H2. In N2 use =1000/(1000+E2) for the founder's stake. In O2 use =MIN(J2:M2) for the lowest cash checkpoint. Copy the formulas down. The offer passes only if the minimum cash across the four checkpoints is at least 2 million and the founder keeps at least 85%. For the loan only, net financing is 68 and the cash checkpoints are 4, 6, 2 and -4. The founder retains 100%, but the final installment cannot be covered. A negative modeled balance shows a funding gap, not that the workshop can actually overdraw.",
    "Ở I2 tính vốn thực nhận bằng =B2+C2-D2; ở J2 tính tiền còn sau khi mua thiết bị bằng =8+I2-72. Chuyển số dư sang từng tháng: K2 = J2+12-F2, L2 = K2+20-G2 và M2 = L2+38-H2. Ở N2 tính tỷ lệ của người sáng lập bằng =1000/(1000+E2). Ở O2 lấy mức tiền thấp nhất bằng =MIN(J2:M2). Sao chép công thức xuống các dòng dưới. Phương án chỉ đạt nếu tại cả bốn mốc còn ít nhất 2 triệu và người sáng lập giữ ít nhất 85%. Chỉ vay thì thực nhận 68, số dư lần lượt 4, 6, 2 và -4. Người sáng lập còn 100% nhưng kỳ cuối không đủ trả nợ. Số âm trong mô hình chỉ ra số tiền còn thiếu, không có nghĩa xưởng được phép chi vượt số dư.",
  ),
  variationTitle: t(
    "A delay can defeat a feasible offer",
    "Khách trả chậm có thể làm phương án đạt yêu cầu bị loại",
  ),
  variation: t(
    "For the combined offer, move 13 of month-2 operating cash to month 3 without changing the debt dates. The four closes become 8, 12, 7 and 25, still within the constraints. Now move 19 instead of 13. Month 2 closes at 1, although month 3 still closes at 25. This misses the buffer by 1. Confirm when the delayed customer is expected to pay and whether that date is credible.",
    "Với phương án kết hợp, dời 13 tiền hoạt động tháng 2 sang tháng 3, giữ nguyên lịch trả nợ. Bốn số dư thành 8, 12, 7 và 25, vẫn đạt yêu cầu. Bây giờ thử dời 19 thay vì 13. Tháng 2 chỉ còn 1 dù tháng 3 vẫn còn 25. Như vậy thấp hơn mức dự phòng yêu cầu 1 triệu. Cần kiểm tra ngày khách dự kiến trả và căn cứ để tin vào ngày đó.",
  ),
  practice: [
    t(
      "Fill in the equity-only and combined offers under the original cash forecast. Show each offer's minimum cash, founder stake and any failed condition. Explain why the equity-only row's higher closing cash cannot override the ownership limit. As a separate test, determine the greatest amount of month-2 cash the combined offer could move to month 3 and still meet the buffer.",
      "Hoàn thành dòng chỉ phát hành cổ phần và dòng kết hợp theo dự báo ban đầu. Ghi mức tiền thấp nhất, tỷ lệ sở hữu của người sáng lập và điều kiện nào không đạt. Giải thích vì sao tiền cuối kỳ cao hơn ở dòng chỉ phát hành không thay thế được yêu cầu về sở hữu. Sau đó tính riêng phương án kết hợp có thể dời tối đa bao nhiêu tiền từ tháng 2 sang tháng 3 mà vẫn giữ được mức dự phòng.",
    ),
    t(
      "Equity only closes at 8, 20, 40 and 78, with a founder stake of 80%, below 85%. The combined offer closes at 8, 12, 20 and 25, with 1,000/1,120 ≈ 89.29% for the founder. Its minimum is 8 and it alone meets both constraints. A delay of up to 18 leaves month 2 at 2; bigger delays fail that checkpoint. This compares feasibility under the stated conditions, not the value of the equity transferred or the lender's return.",
      "Chỉ phát hành thì số dư là 8, 20, 40 và 78; người sáng lập còn 80%, thấp hơn 85%. Phương án kết hợp có số dư 8, 12, 20 và 25; người sáng lập giữ 1.000/1.120 ≈ 89,29%. Tiền thấp nhất là 8 và chỉ phương án này đạt cả hai điều kiện. Dời tối đa 18 thì tháng 2 còn đúng 2; dời hơn thì mốc này không đạt. Đây là so sánh tính khả thi theo điều kiện của bài, không phải định giá phần cổ phần đã bán hay tính lợi nhuận bên cho vay.",
    ),
  ],
  check: [
    t(
      "Why is the loan-only offer infeasible despite keeping all founder shares?",
      "Vì sao phương án chỉ vay không khả thi dù người sáng lập giữ nguyên tỷ lệ?",
    ),
    t(
      "There is a cash shortfall at the last installment.",
      "Đến kỳ trả nợ cuối không đủ tiền.",
    ),
    t(
      "The founder falls below 85% after the loan.",
      "Sau khi vay, người sáng lập nắm dưới 85%.",
    ),
    t(
      "It cannot pay for the equipment on day 0.",
      "Không trả được tiền thiết bị vào ngày 0.",
    ),
  ],
  minutes: 49,
  workshop: true,
});
