import { note } from "../economics-sessions";
import type { LocalText } from "./types";

const p = (en: string, vi: string): LocalText => [en, vi];
export const microeconomicsTextbook = {
  author: "David Shapiro, Daniel MacDonald, Steven A. Greenlaw",
  title: "Principles of Microeconomics 3e",
  edition: ["Third edition, 2022", "Ấn bản thứ ba, 2022"],
  url: "https://www.loc.gov/resource/gdcebookspublic.2021387736/",
} as const;
const sections =
  "https://openstax.org/books/principles-microeconomics-3e/pages/";
const langIndexes = [0, 1] as const;
export type CampusCase = {
  title: LocalText;
  topics: readonly LocalText[];
  question: LocalText;
  input: LocalText;
  work: LocalText;
  decision: LocalText;
  other: LocalText;
  boundary: LocalText;
  check: LocalText;
  options: readonly [LocalText, LocalText, LocalText];
  reference?: readonly [string, string, LocalText];
};

export const campus = {
  foundations: {
    title: p(
      "Use a budget and a time limit together",
      "Chọn phương án khi cả thời gian lẫn ngân sách đều có hạn",
    ),
    topics: [
      p("Scarcity and opportunity cost", "Khan hiếm và chi phí cơ hội"),
      p(
        "Marginal decisions and the production frontier",
        "Quyết định cận biên và đường giới hạn khả năng sản xuất",
      ),
      p(
        "Positive versus normative claims",
        "Nhận định thực chứng và nhận định chuẩn tắc",
      ),
    ],
    question: p(
      "Which use of a two-hour block gives Mai the biggest net benefit?",
      "Trong hai giờ rảnh, phương án nào đem lại lợi ích ròng lớn nhất cho Mai?",
    ),
    input: p(
      "Mai can take one two-hour option: a paid canteen shift (gross pay 140, travel cost 20), tutoring (pay 110, no extra cost), or a food-safety workshop (benefit valued at 150, fee 40). All money values in this case are in thousand VND. She has 50 available for the fee and cannot combine options.",
      "Mai có hai giờ rảnh và chỉ chọn được một việc: làm ca ở căng tin (tiền công 140, đi lại tốn 20), dạy kèm (thu 110, không mất thêm chi phí) hoặc học an toàn thực phẩm (lợi ích quy ra tiền là 150, học phí 40). Mọi khoản tiền tính bằng nghìn đồng. Mai có sẵn 50 nghìn để đóng học phí.",
    ),
    work: p(
      "First check feasibility: the 40 fee fits the 50 cash budget. Then put all three options on a net basis. Shift = 140 − 20 = 120; tutoring = 110; workshop = 150 − 40 = 110. Choosing the workshop sacrifices the best alternative, the 120 net shift income. Do not add the tutoring income: the same two hours cannot earn both.",
      "Trước hết kiểm tra khả năng chi trả: học phí 40 thấp hơn số tiền sẵn có là 50. Sau đó so lợi ích ròng: làm ca được 140 − 20 = 120; dạy kèm được 110; đi học được 150 − 40 = 110. Nếu đi học, Mai bỏ qua phương án tốt nhất còn lại là làm ca, được ròng 120. Không cộng thêm tiền dạy kèm vì hai việc trùng giờ.",
    ),
    decision: p(
      "The paid shift has the highest net benefit, 120 thousand VND.",
      "Làm ca có lợi ích ròng cao nhất: 120 nghìn đồng.",
    ),
    other: p(
      "Repeat with a workshop fee of 20 thousand VND and the same cash budget.",
      "Làm lại khi học phí còn 20 nghìn đồng và ngân sách không đổi.",
    ),
    boundary: p(
      "With the lower fee, the workshop's net benefit is 130 and now exceeds 120. But if only 10 is on hand and no borrowing is possible, the workshop is still infeasible.",
      "Khi học phí giảm, lợi ích ròng của buổi học là 130, cao hơn 120. Nhưng nếu Mai chỉ có sẵn 10 nghìn và không vay được thì vẫn không thể đóng học phí.",
    ),
    check: p(
      "What is the income Mai gives up by choosing the 20-thousand-VND workshop when it fits her budget?",
      "Nếu đóng được học phí 20 nghìn và chọn đi học, Mai bỏ qua khoản thu nhập ròng bao nhiêu?",
    ),
    options: [
      p("120 thousand VND from the shift", "120 nghìn đồng từ ca làm"),
      p("230 thousand VND from both jobs", "230 nghìn đồng từ cả hai việc"),
      p("110 thousand VND from tutoring", "110 nghìn đồng từ dạy kèm"),
    ],
  },
  markets: {
    title: p(
      "A lower posted price is not the same as more meals",
      "Giá niêm yết thấp hơn không có nghĩa là có thêm suất ăn",
    ),
    topics: [
      p("Demand, supply and equilibrium", "Cầu, cung và cân bằng thị trường"),
      p("Elasticity and surplus", "Độ co giãn và thặng dư"),
      p(
        "Price controls, taxes and subsidies",
        "Giá trần, giá sàn, thuế và trợ cấp",
      ),
    ],
    question: p(
      "Will a price ceiling lower the price and make lunch more widely available?",
      "Giá trần có vừa làm suất ăn rẻ hơn, vừa giúp nhiều người mua được hơn không?",
    ),
    input: p(
      "For the lunch market, Qd = 120 − 2P and Qs = 3P − 30, where P is thousand VND per meal and quantities are meals per lunch period. Assume sellers do not stockpile and buyers cannot resell. Compare no policy with a price ceiling of 25.",
      "Ở chợ ăn trưa, lượng cầu Qd = 120 − 2P và lượng cung Qs = 3P − 30. P tính bằng nghìn đồng mỗi suất; Qd và Qs tính bằng số suất trong một buổi trưa. Giả sử người bán không giữ hàng chờ giá và người mua không bán lại. So sánh khi chưa có chính sách với mức giá trần 25 nghìn đồng.",
    ),
    work: p(
      "Without the ceiling, 120 − 2P = 3P − 30 implies 5P = 150, so P = 30 and Q = 60. At the ceiling P = 25: Qd = 70 and Qs = 45. Demand exceeds supply by 25 meals. The 70 measures people willing to buy at that price, not actual sales.",
      "Khi chưa có giá trần, giải 120 − 2P = 3P − 30 được 5P = 150, tức P = 30 và Q = 60. Ở giá trần P = 25: Qd = 70, Qs = 45. Lượng cầu vượt lượng cung 25 suất. Con số 70 là lượng khách muốn mua ở mức giá đó, không phải số suất bán được.",
    ),
    decision: p(
      "At most 45 meals are sold; who gets them depends on how the shortage is handled.",
      "Bán được tối đa 45 suất. Ai mua được còn tùy cách phân bổ khi thiếu hàng.",
    ),
    other: p(
      "Compare a ceiling of 32 thousand VND per meal with the same unconstrained market.",
      "Thử giá trần 32 nghìn đồng mỗi suất, vẫn dùng cùng các đường cung và cầu.",
    ),
    boundary: p(
      "32 is above the market-clearing price of 30, so the ceiling does not bind. The market can still sell 60 meals at 30.",
      "Giá trần 32 cao hơn giá cân bằng 30 nên không làm thay đổi kết quả. Thị trường vẫn có thể bán 60 suất ở giá 30 nghìn đồng.",
    ),
    check: p(
      "What shortage would a binding ceiling of 26 thousand VND create on these curves?",
      "Nếu áp giá trần 26 nghìn đồng, thị trường thiếu bao nhiêu suất theo hai phương trình trên?",
    ),
    options: [
      p(
        "20 meals: demand 68, supply 48",
        "20 suất: lượng cầu 68, lượng cung 48",
      ),
      p(
        "8 meals: demand 68, baseline sales 60",
        "8 suất: lượng cầu 68 so với 60 suất bán ban đầu",
      ),
      p(
        "48 meals: the number sellers offer",
        "48 suất: đúng bằng lượng người bán đưa ra",
      ),
    ],
    reference: [
      "OpenStax §3.4",
      "3-4-price-ceilings-and-price-floors",
      p(
        "Compare the graph after a binding ceiling to the schedule above.",
        "Đối chiếu đồ thị giá trần với lượng cung và lượng cầu vừa tính.",
      ),
    ],
  },
  consumer: {
    title: p(
      "Build the best affordable lunch bundle",
      "Chọn giỏ đồ ăn phù hợp nhất với số tiền đang có",
    ),
    topics: [
      p(
        "Preferences, utility and indifference",
        "Sở thích, độ thỏa dụng và đường bàng quan",
      ),
      p(
        "Budget line and best affordable bundle",
        "Đường ngân sách và giỏ hàng tốt nhất có thể mua",
      ),
      p(
        "Interior versus corner choices",
        "Lựa chọn mua cả hai món và lựa chọn chỉ mua một món",
      ),
    ],
    question: p(
      "How does a drink discount change the affordable bundles?",
      "Giảm giá đồ uống làm thay đổi những giỏ nào có thể mua?",
    ),
    input: p(
      "Lan has 80 thousand VND. A lunch box costs 20 and a drink 10, both in thousand VND. Quantities X (boxes) and Y (drinks) are nonnegative integers. For this exercise the preference score is U = X × Y. The score ranks bundles for Lan, not satisfaction across people.",
      "Lan có 80 nghìn đồng. Một hộp cơm giá 20 nghìn, một ly nước giá 10 nghìn. Gọi X là số hộp cơm và Y là số ly nước; cả hai là số nguyên không âm. Trong bài, Lan xếp hạng các giỏ bằng điểm U = X × Y. Điểm chỉ dùng để so các giỏ đối với Lan, không dùng để so mức hài lòng giữa hai người.",
    ),
    work: p(
      "Use the constraint 20X + 10Y ≤ 80. For X = 0, 1, 2, 3, 4, the most Y she can buy is 8, 6, 4, 2, 0. The scores are respectively 0, 6, 8, 6, 0. This discrete comparison checks the corners as well as interior bundles.",
      "Điều kiện chi tiêu là 20X + 10Y ≤ 80. Khi X lần lượt là 0, 1, 2, 3, 4, số ly tối đa Lan mua được là 8, 6, 4, 2, 0. Điểm tương ứng là 0, 6, 8, 6, 0. Cách liệt kê này xét cả giỏ chỉ có một món lẫn những giỏ có đủ hai món.",
    ),
    decision: p(
      "Choose 2 boxes and 4 drinks, with utility score 8.",
      "Chọn 2 hộp cơm và 4 ly nước, có điểm thỏa dụng 8.",
    ),
    other: p(
      "Halve the drink price to 5 thousand VND. Hold the box price and budget fixed.",
      "Giảm giá một ly nước còn 5 nghìn đồng. Giữ nguyên giá cơm và ngân sách.",
    ),
    boundary: p(
      "For X = 0 through 4, the most Y rises to 16, 12, 8, 4, 0; the best bundle becomes (2 boxes, 8 drinks). The box-only endpoint stays at four boxes. A budget change instead moves both endpoints.",
      "Với X từ 0 đến 4, số ly tối đa mới lần lượt là 16, 12, 8, 4, 0; Lan chọn 2 hộp cơm và 8 ly nước. Nếu chỉ mua cơm, Lan vẫn mua được 4 hộp. Thay đổi ngân sách mới làm dịch cả hai giao điểm.",
    ),
    check: p(
      "With the original prices and a budget of 100 thousand VND, which feasible bundle has the highest score among these choices?",
      "Với giá ban đầu và ngân sách 100 nghìn đồng, giỏ nào trong các phương án sau vừa mua được vừa có điểm cao nhất?",
    ),
    options: [
      p("2 boxes and 6 drinks (score 12)", "2 hộp cơm và 6 ly nước (điểm 12)"),
      p("3 boxes and 5 drinks (score 15)", "3 hộp cơm và 5 ly nước (điểm 15)"),
      p("4 boxes and 2 drinks (score 8)", "4 hộp cơm và 2 ly nước (điểm 8)"),
    ],
  },
  production: {
    title: p(
      "Find where a fixed oven starts to bind",
      "Tìm lúc chiếc lò trở thành nút thắt",
    ),
    topics: [
      p(
        "Total, average and marginal product",
        "Tổng sản lượng, năng suất bình quân và sản phẩm cận biên",
      ),
      p(
        "Short-run input limits and returns to scale",
        "Giới hạn đầu vào ngắn hạn và hiệu suất theo quy mô",
      ),
      p(
        "Input choice at a fixed output",
        "Chọn đầu vào để đạt một mức sản lượng cho trước",
      ),
    ],
    question: p(
      "Does a bigger team always add more meals per additional worker?",
      "Cứ tuyển thêm người thì mỗi người mới có làm tăng sản lượng nhiều hơn không?",
    ),
    input: p(
      "A canteen with one oven makes 0, 26, 62, 86 and 96 meals per hour with 0, 1, 2, 3 and 4 workers on the same shift. The recipe, oven and length of the shift are fixed.",
      "Với một chiếc lò, căng tin làm được lần lượt 0, 26, 62, 86 và 96 suất mỗi giờ khi có 0, 1, 2, 3 và 4 người cùng làm. Công thức nấu, chiếc lò và độ dài ca không đổi.",
    ),
    work: p(
      "Subtract consecutive outputs to get the extra meals from workers 1–4: 26, 36, 24 and 10. At three workers, average product is 86/3 ≈ 28.67 meals per worker-hour, while the third worker adds 24. On the fourth hire total output rises from 86 to 96, but output per worker falls to 24.",
      "Lấy sản lượng ở mỗi mức trừ mức ngay trước đó. Người thứ nhất đến thứ tư làm tăng lần lượt 26, 36, 24 và 10 suất mỗi giờ. Khi có ba người, mỗi người làm bình quân 86/3 ≈ 28,67 suất mỗi giờ, còn người thứ ba làm tăng thêm 24 suất mỗi giờ. Thêm người thứ tư vẫn tăng tổng sản lượng từ 86 lên 96, dù bình quân giảm còn 24 suất mỗi người mỗi giờ.",
    ),
    decision: p(
      "Marginal product first falls on the third hire; falling marginal product is not falling total output.",
      "Sản phẩm cận biên bắt đầu giảm từ người thứ ba. Phần tăng thêm giảm không có nghĩa là tổng sản lượng giảm.",
    ),
    other: p(
      "To reach 90 meals per hour, the canteen can choose four workers and one oven or three workers and a larger oven; both meet the target. Labor costs 55 per worker-hour; the ovens cost 20 and 65 per hour respectively (thousand VND). Compare input costs.",
      "Để đạt 90 suất mỗi giờ, căng tin có thể dùng bốn người với lò nhỏ hoặc ba người với lò lớn; cả hai đều đạt mục tiêu. Tiền công là 55 nghìn đồng/người/giờ; tiền thuê hai loại lò tương ứng là 20 và 65 nghìn đồng/giờ. So sánh tổng chi phí đầu vào.",
    ),
    boundary: p(
      "The two plans cost 240 and 230 thousand VND per hour. The larger oven is preferable at that output if both plans meet the same quality. That does not prove increasing returns to scale; the comparison changes the input mix, not all inputs proportionally.",
      "Hai phương án tốn 240 và 230 nghìn đồng mỗi giờ. Nếu chất lượng như nhau, chọn lò lớn ở mức sản lượng này. Đây chưa phải bằng chứng về hiệu suất tăng theo quy mô: tỷ lệ giữa các đầu vào đã đổi, chứ không phải mọi đầu vào cùng tăng theo một tỷ lệ.",
    ),
    check: p(
      "Which hire contributes 10 additional meals per hour in the single-oven schedule?",
      "Với chiếc lò ban đầu, thêm người thứ mấy thì sản lượng tăng 10 suất mỗi giờ?",
    ),
    options: [
      p("The fourth worker (96 − 86)", "Người thứ tư (96 − 86)"),
      p("The third worker (86 − 62)", "Người thứ ba (86 − 62)"),
      p("The second worker (62 − 26)", "Người thứ hai (62 − 26)"),
    ],
  },
  costs: {
    title: p(
      "Separating the cost of a meal from the cost of staying open",
      "Tách chi phí làm thêm suất ăn khỏi chi phí mở quầy",
    ),
    topics: [
      p(
        "Explicit and implicit cost; avoidable and sunk cost",
        "Chi phí bằng tiền và chi phí ẩn; chi phí tránh được và chi phí chìm",
      ),
      p("Marginal and average costs", "Chi phí cận biên và chi phí bình quân"),
      p("Long-run scale and profit", "Quy mô dài hạn và lợi nhuận"),
    ],
    question: p(
      "What does a second batch cost, and does taking the order improve profit?",
      "Mẻ thứ hai tốn thêm bao nhiêu, và nhận bán mẻ đó có làm tăng lợi nhuận không?",
    ),
    input: p(
      "The canteen has already paid a nonrefundable 300 thousand VND for today's stall. Variable cost is 400 thousand for 40 meals and 650 thousand for 60 meals. A group offers to buy the 20 extra meals at 14 thousand VND each. All other sales and costs stay the same.",
      "Căng tin đã trả 300 nghìn đồng phí thuê quầy hôm nay và không được hoàn lại. Chi phí biến đổi là 400 nghìn cho 40 suất và 650 nghìn cho 60 suất. Một nhóm đề nghị mua 20 suất tăng thêm với giá 14 nghìn đồng mỗi suất. Mọi khoản thu và chi khác giữ nguyên.",
    ),
    work: p(
      "The 20 extra meals add 650 − 400 = 250 thousand VND of cost, or 12.5 thousand per extra meal on average. They add revenue of 20 × 14 = 280 thousand, so profit rises by 30 thousand. Average total cost at 60 meals is (300 + 650)/60 ≈ 15.83 thousand per meal; that includes the stall fee already paid.",
      "Thêm 20 suất làm chi phí tăng 650 − 400 = 250 nghìn đồng, bình quân 12,5 nghìn cho mỗi suất tăng thêm. Doanh thu tăng 20 × 14 = 280 nghìn, nên lợi nhuận tăng 30 nghìn. Tổng chi phí bình quân ở 60 suất là (300 + 650)/60 ≈ 15,83 nghìn mỗi suất. Số này có tính cả phí quầy đã trả.",
    ),
    decision: p(
      "Accept the group order if the 20 meals can be delivered without losing other sales.",
      "Nên nhận đơn nếu làm đủ 20 suất mà không mất các lượt bán khác.",
    ),
    other: p(
      "If taking the order causes 50 thousand VND of lost contribution from other sales, recalculate.",
      "Nếu nhận đơn làm mất 50 nghìn đồng phần thu còn lại sau chi phí biến đổi từ các lượt bán khác, hãy tính lại.",
    ),
    boundary: p(
      "The incremental gain becomes 30 − 50 = −20 thousand VND. The stall fee still does not change, but the missed sales do.",
      "Phần lợi nhuận tăng thêm trở thành 30 − 50 = −20 nghìn đồng. Phí quầy vẫn không đổi; khoản bỏ lỡ do mất lượt bán thì có.",
    ),
    check: p(
      "If the group instead pays 11 thousand VND per meal and there are no displaced sales, what happens to profit?",
      "Nếu nhóm chỉ trả 11 nghìn đồng mỗi suất và không làm mất các lượt bán khác, lợi nhuận thay đổi thế nào?",
    ),
    options: [
      p("Profit falls by 30 thousand VND.", "Lợi nhuận giảm 30 nghìn đồng."),
      p("Profit rises by 220 thousand VND.", "Lợi nhuận tăng 220 nghìn đồng."),
      p("Profit falls by 330 thousand VND.", "Lợi nhuận giảm 330 nghìn đồng."),
    ],
  },
  competition: {
    title: p(
      "Keep selling at a loss or close for the day?",
      "Bán tiếp dù đang lỗ hay đóng quầy hôm nay?",
    ),
    topics: [
      p(
        "Price taking and the output decision",
        "Chấp nhận giá thị trường và chọn sản lượng",
      ),
      p("Shutdown in the short run", "Tạm ngừng sản xuất trong ngắn hạn"),
      p(
        "Exit and entry in the long run",
        "Rời thị trường hoặc gia nhập trong dài hạn",
      ),
    ],
    question: p(
      "Can staying open be better than closing when today's profit is negative?",
      "Lợi nhuận hôm nay âm, nhưng bán tiếp có thể tốt hơn đóng quầy không?",
    ),
    input: p(
      "A price-taking stall sells 30 meals at 25 thousand VND per meal at its best positive output. That batch costs 600 thousand in avoidable food and wages. The day's prepaid rent is 210 thousand and cannot be refunded. Compare producing the batch with selling nothing.",
      "Một quầy chấp nhận giá thị trường bán được 30 suất ở giá 25 nghìn đồng mỗi suất. Đây là mức sản lượng tốt nhất trong các phương án có bán. Nguyên liệu và tiền công của mẻ này hết 600 nghìn và có thể tránh được nếu không bán. Tiền thuê quầy 210 nghìn đã trả, không hoàn lại. So sánh bán mẻ này với nghỉ bán cả buổi.",
    ),
    work: p(
      "Operating brings in 30 × 25 = 750 thousand VND; profit is 750 − 600 − 210 = −60. With no sales it loses 210. Selling reduces the loss by 150. Average variable cost is 600/30 = 20 thousand per meal at the chosen batch; 25 covers it even though total cost is not fully recovered.",
      "Bán được 30 × 25 = 750 nghìn đồng doanh thu; lợi nhuận là 750 − 600 − 210 = −60 nghìn. Nếu nghỉ bán, quầy lỗ 210 nghìn. Bán tiếp giúp lỗ ít hơn 150 nghìn. Chi phí biến đổi bình quân của mẻ là 600/30 = 20 nghìn mỗi suất. Giá 25 nghìn bù được phần đó dù chưa bù hết tổng chi phí.",
    ),
    decision: p(
      "Open today; decide separately whether to renew the site lease.",
      "Hôm nay nên bán; chuyện có thuê quầy tiếp hay không là quyết định riêng.",
    ),
    other: p(
      "Suppose the only feasible positive batch is 30 and the price falls to 18.",
      "Giả sử nếu bán thì chỉ có thể làm mẻ 30 suất, còn giá giảm xuống 18 nghìn đồng.",
    ),
    boundary: p(
      "Revenue becomes 540, below variable cost by 60. Closing now saves 60, while the 210 rent is still lost. If smaller batches are possible, evaluate them too before closing.",
      "Doanh thu còn 540 nghìn, thấp hơn chi phí biến đổi 60 nghìn. Nghỉ bán giúp tránh lỗ thêm 60 nghìn, dù vẫn mất 210 nghìn tiền thuê. Nếu có thể làm mẻ nhỏ hơn, cần xét cả phương án đó.",
    ),
    check: p(
      "If the same batch brings in exactly 600 thousand and rent is still nonrefundable, how does profit compare with closing?",
      "Nếu doanh thu của mẻ đúng bằng 600 nghìn và tiền thuê vẫn không hoàn lại, lợi nhuận khi bán so với khi nghỉ thế nào?",
    ),
    options: [
      p("Both lose 210 thousand VND.", "Cả hai đều lỗ 210 nghìn đồng."),
      p(
        "Operating breaks even; closing loses 210.",
        "Bán thì hòa vốn, nghỉ thì lỗ 210 nghìn.",
      ),
      p(
        "Operating loses 600; closing loses nothing.",
        "Bán lỗ 600 nghìn, nghỉ không lỗ.",
      ),
    ],
  },
  monopoly: {
    title: p(
      "Set one price, not an independent price and quantity",
      "Chọn một mức giá: sản lượng phải phù hợp với đường cầu",
    ),
    topics: [
      p(
        "Market definition and barriers to entry",
        "Xác định thị trường và rào cản gia nhập",
      ),
      p(
        "Revenue, cost and a uniform monopoly price",
        "Doanh thu, chi phí và một mức giá độc quyền",
      ),
      p(
        "Welfare, price discrimination and regulation",
        "Phúc lợi, phân biệt giá và điều tiết",
      ),
    ],
    question: p(
      "How many meal vouchers would one seller offer, and what price follows?",
      "Nếu chỉ có một người bán, họ sẽ bán bao nhiêu phiếu ăn và đặt giá nào?",
    ),
    input: p(
      "One operator sets a uniform price in a hypothetical prepaid lunch-voucher market with no close substitutes. P = 50 − Q is willingness to pay in thousand VND per voucher, and Q is vouchers per lunch period. Marginal cost is 10 thousand VND per voucher; fixed cost is 100 thousand per period.",
      "Trong thị trường phiếu ăn trả trước giả định, chỉ có một quầy bán cùng mức giá cho mọi khách và không có sản phẩm dễ thay thế. P = 50 − Q là mức sẵn lòng trả, tính bằng nghìn đồng mỗi phiếu; Q là số phiếu mỗi buổi. Chi phí cận biên là 10 nghìn đồng mỗi phiếu và chi phí cố định là 100 nghìn mỗi buổi.",
    ),
    work: p(
      "TR = (50 − Q)Q, so marginal revenue is MR = 50 − 2Q for this linear demand. Set MR = MC: 50 − 2Q = 10 gives Q = 20. Demand gives P = 30. Profit = (30 − 10) × 20 − 100 = 300 thousand VND. Using MR = 10 as the price would not produce this quantity on demand.",
      "Tổng doanh thu TR = (50 − Q)Q. Với đường cầu tuyến tính này, doanh thu cận biên MR = 50 − 2Q. Đặt MR bằng chi phí cận biên: 50 − 2Q = 10, được Q = 20. Thay vào đường cầu, giá P = 30. Lợi nhuận là (30 − 10) × 20 − 100 = 300 nghìn đồng. Không lấy MR = 10 làm giá bán: ở giá đó, lượng cầu khác 20.",
    ),
    decision: p(
      "Sell 20 vouchers at 30 thousand VND each under these assumptions.",
      "Theo các giả định trên, bán 20 phiếu với giá 30 nghìn đồng mỗi phiếu.",
    ),
    other: p(
      "Keeping demand and marginal cost fixed, compare the surplus-maximizing quantity with the monopolist's quantity.",
      "Giữ nguyên cầu và chi phí cận biên. So sánh lượng tối đa hóa tổng thặng dư với lượng của người bán độc quyền.",
    ),
    boundary: p(
      "Set willingness to pay equal to MC: 50 − Q = 10 gives 40 vouchers. The lost gains from trade are ½ × (40 − 20) × (30 − 10) = 200 thousand VND, assuming production continues. Whether a regulation should impose that quantity also depends on coverage, fixed costs and enforcement.",
      "Đặt mức sẵn lòng trả bằng chi phí cận biên: 50 − Q = 10, được 40 phiếu. Nếu vẫn sản xuất, phần thặng dư mất đi là ½ × (40 − 20) × (30 − 10) = 200 nghìn đồng. Có nên điều tiết tới mức này còn tùy khả năng phục vụ, chi phí cố định và cách thực thi.",
    ),
    check: p(
      "With the same demand and marginal cost rising to 14, what are profit-maximizing quantity and price?",
      "Giữ nguyên đường cầu, cho chi phí cận biên tăng lên 14 nghìn. Sản lượng và giá tối đa hóa lợi nhuận là bao nhiêu?",
    ),
    options: [
      p(
        "18 vouchers at 32 thousand VND per voucher",
        "18 phiếu, giá 32 nghìn đồng mỗi phiếu",
      ),
      p(
        "36 vouchers at 14 thousand VND per voucher",
        "36 phiếu, giá 14 nghìn đồng mỗi phiếu",
      ),
      p(
        "18 vouchers at 14 thousand VND per voucher",
        "18 phiếu, giá 14 nghìn đồng mỗi phiếu",
      ),
    ],
  },
  imperfect: {
    title: p(
      "Predict the reply to a discount",
      "Dự đoán đối thủ sẽ phản ứng thế nào khi giảm giá",
    ),
    topics: [
      p(
        "Differentiation and monopolistic competition",
        "Khác biệt sản phẩm và cạnh tranh độc quyền",
      ),
      p(
        "Best responses and Nash equilibrium",
        "Phản ứng tốt nhất và cân bằng Nash",
      ),
      p(
        "Price versus quantity competition",
        "Cạnh tranh bằng giá và bằng sản lượng",
      ),
    ],
    question: p(
      "Do two rival stalls hold their prices when each can discount?",
      "Hai quầy đối thủ có giữ giá khi bên nào cũng được quyền giảm giá không?",
    ),
    input: p(
      "Stalls A and B choose Keep or Discount once and simultaneously. Profits are in hundred thousand VND per day, listed A then B. (Keep, Keep): (8, 8); (Discount, Keep): (10, 3); (Keep, Discount): (3, 10); (Discount, Discount): (5, 5).",
      "Hai quầy A và B cùng lúc chọn Giữ giá hoặc Giảm giá cho một ngày. Lợi nhuận tính bằng trăm nghìn đồng/ngày, ghi theo thứ tự A rồi B. (Giữ, Giữ): (8, 8); (Giảm, Giữ): (10, 3); (Giữ, Giảm): (3, 10); (Giảm, Giảm): (5, 5).",
    ),
    work: p(
      "If B keeps, A compares 8 with 10 and prefers Discount. If B discounts, A compares 3 with 5 and again prefers Discount. The matrix is symmetric, so B makes the same comparisons. At (Discount, Discount) neither firm can gain by switching alone.",
      "Nếu B giữ giá, A so 8 với 10 và muốn giảm. Nếu B giảm, A so 3 với 5 và vẫn muốn giảm. Bảng đối xứng nên B cũng so như vậy. Khi cả hai giảm giá, một quầy tự đổi ý sẽ không tăng được lợi nhuận.",
    ),
    decision: p(
      "Both discount in the one-shot Nash equilibrium even though both would earn more at (Keep, Keep).",
      "Trong cân bằng Nash của cuộc chơi một lượt, cả hai giảm giá dù cùng giữ giá sẽ có lợi hơn cho cả hai.",
    ),
    other: p(
      "Suppose a distinctive menu makes keeping the price yield 6 for a stall when the rival discounts, instead of 3. All other payoffs stay fixed.",
      "Giả sử thực đơn khác biệt giúp quầy giữ giá thu được 6 khi đối thủ giảm giá, thay vì 3. Các mức lợi nhuận khác giữ nguyên.",
    ),
    boundary: p(
      "Now the best response to Discount is Keep because 6 > 5; against Keep it is still Discount because 10 > 8. The two asymmetric outcomes are Nash equilibria. The original result depended on the payoffs, not just there being two firms.",
      "Giờ nếu đối thủ giảm giá, giữ giá tốt hơn vì 6 > 5; nếu đối thủ giữ giá, giảm giá vẫn tốt hơn vì 10 > 8. Hai kết quả mà một quầy giữ và quầy kia giảm đều là cân bằng Nash. Kết luận ban đầu dựa vào mức lợi nhuận cụ thể, không chỉ vào việc thị trường có hai quầy.",
    ),
    check: p(
      "In the original table, if B keeps its price, what does A prefer?",
      "Trong bảng ban đầu, nếu B giữ giá thì A chọn gì?",
    ),
    options: [
      p("Discount, because 10 > 8 for A.", "Giảm giá, vì với A thì 10 > 8."),
      p(
        "Keep, because 8 > 5 in two different rows.",
        "Giữ giá, vì 8 > 5 ở hai hàng khác nhau.",
      ),
      p(
        "Keep, because B's profit would be higher.",
        "Giữ giá, vì lợi nhuận của B sẽ cao hơn.",
      ),
    ],
  },
  factors: {
    title: p(
      "Value an extra hour on the lunch shift",
      "Một giờ làm thêm tạo ra bao nhiêu giá trị?",
    ),
    topics: [
      p(
        "Derived demand for an input",
        "Cầu đầu vào phát sinh từ nhu cầu bán sản phẩm",
      ),
      p("Labor demand and wages", "Cầu lao động và tiền công"),
      p("Capital, land and economic rent", "Vốn, đất đai và tiền thuê kinh tế"),
    ],
    question: p(
      "Should either stall pay for one more hour of work?",
      "Quầy nào nên trả tiền để thuê thêm một giờ lao động?",
    ),
    input: p(
      "One extra labor hour adds six meals to either stall. The price-taking stall sells a meal at 20 thousand VND. The price-setting stall gains 13 thousand VND of revenue per extra meal over this range. An hour costs 90 thousand VND. No other variable cost changes.",
      "Một giờ lao động tăng thêm giúp mỗi quầy làm thêm sáu suất. Quầy chấp nhận giá thị trường bán 20 nghìn đồng mỗi suất. Với quầy tự định giá, mỗi suất tăng thêm chỉ làm doanh thu tăng 13 nghìn đồng trong khoảng sản lượng đang xét. Tiền công một giờ là 90 nghìn đồng. Các chi phí biến đổi khác không đổi.",
    ),
    work: p(
      "Compare added revenue with the added wage. The price-taking stall gains 6 × 20 = 120 thousand and keeps 30 after paying the wage. The price-setting stall gains 6 × 13 = 78 thousand, 12 below the wage. The advertised price is not necessarily the added revenue for the seller who adjusts price.",
      "So doanh thu tăng thêm với tiền công tăng thêm. Quầy chấp nhận giá thu thêm 6 × 20 = 120 nghìn, còn 30 nghìn sau khi trả công. Quầy tự định giá chỉ thu thêm 6 × 13 = 78 nghìn, thấp hơn tiền công 12 nghìn. Với người bán phải thay đổi giá, giá niêm yết không nhất thiết bằng doanh thu tăng thêm mỗi suất.",
    ),
    decision: p(
      "Only the price-taking stall hires the extra hour at this wage.",
      "Với mức công này, chỉ quầy chấp nhận giá thị trường nên thuê thêm một giờ.",
    ),
    other: p(
      "Change the extra output from six to eight meals, holding the wage and both revenue rates fixed.",
      "Tăng số suất làm thêm từ sáu lên tám. Giữ nguyên tiền công và doanh thu tăng thêm trên mỗi suất của từng quầy.",
    ),
    boundary: p(
      "The extra revenues become 160 and 104, so both now hire. If the same change affects every stall, market wages and meal prices can move; this calculation does not determine those market effects.",
      "Doanh thu tăng thêm lần lượt là 160 và 104 nghìn, nên giờ cả hai quầy đều muốn thuê. Nếu mọi quầy cùng thay đổi, giá suất ăn và tiền công trên thị trường có thể đổi theo. Phép tính trên chưa cho biết chúng sẽ đổi thế nào.",
    ),
    check: p(
      "At six extra meals and the same added revenue per meal, which stall hires if the hourly wage falls to 80 thousand VND?",
      "Nếu vẫn làm thêm sáu suất và doanh thu tăng thêm mỗi suất không đổi, quầy nào thuê thêm khi tiền công giảm còn 80 nghìn đồng/giờ?",
    ),
    options: [
      p(
        "Only the price-taking stall; 120 clears the wage but 78 does not.",
        "Chỉ quầy chấp nhận giá; 120 đủ bù tiền công, 78 thì không.",
      ),
      p(
        "Both, because both generate positive revenue.",
        "Cả hai, vì quầy nào cũng thu thêm được tiền.",
      ),
      p(
        "Neither, because 80 exceeds the price of one meal.",
        "Không quầy nào, vì 80 cao hơn giá một suất.",
      ),
    ],
  },
  review: {
    title: p(
      "Compare a meal price cap with a per-meal subsidy",
      "So sánh giá trần suất ăn với trợ cấp theo từng suất",
    ),
    topics: [
      p("Set the baseline and units", "Chọn mốc so sánh và ghi đơn vị"),
      p(
        "Separate availability, prices and public spending",
        "Tách số suất mua được, mức giá và chi ngân sách",
      ),
      p(
        "Write a recommendation and state what could change it",
        "Viết đề xuất và nêu điều gì có thể làm bạn đổi ý",
      ),
    ],
    question: p(
      "How would you compare the policies at the same buyer price, and who would actually get a meal?",
      "Muốn so sánh hai chính sách ở cùng giá người mua trả thì làm thế nào, và ai thực sự mua được suất ăn?",
    ),
    input: p(
      "For a meal market, Qd = 40 − 2Pb and Qs = 4Ps − 8. Pb and Ps are the buyer and seller prices in thousand VND per meal; quantities are in hundreds of meals per week. Assume a competitive market without external costs. Compare a price ceiling of 6 with a subsidy of 3 per meal, paid to sellers for each sale. There is no subsidy under the ceiling.",
      "Lượng cầu suất ăn là Qd = 40 − 2Pb và lượng cung là Qs = 4Ps − 8. Pb là giá người mua trả, Ps là giá người bán nhận, đều tính bằng nghìn đồng mỗi suất. Lượng tính bằng trăm suất mỗi tuần. Giả sử thị trường cạnh tranh, không có chi phí gây ra cho bên thứ ba. So giá trần 6 nghìn với trợ cấp 3 nghìn cho người bán trên mỗi suất bán được. Không có trợ cấp khi áp giá trần.",
    ),
    work: p(
      "Without policy Pb = Ps, so 40 − 2P = 4P − 8 gives P = 8 and Q = 24 (2,400 meals). At the ceiling Pb = Ps = 6: Qd = 28 and Qs = 16, a shortage of 1,200 meals. With the subsidy Ps = Pb + 3, so 40 − 2Pb = 4(Pb + 3) − 8, giving Pb = 6, Ps = 9 and Q = 28. Public spending is 3 thousand VND × 2,800 meals = 8.4 million VND per week.",
      "Chưa có chính sách thì Pb = Ps. Giải 40 − 2P = 4P − 8 được P = 8 và Q = 24 (2.400 suất). Với giá trần, Pb = Ps = 6: Qd = 28 và Qs = 16, tức thiếu 1.200 suất. Có trợ cấp thì Ps = Pb + 3. Giải 40 − 2Pb = 4(Pb + 3) − 8, được Pb = 6, Ps = 9 và Q = 28. Ngân sách chi 3 nghìn đồng × 2.800 suất = 8,4 triệu đồng mỗi tuần.",
    ),
    decision: p(
      "The same buyer price can mean 1,600 or 2,800 meals sold and very different public spending. The model cannot identify which students get the meals.",
      "Cùng mức giá người mua trả nhưng có thể bán tối đa 1.600 suất hoặc bán 2.800 suất, với khoản chi công rất khác nhau. Mô hình chưa cho biết sinh viên nào mua được.",
    ),
    other: p(
      "Suppose the budget can cover at most 5.2 million VND weekly. Test a subsidy of 2 thousand VND per meal. Then write a short recommendation that states who should benefit and what you still need to measure.",
      "Giả sử ngân sách chi tối đa 5,2 triệu đồng mỗi tuần. Thử trợ cấp 2 nghìn đồng mỗi suất. Viết đề xuất ngắn: nêu nhóm cần hỗ trợ và thông tin bạn còn phải thu thập.",
    ),
    boundary: p(
      "Now 40 − 2Pb = 4(Pb + 2) − 8 gives Pb ≈ 6.67 and Q ≈ 26.67 (about 2,667 meals). Spending is about 5.33 million VND, still over budget. A targeted program might change the result, but would need a new model or data on eligibility, take-up and administration.",
      "Khi đó, 40 − 2Pb = 4(Pb + 2) − 8 cho Pb ≈ 6,67 và Q ≈ 26,67 (khoảng 2.667 suất). Khoản chi khoảng 5,33 triệu đồng, vẫn vượt ngân sách. Trợ cấp theo đối tượng có thể cho kết quả khác, nhưng cần mô hình mới hoặc dữ liệu về điều kiện hưởng, tỷ lệ tham gia và chi phí triển khai.",
    ),
    check: p(
      "Why is the posted buyer price alone insufficient to choose a policy?",
      "Vì sao không thể chỉ nhìn vào giá người mua trả để chọn chính sách?",
    ),
    options: [
      p(
        "Equal prices can go with different numbers of meals sold, different beneficiaries and different spending.",
        "Cùng giá vẫn có thể khác số suất bán, nhóm mua được và số tiền ngân sách phải chi.",
      ),
      p(
        "If prices match, the same number of meals must be sold.",
        "Giá bằng nhau thì số suất bán bắt buộc bằng nhau.",
      ),
      p(
        "A subsidy never costs public funds if sellers receive it.",
        "Trợ cấp không tốn ngân sách nếu người nhận là người bán.",
      ),
    ],
  },
} satisfies Record<string, CampusCase>;

export type CampusSection = keyof typeof campus;

export function campusCheckPrompt(key: CampusSection, lang: 0 | 1) {
  const plan: CampusCase = campus[key];
  return [
    plan.input[lang],
    key === "foundations"
      ? p(
          "Now reduce the workshop fee to 20 thousand VND.",
          "Giảm học phí của buổi học xuống 20 nghìn đồng.",
        )[lang]
      : "",
    plan.check[lang],
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function campusIntro(key: CampusSection) {
  const plan: CampusCase = campus[key];
  const text = (lang: 0 | 1) =>
    [
      "## " + p("Topics covered", "Nội dung chính")[lang],
      plan.topics.map((topic) => "- " + topic[lang]).join("\n"),
      "## " + p("The case for this section", "Tình huống của chương")[lang],
      plan.question[lang] + " " + plan.input[lang],
      "## " +
        p("What you will be able to do", "Học xong, bạn có thể làm gì?")[lang],
      p(
        "Work through the case and explain your recommendation. Identify a change that would make you revisit it.",
        "Giải tình huống, giải thích phương án bạn chọn và chỉ ra một thay đổi có thể khiến bạn xem lại phương án đó.",
      )[lang],
    ].join("\n\n");
  return {
    title: "Section map: " + plan.title[0],
    titleVi: "Mở đầu: " + plan.title[1],
    content: text(0),
    contentVi: text(1),
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 6,
  };
}

export function campusWorkshop(key: CampusSection) {
  const plan: CampusCase = campus[key];
  const text = langIndexes.map((lang) =>
    [
      "## " + p("Case and assumptions", "Tình huống và giả định")[lang],
      plan.question[lang] + "\n\n" + plan.input[lang],
      "## " + p("Work through it", "Làm từng bước")[lang],
      plan.work[lang] + "\n\n**" + plan.decision[lang] + "**",
      "## " + p("Change one assumption", "Đổi một điều kiện")[lang],
      plan.other[lang] +
        "\n\n::reading-answer\n\n" +
        plan.boundary[lang] +
        "\n\n::end-reading-answer",
      ...(plan.reference
        ? [
            "## " + p("Further reading", "Đọc thêm (tiếng Anh)")[lang],
            plan.reference[0] +
              ". [Source](" +
              sections +
              plan.reference[1] +
              "). " +
              plan.reference[2][lang],
          ]
        : []),
    ].join("\n\n"),
  ) as [string, string];
  return note(
    "campus-lunch-case-v1",
    plan.title,
    text,
    [campusCheckPrompt(key, 0), campusCheckPrompt(key, 1)],
    plan.options,
    {
      workshop: true,
      minutes: key === "review" ? 28 : 16,
    },
  );
}
