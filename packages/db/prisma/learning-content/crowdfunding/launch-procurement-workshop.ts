import { crowdLesson, crowdPractice, t } from "./model";

export const procurementCalendarFile =
  crowdPractice + "/campaign-procurement-calendar.csv";

export const readingLaunchProcurementWorkshop = crowdLesson({
  key: "compare-positive-budgets-with-day-by-day-financing",
  title: t(
    "Choose a profitable campaign that can also pay on time",
    "Chọn phương án vừa dư tiền vừa trả được đúng hạn",
  ),
  concept: t(
    "A feasible launch must pass demand, stock and cash checks. A positive campaign remainder does not pay a bill that falls before money arrives. Decide using the verified payment calendar, then stress one uncertain date without pretending the original budget changed.",
    "Phương án mở chiến dịch phải đạt điều kiện về đơn, hàng và tiền. Kết quả cuối kỳ dương không trả được hóa đơn đến hạn trước lúc nhận tiền. Hãy quyết định theo lịch đã xác minh rồi thử dời một mốc chưa chắc chắn, không giả vờ tổng ngân sách đã đổi.",
  ),
  method: t(
    "Open the [campaign procurement calendar](" +
      procurementCalendarFile +
      "). The two rows are alternative plans, not simultaneous orders. All amounts are thousand VND. Each collected order needs one usable kit. Production is the larger of paid orders and the supplier minimum, and may not exceed capacity. Both plans exceed the minimum collected goal of 45,000 at the listed paid-order inputs. These inputs are scenarios, not forecasts. There is no sale of spare stock, cancellation or refund. The platform deducts 5% of collected funds and pays the rest on day 8. Opening reserve is 7,000; the supplier deposit is paid day 2, supplier balance day 10, and shipping and 10,000 fixed costs day 13.",
    "Mở [CSV lịch mua hàng và dòng tiền](" +
      procurementCalendarFile +
      "). Hai dòng là hai phương án loại trừ nhau, không phải đơn đặt đồng thời. Mọi số tiền tính bằng nghìn đồng. Mỗi đơn đã thu cần một bộ đạt. Số mua là số lớn hơn giữa số đơn đã trả và mức tối thiểu nhà cung cấp, không vượt năng lực. Cả hai đều vượt mục tiêu thực thu 45.000 với số đơn ghi trong tệp. Đây là kịch bản, không phải dự báo. Không bán hàng dư, không hủy hay hoàn. Nền tảng trừ 5% trên tiền thu rồi chuyển phần còn lại ngày 8. Đầu kỳ có 7.000 dự phòng; trả cọc nhà cung cấp ngày 2, trả nốt ngày 10, trả tiền giao và 10.000 chi cố định ngày 13.",
  ),
  worked: t(
    "In the two input rows, B is price, C paid orders, D supplier minimum, E unit cost, F shipping per order, G deposit, H capacity. Set I2 = MAX(C2,D2) for kits bought, J2 = B2*C2*95% for cash paid out, K2 = I2*E2 for factory cost, and L2 = J2-K2-F2*C2-10000 for campaign remainder before the opening reserve. Fill down. The minimum plan buys 100 and leaves 3,480; the flexible plan buys 88 and leaves 3,090.\n\n| Day and movement | Minimum plan balance | Flexible plan balance |\n| --- | ---: | ---: |\n| Day 0: opening reserve | 7,000 | 7,000 |\n| Day 2: deposit | −1,200 | 1,000 |\n| Day 8: net payout | 42,500 | 44,890 |\n| Day 10: supplier balance, excluding deposit already paid | 23,700 | 23,170 |\n| Day 13: shipping and fixed costs | 10,480 | 10,090 |\n\nAlways subtract only the unpaid supplier balance on day 10. The minimum plan leaves more after costs but needs 1,200 additional funding by day 2; only the flexible plan passes under the assumed dates and existing reserve. A negative running balance means the plan cannot operate as scheduled.",
    "Ở hai dòng đầu vào, B là giá, C số đơn đã thu, D mức đặt tối thiểu, E giá mỗi bộ, F chi phí giao mỗi đơn, G tiền cọc, H năng lực. Tại I2 nhập =MAX(C2,D2) để tính số bộ mua, J2 = B2*C2*95% là tiền nền tảng chuyển, K2 = I2*E2 là tiền nhà cung cấp, L2 = J2-K2-F2*C2-10000 là tiền chiến dịch còn lại chưa tính dự phòng đầu kỳ. Kéo xuống. Phương án đặt tối thiểu mua 100 bộ và còn 3.480; phương án linh hoạt mua 88 và còn 3.090.\n\n| Ngày và khoản phát sinh | Số dư phương án tối thiểu | Số dư phương án linh hoạt |\n| --- | ---: | ---: |\n| Ngày 0: dự phòng đầu kỳ | 7.000 | 7.000 |\n| Ngày 2: đặt cọc | −1.200 | 1.000 |\n| Ngày 8: nền tảng chuyển ròng | 42.500 | 44.890 |\n| Ngày 10: trả nốt nhà cung cấp, không trừ lại cọc | 23.700 | 23.170 |\n| Ngày 13: giao hàng và chi phí cố định | 10.480 | 10.090 |\n\nNgày 10 chỉ trừ phần còn nợ nhà cung cấp. Phương án đặt tối thiểu để lại nhiều tiền hơn sau chi phí nhưng cần thêm 1.200 trước ngày 2; với lịch giả định và dự phòng sẵn có, chỉ phương án linh hoạt trả đúng hạn. Số dư âm biểu thị không thực hiện được như lịch, không phải được phép chi âm.",
  ),
  variationTitle: t(
    "Stress the timing of a single receipt",
    "Thử độ nhạy khi một khoản thu về muộn",
  ),
  variation: t(
    "If the flexible plan payout arrives on day 12 rather than day 8, do not move its bills. Day 10 becomes 7,000 − 27,720 = −20,720. Its final balance stays 10,090. Ask who can commit bridging cash and on what date; the original surplus is not evidence that the bridge exists.",
    "Nếu tiền của phương án linh hoạt về ngày 12 thay vì ngày 8, không tự dời hóa đơn. Ngày 10 thành 7.000 − 27.720 = −20.720. Cuối kỳ vẫn 10.090. Cần hỏi ai có thể cam kết vốn bù thiếu và vào ngày nào; số dư cuối dương không chứng minh có nguồn bù.",
  ),
  practice: [
    t(
      "Return to day-8 payout. A revised quote lowers the minimum plan's deposit to 6,500 with the same total cost and all other terms unchanged. Build the changed balances and decide whether both plans now fit. Explain the remaining risk if this is only an unsigned quote.",
      "Quay lại tiền về ngày 8. Báo giá sửa giảm cọc phương án đặt tối thiểu còn 6.500, giữ nguyên tổng chi và các điều kiện khác. Lập số dư mới và xét cả hai có trả được đúng hạn không. Nêu rủi ro nếu báo giá chưa được xác nhận.",
    ),
    t(
      "The minimum plan leaves 500 on day 2 and 44,200 on day 8. Days 10 and 13 remain 23,700 and 10,480. Both plans pass these assumptions; without a confirmed change use the original deposit and record the 1,200 gap instead of calling the problem resolved.",
      "Phương án đặt tối thiểu còn 500 ở ngày 2 và 44.200 ở ngày 8. Ngày 10 và 13 vẫn là 23.700 và 10.480. Cả hai đạt theo giả định; nếu chưa xác nhận giảm cọc thì dùng số cọc cũ và vẫn ghi thiếu 1.200, không coi đã giải quyết.",
    ),
  ],
  check: [
    t(
      "Which plan can pay the original day-2 deposit without a new source of funds?",
      "Phương án nào trả được tiền cọc ngày 2 theo báo giá gốc mà không cần thêm vốn?",
    ),
    t(
      "Flexible order, with 1,000 thousand still available afterward.",
      "Đặt linh hoạt, sau trả cọc còn 1.000 nghìn.",
    ),
    t(
      "Minimum order, because its final cash balance is larger.",
      "Đặt tối thiểu, vì số dư cuối kỳ lớn hơn.",
    ),
    t(
      "Both plans, because their eventual budgets are positive.",
      "Cả hai vì ngân sách cuối cùng đều dương.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
