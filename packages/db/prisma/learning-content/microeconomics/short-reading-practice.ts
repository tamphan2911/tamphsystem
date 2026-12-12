import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";
import type { Text } from "../uel/types";

type Exercise = { removeHeading?: Text; practice: ReadingPractice };

export const microShortReadingPractice: Readonly<Record<string, Exercise>> = {
  "foundations-margin": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    practice: [
      [
        "Keep the three hourly benefits at 90, 65 and 35 units, but raise the opportunity cost to 70 per hour. List the net benefit of each additional hour, then choose how many hours to study. Would the choice change if you already paid a nonrefundable subscription of 40?",
        "Giữ lợi ích của ba giờ học lần lượt ở mức 90, 65 và 35, nhưng tăng chi phí cơ hội lên 70 mỗi giờ. Tính lợi ích ròng của từng giờ học thêm, rồi chọn số giờ nên học. Nếu đã trả 40 cho gói đăng ký không hoàn tiền thì quyết định có đổi không?",
      ],
      [
        "The net benefits of adding the three hours are +20, −5 and −35. The totals from zero to three hours are 0, 20, 15 and −20, so one hour is best. Subtracting 40 from every option leaves their ranking unchanged. The payment is sunk only if there is no refund or other way to recover it.",
        "Lợi ích ròng của từng giờ tăng thêm lần lượt là +20, −5 và −35. Tổng lợi ích ròng khi học từ 0 đến 3 giờ lần lượt là 0, 20, 15 và −20. Học 1 giờ là tốt nhất. Trừ 40 ở mọi phương án không làm đổi thứ hạng. Đây chỉ là chi phí chìm nếu không thể lấy lại khoản tiền bằng cách hoàn tiền hay cách khác.",
      ],
    ],
  },
  "markets-surplus": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    practice: [
      [
        "Use the diagram above. Suppose a cap permits only 12 hundred meals instead of the equilibrium 24 hundred. Assume the 12 go to buyers with the highest willingness to pay and come from sellers with the lowest marginal costs. At Q = 12 the demand curve is at 14 and supply at 5. At Q = 24 the curves meet at 8. Calculate the gains lost on the trades from Q = 12 to Q = 24. If the price paid by the buyer and received by the seller also changes, why is that price change not itself the same as a loss of total surplus?",
        "Dùng hình phía trên. Giả sử quy định chỉ cho bán 12 trăm suất thay vì mức cân bằng 24 trăm suất. Giả định số suất được phép bán đến tay người sẵn lòng trả cao nhất và do những người bán có chi phí cận biên thấp nhất cung cấp. Tại Q = 12, đường cầu ở mức 14 và đường cung ở mức 5; tại Q = 24, hai đường gặp nhau ở mức 8. Tính phần lợi ích mất đi do các giao dịch từ Q = 12 đến Q = 24 không diễn ra. Nếu giá người mua trả cũng là giá người bán nhận và mức giá này thay đổi, vì sao bản thân thay đổi về giá không đồng nghĩa với mất tổng thặng dư?",
      ],
      [
        "For the omitted trades, the vertical gap falls linearly from 14 − 5 = 9 to zero over 12 quantity units. The lost surplus is ½ × 12 × 9 = 54 area units, or 5.4 million VND. For trades that still take place, the same price change raises one side's surplus by what the other side loses; their combined gain from those trades is unchanged. If the remaining trades are not allocated to the highest-value buyers and lowest-cost sellers, total loss can be larger.",
        "Ở phần giao dịch bị mất, chênh lệch giữa cầu và cung giảm theo đường thẳng từ 14 − 5 = 9 xuống 0 trên khoảng 12 đơn vị lượng. Thặng dư mất đi bằng ½ × 12 × 9 = 54 đơn vị diện tích, tức 5,4 triệu đồng. Với giao dịch vẫn diễn ra, cùng một mức thay đổi giá làm thặng dư của bên này tăng đúng phần bên kia mất; lợi ích gộp của các giao dịch đó không đổi. Nếu những suất còn lại không đến tay người sẵn lòng trả cao nhất hoặc không do người bán có chi phí thấp nhất cung cấp, tổn thất có thể lớn hơn.",
      ],
    ],
  },
  "competition-textbook-competition-output-and-shutdown-v1": {
    practice: [
      [
        "Suppose a price-taking firm can choose only between closing for the day and producing 100 units. At that quantity, the market price is 7 per unit, variable cost is 600 total, and the firm owes an unavoidable fixed cost of 300 either way. Compare daily profit if it opens with daily profit if it stays closed. Is the firm breaking even? What changes if the price falls to 5?",
        "Giả sử doanh nghiệp chấp nhận giá thị trường chỉ có hai lựa chọn: nghỉ một ngày hoặc sản xuất 100 đơn vị. Ở mức sản lượng đó, giá là 7 mỗi đơn vị, tổng chi phí biến đổi là 600, còn chi phí cố định 300 phải trả dù mở hay nghỉ. So sánh lợi nhuận một ngày của hai phương án. Doanh nghiệp có hòa vốn không? Nếu giá giảm còn 5 thì kết quả thế nào?",
      ],
      [
        "At price 7, revenue is 700. Opening gives a profit of 700 − 600 − 300 = −200; closing gives −300. Opening reduces the loss but does not break even. At price 5, opening gives −400, worse than closing. This comparison uses the two available quantities. If the firm could choose other quantities, it would compare its best operating option with closing.",
        "Với giá 7, doanh thu là 700. Mở cửa cho lợi nhuận 700 − 600 − 300 = −200; nghỉ thì lỗ 300. Mở cửa giúp giảm lỗ nhưng chưa hòa vốn. Với giá 5, mở cửa lỗ 400, nhiều hơn nếu nghỉ. Bài này chỉ có hai mức sản lượng để so. Nếu có thể chọn mức khác, doanh nghiệp cần tìm phương án sản xuất có lợi nhất rồi so với tạm ngừng.",
      ],
    ],
  },
  "review-external-cost": {
    removeHeading: ["Change the cleanup cost", "Thử thay chi phí dọn rác"],
    practice: [
      [
        "Keep the next meal's private marginal cost at 12 thousand VND and the buyer's willingness to pay at 14. Reusable packaging reduces the cleanup cost of this meal to one thousand VND. The school also considers charging the stall a fee of one thousand VND per meal. For the next meal, calculate the gain in total surplus if it is sold. Explain why the fee and the cleanup cost do not both enter the social resource cost.",
        "Giữ chi phí cận biên của quầy ở mức 12 nghìn đồng và mức sẵn lòng trả của khách là 14 nghìn cho suất ăn tăng thêm. Hộp tái sử dụng giảm chi phí dọn rác của suất này xuống 1 nghìn. Trường cũng cân nhắc thu quầy 1 nghìn mỗi suất. Nếu bán suất đó, tổng thặng dư tăng bao nhiêu? Vì sao không cộng cả phí lẫn tiền dọn rác vào chi phí nguồn lực của xã hội?",
      ],
      [
        "The resource cost is 12 + 1 = 13 thousand VND, so the sale adds 14 − 13 = one thousand VND of total surplus. The cost of cleanup uses resources. The fee moves one thousand from the stall to the school and affects the stall's decision, but it does not require a second cleanup. The comparison assumes the fee itself has no administrative cost.",
        "Chi phí nguồn lực là 12 + 1 = 13 nghìn đồng, nên giao dịch làm tổng thặng dư tăng 14 − 13 = 1 nghìn. Dọn rác tốn nguồn lực. Tiền phí chuyển 1 nghìn từ quầy sang trường và ảnh hưởng đến quyết định của quầy, nhưng không làm phát sinh thêm một lần dọn rác. Phép so sánh giả định việc thu phí không tốn chi phí quản lý.",
      ],
    ],
  },
};

export function addMicroReadingPractice(
  body: string,
  exercise: Exercise,
  lang: 0 | 1,
) {
  const remove = exercise.removeHeading?.[lang];
  if (remove) {
    const start = body.indexOf(`\n\n## ${remove}\n\n`);
    if (start < 0) return body;
    body = body.slice(0, start);
  }
  return body + "\n\n" + independentPractice(exercise.practice, lang);
}
