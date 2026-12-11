import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const inputMix = (en: string, vi: string) =>
  p(
    `[Intermediate Microeconomics, Module 8](https://www.saskoer.ca/econ211/chapter/module-7/). ${en}`,
    `[Intermediate Microeconomics, mô-đun 8](https://www.saskoer.ca/econ211/chapter/module-7/) (tiếng Anh). ${vi}`,
  );

export const firmReadingRevisions = {
  "production-productivity": lesson(
    p(
      "Distinguish total, average, and marginal product",
      "Phân biệt tổng sản phẩm, sản phẩm bình quân và sản phẩm cận biên",
    ),
    [
      [
        p(
          "Three measures answer different questions",
          "Ba thước đo trả lời ba câu hỏi khác nhau",
        ),
        p(
          "Total product Q is the output from a given amount of labor with the other inputs and technology fixed. Average product Q/L is output per unit of labor and is undefined at L = 0. Marginal product is the additional output per additional unit of labor, ΔQ/ΔL over an interval. In a table that adds one worker at a time this is simply the change in total output. It is not the output that can be assigned to that worker in isolation.",
          "Tổng sản phẩm Q là sản lượng làm ra với một lượng lao động nhất định, khi công nghệ và các đầu vào khác không đổi. Sản phẩm bình quân Q/L là sản lượng trên một đơn vị lao động; tại L = 0 thì không tính được tỷ số này. Sản phẩm cận biên ΔQ/ΔL cho biết sản lượng tăng bao nhiêu trên mỗi đơn vị lao động tăng thêm. Nếu bảng tăng từng người một thì đó chính là mức tăng của tổng sản lượng, không phải sản lượng có thể tách riêng và quy cho người mới.",
        ),
      ],
      [
        p(
          "A falling increment can still raise total output",
          "Phần tăng thêm nhỏ đi nhưng tổng sản lượng vẫn có thể tăng",
        ),
        p(
          "With the same equipment, labor counts 0, 1, 2, 3, 4 produce 0, 12, 28, 39, 48 units per shift. The additions are 12, 16, 11, and 9. The fourth worker adds less than the third and less than the previous average of 13. Total output still rises from 39 to 48; average output drops from 13 to 12. A falling marginal product is not necessarily negative, and the average falls only when the increment per added unit is below that average.",
          "Giữ nguyên thiết bị. Với 0, 1, 2, 3 và 4 người, sản lượng mỗi ca lần lượt là 0, 12, 28, 39 và 48 đơn vị. Sản lượng tăng thêm khi tuyển từng người lần lượt là 12, 16, 11 và 9. Người thứ tư làm sản lượng tăng ít hơn người thứ ba và ít hơn mức bình quân trước đó là 13. Tổng sản lượng vẫn tăng từ 39 lên 48; sản lượng bình quân giảm từ 13 xuống 12. Sản phẩm cận biên giảm không nhất thiết đã âm. Mức bình quân chỉ giảm nếu phần tăng thêm trên mỗi đơn vị lao động thấp hơn mức bình quân cũ.",
        ),
      ],
    ],
    p(
      "With the same equipment, five workers produce 52 units. Compare total, average, and marginal product with their values at four workers. Which ones fall?",
      "Vẫn dùng thiết bị đó, năm người làm được 52 đơn vị. So sánh tổng sản lượng, sản phẩm bình quân và sản phẩm cận biên với khi có bốn người. Đại lượng nào giảm?",
    ),
    p(
      "Total product rises from 48 to 52. The fifth worker adds 4 instead of the fourth worker's 9. Average product falls from 12 to 52/5 = 10.4 because the added 4 is below 12. These changes do not establish returns to scale because equipment was fixed.",
      "Tổng sản lượng tăng từ 48 lên 52. Người thứ năm làm tăng 4 đơn vị, thấp hơn mức 9 của người thứ tư. Sản phẩm bình quân giảm từ 12 xuống 52/5 = 10,4 vì phần tăng thêm 4 thấp hơn 12. Không thể dùng kết quả này để kết luận về hiệu suất theo quy mô vì thiết bị không đổi.",
    ),
    book(
      "§7.2",
      "7-2-production-in-the-short-run",
      p(
        "Compare the output column in the production table with differences between neighboring rows.",
        "Đối chiếu cột sản lượng với phần chênh lệch giữa hai dòng liền nhau trong bảng sản xuất.",
      ),
    ),
  ),
  "production-scale": lesson(
    p(
      "Test returns to scale by varying all inputs",
      "Xác định hiệu suất theo quy mô khi thay đổi mọi đầu vào",
    ),
    [
      [
        p(
          "Use the same technology and scale every input",
          "Giữ nguyên công nghệ và đổi mọi đầu vào theo cùng tỷ lệ",
        ),
        p(
          "Returns to scale compares output when all inputs are multiplied by the same factor. For a doubling, output rising by more than, exactly, or less than twice its initial level indicates increasing, constant, or decreasing returns over that comparison. Diminishing marginal product asks a different question: what happens as one input rises and the others are held fixed? A change in the recipe, equipment quality, or input proportions is not a controlled scale comparison.",
          "Hiệu suất theo quy mô xét sản lượng thay đổi thế nào khi nhân mọi đầu vào với cùng một hệ số. Nếu gấp đôi đầu vào mà sản lượng tăng hơn gấp đôi, đúng gấp đôi hoặc chưa tới gấp đôi thì hiệu suất theo quy mô lần lượt là tăng, không đổi hoặc giảm trong phép so sánh đó. Sản phẩm cận biên giảm dần trả lời câu khác: điều gì xảy ra khi tăng một đầu vào và giữ các đầu vào khác cố định? Nếu đổi quy trình, chất lượng thiết bị hoặc tỷ lệ giữa các đầu vào thì chưa phải phép so sánh riêng tác động của quy mô.",
        ),
      ],
      [
        p(
          "Use one starting bundle for both comparisons",
          "Dùng cùng một tổ hợp làm mốc",
        ),
        p(
          "For Q = √(LK), start with L = 4 and K = 9, which produces 6 units. Double labor alone and output becomes 6√2. Double both inputs and it becomes 12. Doubling both leaves L/K unchanged and shows constant returns for that move. When K is fixed, each extra unit of labor can still add less than the last. Neither result is a statement about money costs.",
          "Với Q = √(LK), bắt đầu ở L = 4 và K = 9, sản lượng là 6. Nếu chỉ gấp đôi lao động, sản lượng thành 6√2. Nếu gấp đôi cả hai đầu vào, sản lượng thành 12. Phép so thứ hai giữ L/K không đổi và cho thấy hiệu suất không đổi khi tăng quy mô từ mốc này. Khi giữ K cố định, từng đơn vị lao động tăng thêm vẫn có thể đóng góp ngày càng ít. Cả hai kết quả đều nói về sản lượng, không phải chi phí bằng tiền.",
        ),
      ],
    ],
    p(
      "A firm doubles labor and raises machine time by 50%. Output rises from 30 to 57. Can you use this result to classify returns to scale? What would you need to compare instead?",
      "Doanh nghiệp gấp đôi lao động và tăng giờ máy thêm 50%. Sản lượng từ 30 lên 57. Có thể dùng kết quả này để phân loại hiệu suất theo quy mô không? Cần so sánh thế nào?",
    ),
    p(
      "No: the inputs changed in different proportions. Hold technology fixed, double both labor and machine time, and compare the new output with 60. Only that comparison can distinguish the three cases for this doubling.",
      "Không, vì hai đầu vào tăng theo tỷ lệ khác nhau. Giữ công nghệ cố định, gấp đôi cả lao động lẫn giờ máy rồi so sản lượng mới với 60. Phép so đó mới phân biệt được ba trường hợp khi gấp đôi từ mốc này.",
    ),
    book(
      "§7.4",
      "7-4-production-in-the-long-run",
      p(
        "Read why the firm can change capital in the long run. Return to §7.2 to see what the fixed-input comparison holds constant.",
        "Đọc vì sao doanh nghiệp có thể thay đổi vốn trong dài hạn. Quay lại mục 7.2 để đối chiếu với phép so sánh giữ một đầu vào cố định.",
      ),
    ),
  ),
  "production-isocost": lesson(
    p(
      "Distinguish equal output from equal spending",
      "Phân biệt cùng sản lượng với cùng chi phí",
    ),
    [
      [
        p(
          "Two curves, two things held fixed",
          "Hai đường giữ cố định hai đại lượng khác nhau",
        ),
        p(
          "An isoquant contains input bundles that produce the same output at a given technology. An isocost line contains bundles that cost the same at given input prices: wL + rK = C, where w is the price per unit of labor and r the price per unit of capital. An isoquant depends on production technology, not input prices. An isocost depends on prices and the spending level, not the production function.",
          "Đường đồng lượng gồm các tổ hợp đầu vào tạo ra cùng một sản lượng với công nghệ đã cho. Đường đồng phí gồm các tổ hợp có cùng chi phí: wL + rK = C, trong đó w là giá một đơn vị lao động và r là giá một đơn vị vốn. Đường đồng lượng phụ thuộc vào công nghệ, không phụ thuộc giá đầu vào. Đường đồng phí phụ thuộc vào giá và mức chi phí C, không phụ thuộc hàm sản xuất.",
        ),
      ],
      [
        p(
          "Read the slope before comparing costs",
          "Đọc độ dốc trước khi so chi phí",
        ),
        p(
          "On a graph with labor on the horizontal axis, the isocost slope is −w/r: it tells how much capital spending must be cut, expressed in units of capital, to buy one more unit of labor at the same cost. The isoquant slope at a smooth point is −MPₗ/MPₖ when MPₖ is positive: it gives the local trade-off at the same output. If Q = √(LK), producing 6 means LK = 36, so (6, 6), (12, 3), and (18, 2) have equal output but need not have equal cost. At w = 2 and r = 8, they cost 60, 48, and 52, respectively.",
          "Khi trục ngang là lao động, độ dốc đường đồng phí bằng −w/r: muốn mua thêm một đơn vị lao động mà không tăng chi phí thì phải bớt w/r đơn vị vốn. Tại điểm trơn có MPₖ dương, độ dốc đường đồng lượng bằng −MPₗ/MPₖ: đây là tỷ lệ có thể đổi hai đầu vào quanh điểm đó mà vẫn giữ sản lượng. Với Q = √(LK), muốn làm 6 đơn vị thì LK = 36. Ba tổ hợp (6; 6), (12; 3) và (18; 2) cùng cho sản lượng 6 nhưng chưa chắc cùng chi phí. Khi w = 2 và r = 8, chi phí lần lượt là 60, 48 và 52.",
        ),
      ],
    ],
    p(
      "Keep C = 48 and r = 8. The wage rises from 2 to 4 with no change in technology. Which intercept and which curve change?",
      "Giữ C = 48 và r = 8. Giá lao động tăng từ 2 lên 4, công nghệ không đổi. Điểm cắt trục nào thay đổi và đường nào thay đổi?",
    ),
    p(
      "The labor intercept falls from 24 to 12; the capital intercept remains 6. The isocost becomes steeper, with slope −1/2 instead of −1/4. The isoquant does not move because the same input bundles still make the same output.",
      "Điểm cắt trục lao động giảm từ 24 xuống 12; điểm cắt trục vốn vẫn là 6. Đường đồng phí dốc hơn, từ −1/4 thành −1/2. Đường đồng lượng không đổi vì các tổ hợp cũ vẫn làm ra cùng sản lượng.",
    ),
    inputMix(
      "In §8.3, compare the definition of an isocost line with the target-output curve before studying tangency.",
      "Ở mục 8.3, phân biệt đường đồng phí với đường ứng với sản lượng mục tiêu trước khi xem điều kiện tiếp xúc.",
    ),
  ),
  "production-min-cost": lesson(
    p(
      "Choose the lowest-cost feasible input mix",
      "Chọn tổ hợp đầu vào đạt mục tiêu với chi phí thấp nhất",
    ),
    [
      [
        p(
          "Fix output, then compare spending",
          "Giữ sản lượng mục tiêu rồi so chi phí",
        ),
        p(
          "Cost minimization asks which feasible bundle meets a specified output target at least cost. At a smooth interior optimum, labor and capital deliver equal marginal output per unit of money: MPₗ/w = MPₖ/r. Otherwise a small transfer of spending toward the more productive input can raise output at the same cost, allowing the firm to meet the original target more cheaply. Under the usual convex technology assumptions, the lowest feasible isocost touches the target isoquant. With indivisible inputs, corners, or a kink, compare feasible bundles directly instead of requiring a smooth tangency.",
          "Tối thiểu hóa chi phí là tìm tổ hợp đầu vào ít tốn tiền nhất mà vẫn đạt sản lượng đã định. Nếu dùng cả lao động và vốn tại một điểm tối ưu trơn thì sản lượng tăng thêm trên mỗi đơn vị tiền phải bằng nhau: MPₗ/w = MPₖ/r. Nếu chưa bằng, chuyển một ít chi phí sang đầu vào đem lại nhiều sản lượng hơn sẽ giúp làm thêm với cùng số tiền; khi đó có thể đạt mục tiêu cũ với chi phí thấp hơn. Với công nghệ thỏa điều kiện lồi thông thường, đường đồng phí thấp nhất vừa chạm đường đồng lượng mục tiêu. Nếu đầu vào không chia nhỏ được hoặc nghiệm ở góc hay điểm gấp khúc thì phải so trực tiếp các phương án thực hiện được, không bắt buộc có tiếp điểm trơn.",
        ),
      ],
      [
        p(
          "Check the target and cost separately",
          "Kiểm tra riêng sản lượng và chi phí",
        ),
        p(
          "For Q = √(LK), target Q = 6 means LK = 36. At w = 2 and r = 8, the interior condition gives K/L = 1/4. Together those conditions give L = 12 and K = 3, with cost 48. The graph shows why simply finding any point on LK = 36 is insufficient: (6, 6) also produces 6 but costs 60.\n\n![The cost line of 48 touches the target curve at labor 12 and capital 3](/api/learn/microeconomics/figures/isoquant?lang=en)\n\n[Open full-size figure](/api/learn/microeconomics/figures/isoquant?lang=en)",
          "Với Q = √(LK), mục tiêu Q = 6 đòi hỏi LK = 36. Khi w = 2 và r = 8, điều kiện nghiệm nội biên cho K/L = 1/4. Giải đồng thời hai điều kiện được L = 12, K = 3, chi phí 48. Hình cho thấy vì sao chọn một điểm bất kỳ trên LK = 36 là chưa đủ: tổ hợp (6; 6) cũng làm ra 6 đơn vị nhưng tốn 60.\n\n![Đường đồng phí 48 tiếp xúc đường đồng lượng mục tiêu tại L = 12 và K = 3](/api/learn/microeconomics/figures/isoquant?lang=vi)\n\n[Mở hình cỡ lớn](/api/learn/microeconomics/figures/isoquant?lang=vi)",
        ),
      ],
    ],
    p(
      "Keep the output target and input prices. A new technology is Q = 2√(LK). What product LK is needed now, and what happens to the least-cost bundle and spending? Why is this not a test of returns to scale?",
      "Giữ sản lượng mục tiêu và giá đầu vào. Công nghệ mới là Q = 2√(LK). Tích LK cần bằng bao nhiêu? Tổ hợp có chi phí thấp nhất và số tiền phải chi thay đổi thế nào? Vì sao đây không phải phép kiểm tra hiệu suất theo quy mô?",
    ),
    p(
      "Target Q = 6 now needs LK = 9. The cost-minimizing ratio is unchanged, so L = 6 and K = 1.5 cost 24. This compares two technologies at the same target, not scaled bundles under one unchanged technology.",
      "Để đạt Q = 6 với công nghệ mới, chỉ cần LK = 9. Tỷ lệ đầu vào tối ưu không đổi nên L = 6 và K = 1,5, chi phí 24. Đây là so sánh hai công nghệ ở cùng sản lượng mục tiêu, không phải thay đổi đồng loạt đầu vào dưới cùng một công nghệ.",
    ),
    inputMix(
      "Read §§8.3–8.4 for the smooth solution and the cases where the firm must instead check a corner or a kink.",
      "Đọc mục 8.3–8.4 để so nghiệm tiếp xúc trơn với trường hợp phải xét điểm góc hoặc điểm gấp khúc.",
    ),
  ),
  "costs-short-run-cost": lesson(
    p(
      "Explain how marginal cost moves average cost",
      "Giải thích chi phí cận biên làm chi phí bình quân thay đổi thế nào",
    ),
    [
      [
        p(
          "Separate totals from per-unit measures",
          "Tách chi phí tổng khỏi chi phí trên mỗi đơn vị",
        ),
        p(
          "Short-run total cost TC is fixed cost FC plus variable cost VC. At positive output, divide each component by Q to obtain AFC and AVC; their sum is average total cost ATC. Marginal cost is the rate at which total cost changes with output. A constant fixed cost affects ATC but not MC. Compare MC with the current ATC: when the next small increment costs less than the current average, ATC falls; when it costs more, ATC rises. Equality alone does not identify a minimum unless the comparison changes from below to above.",
          "Trong ngắn hạn, tổng chi phí TC bằng chi phí cố định FC cộng chi phí biến đổi VC. Khi Q dương, lấy từng khoản chia cho Q để được chi phí cố định bình quân AFC và chi phí biến đổi bình quân AVC; cộng lại được tổng chi phí bình quân ATC. Chi phí cận biên MC đo tốc độ tăng của tổng chi phí khi sản lượng tăng. Một khoản cố định không đổi làm đổi ATC nhưng không làm đổi MC. Nếu một phần sản lượng rất nhỏ làm thêm có chi phí trên mỗi đơn vị thấp hơn mức bình quân hiện tại thì ATC giảm; nếu cao hơn thì ATC tăng. MC bằng ATC chưa đủ để kết luận là điểm thấp nhất nếu chưa xét chiều chuyển từ thấp hơn sang cao hơn.",
        ),
      ],
      [
        p(
          "Distinguish the slope at a point from the cost of a whole unit",
          "Phân biệt độ dốc tại một điểm với chi phí làm thêm trọn một đơn vị",
        ),
        p(
          "For TC = 16 + 4Q + Q² at Q = 4, VC = 32, AVC = 8, and ATC = 48/4 = 12. The slope MC at 4 is also 12. Moving all the way from 4 to 5 costs 61 − 48 = 13, because the slope increases over that interval. The graph shows the point where MC crosses ATC; it does not measure the cost of the entire next unit.\n\n![Marginal cost crosses average total cost at its minimum](/api/learn/microeconomics/figures/cost-curves?lang=en)\n\n[Open full-size figure](/api/learn/microeconomics/figures/cost-curves?lang=en)",
          "Với TC = 16 + 4Q + Q² tại Q = 4, ta có VC = 32, AVC = 8 và ATC = 48/4 = 12. Độ dốc MC tại 4 cũng là 12. Nhưng tăng hẳn từ 4 lên 5 tốn 61 − 48 = 13 vì độ dốc tăng trong khoảng đó. Hình cho thấy nơi MC cắt ATC; không dùng riêng điểm đó để đọc chi phí làm thêm trọn một đơn vị.\n\n![Chi phí cận biên cắt tổng chi phí bình quân tại điểm thấp nhất](/api/learn/microeconomics/figures/cost-curves?lang=vi)\n\n[Mở hình cỡ lớn](/api/learn/microeconomics/figures/cost-curves?lang=vi)",
        ),
      ],
    ],
    p(
      "An unavoidable fee adds 8 to FC, with VC unchanged. At Q = 4, which of AFC, AVC, ATC, and MC change, and by how much?",
      "Một khoản phí không thể tránh làm FC tăng thêm 8, còn VC giữ nguyên. Tại Q = 4, trong AFC, AVC, ATC và MC, đại lượng nào thay đổi và thay đổi bao nhiêu?",
    ),
    p(
      "AFC and ATC each rise by 8/4 = 2. AVC and MC are unchanged: variable cost and all differences between output levels remain the same.",
      "AFC và ATC đều tăng 8/4 = 2. AVC và MC không đổi: chi phí biến đổi và phần chi phí chênh lệch giữa các mức sản lượng vẫn như cũ.",
    ),
    p(
      "Use the assigned §7.3 excerpt to compare fixed, variable, average, and marginal cost.",
      "Dùng trích đoạn mục 7.3 đi kèm để đối chiếu chi phí cố định, biến đổi, bình quân và cận biên.",
    ),
  ),
  "costs-long-run-cost": lesson(
    p(
      "Read long-run cost as the lowest cost at each output",
      "Đọc chi phí dài hạn theo phương án rẻ nhất tại từng sản lượng",
    ),
    [
      [
        p(
          "Compare plants at the same output before comparing scale",
          "So các nhà xưởng ở cùng sản lượng trước khi xét quy mô",
        ),
        p(
          "Each short-run total-cost curve assumes a plant already chosen. The long-run total cost at Q is the lowest total cost across plants that could make Q. Dividing by the same positive Q gives the lower envelope of their average-cost curves, not a line connecting their individual minima. Economies of scale means this long-run average cost falls as Q rises. Changing plants can be part of the least-cost plan, but a switch by itself does not tell whether average cost rose or fell. Physical returns to scale describes output and inputs, not money costs.",
          "Mỗi đường tổng chi phí ngắn hạn ứng với một nhà xưởng đã chọn. Tổng chi phí dài hạn tại Q là mức thấp nhất trong các nhà xưởng có thể làm ra Q. Chia cho cùng một Q dương thì được đường bao dưới của các đường chi phí bình quân, không phải đường nối các điểm thấp nhất riêng của từng xưởng. Có tính kinh tế theo quy mô khi chi phí bình quân dài hạn giảm lúc Q tăng. Đổi nhà xưởng có thể là phương án ít tốn nhất, nhưng riêng việc đổi xưởng chưa nói được chi phí bình quân tăng hay giảm. Hiệu suất theo quy mô nói về đầu vào và sản lượng hiện vật, không nói trực tiếp về chi phí bằng tiền.",
        ),
      ],
      [
        p(
          "The cost switch is a comparison at one quantity",
          "Ngưỡng đổi xưởng là phép so ở cùng một sản lượng",
        ),
        p(
          "Plant A costs 20 + 6Q and plant B costs 60 + 2Q. They tie at Q = 10, with cost 80. Below 10 choose A; above 10 choose B. At Q = 15, B costs 90 versus A's 110, so the long-run average is 90/15 = 6. The graph compares total cost. To study economies of scale, first take the lower curve and then divide by output.\n\n![The plants have equal total cost at output 10](/api/learn/microeconomics/figures/plant-choice?lang=en)\n\n[Open full-size figure](/api/learn/microeconomics/figures/plant-choice?lang=en)",
          "Xưởng A có tổng chi phí 20 + 6Q; xưởng B có tổng chi phí 60 + 2Q. Hai xưởng cùng tốn 80 tại Q = 10. Dưới 10 chọn A; trên 10 chọn B. Tại Q = 15, B tốn 90 còn A tốn 110, nên chi phí bình quân dài hạn là 90/15 = 6. Hình vẽ so tổng chi phí. Muốn xét tính kinh tế theo quy mô, cần chọn đường thấp hơn tại mỗi sản lượng rồi chia cho sản lượng đó.\n\n![Hai xưởng có cùng tổng chi phí tại sản lượng 10](/api/learn/microeconomics/figures/plant-choice?lang=vi)\n\n[Mở hình cỡ lớn](/api/learn/microeconomics/figures/plant-choice?lang=vi)",
        ),
      ],
    ],
    p(
      "Compare the least-cost plant and long-run average cost at Q = 5 and Q = 8. Can there be economies of scale over this range without switching plants?",
      "So sánh nhà xưởng ít tốn nhất và chi phí bình quân dài hạn tại Q = 5 và Q = 8. Có thể có tính kinh tế theo quy mô trong khoảng này mà không đổi xưởng không?",
    ),
    p(
      "A is cheaper at both quantities. Its average falls from 50/5 = 10 to 68/8 = 8.5 (indeed, 6 + 20/Q falls throughout this range). There are economies of scale over the comparison without any plant switch. That does not identify the cheapest plant at all larger quantities.",
      "Ở cả hai mức sản lượng, A đều rẻ hơn. Chi phí bình quân giảm từ 50/5 = 10 xuống 68/8 = 8,5; biểu thức 6 + 20/Q giảm trong cả khoảng. Đây vẫn là tính kinh tế theo quy mô dù không đổi xưởng. Không thể từ đó kết luận A rẻ nhất ở mọi sản lượng cao hơn.",
    ),
    book(
      "§7.5",
      "7-5-costs-in-the-long-run",
      p(
        "Look for the lower envelope of short-run average-cost curves and read economies of scale from its slope.",
        "Tìm đường bao dưới của các đường chi phí bình quân ngắn hạn, rồi đọc tính kinh tế theo quy mô từ chiều đi của đường này.",
      ),
    ),
  ),
  "costs-revenue-profit": lesson(
    p(
      "Distinguish revenue, profit, and the capacity limit",
      "Phân biệt tối đa doanh thu, tối đa lợi nhuận và giới hạn công suất",
    ),
    [
      [
        p(
          "Choose the objective before writing a condition",
          "Xác định mục tiêu trước khi viết điều kiện",
        ),
        p(
          "Total revenue is what the firm receives from sales. Economic profit subtracts the cost of the resources used. The rate at which revenue changes is MR; the rate at which profit changes is MR − MC. At a smooth interior maximum under concavity, set MR = 0 for revenue or MR = MC for profit. Minimizing average cost asks a third question and does not account for revenue. In every case, consider whether the proposed output is feasible. With a capacity limit or a possible shutdown, compare the relevant boundaries as well.",
          "Tổng doanh thu là số tiền doanh nghiệp thu từ bán hàng. Lợi nhuận kinh tế còn trừ chi phí của các nguồn lực đã dùng. Doanh thu thay đổi với tốc độ MR; lợi nhuận thay đổi với tốc độ MR − MC. Nếu hàm mục tiêu lõm và điểm tối đa nằm trong miền khả thi, đặt MR = 0 để tối đa doanh thu hoặc MR = MC để tối đa lợi nhuận. Tìm chi phí bình quân thấp nhất là bài toán khác vì không xét doanh thu. Luôn kiểm tra xem có thể sản xuất mức Q vừa tìm được không. Khi có giới hạn công suất hoặc lựa chọn tạm ngừng, cần xét cả các mức ở biên.",
        ),
      ],
      [
        p(
          "Use the same demand and cost for both objectives",
          "Dùng cùng đường cầu và chi phí cho hai mục tiêu",
        ),
        p(
          "At P = 30 − Q and TC = 20 + 6Q, revenue is 30Q − Q² and marginal cost is 6. Revenue peaks at Q = 15 where MR = 0. Profit peaks at Q = 12 where MR = 6, yielding 216 − 92 = 124. The fixed 20 changes the amount of profit but not where profit stops rising if the firm must pay it at every feasible output.",
          "Với P = 30 − Q và TC = 20 + 6Q, doanh thu là 30Q − Q² và chi phí cận biên bằng 6. Doanh thu cao nhất tại Q = 15, nơi MR = 0. Lợi nhuận cao nhất tại Q = 12, nơi MR = 6, bằng 216 − 92 = 124. Khoản cố định 20 làm đổi số lợi nhuận nhưng không làm đổi điểm lợi nhuận ngừng tăng nếu doanh nghiệp phải trả ở mọi mức sản lượng khả thi.",
        ),
      ],
    ],
    p(
      "Now impose capacity of 10 and keep the fixed cost payable even at Q = 0. Is the best feasible profit at Q = 10 or somewhere lower? Explain without relying only on the formula for the unconstrained maximum.",
      "Giả sử công suất tối đa là 10 và chi phí cố định vẫn phải trả khi Q = 0. Nên chọn Q = 10 hay một mức thấp hơn để lợi nhuận lớn nhất trong các phương án có thể? Giải thích mà không chỉ dựa vào công thức tìm nghiệm khi không có giới hạn.",
    ),
    p(
      "At Q = 10, MR = 10 is still above MC = 6. Profit is increasing throughout the feasible range, so the maximum occurs at the capacity limit. Profit there is 200 − 80 = 120. The interior equality at 12 is not feasible.",
      "Tại Q = 10, MR = 10 vẫn cao hơn MC = 6. Lợi nhuận còn tăng trong toàn bộ khoảng sản lượng cho phép, nên tốt nhất là sản xuất hết công suất. Lợi nhuận bằng 200 − 80 = 120. Mức 12 thỏa điều kiện nghiệm nội biên nhưng vượt công suất.",
    ),
    book(
      "§9.2",
      "9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price",
      p(
        "Preview the comparison of marginal revenue with marginal cost. The capacity constraint in this lesson is an extension.",
        "Đọc trước cách so doanh thu cận biên với chi phí cận biên. Giới hạn công suất trong bài này là phần mở rộng.",
      ),
    ),
  ),
} as const;
