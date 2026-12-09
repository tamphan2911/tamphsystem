import type { LocalText } from "../microeconomics/types";
import { independentPractice } from "../reading-structure";

const p = (en: string, vi: string): LocalText => [en, vi];
type Plan = {
  samples: readonly (readonly [control: number, ...results: number[]])[];
  columns: readonly LocalText[];
  predict: LocalText;
  work: LocalText;
  attempt: readonly [LocalText, LocalText];
};

export const macroGraphPlans = {
  "ad-as": {
    samples: [
      [155, 150, 95],
      [175, 175, 105],
      [135, 125, 85],
    ],
    columns: [
      p("AD intercept", "Tung độ gốc của AD"),
      p("Real output Y", "Sản lượng thực Y"),
      p("Price level P", "Mức giá P"),
    ],
    predict: p(
      "Imagine households decide to spend more at every price level. The slider represents that change by raising the AD intercept from 155 to 175. Keep short-run aggregate supply fixed. Predict the direction of output and the price level before looking at the new intersection.",
      "Giả sử ở mỗi mức giá, các hộ gia đình đều muốn chi tiêu nhiều hơn. Thanh trượt biểu diễn thay đổi này bằng cách tăng tung độ gốc của AD từ 155 lên 175. Giữ nguyên đường tổng cung ngắn hạn. Trước khi xem giao điểm mới, hãy dự đoán sản lượng và mức giá tăng hay giảm.",
    ),
    work: p(
      "At the original intersection, 155 − 0.4Y = 35 + 0.4Y, giving Y = 150 and P = 95. After the shift, 175 − 35 = 0.8Y, so Y = 175 and P = 35 + 0.4 × 175 = 105. The equilibrium moves along the unchanged supply curve. Nothing in this experiment says the economy can sustain a higher level of production with the same resources.",
      "Tại giao điểm ban đầu, 155 − 0,4Y = 35 + 0,4Y, nên Y = 150 và P = 95. Sau khi tổng cầu dịch chuyển, 175 − 35 = 0,8Y; suy ra Y = 175 và P = 35 + 0,4 × 175 = 105. Điểm cân bằng di chuyển dọc đường tổng cung cũ. Kết quả này chưa cho biết nền kinh tế có thể duy trì sản lượng cao hơn với cùng nguồn lực hay không.",
    ),
    attempt: [
      p(
        "Set the intercept to 135 to represent a fall in demand. Calculate the new point, then compare it with the original. Does the fall in P alone tell you by how much the inflation rate changed?",
        "Đặt tung độ gốc ở 135 để biểu diễn tổng cầu giảm. Tính giao điểm mới rồi so với mốc ban đầu. Chỉ dựa vào việc P giảm, bạn có biết tỷ lệ lạm phát thay đổi bao nhiêu không?",
      ),
      p(
        "The new output is (135 − 35)/0.8 = 125, and P = 35 + 0.4 × 125 = 85. Both fall. The chart compares the price level in two scenarios; it does not give successive observations with dates for measuring changes in an inflation rate.",
        "Sản lượng mới là (135 − 35)/0,8 = 125; mức giá là 35 + 0,4 × 125 = 85. Cả hai đều giảm. Hình so sánh mức giá giữa hai tình huống, không cho chuỗi mức giá theo thời gian để tính lạm phát thay đổi bao nhiêu.",
      ),
    ],
  },
  "supply-shock": {
    samples: [
      [35, 150, 95],
      [55, 125, 105],
      [25, 162.5, 90],
    ],
    columns: [
      p("SRAS intercept", "Tung độ gốc của SRAS"),
      p("Real output Y", "Sản lượng thực Y"),
      p("Price level P", "Mức giá P"),
    ],
    predict: p(
      "A rise in input costs means firms require a higher selling price at each output level. In the graph, raise the intercept of short-run aggregate supply (SRAS) from 35 to 55. Hold AD fixed. Compare your prediction with the demand experiment, where prices also rose.",
      "Đầu vào đắt hơn khiến doanh nghiệp cần mức giá bán cao hơn ở mỗi mức sản lượng. Trên đồ thị, tăng tung độ gốc của tổng cung ngắn hạn (SRAS) từ 35 lên 55 và giữ nguyên AD. So dự đoán của bạn với bài tổng cầu, nơi mức giá cũng tăng.",
    ),
    work: p(
      "The new crossing solves 155 − 0.4Y = 55 + 0.4Y: Y = 100/0.8 = 125 and P = 105. The previous demand experiment also reached P = 105 but at Y = 175. A price observation alone cannot separate those stories. Changes in output and evidence about spending or input costs can help distinguish them; they do not prove only one shock occurred.",
      "Giao điểm mới thỏa 155 − 0,4Y = 55 + 0,4Y: Y = 100/0,8 = 125 và P = 105. Bài tổng cầu trước đó cũng cho P = 105 nhưng tại Y = 175. Chỉ nhìn mức giá thì không phân biệt được hai trường hợp. Số liệu sản lượng, chi tiêu và giá đầu vào giúp kiểm tra hai cách giải thích, nhưng không chứng minh chỉ có một cú sốc xảy ra.",
    ),
    attempt: [
      p(
        "Suppose an input-price fall instead lowers the SRAS intercept to 25. Solve for output and prices. How would a fall in demand differ in this model?",
        "Giả sử giá đầu vào giảm, kéo tung độ gốc của SRAS xuống 25. Tính sản lượng và mức giá mới. Nếu nguyên nhân là tổng cầu giảm thì kết quả khác ở đâu?",
      ),
      p(
        "With AD fixed, Y = (155 − 25)/0.8 = 162.5 and P = 155 − 0.4 × 162.5 = 90. A fall in demand also lowers P, but would reduce output rather than increase it on the original supply curve.",
        "Giữ AD cố định, Y = (155 − 25)/0,8 = 162,5 và P = 155 − 0,4 × 162,5 = 90. Tổng cầu giảm cũng làm P giảm, nhưng dọc đường cung ban đầu, sản lượng sẽ giảm thay vì tăng.",
      ),
    ],
  },
  deflator: {
    samples: [
      [2, 120, 120, 100],
      [2.5, 150, 120, 125],
      [1.75, 105, 120, 87.5],
    ],
    columns: [
      p("Current unit price", "Giá một đơn vị kỳ này"),
      p("Nominal GDP", "GDP danh nghĩa"),
      p("Real GDP", "GDP thực"),
      p("GDP deflator", "Chỉ số điều chỉnh GDP"),
    ],
    predict: p(
      "This economy produces only one good. The graph marks 60 units. GDP at current prices uses the price shown on the slider; GDP at base-year prices always uses 2 per unit. At a current price of 2.5, predict which line changes and which GDP series stays at its original value.",
      "Nền kinh tế chỉ sản xuất một loại hàng. Chấm trên đồ thị ứng với 60 đơn vị. GDP danh nghĩa dùng giá trên thanh trượt; GDP thực luôn dùng giá năm gốc là 2 mỗi đơn vị. Khi giá hiện tại lên 2,5, hãy dự đoán đường nào đổi và chỉ tiêu GDP nào giữ nguyên.",
    ),
    work: p(
      "At 60 units, nominal GDP is 60 × 2.5 = 150 and real GDP is 60 × 2 = 120. The deflator is (150/120) × 100 = 125. A rise from 100 to 125 reflects a price increase of 25% in this one-good comparison. There is no real growth because units produced did not change. A GDP deflator is not generally the price index for a household's shopping basket.",
      "Với 60 đơn vị, GDP danh nghĩa là 60 × 2,5 = 150, còn GDP thực là 60 × 2 = 120. Chỉ số điều chỉnh GDP bằng (150/120) × 100 = 125. Trong ví dụ một loại hàng, chỉ số từ 100 lên 125 phản ánh giá tăng 25%. Sản lượng không đổi nên không có tăng trưởng thực. Chỉ số điều chỉnh GDP không nhất thiết trùng với chỉ số giá giỏ hàng hộ gia đình mua.",
    ),
    attempt: [
      p(
        "First set the price to 1.75. Then leave the graph and let the economy produce 80 units instead of 60 at that price. Find both GDP values and the deflator at 80 units. Why does the price index not change between the two output levels?",
        "Trước hết đặt giá ở 1,75. Sau đó xét ngoài đồ thị: nền kinh tế sản xuất 80 thay vì 60 đơn vị, vẫn bán giá 1,75. Tính GDP danh nghĩa, GDP thực và chỉ số điều chỉnh GDP ở mức 80 đơn vị. Vì sao chỉ số giá không đổi giữa hai mức sản lượng?",
      ),
      p(
        "At 80 units, nominal GDP = 140 and real GDP = 160. The deflator is 140/160 × 100 = 87.5, the same as at 60 units and price 1.75. Quantity multiplies both GDP measures and cancels out of the ratio; that argument is specific to this one-good setup.",
        "Với 80 đơn vị, GDP danh nghĩa là 140, GDP thực là 160. Chỉ số điều chỉnh bằng 140/160 × 100 = 87,5, cũng như khi sản xuất 60 đơn vị ở giá 1,75. Số lượng nhân vào cả tử và mẫu nên triệt tiêu. Lập luận này dựa trên mô hình chỉ có một loại hàng.",
      ),
    ],
  },
  "keynesian-cross": {
    samples: [
      [100, 400, 400],
      [120, 480, 480],
      [90, 360, 360],
    ],
    columns: [
      p("Autonomous spending", "Chi tiêu tự định"),
      p("Real output Y", "Sản lượng thực Y"),
      p("Planned spending E", "Chi tiêu dự kiến E"),
    ],
    predict: p(
      "Start where planned spending equals output: E = 100 + 0.75Y and Y = 400. Raise autonomous spending by 20, leaving the slope at 0.75. At the old output, does the economy now produce more or less than buyers plan to purchase?",
      "Bắt đầu tại điểm chi tiêu dự kiến bằng sản lượng: E = 100 + 0,75Y và Y = 400. Tăng chi tiêu tự định 20, vẫn giữ độ dốc 0,75. Nếu doanh nghiệp còn sản xuất ở mức cũ, lượng hàng làm ra lớn hơn hay nhỏ hơn lượng người mua dự định mua?",
    ),
    work: p(
      "At Y = 400, the new plan calls for E = 120 + 0.75 × 400 = 420. Buyers' plans exceed current output by 20, creating pressure on inventories and an incentive to produce more. Solving Y = 120 + 0.75Y gives Y = 480. A 20-unit shift up in the planned spending line raises equilibrium output by 80 because higher income induces another round of spending. This is a fixed-price model, not a growth forecast.",
      "Tại Y = 400, chi tiêu dự kiến mới là E = 120 + 0,75 × 400 = 420. Kế hoạch mua vượt sản lượng hiện có 20, tạo áp lực giảm tồn kho và khiến doanh nghiệp có lý do tăng sản lượng. Giải Y = 120 + 0,75Y được Y = 480. Đường chi tiêu dịch lên 20 nhưng sản lượng cân bằng tăng 80, vì thu nhập tăng kéo theo chi tiêu vòng sau. Đây là mô hình giữ giá cố định, không phải dự báo tăng trưởng.",
    ),
    attempt: [
      p(
        "Set autonomous spending to 90. If firms still produce 400 at first, calculate the unplanned inventory change. Then calculate the final output and explain why it does not fall by just 10.",
        "Đặt chi tiêu tự định ở 90. Nếu doanh nghiệp ban đầu vẫn sản xuất 400, tính phần tồn kho tăng hay giảm ngoài dự kiến. Sau đó tính sản lượng cân bằng mới và giải thích vì sao sản lượng không chỉ giảm 10.",
      ),
      p(
        "Planned spending at 400 is 90 + 300 = 390, so unplanned inventories rise by 10. Equilibrium falls to 90/0.25 = 360. Lower output means lower income and less induced spending. The initial inventory change and the full equilibrium output change are different quantities.",
        "Tại 400, chi tiêu dự kiến là 90 + 300 = 390, nên tồn kho tăng ngoài dự kiến 10. Cân bằng giảm xuống 90/0,25 = 360. Sản lượng thấp hơn làm thu nhập giảm, rồi chi tiêu theo thu nhập cũng giảm. Phần tồn kho ban đầu và mức giảm sản lượng đến khi cân bằng là hai đại lượng khác nhau.",
      ),
    ],
  },
  "fiscal-cross": {
    samples: [
      [50, 100 / 0.35, 100 / 0.35],
      [90, 400, 400],
      [70, 120 / 0.35, 120 / 0.35],
    ],
    columns: [
      p(
        "Government purchases G",
        "Chi mua hàng hóa và dịch vụ của chính phủ G",
      ),
      p("Real output Y", "Sản lượng thực Y"),
      p("Planned spending E", "Chi tiêu dự kiến E"),
    ],
    predict: p(
      "A budget team wants Y = 400 in a fixed-price model with E = 50 + G + 0.65Y. Starting at G = 50, would increasing purchases by the entire output gap overshoot the target? Solve for G first, then check with the slider.",
      "Nhóm lập ngân sách muốn Y đạt 400 trong mô hình giá cố định với E = 50 + G + 0,65Y. Từ G = 50, nếu tăng chi bằng toàn bộ khoảng thiếu sản lượng thì có vượt mục tiêu không? Hãy tính G rồi mới kiểm tra bằng thanh trượt.",
    ),
    work: p(
      "At the target, 0.35 × 400 = 50 + G, so G = 90. Purchases rise by only 40. The original output was 100/0.35 ≈ 285.71, so output rises by about 114.29. The multiplier is 1/0.35, with the 0.65 slope already net of leakages. These results hold other spending parameters and the price level fixed; they do not specify how the purchases are financed.",
      "Tại mục tiêu, 0,35 × 400 = 50 + G, nên G = 90. Chính phủ chỉ cần tăng chi mua 40. Sản lượng cũ là 100/0,35 ≈ 285,71, nên sản lượng tăng khoảng 114,29. Số nhân là 1/0,35 vì độ dốc 0,65 đã tính phần thu nhập không chuyển thành chi tiêu cho hàng trong nước. Mô hình giữ các tham số khác và mức giá cố định; chưa xét nguồn tài trợ cho khoản chi.",
    ),
    attempt: [
      p(
        "Funding constraints allow only G = 70. How much output is still missing from the 400 target? Now suppose, outside the graph, other autonomous spending is 60 rather than 50. Recompute the gap without changing G.",
        "Do giới hạn ngân sách, G chỉ đạt 70. Sản lượng còn thiếu bao nhiêu so với mục tiêu 400? Tiếp theo, xét ngoài đồ thị: chi tiêu tự định khác tăng từ 50 lên 60. Tính lại khoảng thiếu mà không đổi G.",
      ),
      p(
        "At G = 70 and autonomous spending of 50, Y = 120/0.35 ≈ 342.86, short by about 57.14. With other spending of 60, Y = 130/0.35 ≈ 371.43, short by about 28.57. An output change need not come from G when other spending is also changing.",
        "Với G = 70 và khoản chi tự định khác bằng 50, Y = 120/0,35 ≈ 342,86, còn thiếu khoảng 57,14. Nếu khoản chi kia lên 60, Y = 130/0,35 ≈ 371,43, còn thiếu khoảng 28,57. Khi chi tiêu khác cũng đổi, không thể quy toàn bộ biến động sản lượng cho G.",
      ),
    ],
  },
  "money-market": {
    samples: [
      [100, 100, 5],
      [140, 140, 3],
      [80, 80, 6],
    ],
    columns: [
      p("Real supply set on slider", "Cung tiền thực đặt trên thanh trượt"),
      p("Real balances at equilibrium", "Số dư tiền thực tại cân bằng"),
      p("Interest rate (%)", "Lãi suất (%)"),
    ],
    predict: p(
      "At the original output and price level, the demand curve traces how much money people want to hold at each interest rate. Increase real supply from 100 to 140. Before reading the result, identify which line shifts and whether holders need a higher or lower rate to willingly hold 140.",
      "Với sản lượng và mức giá cho trước, đường cầu cho biết người dân muốn giữ bao nhiêu tiền ở mỗi mức lãi suất. Tăng cung tiền thực từ 100 lên 140. Trước khi đọc kết quả, hãy chỉ ra đường nào dịch và lãi suất phải tăng hay giảm để người dân muốn giữ đủ 140.",
    ),
    work: p(
      "Read the intersections on the same money-demand curve: i = 10 − 0.05 × 100 = 5%, then i = 10 − 0.05 × 140 = 3%. The rate falls by two percentage points, not by two percent. In this model a lower return on interest-bearing alternatives lowers the opportunity cost of holding money. The experiment fixes real balances; it does not describe how a central bank that sets a policy rate implements that rate.",
      "Đọc hai giao điểm trên cùng đường cầu tiền: i = 10 − 0,05 × 100 = 5%, rồi i = 10 − 0,05 × 140 = 3%. Lãi suất giảm hai điểm phần trăm, không phải giảm hai phần trăm. Trong mô hình này, mức sinh lời của tài sản thay thế giảm làm chi phí cơ hội của việc giữ tiền giảm. Thí nghiệm ấn định cung tiền thực, không mô tả cách ngân hàng trung ương điều hành một mức lãi suất mục tiêu.",
    ),
    attempt: [
      p(
        "Set real supply to 80. Compare the rate with the original. Then hold supply at 80 and suppose money demand rises so its inverse schedule is i = 11 − 0.05 × balances. What is the new rate and which curve changes?",
        "Đặt cung tiền thực ở 80 và so lãi suất với ban đầu. Tiếp theo, giữ cung ở 80 nhưng giả sử cầu tiền tăng: đường cầu mới có i = 11 − 0,05 × số dư. Lãi suất mới là bao nhiêu và đường nào dịch?",
      ),
      p(
        "Supply of 80 on the old demand curve gives 6%, one percentage point above the original. On the new demand curve, i = 11 − 4 = 7%. At the same real balances, only the demand curve moves in the second comparison.",
        "Cung bằng 80 trên đường cầu cũ cho lãi suất 6%, cao hơn ban đầu một điểm phần trăm. Trên đường cầu mới, i = 11 − 4 = 7%. Ở phép so thứ hai, cung tiền thực giữ nguyên nên chỉ đường cầu dịch chuyển.",
      ),
    ],
  },
  "is-lm": {
    samples: [
      [12, 14 / 0.035, 6],
      [15, 17 / 0.035, -2 + 0.02 * (17 / 0.035)],
      [10, 12 / 0.035, -2 + 0.02 * (12 / 0.035)],
    ],
    columns: [
      p("IS intercept", "Tung độ gốc của IS"),
      p("Real output Y", "Sản lượng thực Y"),
      p("Interest rate (%)", "Lãi suất (%)"),
    ],
    predict: p(
      "The original IS is i = 12 − 0.015Y; LM is i = −2 + 0.02Y. Raise the IS intercept to 15 without moving LM. Predict whether both Y and i rise. The slider changes the equation for IS, not the interest rate directly.",
      "Đường IS ban đầu là i = 12 − 0,015Y; LM là i = −2 + 0,02Y. Tăng tung độ gốc IS lên 15, không dịch LM. Hãy dự đoán Y và i có cùng tăng không. Thanh trượt đổi phương trình IS, không trực tiếp đặt lãi suất.",
    ),
    work: p(
      "Equating the two curves initially gives 14 = 0.035Y, so Y = 400 and i = 6%. After the shift the equation becomes 17 = 0.035Y, so Y ≈ 485.71 and i ≈ 7.71%. The point moves up along LM. If instead the monetary authority held i = 6% throughout, the new IS would give (15 − 6)/0.015 = 600. Here the rate response reduces the output gain; it does not erase it.",
      "Ban đầu, cho hai đường bằng nhau được 14 = 0,035Y, nên Y = 400 và i = 6%. Sau khi IS dịch, 17 = 0,035Y, nên Y ≈ 485,71 và i ≈ 7,71%. Điểm cân bằng đi lên dọc LM. Nếu ngân hàng trung ương giữ i = 6% thì IS mới cho (15 − 6)/0,015 = 600. Trong mô hình này, lãi suất tăng làm mức tăng sản lượng nhỏ đi chứ không triệt tiêu hết.",
    ),
    attempt: [
      p(
        "Set the IS intercept to 10. Solve the joint equilibrium, then solve the new IS at a fixed 6% rate. In which comparison does output fall farther from the initial 400?",
        "Đặt tung độ gốc IS ở 10. Tính cân bằng chung, rồi tính sản lượng trên IS mới nếu lãi suất giữ ở 6%. Trường hợp nào sản lượng giảm xa hơn so với mốc 400 ban đầu?",
      ),
      p(
        "With the graph's LM, Y = 12/0.035 ≈ 342.86 and i ≈ 4.86%. At the fixed rate, Y = (10 − 6)/0.015 ≈ 266.67. The fixed-rate case loses more output because the rate does not fall to partly offset the reduction in spending. This comparison is conditional on the two model rules.",
        "Với LM trong đồ thị, Y = 12/0,035 ≈ 342,86 và i ≈ 4,86%. Nếu giữ lãi suất, Y = (10 − 6)/0,015 ≈ 266,67. Sản lượng giảm nhiều hơn khi giữ lãi suất vì lãi suất không giảm để bù một phần chi tiêu sụt giảm. Kết luận phụ thuộc vào hai quy tắc điều hành đang so sánh.",
      ),
    ],
  },
  phillips: {
    samples: [
      [4, 5, 4],
      [7, 5, 7],
      [6, 5, 6],
    ],
    columns: [
      p("Expected inflation (%)", "Lạm phát kỳ vọng (%)"),
      p("Natural unemployment (%)", "Thất nghiệp tự nhiên (%)"),
      p(
        "Inflation at the natural rate (%)",
        "Lạm phát tại tỷ lệ thất nghiệp tự nhiên (%)",
      ),
    ],
    predict: p(
      "The dot marks unemployment of 5%, the assumed natural rate. Raise expected inflation from 4% to 7% while holding the natural rate and supply conditions fixed. Predict what happens at the dot, then ask what must happen at unemployment of 10% on the two short-run lines.",
      "Chấm trên đồ thị nằm tại tỷ lệ thất nghiệp 5%, tức mức tự nhiên giả định. Tăng kỳ vọng lạm phát từ 4% lên 7%, giữ tỷ lệ tự nhiên và điều kiện cung không đổi. Hãy dự đoán lạm phát tại chấm, rồi xét lạm phát khi thất nghiệp bằng 10% trên hai đường ngắn hạn.",
    ),
    work: p(
      "The formula is actual inflation = expected inflation − 0.6 × (u − 5) for this no-shock case. At u = 5 the adjustment is zero, so inflation moves from 4% to 7%. At u = 10 the adjustment subtracts three percentage points, so inflation moves from 1% to 4%. The two lines have the same slope. The whole short-run line shifts; the vertical long-run line stays at 5%.",
      "Khi không có cú sốc cung, lạm phát thực tế = lạm phát kỳ vọng − 0,6 × (u − 5). Tại u = 5, số hạng điều chỉnh bằng 0, nên lạm phát tăng từ 4% lên 7%. Tại u = 10, trừ ba điểm phần trăm, nên lạm phát tăng từ 1% lên 4%. Hai đường cùng độ dốc: đường ngắn hạn dịch lên còn đường dài hạn vẫn đứng tại 5%.",
    ),
    attempt: [
      p(
        "Set expected inflation to 6%. Compare actual inflation at unemployment of 5% and 8%. At 8%, suppose an adverse supply shock adds two percentage points to the formula. Can you attribute the final inflation rate to expectations alone?",
        "Đặt kỳ vọng lạm phát ở 6%. So lạm phát thực tế khi thất nghiệp là 5% và 8%. Tại 8%, giả sử cú sốc cung bất lợi làm lạm phát tăng thêm hai điểm phần trăm. Có thể quy mức lạm phát cuối cùng cho riêng kỳ vọng không?",
      ),
      p(
        "Without the shock, inflation is 6% at u = 5 and 6 − 0.6 × 3 = 4.2% at u = 8. With the shock it is 6.2%. The example has the same expectations in all three calculations, but unemployment and supply conditions can move inflation away from expectations.",
        "Chưa có cú sốc, lạm phát là 6% tại u = 5 và 6 − 0,6 × 3 = 4,2% tại u = 8. Có cú sốc thì tăng lên 6,2%. Cả ba phép tính đều dùng cùng một mức kỳ vọng, nhưng thất nghiệp và điều kiện cung có thể làm lạm phát thực tế lệch khỏi mức đó.",
      ),
    ],
  },
  forex: {
    samples: [
      [85, 60, 55],
      [95, 70, 60],
      [75, 50, 50],
    ],
    columns: [
      p("Foreign currency demand intercept", "Tung độ gốc của cầu ngoại tệ"),
      p("Foreign currency traded", "Lượng ngoại tệ giao dịch"),
      p(
        "VND per foreign unit (index)",
        "VND trên một đơn vị ngoại tệ (chỉ số)",
      ),
    ],
    predict: p(
      "Importers need more foreign currency to pay their bills. Raise the foreign-currency demand intercept from 85 to 95; leave supply fixed. Read the vertical axis as the domestic cost of one foreign unit. Predict whether the VND buys more or less foreign currency after the move.",
      "Các nhà nhập khẩu cần thêm ngoại tệ để thanh toán. Tăng tung độ gốc của cầu ngoại tệ từ 85 lên 95, giữ cung cố định. Trục dọc biểu diễn giá một đơn vị ngoại tệ tính bằng VND, dưới dạng chỉ số. Hãy dự đoán sau thay đổi, cùng một số VND sẽ mua được nhiều hay ít ngoại tệ hơn.",
    ),
    work: p(
      "Initially 85 − 0.5Q = 25 + 0.5Q gives Q = 60 and an exchange-rate index of 55. At the new demand, Q = 95 − 25 = 70 and the index is 60. A foreign unit costs more VND, so the VND depreciates. The numbers are model indices, not actual exchange-rate quotes. At a fixed index of 55, private demand would be 80 and private supply 60, leaving a 20-unit gap that could be met by selling reserves.",
      "Ban đầu 85 − 0,5Q = 25 + 0,5Q, nên Q = 60 và chỉ số tỷ giá bằng 55. Với cầu mới, Q = 95 − 25 = 70 và chỉ số bằng 60. Một đơn vị ngoại tệ tốn nhiều VND hơn, tức VND mất giá. Các số trên là chỉ số giả định, không phải tỷ giá thực tế. Nếu giữ chỉ số ở 55, cầu tư nhân là 80 và cung tư nhân là 60, thiếu 20 đơn vị ngoại tệ. Ngân hàng trung ương có thể bán dự trữ để bù phần thiếu.",
    ),
    attempt: [
      p(
        "Now let the demand intercept fall to 75. Find the floating-rate equilibrium. At the old fixed index of 55, would a central bank buy or sell foreign currency, and how much would it trade in this model?",
        "Cho tung độ gốc cầu giảm xuống 75. Tính cân bằng nếu tỷ giá thả nổi. Nếu giữ chỉ số ở mốc cũ 55, ngân hàng trung ương phải mua hay bán ngoại tệ, và lượng giao dịch theo mô hình là bao nhiêu?",
      ),
      p(
        "The float gives Q = 75 − 25 = 50 and the index is 25 + 0.5 × 50 = 50. At 55, private demand is 40 and private supply is 60. The central bank would buy the excess 20 units, the opposite of selling reserves when demand rises. The exercise does not model how it would manage the domestic liquidity created by the purchase.",
        "Thả nổi thì Q = 75 − 25 = 50, chỉ số là 25 + 0,5 × 50 = 50. Tại 55, cầu tư nhân là 40, cung tư nhân là 60. Ngân hàng trung ương phải mua 20 đơn vị dư cung, ngược với việc bán dự trữ khi cầu tăng. Bài này chưa xét cách xử lý lượng nội tệ đưa vào lưu thông khi mua ngoại tệ.",
      ),
    ],
  },
} satisfies Record<string, Plan>;

export type MacroGraphKey = keyof typeof macroGraphPlans;

export function macroGraphWalkthrough(key: MacroGraphKey, lang: 0 | 1) {
  const { columns, samples, predict, work, attempt } = macroGraphPlans[key];
  const format = new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
  });
  const row = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const table = [
    row(columns.map((label) => label[lang])),
    row(columns.map(() => "---:")),
    ...samples
      .slice(0, 2)
      .map((values) => row(values.map((value) => format.format(value)))),
  ].join("\n");
  return [
    `## ${lang ? "Dự đoán trước khi kéo thanh trượt" : "Predict before moving the slider"}`,
    predict[lang],
    `::economics-lab ${key}`,
    `## ${lang ? "Đọc kết quả và kiểm tra lại bằng phép tính" : "Read the graph and verify the result"}`,
    table,
    work[lang],
    independentPractice(attempt, lang),
  ].join("\n\n");
}
