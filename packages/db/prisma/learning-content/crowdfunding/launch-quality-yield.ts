import { crowdLesson, t } from "./model";

export const readingLaunchQualityYield = crowdLesson({
  key: "plan-production-slots-for-accepted-not-attempted-kits",
  title: t(
    "A batch of 110 attempts may not deliver 110 usable kits",
    "Làm 110 bộ chưa chắc có 110 bộ đạt để giao",
  ),
  concept: t(
    "Production attempts, units passing inspection and paid orders are different counts. Plan a yield scenario before committing a delivery cap, and show what the cap costs if some units fail. Scaling expected yield is not a guarantee of the exact number passing.",
    "Số bộ đưa vào làm, số đạt kiểm tra và số đơn đã trả là ba số khác nhau. Trước khi chốt giới hạn nhận đơn, lập kịch bản tỷ lệ đạt và tính chi phí khi một số bộ không đạt. Nhân theo tỷ lệ dự kiến không bảo đảm đúng số bộ sẽ qua kiểm tra.",
  ),
  method: t(
    "A tool-kit shop can attempt up to 110 units before dispatch. Assume 90% pass in the base scenario and 85% in stress. Each attempt costs 280 thousand VND, whether it passes or not. For a deterministic capacity scenario only, take the whole number at or below attempts times yield. Each paid reward needs one passing kit.",
    "Xưởng làm tối đa 110 bộ trước lúc gửi. Giả định tỷ lệ đạt 90% ở kịch bản cơ sở và 85% ở kịch bản bất lợi. Mỗi bộ đưa vào làm tốn 280 nghìn đồng, dù đạt hay không. Để tính năng lực theo giả định cố định, lấy phần nguyên không vượt số bộ làm nhân tỷ lệ đạt. Mỗi đơn đã trả cần một bộ đạt.",
  ),
  worked: t(
    "| Scenario | Attempts | Passing kits at assumed yield | Can fulfill 96 paid rewards? |\n| --- | ---: | ---: | --- |\n| Base | 110 | floor(110 × 90%) = 99 | Yes, 3 spare |\n| Stress | 110 | floor(110 × 85%) = 93 | No, short 3 |\n\nProducing 110 costs 30,800 thousand in either scenario. Dividing by passing kits gives about 311.11 or 331.18 thousand per passing kit, before packaging and shipping. Under the stress assumption, 96 passing kits would require at least 113 attempts because 112 × 0.85 = 95.2. The original capacity does not allow it.",
    "| Kịch bản | Số bộ đưa vào làm | Số bộ đạt theo giả định | Có giao đủ 96 đơn đã trả không? |\n| --- | ---: | ---: | --- |\n| Cơ sở | 110 | Phần nguyên của 110 × 90% = 99 | Có, dư 3 |\n| Bất lợi | 110 | Phần nguyên của 110 × 85% = 93 | Không, thiếu 3 |\n\nLàm 110 bộ tốn 30.800 nghìn ở cả hai kịch bản. Chia cho số bộ đạt thì chi phí khoảng 311,11 hoặc 331,18 nghìn mỗi bộ đạt, chưa gồm đóng gói và giao. Theo giả định bất lợi, để có 96 bộ đạt cần làm ít nhất 113 vì 112 × 0,85 = 95,2. Năng lực ban đầu không đáp ứng.",
  ),
  variationTitle: t(
    "Use a conservative cap rather than counting spare units twice",
    "Đặt giới hạn thận trọng, không tính bộ dự phòng hai lần",
  ),
  variation: t(
    "If the workshop wants to keep two passing kits for replacements even in the stress scenario, the planning cap is 93 − 2 = 91 paid rewards. Do not list those last two as sellable as well as available for replacements. Retest both the economics and actual inspection evidence before increasing the cap.",
    "Nếu muốn giữ hai bộ đạt để đổi hàng ngay cả trong kịch bản bất lợi, giới hạn là 93 − 2 = 91 đơn đã trả. Không vừa bán hai bộ cuối vừa tính làm hàng đổi. Trước khi nâng giới hạn, kiểm tra lại chi phí và kết quả kiểm tra chất lượng thật.",
  ),
  practice: [
    t(
      "Another line can attempt 104 kits at an assumed 88% passing rate. How many passing units should its capacity scenario count? Could it keep three replacements and offer 90 paid rewards?",
      "Dây chuyền khác làm được 104 bộ với tỷ lệ đạt giả định 88%. Kịch bản tính được bao nhiêu bộ đạt? Có thể vừa giữ ba bộ đổi hàng vừa nhận 90 đơn trả tiền không?",
    ),
    t(
      "Floor(104 × 0.88) = 91 passing. Only 88 can be promised after reserving three. A 90-order offer exceeds the stated scenario cap by two.",
      "Lấy phần nguyên của 104 × 0,88, được 91 bộ đạt. Giữ ba bộ thì chỉ hứa 88. Chào 90 đơn vượt giới hạn kịch bản hai bộ.",
    ),
  ],
  check: [
    t(
      "Which quantity should determine how many deliverable rewards can be promised?",
      "Nên dùng số nào để đặt giới hạn phần thưởng có thể giao?",
    ),
    t(
      "Kits expected to pass by the deadline, less any separately reserved replacements.",
      "Số bộ dự kiến đạt trước hạn trừ phần giữ riêng để đổi hàng.",
    ),
    t(
      "Every attempted kit, including failed ones.",
      "Mọi bộ đưa vào làm, kể cả không đạt.",
    ),
    t(
      "Orders on the waitlist regardless of delivery capacity.",
      "Số người trong danh sách quan tâm, không xét năng lực giao.",
    ),
  ],
  minutes: 35,
});
