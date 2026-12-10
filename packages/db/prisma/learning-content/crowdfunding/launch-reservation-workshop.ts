import { crowdLesson, crowdPractice, t } from "./model";

export const reservationFile =
  crowdPractice + "/production-reservation-tiers.csv";

export const readingLaunchReservationWorkshop = crowdLesson({
  key: "rebuild-a-reward-mix-under-two-launch-constraints",
  title: t(
    "Rebuild a launch mix that fits both capacity and cost",
    "Điều chỉnh cơ cấu gói để đủ năng lực giao và đủ bù chi phí",
  ),
  concept: t(
    "Treat a proposed tier mix as an allocation of production slots and as a cash budget. A feasible plan must satisfy both. Here you are setting the caps before the campaign opens, so you can redesign the offer; you are not canceling orders already promised.",
    "Cơ cấu các gói vừa là cách chia suất sản xuất, vừa là kế hoạch thu chi. Phương án chỉ khả thi khi đáp ứng cả hai. Bạn đặt giới hạn trước khi mở chiến dịch nên được sửa cách chào gói; đây không phải hủy các đơn đã hứa giao.",
  ),
  method: t(
    "Open the [reservation tiers CSV](" +
      reservationFile +
      ") in a spreadsheet. There are three reward tiers. Prices include shipping; the workshop pays all costs. Use 290 thousand VND to produce each kit, 5% fees on gross collected, 10,500 thousand in fixed costs, and a deadline cap of 100 kits. Assume every proposed order is paid, no refunds, and shipping cost per order as listed. Treat these as scenarios, not demand estimates.",
    "Mở [CSV các gói dự kiến](" +
      reservationFile +
      ") trong bảng tính. Có ba gói phần thưởng. Giá đã gồm phí vận chuyển, xưởng trả mọi chi phí. Dùng chi phí làm mỗi bộ là 290 nghìn đồng, phí nền tảng 5% trên số thực thu gộp, chi phí cố định 10.500 nghìn và giới hạn 100 bộ trước hạn. Giả sử mọi đơn dự kiến đều thanh toán, không hoàn tiền, và phí vận chuyển mỗi đơn đúng như trong tệp. Đây là kịch bản, không phải dự báo nhu cầu.",
  ),
  worked: t(
    "Columns A–E contain tier, kits per order, gross price, shipping per order and proposed orders. In F2 compute kits reserved with =B2*E2. In G2 calculate net contribution per order with =C2*(1-5%)-B2*290-D2. In H2 compute the tier contribution with =G2*E2. Fill through row 4. Sum F and H; subtract the fixed cost of 10,500 from the sum of H. The per-order contributions are 135.5, 181, and 238 thousand. The proposed mix uses 104 kits and leaves 961 thousand after fixed costs, but does not fit the deadline. Reduce pair orders from 18 to 16: the revised totals are 100 kits and 599 thousand left. Record capacity and money on separate lines.",
    "Cột A–E là tên gói, số bộ mỗi đơn, giá gộp, phí vận chuyển mỗi đơn và số đơn dự kiến. Ở F2 tính số bộ phải giữ chỗ bằng =B2*E2. Ở G2 tính số tiền mỗi đơn còn lại để bù chi phí cố định bằng =C2*(1-5%)-B2*290-D2. Ở H2 tính số tiền của cả gói bằng =G2*E2. Kéo công thức đến dòng 4. Cộng riêng cột F và H; lấy tổng H trừ 10.500 nghìn chi phí cố định. Mỗi đơn của ba gói lần lượt còn 135,5; 181; 238 nghìn. Phương án ban đầu cần 104 bộ, còn 961 nghìn sau chi phí cố định nhưng không giao kịp theo giới hạn. Giảm gói hai bộ từ 18 xuống 16 đơn: cần đúng 100 bộ và còn 599 nghìn. Ghi kết quả năng lực và kết quả tiền trên hai dòng riêng.",
  ),
  variationTitle: t(
    "A realistic cost change can overturn a feasible mix",
    "Thay đổi chi phí có thể làm phương án không còn khả thi",
  ),
  variation: t(
    "Increase production cost to 300 thousand per kit in a copy of the 100-kit plan. That takes another 1,000 thousand in total, so the result turns from +599 to −401. More orders at the original deadline are not an option. Compare revising the offer, obtaining a verified saving, or waiting for better production terms.",
    "Trên bản sao phương án 100 bộ, tăng chi phí sản xuất lên 300 nghìn mỗi bộ. Tổng chi tăng 1.000 nghìn nên kết quả từ +599 thành −401. Không thể cứ nhận thêm đơn với hạn giao cũ. Hãy cân nhắc sửa gói chào, tìm khoản tiết kiệm có căn cứ hoặc chờ điều kiện sản xuất tốt hơn.",
  ),
  practice: [
    t(
      "Return to the original prices and costs. Instead of reducing pair orders, reduce the original triple orders from six to four, keeping the other counts. Submit both feasible plans, their unused slots and their net budget results. Is either plan guaranteed to sell?",
      "Quay lại giá và chi phí ban đầu. Thay vì giảm gói hai bộ, giảm gói ba bộ từ sáu còn bốn đơn, giữ nguyên hai gói kia. Nộp hai phương án phù hợp, số suất chưa dùng và kết quả ngân sách ròng. Có bảo đảm phương án nào bán đủ số dự kiến không?",
    ),
    t(
      "Reducing triples uses 98 kits, leaves two slots, and retains 485 thousand after fixed costs. Reducing pairs uses 100 kits, leaves no slot, and retains 599 thousand. Either could be proposed depending on buffer and sales assumptions; the inputs do not establish actual demand.",
      "Giảm gói ba bộ cần 98 bộ, còn hai suất và dư 485 nghìn sau chi phí cố định. Giảm gói hai bộ cần 100 bộ, hết suất và dư 599 nghìn. Có thể đề xuất một trong hai tùy khoảng dự phòng và giả định bán hàng; dữ liệu chưa chứng minh nhu cầu thực tế.",
    ),
  ],
  check: [
    t(
      "Why is the original proposed mix not acceptable even though it shows a cash surplus?",
      "Vì sao không nên chọn phương án ban đầu dù tính ra dư tiền?",
    ),
    t(
      "It promises more kits than the workshop can finish by the deadline.",
      "Nó cam kết nhiều bộ hơn số xưởng làm xong trước hạn.",
    ),
    t(
      "Every launch must break even exactly.",
      "Mọi chiến dịch bắt buộc phải hòa vốn đúng bằng 0.",
    ),
    t(
      "A fee must be charged separately instead of deducted.",
      "Phí bắt buộc phải thu riêng, không được trừ.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
