import { crowdLesson, t } from "./model";

export const readingLaunchBreakEven = crowdLesson({
  key: "work-backward-from-fixed-cost-to-a-viable-reward-goal",
  title: t(
    "Work backward from the cost to a workable funding goal",
    "Tính ngược từ chi phí để đặt mục tiêu huy động khả thi",
  ),
  concept: t(
    "A displayed goal and an economically viable goal answer different questions. In a one-tier plan, each settled order contributes only its price after fees and variable costs to fixed costs. Work backward to a whole number of orders, then compare that number with verified capacity.",
    "Mục tiêu hiển thị và mức thực sự đủ bù chi phí là hai chuyện khác nhau. Khi chỉ có một gói, mỗi đơn đã thanh toán chỉ góp phần giá còn lại sau phí và biến phí để bù chi phí cố định. Tính ngược ra số đơn nguyên cần có, rồi so với năng lực giao đã kiểm tra.",
  ),
  method: t(
    "A workshop offers one tool kit for 500 thousand VND including delivery. The provider takes 6% of settled gross money. Making and delivering one kit costs 320 thousand, and tooling costs 9,800 thousand once. A supplier confirms capacity for only 64 kits. Assume no refunds or other costs and one paid order per kit.",
    "Xưởng chào một bộ với giá 500 nghìn đồng, đã gồm giao hàng. Đơn vị thanh toán giữ 6% tiền thực thu gộp. Làm và giao mỗi bộ tốn 320 nghìn, làm khuôn một lần tốn 9.800 nghìn. Nhà cung cấp chỉ xác nhận giao được 64 bộ. Giả sử không hoàn tiền, không có chi phí khác và mỗi đơn đã thanh toán ứng với một bộ.",
  ),
  worked: t(
    "Each paid kit yields 500 × (1 − 0.06) − 320 = 150 thousand VND toward tooling. The smallest whole order count is 66: at 65 orders there is 9,750 toward a cost of 9,800, so 65 is not enough. The budget-based gross goal is 66 × 500 = 33,000 thousand. But with the 64-kit cap the maximum gross is 32,000 and the shortfall against tooling is 9,800 − 64 × 150 = 200 thousand. Raising only the advertised goal cannot make that goal deliverable.",
    "Mỗi bộ đã thanh toán để lại 500 × (1 − 0,06) − 320 = 150 nghìn đồng để bù tiền khuôn. Số đơn nguyên nhỏ nhất là 66: với 65 đơn chỉ có 9.750 nghìn cho khoản chi 9.800 nghìn, vẫn chưa đủ. Mục tiêu gộp tính theo chi phí là 66 × 500 = 33.000 nghìn. Nhưng với năng lực 64 bộ, chỉ thu gộp tối đa 32.000 nghìn và còn thiếu 9.800 − 64 × 150 = 200 nghìn tiền khuôn. Chỉ nâng số mục tiêu trên trang không làm xưởng giao được.",
  ),
  variationTitle: t(
    "Reduce the affected cost rather than hiding a shortfall",
    "Giảm đúng khoản chi thay vì che phần thiếu",
  ),
  variation: t(
    "A verified supplier concession lowers tooling to 9,500 thousand with no change to timing. Now 64 × 150 − 9,500 = 100 thousand remains at the original cap; 63 orders would still fall short by 50 thousand. This leaves little room for mistakes. Test a missed order or a higher variable cost separately.",
    "Nhà cung cấp xác nhận giảm tiền khuôn còn 9.500 nghìn và không đổi ngày trả. Với giới hạn cũ, 64 × 150 − 9.500 = 100 nghìn còn lại; nếu chỉ có 63 đơn thì vẫn thiếu 50 nghìn. Biên dự phòng này rất mỏng. Hãy thử riêng trường hợp thiếu một đơn hoặc biến phí tăng.",
  ),
  practice: [
    t(
      "Return to original tooling of 9,800 thousand. The workshop proposes a price of 510 thousand, with the same fee percentage, cost and capacity. Compute the smallest viable paid order count. State what you have not verified.",
      "Quay lại tiền khuôn ban đầu 9.800 nghìn. Xưởng đề xuất giá 510 nghìn, giữ tỷ lệ phí, chi phí và năng lực giao. Tìm số đơn thực thu nhỏ nhất đủ bù chi phí. Nêu điều chưa kiểm chứng.",
    ),
    t(
      "Contribution is 510 × 0.94 − 320 = 159.4 thousand. At 61 orders it is 9,723.4, short of tooling; 62 orders give 9,882.8 and fit capacity. The new price does not prove 62 buyers will pay or that cash arrives before tooling is due.",
      "Mỗi đơn còn 510 × 0,94 − 320 = 159,4 nghìn. 61 đơn góp 9.723,4 nghìn, chưa đủ tiền khuôn; 62 đơn góp 9.882,8 nghìn và không vượt năng lực. Giá mới chưa chứng minh có 62 người trả tiền hoặc tiền về trước hạn làm khuôn.",
    ),
  ],
  check: [
    t(
      "If breakeven requires 66 paid units and the confirmed capacity is 64, what does that tell you?",
      "Nếu phải bán 66 bộ mới hòa vốn nhưng năng lực đã xác nhận chỉ 64, kết luận gì?",
    ),
    t(
      "The promised offer is infeasible under these assumptions without changing a relevant term.",
      "Với các giả định này, phương án không khả thi nếu không đổi một điều kiện liên quan.",
    ),
    t(
      "Use 64 as the goal and count unpaid pledges as income.",
      "Đặt mục tiêu 64 rồi tính cam kết chưa trả là tiền thu.",
    ),
    t(
      "A bigger displayed pledge goal creates the missing production slots.",
      "Nâng mục tiêu hiển thị sẽ tạo thêm suất sản xuất.",
    ),
  ],
  minutes: 37,
});
