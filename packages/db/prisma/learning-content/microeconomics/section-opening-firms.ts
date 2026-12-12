import type { OpeningLesson } from "./section-opening-model";
import { t } from "./textbook-visual-model";

export const openingFirms = {
  production: {
    title: t(
      "Production theory: inputs, productivity, and scale",
      "Lý thuyết sản xuất: đầu vào, năng suất và quy mô",
    ),
    goals: [
      t(
        "Read a production relationship and measure the contribution of the next input.",
        "Đọc quan hệ sản xuất và đo lượng do đầu vào tiếp theo tạo thêm.",
      ),
      t(
        "Separate changing one input from changing the scale of the operation.",
        "Phân biệt đổi một đầu vào với thay đổi quy mô sản xuất.",
      ),
    ],
    theory: [
      [
        t(
          "What a production function describes",
          "Hàm sản xuất mô tả điều gì?",
        ),
        t(
          "A production function gives the maximum output attainable from specified inputs under a given technology. Capital can include the machines or premises used in production; labor measures work, often in worker-hours. The short run is a decision horizon in which at least one input is fixed, not a fixed number of months. In the long run all inputs can be adjusted. A technological improvement changes what the same combination can produce; adding a worker changes an input, not the technology by definition.",
          "Hàm sản xuất cho biết sản lượng tối đa có thể làm ra từ các đầu vào đã nêu với một công nghệ nhất định. Vốn có thể gồm máy móc hoặc mặt bằng dùng trong sản xuất; lao động thường được đo bằng số giờ làm. Ngắn hạn là khoảng thời gian còn ít nhất một đầu vào chưa thể thay đổi, không phải một số tháng cố định. Trong dài hạn, doanh nghiệp có thể điều chỉnh mọi đầu vào. Cải tiến công nghệ làm cùng một tổ hợp đầu vào cho sản lượng khác; thuê thêm người là đổi đầu vào, chưa phải đổi công nghệ.",
        ),
      ],
      [
        t(
          "Compare productivity without confusing it with scale",
          "So năng suất mà không nhầm với quy mô",
        ),
        t(
          "Total product is total output; average product of labor is output per unit of labor; marginal product is the extra output from adding labor with other inputs fixed. Marginal product can fall while total output still rises: the new worker adds less than the preceding worker, but still adds something. Returns to scale instead compare output when every input is changed in the same proportion. Neither comparison alone tells us which input combination is cheapest; that requires input prices and a target output.",
          "Tổng sản phẩm là toàn bộ sản lượng; sản phẩm bình quân của lao động là sản lượng trên một đơn vị lao động; sản phẩm cận biên là lượng tăng thêm khi thêm lao động và giữ nguyên đầu vào khác. Sản phẩm cận biên có thể giảm dù tổng sản lượng vẫn tăng: người mới làm thêm ít hơn người trước nhưng vẫn làm thêm được. Hiệu suất theo quy mô lại so sản lượng khi tất cả đầu vào cùng đổi theo một tỷ lệ. Cả hai phép so chưa cho biết tổ hợp đầu vào nào rẻ nhất. Muốn biết phải có giá đầu vào và mức sản lượng cần đạt.",
        ),
      ],
    ],
    comparison: [
      [
        t("Add labor at fixed capital", "Thêm lao động, giữ nguyên vốn"),
        t(
          "Compare the increase in output from one additional unit of labor.",
          "Đo phần sản lượng tăng do thêm một đơn vị lao động.",
        ),
      ],
      [
        t("Double all inputs", "Tăng gấp đôi mọi đầu vào"),
        t(
          "Compare the new output with twice the initial output.",
          "So sản lượng mới với hai lần sản lượng ban đầu.",
        ),
      ],
      [
        t("Hold output fixed", "Giữ nguyên sản lượng"),
        t(
          "Compare the cost of feasible input combinations.",
          "So chi phí của những tổ hợp đầu vào làm được lượng đó.",
        ),
      ],
    ],
    example: t(
      "With the same machine and shift length, 2 workers make 18 units, 3 make 24, and 4 make 28. The third worker adds 6 units, the fourth adds 4; total output still rises. At 4 workers, average output is 7 units per worker, not 4. None of the observations varies the number of machines, so they are not a test of returns to scale.",
      "Giữ nguyên máy và thời lượng ca: 2 người làm được 18 sản phẩm, 3 người làm 24 và 4 người làm 28. Người thứ ba làm sản lượng tăng 6, người thứ tư chỉ làm tăng 4; tổng sản lượng vẫn tăng. Khi có 4 người, sản lượng bình quân là 7 sản phẩm mỗi người, không phải 4. Không quan sát nào đổi số máy, nên bảng chưa kiểm tra được hiệu suất theo quy mô.",
    ),
    practice: [
      t(
        "A firm doubles both labor and capital, keeping technology fixed. Output rises from 30 to 66. Classify this comparison. Does it establish what an extra worker produces by themselves?",
        "Doanh nghiệp tăng gấp đôi cả lao động lẫn vốn, giữ nguyên công nghệ. Sản lượng từ 30 lên 66. Đây là loại so sánh nào? Có suy ra được sản lượng do riêng một người làm thêm không?",
      ),
      t(
        "Output more than doubles, so this change shows increasing returns to scale over the comparison. Both inputs changed, so it does not isolate marginal product of labor.",
        "Sản lượng tăng hơn gấp đôi nên phép so này cho thấy hiệu suất tăng theo quy mô trong khoảng đó. Cả hai đầu vào cùng đổi nên chưa đo riêng được sản phẩm cận biên của lao động.",
      ),
    ],
    reading: ["micro-production"],
    route: [
      t(
        "Learn product measures and what changes across time horizons.",
        "Học các thước đo sản phẩm và đầu vào nào thay đổi theo từng thời hạn.",
      ),
      t(
        "Compare the effects of proportional input changes, then use isoquants and isocosts to choose inputs.",
        "Xét khi mọi đầu vào đổi cùng tỷ lệ, rồi dùng đường đồng lượng và đồng phí để chọn đầu vào.",
      ),
      t(
        "Use the chapter practice before the graded review.",
        "Làm bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  costs: {
    title: t(
      "Production costs, revenue, and economic profit",
      "Chi phí sản xuất, doanh thu và lợi nhuận kinh tế",
    ),
    goals: [
      t(
        "Distinguish opportunity, fixed, variable, and sunk costs.",
        "Phân biệt chi phí cơ hội, chi phí cố định, chi phí biến đổi và chi phí chìm.",
      ),
      t(
        "Choose the right cost measure for an output, scale, or profit question.",
        "Chọn thước đo chi phí đúng khi xét sản lượng, quy mô hoặc lợi nhuận.",
      ),
    ],
    theory: [
      [
        t(
          "Classify cost by the question you are answering",
          "Phân loại chi phí theo câu hỏi cần trả lời",
        ),
        t(
          "Economic cost includes cash expenses and the value of alternatives sacrificed by using resources the firm owns. A cost is fixed if it does not vary with output over the period under study. A cost is sunk if no available choice can recover it. These classifications overlap but are not synonyms: a flat monthly fee is fixed once the firm operates, yet it is avoidable if the contract can still be cancelled. Identify the decision date and compare the costs that differ across available options.",
          "Chi phí kinh tế gồm tiền đã chi và giá trị của phương án phải bỏ qua khi doanh nghiệp dùng nguồn lực của mình. Chi phí cố định là khoản không đổi theo sản lượng trong kỳ đang xét. Chi phí chìm là khoản không thể thu hồi bằng bất kỳ phương án nào còn khả thi. Hai cách phân loại có thể trùng nhau nhưng không đồng nghĩa: một khoản phí tháng không đổi theo sản lượng vẫn có thể tránh được nếu còn kịp hủy hợp đồng. Hãy xác định thời điểm ra quyết định và so những khoản thực sự khác nhau giữa các phương án.",
        ),
      ],
      [
        t(
          "Total, average, and marginal measures",
          "Các thước đo tổng, bình quân và cận biên",
        ),
        t(
          "Average total cost (ATC) spreads total cost over units produced; marginal cost (MC) measures how much total cost changes when output increases. If the next unit costs less than the current average, it pulls that average down. Revenue is the amount received from sales, while economic profit subtracts all economic costs. In the short run a cost curve holds plant size fixed. Long-run cost at a target output is the lowest cost across the plant sizes the firm can choose, not the average across plants.",
          "Chi phí toàn bộ bình quân (ATC) lấy tổng chi phí chia cho số đơn vị sản phẩm; chi phí cận biên (MC) đo tổng chi phí tăng thêm bao nhiêu khi tăng sản lượng. Nếu đơn vị tiếp theo tốn ít hơn mức bình quân hiện tại, nó kéo mức bình quân xuống. Doanh thu là tiền thu từ bán hàng, còn lợi nhuận kinh tế phải trừ toàn bộ chi phí kinh tế. Đường chi phí ngắn hạn giữ nguyên quy mô cơ sở. Ở một mức sản lượng cho trước, chi phí dài hạn là mức thấp nhất trong những quy mô có thể chọn, không phải bình quân chi phí giữa các cơ sở.",
        ),
      ],
    ],
    comparison: [
      [
        t("One extra unit", "Thêm một đơn vị"),
        t(
          "Use the change in cost (MC), not overall cost per unit.",
          "Dùng phần chi phí tăng thêm (MC), không dùng chi phí bình quân.",
        ),
      ],
      [
        t("Profit at current output", "Lợi nhuận ở sản lượng hiện tại"),
        t(
          "Subtract all economic cost from revenue for the same period.",
          "Lấy doanh thu trừ toàn bộ chi phí kinh tế trong cùng kỳ.",
        ),
      ],
      [
        t("Choose a plant", "Chọn quy mô cơ sở"),
        t(
          "At the same target output, compare the total cost of feasible plants.",
          "Ở cùng mức sản lượng cần đạt, so tổng chi phí của các quy mô khả thi.",
        ),
      ],
    ],
    example: t(
      "Making 10 units costs 70 monetary units; making 11 costs 75. The eleventh unit adds 5 in cost, not 7, the old average. Average cost falls to 75/11. If the eleventh unit adds 6 in revenue without changing revenue from the first ten, profit improves by 1. This does not establish whether total profit is positive.",
      "Làm 10 sản phẩm tốn 70 đơn vị tiền; làm 11 sản phẩm tốn 75. Sản phẩm thứ 11 chỉ làm chi phí tăng 5, không phải 7 là mức bình quân cũ. Chi phí bình quân giảm còn 75/11. Nếu sản phẩm thứ 11 đem thêm 6 doanh thu mà không làm đổi doanh thu từ 10 sản phẩm trước, lợi nhuận tăng 1. Ta vẫn chưa biết tổng lợi nhuận có dương không.",
    ),
    practice: [
      t(
        "A rental fee does not change between making 10 or 11 units. The firm can still cancel it if it decides not to operate next month. Is it fixed, sunk, or both for the next-month choice?",
        "Tiền thuê không đổi dù làm 10 hay 11 sản phẩm. Doanh nghiệp vẫn có thể hủy hợp đồng nếu quyết định không mở cửa tháng tới. Xét quyết định cho tháng tới, khoản đó cố định, chìm hay cả hai?",
      ),
      t(
        "It is fixed with respect to output under an active contract, but not sunk for the open-or-close choice. Cancellation would avoid it, so it belongs in that comparison.",
        "Khoản này cố định theo sản lượng nếu hợp đồng có hiệu lực, nhưng không chìm khi quyết định mở hay đóng cửa. Hủy hợp đồng giúp tránh khoản chi nên phải đưa nó vào phép so sánh đó.",
      ),
    ],
    reading: ["micro-costs"],
    route: [
      t(
        "Classify economic and avoidable costs; then compare short-run cost curves.",
        "Phân loại chi phí kinh tế và chi phí có thể tránh, rồi so các đường chi phí ngắn hạn.",
      ),
      t(
        "Study the long-run plant choice and distinguish maximizing revenue from maximizing profit.",
        "Xét cách chọn quy mô trong dài hạn và phân biệt tối đa hóa doanh thu với tối đa hóa lợi nhuận.",
      ),
      t(
        "Use the chapter practice before the graded review.",
        "Làm bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  competition: {
    title: t(
      "Perfect competition: the market and the individual firm",
      "Cạnh tranh hoàn hảo: thị trường và từng doanh nghiệp",
    ),
    goals: [
      t(
        "Explain why the firm and the market face different demand curves.",
        "Giải thích vì sao đường cầu của doanh nghiệp khác đường cầu thị trường.",
      ),
      t(
        "Keep output, short-run shutdown, and long-run exit separate.",
        "Phân biệt chọn sản lượng, tạm ngừng ngắn hạn và rút khỏi ngành dài hạn.",
      ),
    ],
    theory: [
      [
        t(
          "Price taking is a benchmark assumption",
          "Chấp nhận giá là giả định của mô hình chuẩn",
        ),
        t(
          "Perfect competition describes a market with many small sellers, a homogeneous product, and easy entry and exit in the long run. Market demand and supply determine the price. A single seller is too small to change that price by adjusting its sales, so each unit it sells adds the same marginal revenue, equal to the given price. The firm's horizontal demand curve does not make economy-wide demand horizontal.",
          "Cạnh tranh hoàn hảo mô tả thị trường có nhiều người bán nhỏ, sản phẩm đồng nhất và dễ gia nhập hay rút lui trong dài hạn. Cung và cầu thị trường xác định giá. Một doanh nghiệp quá nhỏ để tự làm giá đổi bằng cách điều chỉnh lượng bán. Vì vậy mỗi đơn vị bán thêm tạo doanh thu cận biên bằng đúng giá cho trước. Đường cầu nằm ngang của doanh nghiệp không có nghĩa đường cầu thị trường cũng nằm ngang.",
        ),
      ],
      [
        t(
          "Three decisions use three comparisons",
          "Ba quyết định cần ba phép so sánh",
        ),
        t(
          "Choose the best operating output by comparing marginal revenue and marginal cost, including zero and capacity when relevant. Next compare operating with closing for the period. If fixed costs are unavoidable, covering variable cost can justify operating even when total profit is negative. Long-run exit is different: the firm can redirect resources when commitments expire. With identical costs and free entry, sustained positive economic profit can attract competitors until the marginal entrant earns a normal return, already counted as a cost.",
          "Tìm mức sản lượng tốt nhất bằng cách so doanh thu cận biên với chi phí cận biên, xét cả sản lượng bằng 0 và giới hạn công suất nếu cần. Sau đó so sản xuất với tạm ngừng trong kỳ. Nếu chi phí cố định không tránh được, doanh thu đủ bù chi phí biến đổi có thể khiến sản xuất đáng làm dù còn lỗ. Rút khỏi ngành là quyết định khác: doanh nghiệp có thể chuyển nguồn lực sang việc khác khi cam kết hết hạn. Nếu các hãng tiếp cận cùng điều kiện chi phí và dễ gia nhập, lợi nhuận kinh tế dương kéo dài thu hút đối thủ đến khi hãng ở ngưỡng gia nhập chỉ còn mức sinh lời thông thường đã tính vào chi phí.",
        ),
      ],
    ],
    comparison: [
      [
        t("Choose output", "Chọn sản lượng"),
        t(
          "Compare P = MR with marginal cost at feasible quantities.",
          "So P = MR với chi phí cận biên ở các mức sản lượng khả thi.",
        ),
      ],
      [
        t("Operate or pause", "Sản xuất hay tạm ngừng"),
        t(
          "Compare revenue with costs that can be avoided this period.",
          "So doanh thu với chi phí có thể tránh trong kỳ.",
        ),
      ],
      [
        t("Stay in the industry", "Ở lại hay rời ngành"),
        t(
          "Compare future returns with the best use of resources elsewhere.",
          "So lợi ích tương lai với phương án tốt nhất khi chuyển nguồn lực sang nơi khác.",
        ),
      ],
    ],
    example: t(
      "At the best positive output a firm earns revenue of 80 against variable cost of 60 and unavoidable fixed cost of 30. It loses 10 by operating but 30 if it closes. Operating is better by 20 this period. That result does not imply it should renew its commitments if it expects the loss to continue.",
      "Ở mức sản lượng dương tốt nhất, doanh nghiệp có doanh thu 80, chi phí biến đổi 60 và chi phí cố định không tránh được 30. Sản xuất lỗ 10, còn tạm ngừng lỗ 30. Sản xuất có lợi hơn 20 trong kỳ này. Kết quả đó không có nghĩa doanh nghiệp nên gia hạn cam kết nếu dự kiến tiếp tục lỗ.",
    ),
    practice: [
      t(
        "A firm earns zero economic profit in long-run equilibrium. Does that mean its owner could not be receiving a return on invested funds?",
        "Doanh nghiệp có lợi nhuận kinh tế bằng 0 ở cân bằng dài hạn. Có phải chủ doanh nghiệp không thể nhận được lợi tức từ vốn đã bỏ ra không?",
      ),
      t(
        "No. The normal return available in the next best use is already included in economic cost. Zero economic profit means the owner does not earn above that benchmark, not that the return itself is zero.",
        "Không. Chi phí kinh tế đã tính cả mức sinh lời thông thường của phương án thay thế tốt nhất. Lợi nhuận kinh tế bằng 0 nghĩa là chủ không thu được phần vượt mốc đó, chứ không phải không có lợi tức.",
      ),
    ],
    reading: ["micro-competition"],
    route: [
      t(
        "Read price taking and the output and shutdown tests.",
        "Học chấp nhận giá, điều kiện chọn sản lượng và điều kiện tạm ngừng.",
      ),
      t(
        "Follow entry and exit from the firm's profit to the industry's supply.",
        "Theo dõi tác động từ lợi nhuận của từng hãng đến gia nhập, rút lui và cung ngành.",
      ),
      t(
        "Use the output lab and chapter practice before the graded review.",
        "Dùng đồ thị tương tác và bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
  monopoly: {
    title: t(
      "Monopoly and regulation: power, pricing, and welfare",
      "Độc quyền và điều tiết: quyền lực thị trường, định giá và phúc lợi",
    ),
    goals: [
      t(
        "Define a market and explain which barriers can protect a seller.",
        "Xác định thị trường và giải thích rào cản nào có thể bảo vệ người bán.",
      ),
      t(
        "Distinguish monopoly output, its selling price, and the efficient benchmark.",
        "Phân biệt sản lượng độc quyền, giá bán và mốc sản lượng hiệu quả.",
      ),
    ],
    theory: [
      [
        t(
          "Monopoly depends on market boundaries and entry",
          "Độc quyền phụ thuộc vào ranh giới thị trường và khả năng gia nhập",
        ),
        t(
          "A monopolist is the only seller in a relevant market without close substitutes. A brand is not necessarily a market; check where buyers can switch and which alternatives they would consider. A barrier may protect the firm through legal exclusivity, control of a key resource, or cost advantages. A natural monopoly is a particular cost condition: one supplier can serve the relevant demand at lower total cost than splitting the same output across firms. It tells us about production cost, not whether an unregulated price is efficient.",
          "Doanh nghiệp độc quyền là người bán duy nhất trong một thị trường xác định và không có hàng thay thế gần. Một nhãn hiệu không nhất thiết là một thị trường. Hãy xem khách có thể mua ở đâu khác và họ sẵn sàng dùng phương án thay thế nào. Doanh nghiệp có thể được bảo vệ nhờ quyền pháp lý độc quyền, quyền kiểm soát đầu vào thiết yếu hoặc lợi thế chi phí. Độc quyền tự nhiên là trường hợp riêng: một doanh nghiệp cung ứng lượng cần thiết với tổng chi phí thấp hơn khi nhiều doanh nghiệp chia nhau sản lượng đó. Điều này nói về chi phí, chưa cho biết giá khi không điều tiết có hiệu quả không.",
        ),
      ],
      [
        t(
          "Read quantity, price, and welfare from different comparisons",
          "Đọc sản lượng, giá và phúc lợi bằng các phép so khác nhau",
        ),
        t(
          "A single-price monopolist faces downward-sloping demand. Selling more can require lowering the price on all units, so marginal revenue lies below price at positive output. First compare MR with MC to choose quantity; then read price on demand at that quantity. For the efficient benchmark, compare willingness to pay with marginal cost instead, assuming no spillovers. A higher payment on units still sold transfers surplus; lost mutually beneficial trades reduce total surplus. Regulation must also consider whether firms can cover cost and sustain service.",
          "Doanh nghiệp độc quyền bán một giá đối diện với cầu dốc xuống. Muốn bán thêm có thể phải giảm giá cả những đơn vị đang bán, nên doanh thu cận biên thấp hơn giá khi sản lượng dương. Trước hết so MR với MC để chọn lượng, rồi dóng lượng đó lên đường cầu để đọc giá. Muốn tìm mốc hiệu quả, so mức sẵn lòng trả với chi phí cận biên, giả định không có ngoại tác. Trả nhiều hơn trên những đơn vị vẫn bán chỉ làm thặng dư chuyển từ bên này sang bên kia. Giao dịch có lợi nhưng không diễn ra mới làm mất tổng thặng dư. Khi xét điều tiết còn phải hỏi doanh nghiệp thu đủ bù chi phí và duy trì dịch vụ được không.",
        ),
      ],
    ],
    comparison: [
      [
        t("Choose the quantity", "Chọn sản lượng"),
        t(
          "Find where the gain from one more unit no longer exceeds its cost.",
          "Tìm điểm mà doanh thu tăng thêm không còn lớn hơn chi phí tăng thêm.",
        ),
      ],
      [
        t("Read the selling price", "Đọc giá bán"),
        t(
          "For that quantity, use the demand curve, not the MR curve.",
          "Với lượng đó, đọc trên đường cầu, không đọc trên MR.",
        ),
      ],
      [
        t("Compare with efficiency", "So với mốc hiệu quả"),
        t(
          "Check which units have willingness to pay above MC but go unsold.",
          "Xem những đơn vị nào có mức sẵn lòng trả cao hơn MC mà không được bán.",
        ),
      ],
    ],
    example: t(
      "A seller could sell 5 units at 20 each or 6 units at 18 each. Moving from five to six units adds 8 in revenue, not 18: the new unit brings in 18, while lowering the old five prices costs 10. If the sixth unit adds 9 in cost, expanding to six lowers profit by 1, even though the selling price exceeds that additional cost.",
      "Người bán có thể bán 5 đơn vị với giá 20 hoặc bán 6 đơn vị với giá 18. Chuyển từ 5 lên 6 chỉ làm doanh thu tăng 8, không phải 18: đơn vị mới đem về 18 nhưng giảm giá 5 đơn vị cũ làm mất 10. Nếu đơn vị thứ sáu làm chi phí tăng 9 thì bán 6 thay vì 5 làm lợi nhuận giảm 1, dù giá bán cao hơn khoản chi phí tăng thêm.",
    ),
    practice: [
      t(
        "At the monopoly output, price is above marginal cost. Can you infer positive economic profit? Which additional cost measure is needed?",
        "Tại sản lượng độc quyền, giá cao hơn chi phí cận biên. Có thể suy ra lợi nhuận kinh tế dương không? Cần biết thêm thước đo chi phí nào?",
      ),
      t(
        "No. Compare total revenue with total cost, or compare price with average total cost at that output. A positive markup can coexist with a loss.",
        "Không. Hãy so tổng doanh thu với tổng chi phí, hoặc so giá với chi phí toàn bộ bình quân tại sản lượng đó. Giá trên MC vẫn có thể đi cùng thua lỗ.",
      ),
    ],
    reading: ["micro-monopoly"],
    route: [
      t(
        "Study substitutes and entry barriers, then derive marginal revenue and read price from demand.",
        "Học về hàng thay thế và rào cản, sau đó tìm doanh thu cận biên và đọc giá từ đường cầu.",
      ),
      t(
        "Separate transfers from lost gains, then compare altered pricing rules and regulation.",
        "Tách phần thặng dư chuyển giao khỏi lợi ích bị mất, rồi so các cách định giá và điều tiết.",
      ),
      t(
        "Use the monopoly lab and chapter practice before the graded review.",
        "Làm đồ thị tương tác về độc quyền và bài luyện tập cuối chương trước bài ôn tập tính điểm.",
      ),
    ],
  },
} satisfies Record<string, OpeningLesson>;
