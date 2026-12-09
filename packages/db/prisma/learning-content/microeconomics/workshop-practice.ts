import { independentPractice } from "../reading-structure";
import type { LocalText } from "./types";

const p = (en: string, vi: string): LocalText => [en, vi];
type Practice = { title: LocalText; task: LocalText; answer: LocalText };

export const workshopPractices = {
  foundations: {
    title: p(
      "A resale option changes the decision",
      "Có thể bán lại vé thì quyết định thay đổi",
    ),
    task: p(
      "Keep the ticket and tutoring values above. Now assume you can sell the ticket for 25,000 VND, but tutoring costs 45,000 VND in travel. Make a two-row comparison of attending versus tutoring and selling the ticket, starting from today. Then raise the resale value to 40,000. Does your choice change? Keep the original ticket price out of both rows.",
      "Giữ lợi ích đi xem và tiền dạy kèm như trên. Nay có thể bán lại vé được 25.000 đồng, nhưng đi dạy tốn 45.000 đồng tiền đi lại. Lập hai dòng so sánh: đi xem, hoặc đi dạy và bán vé, tính từ hôm nay. Sau đó tăng giá bán lại lên 40.000 đồng. Quyết định có đổi không? Không tính lại giá mua vé ban đầu ở cả hai dòng.",
    ),
    answer: p(
      "Attending yields 90,000 VND. Tutoring and resale yields 100,000 − 45,000 + 25,000 = 80,000, so attend. At 40,000 resale, the second option yields 95,000, so tutor and sell. The earlier payment is sunk; the resale money is a benefit you can still collect and an opportunity cost if you attend.",
      "Đi xem đem lại lợi ích 90.000 đồng. Đi dạy và bán vé cho 100.000 − 45.000 + 25.000 = 80.000 đồng, nên chọn đi xem. Nếu bán vé được 40.000 đồng thì phương án thứ hai cho 95.000 đồng, nên chọn đi dạy và bán vé. Giá mua ban đầu là chi phí chìm; tiền bán lại vẫn có thể thu, nên nếu đi xem thì phải tính khoản thu bị bỏ qua này.",
    ),
  },
  markets: {
    title: p(
      "Two shifts, one observed price",
      "Hai đường dịch chuyển, một mức giá quan sát được",
    ),
    task: p(
      "Use quantity per day and price in thousand VND. Start with Qd = 100 − 2P and Qs = 20 + 2P. Cheaper beans raise supply by 20 at every price. Then a higher tea price raises demand for coffee by 12 at every price. Sketch three equilibria for the same café market. Label the direction of each individual shift and compare the final price and quantity with the original ones.",
      "Lượng tính theo ly mỗi ngày, giá tính bằng nghìn đồng. Ban đầu Qd = 100 − 2P, Qs = 20 + 2P. Giá hạt giảm làm lượng cung tăng thêm 20 ở mọi mức giá. Sau đó trà tăng giá làm lượng cầu cà phê tăng thêm 12 ở mọi mức giá. Vẽ ba điểm cân bằng của cùng thị trường, ghi chiều dịch của mỗi đường rồi so giá và lượng cuối cùng với ban đầu.",
    ),
    answer: p(
      "The original market clears at P = 20, Q = 60. With only the supply shift, 100 − 2P = 40 + 2P gives P = 15, Q = 70. With both shifts, 112 − 2P = 40 + 2P gives P = 18, Q = 76. Both shifts raise final quantity. Price recovers from 15 to 18 but remains below 20 because the outward supply shift is larger in this example.",
      "Ban đầu P = 20 và Q = 60. Chỉ đổi cung: 100 − 2P = 40 + 2P, nên P = 15, Q = 70. Đổi cả hai: 112 − 2P = 40 + 2P, nên P = 18, Q = 76. Cả hai lần dịch đều làm lượng tăng. Giá phục hồi từ 15 lên 18 nhưng vẫn thấp hơn 20 vì trong ví dụ này cung dịch ra nhiều hơn cầu.",
    ),
  },
  consumer: {
    title: p(
      "Purchasing power before preference",
      "Tính sức mua trước khi xét sở thích",
    ),
    task: p(
      "A weekly budget of 120 thousand VND buys lunches at 20 each and bus trips at 10 each. The trip price falls to 5. Draw both budget lines with lunches horizontal. Find the cost of the old basket of three lunches and six trips at the new prices; then compare how many extra trips the student can buy while holding three lunches fixed. Can you infer the actual number chosen?",
      "Ngân sách tuần là 120 nghìn đồng. Một bữa trưa giá 20 nghìn, một chuyến xe giá 10 nghìn. Giá vé giảm còn 5 nghìn. Vẽ hai đường ngân sách, đặt số bữa trưa trên trục ngang. Tính chi phí giỏ cũ gồm ba bữa và sáu chuyến theo giá mới, rồi xem mua thêm được bao nhiêu chuyến nếu vẫn dùng ba bữa. Có suy ra được số chuyến thực tế sẽ chọn không?",
    ),
    answer: p(
      "The lunch intercept stays at 6; the trip intercept moves from 12 to 24. The old basket now costs 3 × 20 + 6 × 5 = 90, leaving 30 for up to six more trips if lunch stays fixed. That is a change in feasible options, not a forecast of the chosen basket. To separate substitution from the purchasing-power effect you also need preferences and a compensated comparison.",
      "Giao điểm trên trục bữa trưa vẫn là 6; trên trục số chuyến tăng từ 12 lên 24. Giỏ cũ nay tốn 3 × 20 + 6 × 5 = 90 nghìn, còn 30 nghìn để mua thêm tối đa sáu chuyến nếu giữ ba bữa. Ta chỉ biết lựa chọn nào có thể mua, chưa biết giỏ sẽ chọn. Muốn tách tác động thay thế khỏi tác động sức mua còn cần sở thích và một phép so giữ mức thỏa dụng cũ.",
    ),
  },
  production: {
    title: p(
      "Output can rise while the next worker adds less",
      "Sản lượng vẫn tăng dù người tiếp theo đóng góp ít hơn",
    ),
    task: p(
      "Add a fourth worker to the one-oven schedule above and observe 48 loaves per shift. Make a table with the third and fourth workers: total output, output per worker, and extra output from the last hire. Then compare two ovens and four workers making 62 loaves with one oven and two workers making 28. Which change measures returns to scale?",
      "Bổ sung người thứ tư vào bảng một lò ở trên; khi đó làm được 48 ổ mỗi ca. Lập bảng cho lúc có ba và bốn người: tổng sản lượng, sản lượng bình quân mỗi người và lượng tăng do tuyển người cuối. Sau đó so hai lò cùng bốn người làm 62 ổ với một lò cùng hai người làm 28 ổ. Phép so nào xét hiệu suất theo quy mô?",
    ),
    answer: p(
      "At three workers: 40 total, 40/3 ≈ 13.33 per worker, and 12 added by the last worker. At four: 48, 12, and 8. Total output rises even as average and marginal products fall. Doubling both inputs would double 28 to 56 under constant returns; 62 is higher, so this particular scale comparison shows increasing returns. It does not prove increasing returns at all scales.",
      "Ba người cho tổng 40 ổ, bình quân 40/3 ≈ 13,33 ổ và người thứ ba làm tăng 12 ổ. Bốn người cho các số tương ứng là 48, 12 và 8. Tổng vẫn tăng dù cả bình quân và cận biên đều giảm. Nếu hiệu suất không đổi, tăng gấp đôi cả hai đầu vào sẽ cho 56 ổ; thực tế trong ví dụ là 62, nên ở phép so này hiệu suất tăng theo quy mô. Không suy ra điều đó đúng ở mọi quy mô.",
    ),
  },
  costs: {
    title: p(
      "The relevant cost depends on when you decide",
      "Chi phí liên quan phụ thuộc thời điểm ra quyết định",
    ),
    task: p(
      "Use the stall above, with revenue 160 and variable cost 110 in thousand VND. The stall can instead cancel today's 200 rent for a refund of 90, available only if it closes. Compare profit under opening and closing on the same basis. Then compute the smallest refund that would make the owner indifferent.",
      "Dùng quầy trên với doanh thu 160 và biến phí 110 nghìn đồng. Nay nếu đóng cửa, quầy có thể hủy chỗ thuê và được hoàn 90 từ khoản thuê 200; nếu mở thì không được hoàn. So lợi nhuận mở và đóng trên cùng cách tính. Tìm mức hoàn tiền làm hai lựa chọn ngang nhau.",
    ),
    answer: p(
      "Opening earns 160 − 110 − 200 = −150. Closing earns −200 + 90 = −110, so close. At a 50 refund, closing would earn −150, tying the opening outcome. An available refund is forgone if the stall opens; it is not a sunk cost at decision time.",
      "Mở cửa cho 160 − 110 − 200 = −150 nghìn đồng. Đóng cửa cho −200 + 90 = −110 nghìn, nên đóng lỗ ít hơn. Nếu được hoàn 50, đóng cửa cũng lỗ 150 và hai lựa chọn ngang nhau. Có thể nhận tiền hoàn nếu đóng, nên không thể coi toàn bộ tiền thuê là chi phí chìm khi quyết định.",
    ),
  },
  competition: {
    title: p(
      "The same loss sign can hide different decisions",
      "Cùng bị lỗ nhưng quyết định có thể khác nhau",
    ),
    task: p(
      "Use a market price of 15 and candidate output of 10 units, as above. Keep fixed cost at 60 (thousand VND per day). First use AVC of 12, then suppose a more expensive input raises AVC at this candidate to 16. Compare operating and shutting down for each case. Assume the stated output is the best positive-output option in each case; what missing information would you otherwise need?",
      "Dùng giá thị trường 15 và sản lượng đang xét 10 đơn vị như trên. Giữ định phí ở 60 nghìn đồng mỗi ngày. Trước hết dùng AVC bằng 12; sau đó giả sử đầu vào đắt hơn làm AVC tại mức sản lượng này tăng lên 16. So sản xuất với tạm ngừng trong từng trường hợp. Giả sử 10 là mức tốt nhất trong các mức sản lượng dương của mỗi trường hợp; nếu không có giả sử này thì cần biết thêm gì?",
    ),
    answer: p(
      "Revenue is 150. With AVC = 12, operating profit is 150 − 120 − 60 = −30 versus −60 if shut down. With AVC = 16 it is 150 − 160 − 60 = −70, so shutdown is better. Without the stated assumption, recheck the new marginal cost and other feasible outputs before concluding that zero output is best.",
      "Doanh thu là 150 nghìn. AVC bằng 12 thì sản xuất lỗ 30, vì 150 − 120 − 60 = −30; dừng lỗ 60. AVC bằng 16 thì sản xuất lỗ 70, vì 150 − 160 − 60 = −70; nên dừng. Nếu chưa biết 10 là mức sản lượng dương tốt nhất, phải xem lại chi phí cận biên mới và các mức sản lượng khác trước khi kết luận.",
    ),
  },
  monopoly: {
    title: p(
      "Separate revenue on new sales from repricing",
      "Tách doanh thu bán thêm khỏi phần mất do hạ giá",
    ),
    task: p(
      "Use P = 90 − Q. The firm considers expanding from 30 to 31 units, with constant marginal cost of 20 thousand VND. Compute the price on each side, the revenue on the new unit, the change on the old 30 units, and the change in profit. Explain why marginal revenue at a point need not equal a one-unit difference.",
      "Dùng P = 90 − Q. Doanh nghiệp cân nhắc tăng từ 30 lên 31 đơn vị, với chi phí cận biên không đổi là 20 nghìn đồng. Tính giá trước và sau, tiền thu trên đơn vị mới, phần doanh thu thay đổi trên 30 đơn vị cũ và lợi nhuận tăng thêm. Giải thích vì sao doanh thu cận biên tại một điểm có thể khác chênh lệch của cả một đơn vị.",
    ),
    answer: p(
      "Price falls from 60 to 59. The new unit brings 59; repricing the old 30 costs 30 × 1 = 30. Revenue rises by 29, so profit rises by 9. The slope MR at Q = 30 is 30, while 29 is the actual change from 30 to 31 as the slope falls. Using 59 as the added revenue would ignore the old units.",
      "Giá giảm từ 60 còn 59. Đơn vị mới đem về 59 nghìn, nhưng hạ giá 30 đơn vị cũ làm mất 30 × 1 = 30 nghìn. Doanh thu tăng 29, lợi nhuận tăng 9 nghìn. MR tại Q = 30 bằng 30, còn 29 là mức tăng thực tế từ 30 lên 31 khi độ dốc giảm dọc theo đường doanh thu. Dùng 59 làm phần doanh thu tăng thêm sẽ bỏ quên lượng cũ.",
    ),
  },
  imperfect: {
    title: p(
      "A setup cost changes best responses",
      "Chi phí khuyến mãi làm đổi phản ứng tốt nhất",
    ),
    task: p(
      "Keep the two-kiosk payoffs above. Now charge a fixed promotion cost of 4 to anyone choosing Low, whichever price the rival picks. Draw the new two-by-two payoff table. Mark each firm's best response to both rival actions. Is the original Low–Low outcome still an equilibrium?",
      "Giữ bảng lợi nhuận hai quầy ở trên. Nay quầy nào chọn giá thấp phải trả thêm phí khuyến mãi 4, bất kể quầy kia chọn giá nào. Vẽ bảng kết quả hai hàng, hai cột. Đánh dấu phản ứng tốt nhất của mỗi quầy với từng lựa chọn của quầy kia. Cặp giá Thấp–Thấp cũ còn là cân bằng không?",
    ),
    answer: p(
      "In row/column order High, Low, the four payoff pairs are (10,10), (3,9), (9,3), and (2,2). Against High, 10 is better than cutting for 9. Against Low, staying High earns 3 rather than 2. High is each firm's best response in either case, so High–High is the sole equilibrium in this new game. No coordination assumption is needed.",
      "Theo thứ tự Cao rồi Thấp cho cả hàng và cột, bốn cặp lợi nhuận là (10,10), (3,9), (9,3) và (2,2). Gặp đối thủ giá cao, giữ cao được 10 thay vì hạ giá chỉ được 9. Gặp đối thủ giá thấp, giữ cao được 3 thay vì 2. Giá cao là phản ứng tốt nhất của mỗi bên trong cả hai trường hợp, nên Cao–Cao là cân bằng duy nhất của trò chơi mới. Không cần giả sử hai bên phối hợp.",
    ),
  },
  factors: {
    title: p(
      "Price and marginal revenue are not interchangeable",
      "Giá và doanh thu cận biên không thay thế cho nhau",
    ),
    task: p(
      "A new worker adds 7 units of output per shift and costs 36 thousand VND per shift. With a competitive selling price of 6 thousand VND per unit, calculate the net change from hiring. If selling those units instead adds an average of 4 thousand VND in revenue per extra unit after repricing, repeat. How much added revenue per extra unit makes the firm indifferent?",
      "Một lao động làm tăng 7 đơn vị mỗi ca và tốn 36 nghìn đồng mỗi ca. Khi bán cạnh tranh với giá 6 nghìn đồng mỗi đơn vị, tính lợi nhuận tăng thêm nếu tuyển. Nếu phải hạ giá và doanh thu tăng bình quân chỉ là 4 nghìn cho mỗi đơn vị bán thêm, tính lại. Cần doanh thu tăng thêm mỗi đơn vị bao nhiêu để hai lựa chọn ngang nhau?",
    ),
    answer: p(
      "With price taking, incremental revenue is 7 × 6 = 42, leaving 6 after wages. In the second case the additional revenue is 7 × 4 = 28, short of wages by 8. The threshold is 36/7 ≈ 5.14 thousand VND per additional unit, assuming no other changed costs. A posted price of 6 does not establish that threshold is met when existing sales must be repriced.",
      "Nếu chấp nhận giá thị trường, doanh thu tăng 7 × 6 = 42 nghìn; trừ lương còn 6 nghìn. Ở trường hợp hai, doanh thu tăng 7 × 4 = 28 nghìn, thiếu 8 nghìn để bù lương. Ngưỡng là 36/7 ≈ 5,14 nghìn đồng mỗi đơn vị tăng thêm, nếu các chi phí khác không đổi. Có giá niêm yết 6 nghìn chưa đủ để kết luận vượt ngưỡng nếu phải hạ giá cả lượng đã bán.",
    ),
  },
  review: {
    title: p(
      "Keep tax receipts separate from the welfare loss",
      "Tách tiền thu thuế khỏi phần thặng dư mất đi",
    ),
    task: p(
      "In a market with linear demand and supply, sales fall from 60 to 50 units per day after a 4-thousand-VND tax per unit. Draw the tax rectangle and the triangle for lost trades. Calculate both. Then suppose each avoided sale also avoids an external cost of 3 thousand VND not reflected in the original curves. Compare the welfare change with and without that cost, ignoring administration costs.",
      "Thị trường có hai đường cung cầu thẳng. Sau thuế 4 nghìn đồng mỗi đơn vị, lượng bán giảm từ 60 còn 50 mỗi ngày. Vẽ hình chữ nhật tiền thuế và tam giác giao dịch mất đi rồi tính cả hai. Sau đó giả sử mỗi giao dịch không diễn ra tránh được 3 nghìn đồng chi phí bên ngoài chưa tính trong hai đường. So thay đổi phúc lợi có và không có chi phí đó, bỏ qua chi phí quản lý thuế.",
    ),
    answer: p(
      "Tax receipts are 4 × 50 = 200 thousand VND per day. Lost private gains are 4 × (60 − 50)/2 = 20. Receipts are a transfer, not a further 200 of loss. With avoided external costs of 3 × 10 = 30, welfare instead rises by 10 per day in this example. This does not prove the tax maximizes welfare.",
      "Thu thuế là 4 × 50 = 200 nghìn đồng mỗi ngày. Lợi ích tư nhân mất đi là 4 × (60 − 50)/2 = 20 nghìn. Tiền thuế là khoản chuyển giao, không phải mất thêm 200 nghìn. Nếu tránh được chi phí ngoài 3 × 10 = 30 nghìn, phúc lợi trong ví dụ này tăng ròng 10 nghìn mỗi ngày. Chưa thể kết luận mức thuế đã tối ưu.",
    ),
  },
} satisfies Record<string, Practice>;

export type WorkshopSection = keyof typeof workshopPractices;
export const workshopSections = Object.keys(
  workshopPractices,
) as WorkshopSection[];
export function workshopPractice(
  section: WorkshopSection,
  body: string,
  lang: 0 | 1,
) {
  const plan = workshopPractices[section];
  return [
    body,
    `## ${plan.title[lang]}`,
    independentPractice([plan.task, plan.answer], lang),
  ].join("\n\n");
}
