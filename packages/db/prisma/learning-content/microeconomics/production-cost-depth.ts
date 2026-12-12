import { t, visual, type ChapterReading } from "./textbook-visual-model";

export const productionCostDepth: Readonly<Record<string, ChapterReading>> = {
  "production-textbook-product-measures-v1": {
    theory: [
      [
        t(
          "The production function describes feasible output",
          "Hàm sản xuất mô tả sản lượng có thể làm ra",
        ),
        t(
          "A production function gives the greatest output achievable with specified inputs and technology in a given period. Labor, equipment, materials and space perform different roles. In a short-run labor schedule, equipment and the production method are held fixed while workers or worker-hours change. Use the same input unit and time period throughout. A decline in actual output could reflect downtime or defective inputs rather than a different feasible production function.",
          "Hàm sản xuất cho biết sản lượng tối đa có thể đạt trong một kỳ với các đầu vào và công nghệ đã nêu. Lao động, thiết bị, nguyên liệu và mặt bằng đảm nhiệm các vai trò khác nhau. Khi lập biểu sản xuất ngắn hạn theo lao động, giữ nguyên thiết bị và phương pháp sản xuất, chỉ thay số người hoặc số giờ công. Dùng cùng đơn vị đầu vào và cùng kỳ tính. Sản lượng thực tế giảm có thể do máy ngừng hoặc nguyên liệu lỗi, không nhất thiết vì khả năng sản xuất đã đổi.",
        ),
      ],
      [
        t(
          "Total, average, and marginal answer different questions",
          "Tổng, bình quân và cận biên trả lời ba câu hỏi",
        ),
        t(
          "Total product is the output at a given input level. Average product divides that total by the amount of the variable input. Marginal product divides the change in total output by the change in that input, other inputs held fixed. If the additional worker adds less than the existing average, average product falls; if more, the average rises. Average product is undefined at zero workers; marginal product can be measured over the first increment.",
          "Tổng sản phẩm là sản lượng tại một mức đầu vào. Sản phẩm bình quân bằng tổng sản lượng chia cho lượng đầu vào biến đổi. Sản phẩm cận biên bằng phần sản lượng thay đổi chia cho phần đầu vào thay đổi, khi giữ nguyên các đầu vào khác. Nếu người làm thêm đóng góp ít hơn mức bình quân hiện có, bình quân giảm; đóng góp nhiều hơn thì bình quân tăng. Không tính được bình quân khi không có lao động, nhưng vẫn tính được phần đóng góp của người đầu tiên.",
        ),
      ],
      [
        t(
          "Diminishing marginal product does not mean falling output",
          "Sản phẩm cận biên giảm chưa có nghĩa sản lượng giảm",
        ),
        t(
          "Over some range, more labor may initially help people specialize. As workers share a fixed amount of equipment or space, the next increment can eventually add less output. Total output still rises as long as marginal product is positive; it declines only when an extra input reduces total output. This comparison varies one input. It says nothing by itself about what happens when every input increases together or about money costs.",
          "Ở một khoảng đầu, thêm lao động có thể giúp phân công tốt hơn. Khi nhiều người cùng dùng số thiết bị hoặc diện tích cố định, phần sản lượng tăng thêm cuối cùng có thể nhỏ dần. Tổng sản lượng vẫn tăng miễn sản phẩm cận biên dương; chỉ giảm khi thêm đầu vào làm tổng sản lượng giảm. Phép so sánh này chỉ đổi một đầu vào, chưa cho biết kết quả khi tăng mọi đầu vào cùng lúc hay chi phí bằng tiền.",
        ),
      ],
    ],
    illustration: t(
      `Each row keeps the equipment and shift length fixed. Compare adjacent rows before dividing output by the total workers.\n\n${visual("product-table")}`,
      `Mỗi dòng giữ nguyên thiết bị và độ dài ca. Trước khi chia sản lượng cho tổng số người, hãy so hai dòng liên tiếp để tìm phần sản lượng tăng thêm.\n\n${visual("product-table")}`,
    ),
    practice: [
      t(
        "From three to four workers, does average product rise or fall? Does total output fall?",
        "Tăng từ 3 lên 4 lao động thì sản phẩm bình quân tăng hay giảm? Tổng sản lượng có giảm không?",
      ),
      t(
        "The fourth worker adds four units, below the previous average of eight. Average product falls to seven while total output rises from 24 to 28.",
        "Người thứ tư làm thêm 4 đơn vị, thấp hơn mức bình quân trước đó là 8. Bình quân giảm xuống 7 nhưng tổng sản lượng tăng từ 24 lên 28.",
      ),
    ],
  },
  "production-textbook-short-and-long-run-v1": {
    theory: [
      [
        t(
          "The short run has a commitment, not a fixed duration",
          "Ngắn hạn có đầu vào chưa đổi được, không phải một số tháng cố định",
        ),
        t(
          "In the short run at least one productive input cannot yet be adjusted. Which input is fixed depends on the decision: a store can change staffing long before it can relocate. In the long run every input is adjustable for the question being asked, though prices, technology and other circumstances can still be held fixed to make a fair comparison. ‘All inputs variable’ does not mean that all inputs must increase.",
          "Trong ngắn hạn, ít nhất một đầu vào sản xuất chưa thể điều chỉnh. Đầu vào nào cố định còn tùy quyết định: cửa hàng có thể đổi số nhân viên trước khi chuyển được mặt bằng. Trong dài hạn, mọi đầu vào đều có thể điều chỉnh đối với quyết định đang xét, nhưng vẫn có thể giữ giá, công nghệ và điều kiện khác không đổi để so sánh. ‘Mọi đầu vào đều thay đổi được’ không có nghĩa phải tăng tất cả.",
        ),
      ],
      [
        t(
          "Compare a proportional scale change with a one-input change",
          "Phân biệt tăng đồng tỷ lệ với thay đổi một đầu vào",
        ),
        t(
          "Returns to scale compares output when every input is multiplied by the same factor under the same technology. If doubling all inputs more than doubles output, returns to scale are increasing; exactly double is constant, and less than double is decreasing. A firm may experience diminishing marginal product of labor at fixed capital and constant returns when both expand. There is no contradiction because the experiments differ.",
          "Hiệu suất theo quy mô so sản lượng khi nhân mọi đầu vào với cùng một hệ số và giữ nguyên công nghệ. Nếu tăng gấp đôi tất cả đầu vào mà sản lượng tăng hơn gấp đôi, hiệu suất theo quy mô tăng; đúng gấp đôi là không đổi; ít hơn gấp đôi là giảm. Doanh nghiệp có thể có sản phẩm cận biên của lao động giảm khi vốn cố định, nhưng hiệu suất không đổi khi cả lao động và vốn cùng tăng. Hai kết quả không mâu thuẫn vì phép so sánh khác nhau.",
        ),
      ],
      [
        t(
          "Do not use output scaling to answer every cost question",
          "Không dùng riêng tỷ lệ tăng sản lượng để kết luận về chi phí",
        ),
        t(
          "Scale comparisons are technological. Economies of scale ask whether the minimum long-run cost per unit falls at higher output. They require costs and the choices available to the firm. A cheaper supplier, a capacity limit or a different input mix can affect cost comparisons. Keep statements about physical output separate from statements about monetary cost.",
          "So hiệu suất theo quy mô là xét công nghệ. Tính kinh tế theo quy mô hỏi chi phí dài hạn thấp nhất tính trên một đơn vị có giảm khi sản lượng tăng không. Muốn trả lời phải biết chi phí và những cách sản xuất doanh nghiệp có thể chọn. Nhà cung cấp rẻ hơn, giới hạn công suất hay tổ hợp đầu vào khác đều có thể làm thay đổi kết quả so chi phí. Hãy tách kết luận về lượng sản phẩm khỏi kết luận về tiền.",
        ),
      ],
    ],
    illustration: t(
      `The table uses the same technology and shows two experiments that start with the same labor and equipment.\n\n${visual("production-horizons")}`,
      `Bảng dùng cùng công nghệ và cho hai phép so sánh có cùng mức lao động và thiết bị ban đầu.\n\n${visual("production-horizons")}`,
    ),
    practice: [
      t(
        "Starting from 20 units, all inputs triple and output reaches 50. Which type of returns does this show? Can it classify the marginal product of a single input?",
        "Xuất phát từ 20 sản phẩm, mọi đầu vào tăng gấp ba và sản lượng lên 50. Đây là hiệu suất theo quy mô loại nào? Có suy ra sản phẩm cận biên của riêng một đầu vào không?",
      ),
      t(
        "Output is less than three times 20, so returns decrease over this comparison. It cannot classify a one-input change because no input was held fixed.",
        "50 ít hơn ba lần 20, nên hiệu suất theo quy mô giảm trong phép so này. Không suy ra được sản phẩm cận biên của riêng một đầu vào vì không giữ các đầu vào còn lại cố định.",
      ),
    ],
  },
  "costs-textbook-avoidable-vs-sunk-v1": {
    theory: [
      [
        t(
          "Classify the same cost with three separate questions",
          "Ba câu hỏi để phân loại cùng một khoản chi phí",
        ),
        t(
          "An explicit cost involves a payment; an implicit cost is the value of an alternative use of resources the firm already controls. Fixed and variable costs instead ask how cost changes with output over a stated horizon. Sunk and avoidable costs ask what the decision can still change. These categories do not form one single list: a cost can be explicit, fixed, and avoidable at the same time.",
          "Chi phí hiện là khoản phải trả tiền; chi phí ẩn là giá trị của cách sử dụng khác đối với nguồn lực doanh nghiệp đã có. Cố định hay biến đổi lại nói đến chi phí thay đổi ra sao theo sản lượng trong kỳ đang xét. Chìm hay tránh được trả lời quyết định hiện tại còn thay đổi khoản nào. Đây không phải một danh sách loại trừ lẫn nhau: một khoản có thể vừa là chi phí hiện, vừa cố định, vừa tránh được.",
        ),
      ],
      [
        t(
          "Use the decision date to find what is avoidable",
          "Dùng thời điểm ra quyết định để xác định khoản còn tránh được",
        ),
        t(
          "A cost is sunk to the extent that no option now recovers it. If a deposit can be refunded, the refundable part is not sunk. A future fixed fee can be avoidable if cancelling a contract removes it; it may be unavoidable until a notice period ends. To compare choices, list the amounts and resource values that differ across them, over the same period. Ignore amounts identical for every option only for the current comparison, not for accounting or future planning.",
          "Một khoản là chi phí chìm trong phạm vi không phương án nào lúc này giúp lấy lại được khoản đó. Nếu tiền đặt cọc còn được hoàn, phần hoàn được không phải chi phí chìm. Khoản cố định trong tương lai có thể tránh được nếu hủy hợp đồng thì không phải trả, nhưng vẫn phải chịu trong thời gian báo trước. Khi so các lựa chọn, liệt kê khoản tiền và giá trị nguồn lực khác nhau giữa chúng trong cùng một kỳ. Bỏ khoản giống nhau ở mọi phương án chỉ để so quyết định hiện tại, không phải bỏ khỏi sổ sách hay kế hoạch sau này.",
        ),
      ],
      [
        t(
          "Economic profit is not the cash left over",
          "Lợi nhuận kinh tế không phải số tiền còn trong quỹ",
        ),
        t(
          "Economic profit subtracts all relevant opportunity costs, including the next best use of owned premises or the owner’s time. Accounting profit and economic profit can differ even with the same recorded revenue. Do not subtract an alternative payment twice merely because it also appears as an opportunity cost in a separate description.",
          "Lợi nhuận kinh tế trừ các chi phí cơ hội liên quan, kể cả giá trị phương án tốt nhất khi dùng mặt bằng sở hữu sẵn hay thời gian của chủ doanh nghiệp. Cùng một doanh thu ghi sổ vẫn có thể cho lợi nhuận kế toán khác lợi nhuận kinh tế. Không trừ cùng một khoản hai lần chỉ vì nó còn được mô tả dưới tên chi phí cơ hội.",
        ),
      ],
    ],
    illustration: t(
      `In the table, the decision is whether to open next month, not whether money was well spent in the past.\n\n${visual("cost-classification")}`,
      `Quyết định trong bảng là có mở cửa tháng tới hay không, không phải khoản tiền trong quá khứ đã chi hợp lý chưa.\n\n${visual("cost-classification")}`,
    ),
    practice: [
      t(
        "A fixed monthly lease fee must be paid this month, but giving notice today avoids it next month. Should it affect either opening decision?",
        "Tiền thuê cố định tháng này vẫn phải trả, nhưng báo hủy hôm nay thì tháng sau không phải trả. Khoản thuê ảnh hưởng thế nào đến quyết định mở cửa từng tháng?",
      ),
      t(
        "It does not change the comparison this month if owed either way. It matters next month if closing and cancelling avoids payment. Its fixed classification does not change; avoidability changes with the decision horizon.",
        "Tháng này trả dù mở hay nghỉ nên không làm đổi phép so sánh. Tháng sau khoản đó có ý nghĩa nếu nghỉ và hủy thì không phải trả. Tính cố định không đổi; khả năng tránh được phụ thuộc vào kỳ xét.",
      ),
    ],
  },
  "costs-textbook-cost-curves-and-scale-v1": {
    source: ["§7.3", "7-3-costs-in-the-short-run"],
    theory: [
      [
        t(
          "From total cost to per-unit cost",
          "Từ tổng chi phí đến chi phí mỗi đơn vị",
        ),
        t(
          "At a stated plant size, total cost is fixed plus variable cost. Average fixed, average variable and average total costs divide their respective totals by positive output. Marginal cost is the change in total cost per additional unit or small increment. With fixed cost unchanged, the change comes from variable cost. Average fixed cost falls as output rises since the same amount is spread over more units.",
          "Với một quy mô nhà xưởng cho trước, tổng chi phí bằng chi phí cố định cộng chi phí biến đổi. Chi phí cố định, biến đổi và tổng chi phí bình quân lấy mỗi khoản tổng tương ứng chia cho sản lượng dương. Chi phí cận biên là phần tổng chi phí tăng thêm tính trên mỗi đơn vị hoặc một khoảng tăng nhỏ. Nếu chi phí cố định không đổi, phần tăng là do chi phí biến đổi. Chi phí cố định bình quân giảm khi cùng một khoản được chia cho nhiều sản phẩm hơn.",
        ),
      ],
      [
        t(
          "Use the marginal curve to explain the average curve",
          "Dùng đường cận biên để giải thích đường bình quân",
        ),
        t(
          "When cost of the next unit is below the current average, adding it lowers the average. A higher marginal cost raises the average. On smooth curves this makes MC cross AVC or ATC at an interior minimum when it goes from below to above each one. The crossing with AVC is not necessarily the crossing with ATC. A graph of a derivative at a point is not the total cost of moving a full unit when the slope changes over that interval.",
          "Nếu đơn vị tiếp theo có chi phí thấp hơn bình quân hiện tại, sản xuất thêm làm bình quân giảm; nếu cao hơn thì bình quân tăng. Với đường trơn, MC cắt AVC hoặc ATC tại điểm thấp nhất bên trong miền xét khi chuyển từ dưới lên trên mỗi đường. Giao điểm với AVC không nhất thiết trùng giao điểm với ATC. Độ dốc tại một điểm không phải chi phí tăng trọn một đơn vị nếu độ dốc thay đổi trên khoảng đó.",
        ),
      ],
      [
        t(
          "Choose plant size in the long run",
          "Chọn quy mô nhà xưởng trong dài hạn",
        ),
        t(
          "The long-run average cost curve gives the minimum attainable average cost at each output when all inputs can be adjusted. Compare available plants at the same output, then choose the lower feasible cost. The envelope need not touch each short-run average curve at its own minimum. Economies of scale correspond to falling long-run average cost; a short-run rise in marginal cost does not settle that long-run question.",
          "Đường chi phí bình quân dài hạn cho biết chi phí bình quân thấp nhất ở mỗi mức sản lượng khi điều chỉnh được mọi đầu vào. So các nhà xưởng có thể chọn tại cùng sản lượng, rồi chọn mức chi phí thấp nhất. Đường bao dài hạn không nhất thiết chạm mỗi đường bình quân ngắn hạn tại điểm thấp nhất của chính đường đó. Tính kinh tế theo quy mô thể hiện ở chi phí bình quân dài hạn giảm; chi phí cận biên ngắn hạn tăng chưa trả lời được câu hỏi này.",
        ),
      ],
    ],
    illustration: t(
      `Use TC = 16 + 4Q + Q². The graph shows the continuous average and marginal cost curves over positive output. Read AVC and ATC at the same Q before comparing MC.\n\n${visual("cost-curve")}`,
      `Cho TC = 16 + 4Q + Q². Hình vẽ các đường chi phí bình quân và cận biên liên tục khi sản lượng dương. Đọc AVC và ATC tại cùng Q rồi mới so với MC.\n\n${visual("cost-curve")}`,
    ),
    practice: [
      t(
        "At Q = 2, find ATC and MC. Which way will ATC move with a small increase in output? Does that predict long-run average cost?",
        "Tại Q = 2, tính ATC và MC. Nếu sản lượng tăng nhẹ thì ATC đổi theo chiều nào? Từ đó dự đoán chi phí bình quân dài hạn được không?",
      ),
      t(
        "ATC = 16/2 + 4 + 2 = 14; MC = 4 + 2(2) = 8. A small increase lowers ATC because MC is below it. The comparison holds plant size fixed, so it does not predict the long-run curve.",
        "ATC = 16/2 + 4 + 2 = 14; MC = 4 + 2(2) = 8. Tăng nhẹ sản lượng làm ATC giảm vì MC thấp hơn. Ta đang giữ nguyên quy mô xưởng nên chưa dự đoán được đường dài hạn.",
      ),
    ],
  },
};
