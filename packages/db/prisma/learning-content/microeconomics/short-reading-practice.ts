import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";
import type { Text } from "../uel/types";

type Exercise = {
  removeHeading?: Text;
  keepFurtherReading?: true;
  practice: ReadingPractice;
};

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
  "consumer-preferences": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    keepFurtherReading: true,
    practice: [
      [
        "Continue the worked example: total utility from three cups is 26, from four cups is 28, and from five cups is 27. Calculate marginal utility for the fourth and fifth cups. Does the highest total utility in this table tell you what the consumer can afford?",
        "Tiếp tục ví dụ: tổng thỏa dụng khi uống 3 cốc là 26, khi uống 4 cốc là 28, và khi uống 5 cốc là 27. Tính thỏa dụng cận biên của cốc thứ tư và thứ năm. Mức tổng thỏa dụng cao nhất trong bảng có cho biết người tiêu dùng mua được bao nhiêu cốc không?",
      ],
      [
        "The fourth cup adds 2 utility units; the fifth adds −1. Four cups give the highest total utility in this small table. Whether four are affordable depends on the budget and prices, which the utility table does not show. Comparing alternatives also requires keeping track of what must be given up to buy another cup.",
        "Cốc thứ tư làm thỏa dụng tăng 2 đơn vị; cốc thứ năm làm giảm 1 đơn vị. Bốn cốc cho tổng thỏa dụng cao nhất trong bảng này. Có mua được bốn cốc hay không còn tùy ngân sách và giá; bảng thỏa dụng không cho biết hai thông tin đó. Khi so các phương án, cần tính cả thứ phải từ bỏ để mua thêm một cốc.",
      ],
    ],
  },
  "foundations-ppf": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    keepFurtherReading: true,
    practice: [
      [
        "Use straight segments between the points in the graph. At 15 bags of rice, what is the largest feasible number of vegetable baskets? Classify the combinations (15, 21) and (25, 5) as on, inside or outside the frontier. Distinguish moving along the curve from expanding what can be produced.",
        "Dùng các đoạn thẳng nối những điểm trên hình. Khi làm 15 bao gạo, tối đa có thể làm bao nhiêu giỏ rau? Xác định hai phương án (15, 21) và (25, 5) nằm trên, trong hay ngoài đường giới hạn. Phân biệt di chuyển dọc đường với việc mở rộng khả năng sản xuất.",
      ],
      [
        "Halfway from 10 to 20 bags, the vegetable limit is halfway from 25 to 15, or 20 baskets, so (15, 21) is outside. At 25 bags the limit is 7.5, so (25, 5) is inside and not productively efficient. Assume the plotted quantities can be divided. Moving along the same curve reallocates existing resources; better technology or more resources can change the frontier itself.",
        "15 bao gạo nằm giữa 10 và 20, nên giới hạn rau nằm giữa 25 và 15, bằng 20 giỏ. Điểm (15, 21) ở ngoài. Tại 25 bao, giới hạn là 7,5 giỏ; (25, 5) ở trong và chưa đạt hiệu quả sản xuất. Bài này giả định sản lượng trên hình có thể chia nhỏ. Di chuyển dọc đường chỉ phân bổ lại nguồn lực hiện có; công nghệ tốt hơn hoặc thêm nguồn lực có thể làm chính đường giới hạn thay đổi.",
      ],
    ],
  },
  "markets-market-boundary": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    keepFurtherReading: true,
    practice: [
      [
        "Start with Qd = 40 − 2P and P = 8. In case A the price changes to 12, with no other change. In case B the price stays at 8, but more customers enter and demand becomes Qd = 44 − 2P. Calculate the quantity demanded in each case and decide which case shifts the demand curve.",
        "Bắt đầu với Qd = 40 − 2P và P = 8. Ở trường hợp A, giá tăng lên 12 và không có thay đổi nào khác. Ở trường hợp B, giá vẫn bằng 8, nhưng có thêm khách nên hàm cầu thành Qd = 44 − 2P. Tính lượng cầu ở mỗi trường hợp và xác định trường hợp nào làm đường cầu dịch chuyển.",
      ],
      [
        "Initial demand at P = 8 is 24 hundred meals. Case A gives 16 hundred: the own price changes, so the point moves along the original curve. Case B gives 28 hundred at the original price. At every given price in the shared positive-quantity portion, buyers want four hundred more meals, so the demand curve shifts right.",
        "Ban đầu, tại P = 8, lượng cầu là 24 trăm suất. Trường hợp A còn 16 trăm: giá của chính mặt hàng thay đổi nên điểm di chuyển dọc đường cầu cũ. Trường hợp B lên 28 trăm ngay tại giá cũ. Ở các mức giá mà cả hai hàm đều cho lượng dương, khách muốn mua thêm 4 trăm suất tại mỗi mức giá nên đường cầu dịch sang phải.",
      ],
    ],
  },
  "markets-price-elasticity": {
    removeHeading: ["Try a variation", "Tự áp dụng"],
    keepFurtherReading: true,
    practice: [
      [
        "On the same linear demand curve as the example, compare (P, Q) = (4, 80) and (6, 60). Compute midpoint price elasticity, classify this interval and calculate the change in total revenue as price rises. Why does this not contradict the different revenue result from 6 to 8?",
        "Trên cùng đường cầu tuyến tính trong ví dụ, so sánh hai điểm (P, Q) = (4, 80) và (6, 60). Tính độ co giãn theo giá bằng phương pháp trung điểm, phân loại đoạn này và tính mức thay đổi tổng doanh thu khi giá tăng. Vì sao kết quả không mâu thuẫn với mức thay đổi doanh thu khi giá tăng từ 6 lên 8?",
      ],
      [
        "Quantity changes by −20/70 and price by 2/5, so elasticity is −5/7 ≈ −0.71. This interval is inelastic. Revenue rises from 320 to 360 as the price effect outweighs the quantity effect. From 6 to 8 the same decrease of 20 is a larger fraction of midpoint quantity, while the same increase of 2 is a smaller fraction of midpoint price. Linear slope does not imply uniform elasticity.",
        "Lượng thay đổi −20/70, còn giá thay đổi 2/5, nên độ co giãn là −5/7 ≈ −0,71. Đoạn này kém co giãn. Doanh thu tăng từ 320 lên 360 vì tác động của giá lớn hơn tác động của lượng. Trên đoạn giá từ 6 đến 8, mức giảm 20 chiếm tỷ lệ lớn hơn so với lượng ở trung điểm, còn mức tăng 2 chiếm tỷ lệ nhỏ hơn so với giá ở trung điểm. Độ dốc không đổi không có nghĩa độ co giãn không đổi.",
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
    const end = exercise.keepFurtherReading
      ? body.indexOf(lang ? "\n\nĐọc thêm:" : "\n\nFurther reading:", start)
      : -1;
    if (exercise.keepFurtherReading && end < 0) return body;
    if (end >= 0)
      return (
        body.slice(0, start) +
        "\n\n" +
        independentPractice(exercise.practice, lang) +
        body.slice(end)
      );
    body = body.slice(0, start);
  }
  return body + "\n\n" + independentPractice(exercise.practice, lang);
}
