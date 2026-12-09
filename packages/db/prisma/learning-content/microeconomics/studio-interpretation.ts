import { independentPractice } from "../reading-structure";
import { microStudios } from "../studios/economics";
import { labData, studioNumber } from "../studios/model";
import type { LocalText } from "./types";

const p = (en: string, vi: string): LocalText => [en, vi];
type Lesson = {
  predict: LocalText;
  work: LocalText;
  task: LocalText;
  answer: LocalText;
  expected: readonly [number, number, number];
};

export const studioInterpretations = {
  "micro-budget-time": {
    predict: p(
      "Keep five study hours and pay of 40 thousand VND per hour fixed. In the first tab, two study hours are outside the paid shift; in the second, four are outside. Predict how many paid hours each schedule replaces before comparing the tabs.",
      "Giữ nguyên năm giờ học và tiền công 40 nghìn đồng mỗi giờ. Ở thẻ đầu, hai giờ học nằm ngoài ca làm; ở thẻ thứ hai có bốn giờ ngoài ca. Trước khi so hai thẻ, hãy dự đoán mỗi lịch làm mất bao nhiêu giờ có lương.",
    ),
    work: p(
      "Paid hours forgone fall from 5 − 2 = 3 to 5 − 4 = 1. At 40 per hour, forgone pay falls from 120 to 40 thousand VND. Study time is unchanged; only its timing changes. This is the cash cost of displaced work, not the value of studying or the cost of giving up leisure.",
      "Số giờ làm bị mất giảm từ 5 − 2 = 3 xuống 5 − 4 = 1. Với tiền công 40 nghìn mỗi giờ, thu nhập bị mất giảm từ 120 xuống 40 nghìn đồng. Tổng giờ học không đổi, chỉ đổi giờ học. Đây là khoản tiền công bị mất, chưa tính giá trị buổi học hay thời gian nghỉ ngơi bị bỏ qua.",
    ),
    task: p(
      "For the weekend case, find how much paid work the four-hour study session replaces and compute the lost pay. Now suppose the employer lets the student make up one of those paid hours later without giving up anything else. Recompute the net loss. Why should the original check still use the larger amount?",
      "Với ca cuối tuần, tính số giờ làm bị mất do buổi học bốn giờ và số tiền công tương ứng. Sau đó giả sử được làm bù một giờ mà không phải bỏ việc nào khác. Tính lại số tiền thực sự mất. Vì sao câu kiểm tra dữ kiện gốc vẫn dùng số tiền lớn hơn?",
    ),
    answer: p(
      "Three hours overlap, so the original lost pay is 3 × 65 = 195 thousand VND. Making up one reduces the loss to 2 × 65 = 130. The check uses 195 because the original case does not allow work to be rescheduled. A make-up shift that displaces another valuable activity would need a separate comparison.",
      "Có ba giờ trùng ca, nên khoản mất ban đầu là 3 × 65 = 195 nghìn đồng. Làm bù một giờ thì chỉ mất 2 × 65 = 130 nghìn. Câu kiểm tra dùng 195 vì tình huống gốc chưa cho phép làm bù. Nếu làm bù cũng khiến phải bỏ một việc có giá trị, cần so thêm phần đánh đổi đó.",
    ),
    expected: [120, 40, 195],
  },
  "micro-elastic-revenue": {
    predict: p(
      "Both tabs have a new price of 12 thousand VND and old revenue of 1,000 thousand VND. New sales are 70 in one case and 95 in the other. Predict which case earns more than the old revenue. So far we have only a revenue comparison, not all the price and quantity pairs needed for elasticity.",
      "Cả hai thẻ đều có giá mới 12 nghìn đồng và doanh thu cũ 1.000 nghìn. Lượng bán mới lần lượt là 70 và 95. Hãy dự đoán trường hợp nào vượt doanh thu cũ. Hiện ta chỉ đủ dữ kiện so doanh thu, chưa có đủ hai cặp giá và lượng để tính độ co giãn.",
    ),
    work: p(
      "New revenue is 12 × 70 = 840 in the first case and 12 × 95 = 1,140 in the second. Subtract 1,000 to get −160 and +140 thousand VND. At the new price, at least 84 whole sales are needed to reach the old revenue. Higher revenue does not establish higher profit without costs.",
      "Doanh thu mới là 12 × 70 = 840 ở trường hợp đầu và 12 × 95 = 1.140 ở trường hợp sau. Trừ 1.000 được −160 và +140 nghìn đồng. Ở giá mới, phải bán ít nhất 84 đơn vị nguyên mới đạt doanh thu cũ. Doanh thu tăng chưa chắc lợi nhuận tăng nếu chưa xét chi phí.",
    ),
    task: p(
      "For the ticket case, compute new revenue and its change. Then suppose the old revenue came from 160 tickets at 15 thousand VND and demand did not shift. Compute midpoint price elasticity from (15, 160) to (18, 125). Could the same calculation identify the response to price alone if the event also changed venues?",
      "Với ví dụ bán vé, tính doanh thu mới và mức thay đổi. Sau đó giả sử doanh thu cũ đến từ 160 vé giá 15 nghìn đồng và đường cầu không đổi. Tính độ co giãn theo phương pháp trung điểm từ (15, 160) đến (18, 125). Nếu sự kiện cùng lúc đổi địa điểm, phép tính có còn tách riêng tác động của giá không?",
    ),
    answer: p(
      "New revenue is 18 × 125 = 2,250, a fall of 150 thousand VND. The midpoint quantity change is −35/142.5; the price change is 3/16.5. Their ratio has magnitude about 1.35, so this interval is elastic under the no-shift assumption. A different venue could shift demand; these two observations would no longer isolate a price response.",
      "Doanh thu mới là 18 × 125 = 2.250, giảm 150 nghìn đồng. Mức thay đổi lượng theo trung điểm là −35/142,5; mức thay đổi giá là 3/16,5. Chia hai tỷ lệ rồi lấy trị tuyệt đối được khoảng 1,35. Cầu co giãn trên đoạn này nếu đường cầu giữ nguyên. Đổi địa điểm có thể làm cầu dịch chuyển, nên hai quan sát không còn tách riêng tác động của giá.",
    ),
    expected: [-160, 140, -150],
  },
  "micro-budget-slack": {
    predict: p(
      "Income is 180 thousand VND and spending on X is 65 in both tabs. Change only spending on Y from 85 to 115. Predict whether each basket is inside the budget or exactly uses it. The tabs report spending on each good, not its unit price.",
      "Thu nhập 180 nghìn đồng và chi cho X là 65 nghìn ở cả hai thẻ. Chỉ đổi mức chi cho Y từ 85 lên 115. Dự đoán giỏ nào còn dư tiền và giỏ nào dùng hết ngân sách. Các thẻ cho tổng chi của từng món, không phải giá mỗi đơn vị.",
    ),
    work: p(
      "The first basket costs 65 + 85 = 150, leaving 30. The second costs 65 + 115 = 180, leaving zero. Both are affordable; only the second is on the budget line. Neither result says which basket is preferred. That requires information about the quantities and preferences, not just how much was spent.",
      "Giỏ đầu tốn 65 + 85 = 150, còn 30 nghìn. Giỏ sau tốn 65 + 115 = 180, không còn dư. Cả hai đều mua được, nhưng chỉ giỏ sau nằm trên đường ngân sách. Chưa biết người mua thích giỏ nào hơn: cần biết số lượng và sở thích, không chỉ số tiền đã chi.",
    ),
    task: p(
      "In the third tab, income is 160 and spending on X and Y is 75 and 110. Find the shortfall. Holding X fixed, find the largest spending on Y that fits. Compare two changes to the original basket: a 20-thousand increase in income, or a discount that reduces the cost of Y by 30.",
      "Ở thẻ thứ ba, thu nhập là 160, chi cho X và Y lần lượt là 75 và 110 nghìn. Tính số tiền thiếu. Giữ X nguyên, tìm mức chi lớn nhất cho Y mà vẫn đủ tiền. So hai thay đổi với giỏ gốc: thu nhập tăng 20 nghìn hoặc được giảm 30 nghìn tiền mua Y.",
    ),
    answer: p(
      "The original balance is 160 − 75 − 110 = −25. The largest affordable spending on Y is 85. Raising income by 20 still leaves a shortfall of 5, whereas reducing Y's cost by 30 leaves 5 unspent. The discount makes this basket affordable; it does not prove it is the best basket.",
      "Ngân sách còn lại ban đầu là 160 − 75 − 110 = −25; tức thiếu 25 nghìn. Mức chi tối đa cho Y là 85 nghìn. Thu nhập tăng 20 thì vẫn thiếu 5; giảm giá Y đi 30 thì còn dư 5. Giảm giá giúp mua được giỏ này, chưa chứng minh đây là giỏ tốt nhất.",
    ),
    expected: [30, 0, -25],
  },
  "micro-marginal-product": {
    predict: p(
      "Both lines add three worker-hours to a starting output of 40 units. Final output is 58 on the first line and 46 on the crowded one. Compare output added per extra worker-hour, not final output divided by the extra hours.",
      "Cả hai dây chuyền đều tăng ba giờ lao động từ mức ban đầu là 40 đơn vị. Sản lượng sau đó lần lượt là 58 và 46. Hãy so sản lượng tăng thêm trên mỗi giờ lao động bổ sung, không lấy sản lượng cuối chia cho số giờ tăng thêm.",
    ),
    work: p(
      "The gains are 58 − 40 = 18 and 46 − 40 = 6. Dividing by three gives 6 versus 2 units per extra worker-hour. These are averages over an increment. They do not show how much each of the three hours added or establish what happens if all inputs increase.",
      "Sản lượng tăng lần lượt 58 − 40 = 18 và 46 − 40 = 6 đơn vị. Chia cho ba được 6 và 2 đơn vị mỗi giờ bổ sung. Đây là mức tăng bình quân của cả phần lao động thêm; không cho biết từng giờ đóng góp bao nhiêu hay điều gì xảy ra nếu cùng tăng mọi đầu vào.",
    ),
    task: p(
      "The evening team adds four worker-hours and raises output from 100 to 112. Compute its average gain per extra hour. Now learn that the first two of those hours raised output to 108. Compare gains per hour for the first two and last two. Can both subperiods have the same gain as the four-hour average?",
      "Nhóm ca tối làm thêm bốn giờ lao động, tăng sản lượng từ 100 lên 112. Tính mức tăng bình quân mỗi giờ thêm. Biết rằng sau hai giờ đầu sản lượng đã đạt 108, hãy so mức tăng mỗi giờ trong hai giờ đầu và hai giờ cuối. Hai giai đoạn có cùng mức tăng bằng bình quân của cả bốn giờ không?",
    ),
    answer: p(
      "The overall average is (112 − 100)/4 = 3. The first two hours add (108 − 100)/2 = 4 per hour; the last two add (112 − 108)/2 = 2. The average conceals the slowdown. If the equipment or recipe also changed, this would not isolate the contribution of extra labor.",
      "Bình quân cả bốn giờ là (112 − 100)/4 = 3. Hai giờ đầu tăng (108 − 100)/2 = 4 đơn vị mỗi giờ; hai giờ sau chỉ tăng (112 − 108)/2 = 2. Số bình quân che mất mức giảm này. Nếu thiết bị hoặc công thức cũng đổi, không thể quy riêng phần tăng sản lượng cho số giờ lao động.",
    ),
    expected: [6, 2, 3],
  },
  "micro-avoidable-cost": {
    predict: p(
      "The order brings in 150 thousand VND in both tabs. The old fee of 80 has already been paid and is not refundable. Only order costs change, from 105 to 163. Predict which order adds profit relative to declining it.",
      "Ở cả hai thẻ, nhận đơn đem về 150 nghìn đồng. Phí cũ 80 nghìn đã trả và không thể lấy lại. Chỉ chi phí phát sinh khi làm đơn thay đổi, từ 105 lên 163. Dự đoán trường hợp nào nhận đơn có lợi hơn từ chối.",
    ),
    work: p(
      "Taking the first order adds 150 − 105 = 45; taking the second adds 150 − 163 = −13. The old fee is paid either way and cancels out of the comparison. This assumes spare capacity. If the order uses a slot that could serve a different customer, the alternative's forgone contribution also matters.",
      "Nhận đơn thứ nhất làm lợi nhuận tăng 150 − 105 = 45 nghìn; đơn thứ hai làm giảm 150 − 163 = −13 nghìn. Phí cũ vẫn mất dù nhận hay từ chối nên triệt tiêu khi so. Giả sử còn công suất trống. Nếu nhận đơn phải nhường chỗ của khách khác, còn phải tính lợi nhuận tăng thêm bị bỏ lỡ từ đơn kia.",
    ),
    task: p(
      "The one-time order offers 95 with order costs of 73 and a sunk fee of 55. Compute its extra profit with spare capacity. Then suppose an alternative order would bring 28 of profit over its avoidable costs and only one order fits. Which order should the firm choose? What is the minimum offer that would make the original order tie?",
      "Đơn nhận một lần đem về 95 nghìn, chi phí làm đơn là 73 nghìn và phí chìm là 55 nghìn. Tính lợi nhuận tăng thêm nếu còn chỗ trống. Nay có đơn khác đem lại 28 nghìn sau khi trừ chi phí có thể tránh, mà chỉ làm được một đơn. Nên nhận đơn nào? Đơn gốc phải trả ít nhất bao nhiêu để hai lựa chọn ngang nhau?",
    ),
    answer: p(
      "With spare capacity the original order adds 95 − 73 = 22. Choose the alternative if they compete for the same slot: it adds 28, or 6 more. The original offer would need to reach 73 + 28 = 101 thousand VND to tie. Do not add the sunk fee to that price.",
      "Nếu còn công suất trống, đơn gốc làm lợi nhuận tăng 95 − 73 = 22 nghìn. Nếu chỉ đủ chỗ cho một đơn, chọn đơn kia vì tăng 28 nghìn, cao hơn 6 nghìn. Khách của đơn gốc phải trả 73 + 28 = 101 nghìn đồng thì mới ngang nhau. Không cộng phí chìm vào mức giá này.",
    ),
    expected: [45, -13, 22],
  },
  "micro-price-taking": {
    predict: p(
      "A firm can add a batch of seven units for 112 thousand VND. The only change between the first two tabs is the market price, from 18 to 14 thousand per unit. Find the price per unit that just covers this extra batch before comparing results.",
      "Doanh nghiệp có thể làm thêm một lô bảy đơn vị với chi phí 112 nghìn đồng. Hai thẻ đầu chỉ khác giá thị trường: 18 hoặc 14 nghìn mỗi đơn vị. Trước khi so kết quả, hãy tính mức giá vừa đủ bù chi phí lô làm thêm.",
    ),
    work: p(
      "The break-even price for the batch is 112/7 = 16. At 18, extra revenue is 126 and profit rises by 14. At 14, revenue is 98 and profit falls by 14. Neither result says whether the firm's existing production is profitable or whether it should shut down.",
      "Giá hòa vốn riêng của lô là 112/7 = 16 nghìn. Giá 18 cho doanh thu tăng thêm 126, lợi nhuận tăng 14 nghìn. Giá 14 cho doanh thu tăng thêm 98, lợi nhuận giảm 14 nghìn. Kết quả không nói hoạt động hiện có đang lãi hay lỗ, cũng chưa đủ để quyết định dừng sản xuất.",
    ),
    task: p(
      "At price 22, the third tab offers six extra units at cost 130. Find the extra profit if all six sell. If one unit goes unsold and has no salvage value, recompute it. What is the minimum whole number of units that must sell at 22 to avoid a loss on this batch?",
      "Ở giá 22 nghìn, thẻ thứ ba cho lô làm thêm sáu đơn vị, tốn 130 nghìn. Tính lợi nhuận tăng thêm nếu bán hết. Nếu còn một đơn vị không bán được và không thu hồi được gì, tính lại. Phải bán ít nhất bao nhiêu đơn vị nguyên ở giá 22 để lô này không lỗ?",
    ),
    answer: p(
      "Selling six adds 6 × 22 − 130 = 2 thousand VND. Selling five adds 5 × 22 − 130 = −20. Since 130/22 is about 5.91, at least six must sell. The original result is conditional on full sales; it is not a guarantee that making a batch will improve profit.",
      "Bán sáu đơn vị làm lợi nhuận tăng 6 × 22 − 130 = 2 nghìn đồng. Bán năm thì 5 × 22 − 130 = −20 nghìn. Vì 130/22 xấp xỉ 5,91 nên phải bán đủ sáu. Kết quả ban đầu giả sử bán hết; không phải cứ sản xuất thêm lô là có lời.",
    ),
    expected: [14, -14, 2],
  },
  "micro-monopoly-repricing": {
    predict: p(
      "The first two tabs each sell six extra units at a new price of 12 thousand VND. Treat them as separate comparisons, not two price points on one demand curve. Only the total revenue lost on old sales differs, 40 versus 90 thousand. Predict which case still raises total revenue.",
      "Hai thẻ đầu đều bán thêm sáu đơn vị ở giá mới 12 nghìn đồng. Đây là hai phép so riêng, không phải hai điểm trên cùng một đường cầu. Chỉ phần doanh thu mất trên lượng cũ khác nhau: 40 hoặc 90 nghìn. Hãy dự đoán trường hợp nào còn làm doanh thu tăng.",
    ),
    work: p(
      "New units bring 6 × 12 = 72. Subtracting 40 gives a gain of 32; subtracting 90 gives a loss of 18. The advertised price times new units is not the total change. The calculation covers revenue, so subtract additional production cost before making a profit decision.",
      "Sáu đơn vị mới đem về 6 × 12 = 72 nghìn. Trừ 40 thì doanh thu tăng 32; trừ 90 thì doanh thu giảm 18. Giá mới nhân lượng bán thêm chưa phải toàn bộ mức thay đổi. Đây mới là doanh thu; muốn quyết định theo lợi nhuận còn phải trừ chi phí sản xuất tăng thêm.",
    ),
    task: p(
      "A phone plan change adds nine sales at price 18 and loses 142 thousand VND on its old sales. Find its change in revenue. The extra subscriptions cost 3 thousand each to serve. Compute the change in profit and the largest total service cost that would leave the firm no worse off.",
      "Một gói điện thoại bán thêm chín lượt ở giá 18 nghìn nhưng mất 142 nghìn doanh thu trên lượng cũ. Tính doanh thu thay đổi. Nếu mỗi lượt tăng thêm tốn 3 nghìn chi phí phục vụ, lợi nhuận đổi bao nhiêu? Tổng chi phí phục vụ tăng thêm tối đa là bao nhiêu để doanh nghiệp không thiệt?",
    ),
    answer: p(
      "Revenue rises by 9 × 18 − 142 = 20 thousand VND. Extra cost is 9 × 3 = 27, so profit falls by 7. The firm can spend at most 20 in total on the extra subscriptions and break even on the change, or about 2.22 per subscription on average.",
      "Doanh thu tăng 9 × 18 − 142 = 20 nghìn đồng. Chi phí tăng 9 × 3 = 27 nghìn, nên lợi nhuận giảm 7 nghìn. Để thay đổi không làm giảm lợi nhuận, tổng chi phí phục vụ tăng thêm không được vượt 20 nghìn, bình quân khoảng 2,22 nghìn mỗi lượt.",
    ),
    expected: [32, -18, 20],
  },
  "micro-best-response": {
    predict: p(
      "In each tab, keep the rival's price fixed while comparing your two payoffs. Use low-price payoff minus high-price payoff. Between tabs the rival changes price and your two payoffs change with it. The rival's own payoff is not part of your subtraction.",
      "Trong từng thẻ, giữ giá của đối thủ cố định rồi so hai mức lợi nhuận của mình. Lấy lợi nhuận khi đặt giá thấp trừ lợi nhuận khi đặt giá cao. Sang thẻ khác, đối thủ đổi giá nên cả hai mức lợi nhuận của mình cũng đổi. Không đưa lợi nhuận của đối thủ vào phép trừ.",
    ),
    work: p(
      "Against a high-priced rival, choosing low adds 61 − 45 = 16 payoff units. Against a discounted rival, choosing low instead gives 28 − 36 = −8, so high is better. These are your best responses only. A Nash equilibrium also needs a best response by the rival, given your own choice.",
      "Nếu đối thủ giữ giá cao, hạ giá giúp mình tăng 61 − 45 = 16 đơn vị lợi nhuận. Nếu đối thủ hạ giá, chọn giá thấp cho chênh lệch 28 − 36 = −8, nên giữ cao có lợi hơn. Đây mới là phản ứng tốt nhất của một bên. Muốn kết luận cân bằng Nash, đối thủ cũng phải đang chọn phản ứng tốt nhất trước giá của mình.",
    ),
    task: p(
      "In the third tab you earn 32 with either action. List both best responses. Suppose a promotion fee of 3 applies only when you choose low, without changing the payoff from high. Which action is best now? What extra information would you need to call the resulting pair an equilibrium?",
      "Ở thẻ thứ ba, chọn giá nào bạn cũng được 32. Liệt kê cả hai phản ứng tốt nhất. Nay nếu chọn giá thấp phải chịu thêm phí khuyến mãi 3, còn chọn giá cao không đổi, hành động nào tốt hơn? Cần biết thêm gì để kết luận cặp lựa chọn là cân bằng?",
    ),
    answer: p(
      "The original difference is 32 − 32 = 0, so both actions qualify. With the fee, low pays 29 and high pays 32, making high the unique best response at this rival price. You still need the rival's payoffs from its possible actions when you choose high to establish that it is also best responding.",
      "Chênh lệch ban đầu là 32 − 32 = 0 nên cả hai lựa chọn đều tốt nhất. Có thêm phí thì giá thấp chỉ được 29, giá cao vẫn được 32; tại giá đang xét của đối thủ, giữ giá cao là phản ứng tốt nhất duy nhất. Vẫn phải biết đối thủ được bao nhiêu với từng lựa chọn khi bạn giữ giá cao, để kiểm tra họ cũng đang chọn tốt nhất.",
    ),
    expected: [16, -8, 0],
  },
  "micro-labor-mrp": {
    predict: p(
      "One extra labor-hour yields eight more units at a price of 13 thousand VND each. Compare wages of 80 and 120 thousand per hour. Predict whether the higher wage changes the extra revenue or only the net value of hiring the hour.",
      "Một giờ lao động tăng thêm làm được tám đơn vị, bán với giá 13 nghìn mỗi đơn vị. So hai mức tiền công 80 và 120 nghìn một giờ. Hãy dự đoán lương cao hơn làm đổi doanh thu tăng thêm hay chỉ đổi phần còn lại sau khi trả công.",
    ),
    work: p(
      "Extra revenue stays at 8 × 13 = 104 thousand VND. Net contribution changes from 104 − 80 = 24 to 104 − 120 = −16. With no other extra costs, the first hour is worth hiring and the second is not. This assumes all extra output sells at the stated price without lowering the price of existing sales.",
      "Doanh thu tăng thêm vẫn là 8 × 13 = 104 nghìn đồng. Sau khi trả công, phần còn lại đổi từ 104 − 80 = 24 thành 104 − 120 = −16 nghìn. Nếu không phát sinh chi phí khác thì đáng thuê thêm giờ ở trường hợp đầu, nhưng không nên thuê ở trường hợp sau. Giả sử bán hết lượng tăng thêm mà không phải hạ giá lượng cũ.",
    ),
    task: p(
      "On the later shift, one hour adds five units at a price of 18 with wage 90. Find the net contribution. Now add an energy cost of 6 thousand for the extra hour. Find the highest wage the firm would pay without losing money on that hour. Explain why the total team's average output does not determine the threshold.",
      "Ở ca muộn, một giờ làm thêm tạo ra năm đơn vị giá 18 nghìn, tiền công là 90 nghìn. Tính phần còn lại sau trả công. Nếu làm thêm một giờ còn tốn 6 nghìn tiền điện, mức công cao nhất mà doanh nghiệp có thể trả để không lỗ trên giờ đó là bao nhiêu? Vì sao năng suất bình quân của cả nhóm không quyết định ngưỡng này?",
    ),
    answer: p(
      "The original case is 5 × 18 − 90 = 0. With energy cost, paying 90 makes the extra hour lose 6. The highest break-even wage is 90 − 6 = 84. The decision compares extra revenue with extra costs of the next hour, not revenue from work already scheduled.",
      "Trường hợp ban đầu cho 5 × 18 − 90 = 0. Có thêm tiền điện, trả công 90 nghìn sẽ lỗ 6 nghìn ở giờ tăng thêm. Mức công hòa vốn tối đa là 90 − 6 = 84 nghìn. Quyết định dựa vào doanh thu và chi phí tăng thêm của giờ tiếp theo, không phải doanh thu của những giờ đã bố trí.",
    ),
    expected: [24, -16, 0],
  },
  "micro-externality": {
    predict: p(
      "Buyers value the transaction at 100 thousand VND and private production costs 55. Only third-party damage changes, from 20 to 65. Predict whether the private gain or the social gain changes. Do not treat a price paid to the seller as another resource cost.",
      "Người mua định giá giao dịch ở mức 100 nghìn đồng, chi phí sản xuất riêng là 55 nghìn. Thiệt hại cho người ngoài tăng từ 20 lên 65 nghìn. Hãy dự đoán lợi ích của hai bên mua bán hay lợi ích xã hội sẽ đổi. Không tính khoản người mua trả cho người bán thành một chi phí nguồn lực nữa.",
    ),
    work: p(
      "Private gains are 100 − 55 = 45 in both tabs. Subtracting damage leaves social surplus of 25 in the first and −20 in the second. The second trade can still be attractive to buyer and seller even though it destroys social surplus. A policy needs evidence about the marginal damage, not the entire cleanup budget.",
      "Lợi ích ròng của hai bên mua bán đều là 100 − 55 = 45 nghìn đồng. Sau khi trừ thiệt hại, thặng dư xã hội là 25 ở thẻ đầu và −20 ở thẻ sau. Giao dịch thứ hai vẫn có thể có lợi cho người mua và người bán dù làm xã hội thiệt. Đánh giá chính sách cần số thiệt hại do giao dịch tăng thêm gây ra, không phải toàn bộ ngân sách vệ sinh.",
    ),
    task: p(
      "The cleaner process gives benefit 88, private cost 61, and third-party damage 12. Find social surplus. Suppose a fee of 12 is collected for every transaction, with no administration cost. If the transaction still occurs, does the fee itself reduce social surplus by another 12? At what damage level would the original transaction just break even socially?",
      "Quy trình sạch hơn đem lại lợi ích 88 nghìn, chi phí sản xuất 61 nghìn và thiệt hại cho người ngoài là 12 nghìn. Tính thặng dư xã hội. Nếu thu phí 12 nghìn mỗi giao dịch, không tốn chi phí quản lý, thì riêng khoản phí có làm giảm thêm 12 nghìn thặng dư khi giao dịch vẫn xảy ra không? Thiệt hại phải ở mức nào để giao dịch gốc vừa hòa vốn về mặt xã hội?",
    ),
    answer: p(
      "The original surplus is 88 − 61 − 12 = 15 thousand VND. The fee changes who receives money, not the resources used or the damage of a transaction that still occurs. Its behavioral effects would have to be assessed separately. Social break-even damage is 88 − 61 = 27 thousand VND.",
      "Thặng dư ban đầu là 88 − 61 − 12 = 15 nghìn đồng. Khoản phí đổi người nhận tiền, không làm đổi nguồn lực đã dùng hay thiệt hại của giao dịch vẫn diễn ra. Nếu phí làm người mua hoặc người bán đổi hành vi thì phải xét riêng. Thiệt hại 88 − 61 = 27 nghìn đồng làm thặng dư xã hội đúng bằng 0.",
    ),
    expected: [25, -20, 15],
  },
} as const satisfies Record<string, Lesson>;

export type MicroStudioId = keyof typeof studioInterpretations;
export const microStudioKeys = Object.keys(
  studioInterpretations,
) as MicroStudioId[];
const studios = new Map(
  microStudios.flat().map((studio) => [studio.id, studio]),
);

export function studioInterpretation(key: MicroStudioId, lang: 0 | 1) {
  const plan = studioInterpretations[key];
  const transfer = labData(studios.get(key)!).scenarios[2]!;
  return {
    lab: [
      `## ${lang ? "Dự đoán trước khi so sánh" : "Predict before comparing"}`,
      plan.predict[lang],
      lang
        ? "*Dữ liệu giả định để luyện tập.*"
        : "*Synthetic data for practice.*",
      `::study-lab ${key}`,
      `## ${lang ? "Giải thích kết quả" : "Explain the result"}`,
      plan.work[lang],
    ].join("\n\n"),
    practice: [
      `## ${transfer.label[lang]}`,
      transfer.inputs
        .map(
          ([label, value]) =>
            `- ${label[lang]}: **${studioNumber(value, lang)}**`,
        )
        .join("\n"),
      independentPractice([plan.task, plan.answer], lang),
      lang
        ? "Câu kiểm tra cuối bài dùng dữ kiện ban đầu, chưa áp dụng giả thiết bổ sung."
        : "The completion check uses the original case, before the extra assumption.",
    ].join("\n\n"),
  };
}
