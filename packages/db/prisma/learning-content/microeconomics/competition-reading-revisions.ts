import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const lab =
  "/courses/microeconomics/sessions/microeconomics-competition-lab-firm-cost";
const figure = "/api/learn/microeconomics/figures/competitive-firm";

export const competitionReadingRevisions = {
  "competition-price-taking": lesson(
    p(
      "Distinguish the firm's demand from market demand",
      "Phân biệt đường cầu của doanh nghiệp với đường cầu thị trường",
    ),
    [
      [
        p(
          "The market sets the price; the firm takes it as given",
          "Thị trường hình thành giá, doanh nghiệp chấp nhận mức giá đó",
        ),
        p(
          "A perfectly competitive market has many buyers and sellers trading a standardized product. One small firm cannot noticeably change the market price by varying its own output. Market demand can slope downward, but the individual firm treats the current market price as given. At that price, revenue grows by exactly the price per extra unit: P = AR = MR. Free entry and exit are long-run assumptions, not part of the firm's immediate choice of how many units to sell.",
          "Trong thị trường cạnh tranh hoàn hảo, nhiều người mua và người bán giao dịch một sản phẩm đồng nhất. Một doanh nghiệp nhỏ không thể làm giá thị trường thay đổi đáng kể chỉ bằng cách tăng hay giảm sản lượng của mình. Đường cầu thị trường có thể dốc xuống, nhưng doanh nghiệp xem mức giá hiện tại là cho trước. Bán thêm mỗi đơn vị làm doanh thu tăng đúng bằng giá đó, nên P = AR = MR. Tự do gia nhập và rời ngành là giả định dài hạn, không phải một phần của quyết định bán bao nhiêu ngay lúc này.",
        ),
      ],
      [
        p(
          "Hold the price fixed for one firm",
          "Giữ giá không đổi khi xét một doanh nghiệp",
        ),
        p(
          "At price 14, selling four units brings 56 and selling five brings 70, so marginal revenue for the fifth unit is 14. If market demand shifts and the market price changes, the firm then faces a new horizontal line. That is different from deciding to sell one extra unit at the original price.",
          "Tại giá 14, bán bốn đơn vị thu 56, còn bán năm đơn vị thu 70, nên doanh thu cận biên của đơn vị thứ năm là 14. Nếu đường cầu thị trường dịch chuyển làm giá thay đổi, doanh nghiệp sẽ đối mặt với một đường cầu ngang ở mức giá mới. Đó không phải việc doanh nghiệp bán thêm một đơn vị ở giá ban đầu.",
        ),
      ],
    ],
    p(
      "A small supplier observes that industry sales rise when the market price falls. Does that contradict the horizontal demand curve for that supplier at a given price?",
      "Một nhà cung cấp nhỏ nhận thấy cả ngành bán được nhiều hơn khi giá thị trường giảm. Điều đó có mâu thuẫn với đường cầu ngang của doanh nghiệp tại một mức giá cho trước không?",
    ),
    p(
      "No. The observation compares market outcomes at different prices. The horizontal line describes the firm varying its own quantity at one given market price.",
      "Không. Quan sát đó so các kết quả của cả thị trường ở những mức giá khác nhau. Đường ngang mô tả một doanh nghiệp điều chỉnh sản lượng của mình tại cùng một mức giá thị trường.",
    ),
    book(
      "§8.1",
      "8-1-perfect-competition-and-why-it-matters",
      p(
        "Read how identical products and small individual firms support price taking.",
        "Xem vì sao sản phẩm đồng nhất và quy mô nhỏ của từng doanh nghiệp dẫn đến việc chấp nhận giá.",
      ),
    ),
  ),
  "competition-profit-output": lesson(
    p(
      "Choose competitive output before measuring profit",
      "Chọn sản lượng cạnh tranh trước khi tính lợi nhuận",
    ),
    [
      [
        p(
          "Marginal cost selects output; average cost measures profit",
          "Chi phí cận biên giúp chọn sản lượng; chi phí bình quân giúp đo lợi nhuận",
        ),
        p(
          "For a price taker already considering positive production, a small extra unit raises profit if P exceeds MC and lowers it if P is below MC. On a rising marginal-cost curve, their crossing is a candidate for best positive output. Compare that candidate with any feasible boundary and with producing nothing. At positive output, profit is (P − ATC)Q. The equality P = MC does not itself say whether profit is positive.",
          "Khi doanh nghiệp chấp nhận giá đang xét phương án sản xuất, làm thêm một lượng nhỏ giúp tăng lợi nhuận nếu P lớn hơn MC và làm giảm lợi nhuận nếu P nhỏ hơn MC. Trên đoạn MC dốc lên, giao điểm là một mức sản lượng dương có thể tối ưu. Cần so mức này với các mức biên có thể chọn và với phương án không sản xuất. Khi Q dương, lợi nhuận bằng (P − ATC)Q. Riêng điều kiện P = MC chưa cho biết lãi hay lỗ.",
        ),
      ],
      [
        p(
          "Use the output rule, then check the margin",
          "Dùng điều kiện chọn sản lượng rồi mới xét lãi trên mỗi đơn vị",
        ),
        p(
          `With TC = 16 + 4Q + Q² and P = 14, solve 14 = 4 + 2Q to get Q = 5. Revenue is 70, cost is 61, and profit is 9. This beats the loss of 16 if the firm produces nothing and the fixed cost remains payable. [Change the price in the interactive lab](${lab}).`,
          `Với TC = 16 + 4Q + Q² và P = 14, giải 14 = 4 + 2Q được Q = 5. Doanh thu là 70, chi phí là 61, lợi nhuận là 9. Kết quả này tốt hơn khoản lỗ 16 khi không sản xuất nhưng vẫn phải trả chi phí cố định. [Thử đổi giá trong bài thực hành tương tác](${lab}).`,
        ),
      ],
    ],
    p(
      "At price 9, a firm already operating can add two consecutive units with incremental costs of 7 and 11. Marginal cost is rising. Which should it add, and does that tell us whether total profit is positive?",
      "Tại giá 9, doanh nghiệp đang sản xuất có thể làm thêm hai đơn vị liên tiếp với chi phí tăng thêm lần lượt là 7 và 11. Chi phí cận biên đang tăng. Nên làm thêm đơn vị nào? Có biết được doanh nghiệp đang lãi hay lỗ từ thông tin đó không?",
    ),
    p(
      "Add only the first unit: it adds 2 to profit, while the second would subtract 2. This comparison gives the change in profit, not its level. To find total profit, compare all revenue with total cost.",
      "Chỉ làm thêm đơn vị thứ nhất: lợi nhuận tăng 2, còn làm tiếp đơn vị thứ hai sẽ giảm lợi nhuận 2. Đây là phần thay đổi, không phải số lợi nhuận. Muốn biết tổng lợi nhuận phải so toàn bộ doanh thu với tổng chi phí.",
    ),
    book(
      "§8.2",
      "8-2-how-perfectly-competitive-firms-make-output-decisions",
      p(
        "Compare how marginal cost determines output and average cost determines profit at that output.",
        "Đối chiếu cách dùng chi phí cận biên để chọn sản lượng và chi phí bình quân để tính lợi nhuận tại mức đó.",
      ),
    ),
  ),
  "competition-shutdown": lesson(
    p(
      "Separate shutdown, break-even, and exit",
      "Phân biệt tạm ngừng sản xuất, hòa vốn và rời ngành",
    ),
    [
      [
        p(
          "Compare operating with not operating this period",
          "So sản xuất với tạm ngừng trong kỳ này",
        ),
        p(
          "Unavoidable fixed costs are paid even at Q = 0. In the short run, choose a positive output only if it brings in at least its variable cost. At the shutdown threshold the best operating plan just covers these avoidable costs, so shutdown and operation tie if a positive plan attains that threshold. Break-even is different: revenue covers total economic cost. Exit is a separate long-run decision, when costs unavoidable today may be avoided.",
          "Chi phí cố định không thể tránh vẫn phải trả khi Q = 0. Trong ngắn hạn, chỉ cân nhắc sản xuất nếu doanh thu ít nhất bù được chi phí biến đổi tại mức sản lượng đang xét. Tại ngưỡng tạm ngừng, nếu có một mức sản lượng dương vừa đủ bù khoản chi có thể tránh này thì sản xuất và tạm ngừng cho cùng mức lãi hoặc lỗ. Hòa vốn là chuyện khác: doanh thu bù cả tổng chi phí kinh tế. Rời ngành là quyết định dài hạn, khi một số khoản hiện chưa thể tránh đã có thể cắt bỏ.",
        ),
      ],
      [
        p(
          "A loss does not settle the short-run decision",
          "Bị lỗ chưa đủ để quyết định tạm ngừng",
        ),
        p(
          `With TC = 16 + 4Q + Q², at P = 10 the best positive output is 3. Revenue 30 covers variable cost 21 and contributes 9 to fixed cost. Operating therefore loses 7 instead of the 16 lost by shutting down. At P = 12, Q = 4 breaks even. Here AVC = 4 + Q approaches 4 as output falls toward zero. At P = 4, no positive output covers variable cost; the boundary is Q = 0.\n\n![Compare the break-even point with operating at a short-run loss](${figure}?lang=en)\n\n[Open full-size figure](${figure}?lang=en)`,
          `Với TC = 16 + 4Q + Q², tại P = 10, mức sản lượng dương tốt nhất là 3. Doanh thu 30 bù chi phí biến đổi 21 và còn 9 để bù một phần chi phí cố định. Sản xuất chỉ lỗ 7, còn tạm ngừng lỗ 16. Tại P = 12, Q = 4 thì hòa vốn. Ở đây AVC = 4 + Q tiến gần 4 khi Q tiến về 0. Tại P = 4, không có sản lượng dương nào bù được chi phí biến đổi, nên chọn Q = 0.\n\n![So sánh điểm hòa vốn với phương án sản xuất dù đang lỗ ngắn hạn](${figure}?lang=vi)\n\n[Mở hình cỡ lớn](${figure}?lang=vi)`,
        ),
      ],
    ],
    p(
      "The best positive plan earns 70 and costs 60 in variable inputs, plus a fixed 25 payable even at zero output. Does the firm operate today? Does that alone justify renewing its lease next year?",
      "Phương án sản xuất tốt nhất thu 70 và tốn 60 chi phí biến đổi, ngoài khoản cố định 25 vẫn phải trả khi ngừng sản xuất. Hôm nay có nên sản xuất không? Chỉ dựa vào đó có nên gia hạn hợp đồng thuê năm sau không?",
    ),
    p(
      "Operate today: the loss is 15 rather than 25. That does not settle renewal. Ask which payments become avoidable next year and compare expected revenues and costs for that decision.",
      "Hôm nay nên sản xuất: lỗ 15 thay vì 25. Chưa thể kết luận về gia hạn. Cần xem năm sau có thể tránh những khoản nào và so doanh thu dự kiến với chi phí liên quan cho quyết định đó.",
    ),
    p(
      "Use the assigned §8.2 excerpt to compare losses at positive output and at shutdown.",
      "Dùng trích đoạn mục 8.2 đi kèm để so mức lỗ khi sản xuất với khi tạm ngừng.",
    ),
  ),
  "competition-industry-supply": lesson(
    p(
      "Build industry supply and separate the entry decision",
      "Lập đường cung ngành và phân biệt quyết định gia nhập",
    ),
    [
      [
        p(
          "Add outputs at the same price",
          "Cộng sản lượng tại cùng một mức giá",
        ),
        p(
          "Short-run industry supply sums the output each existing firm chooses at the same market price. A firm that shuts down contributes zero. For a competitive firm, the rising part of marginal cost describes supply only where operating covers avoidable costs. Changing the number of firms changes the industry schedule, even if each firm's schedule stays the same.",
          "Cung ngành trong ngắn hạn là tổng sản lượng mà các doanh nghiệp hiện có chọn sản xuất tại cùng một mức giá. Doanh nghiệp tạm ngừng đóng góp bằng 0. Với doanh nghiệp chấp nhận giá, đoạn chi phí cận biên dốc lên chỉ mô tả cung ở những mức mà doanh thu đủ bù chi phí có thể tránh. Số doanh nghiệp thay đổi sẽ làm biểu cung ngành thay đổi dù biểu cung của từng doanh nghiệp giữ nguyên.",
        ),
      ],
      [
        p(
          "Hold firm count fixed before allowing entry",
          "Giữ số doanh nghiệp cố định trước khi xét gia nhập",
        ),
        p(
          "Take TC = 16 + 4Q + Q². If P > 4, each existing firm supplies (P − 4)/2. At P ≤ 4 it supplies zero. With ten firms at P = 14, each supplies 5 and the industry offers 50. In the long run, if firms are identical, entry is free, and input prices and costs are unchanged by industry expansion, price returns to minimum long-run average cost. Here, taking the same cost schedule as the long-run benchmark, that is P = 12 at Q = 4 per firm. A change in industry demand can change the number of firms rather than the final price under those assumptions.",
          "Cho TC = 16 + 4Q + Q². Nếu P > 4, mỗi doanh nghiệp đang có cung (P − 4)/2; nếu P ≤ 4 thì không sản xuất. Với mười doanh nghiệp tại P = 14, mỗi nơi cung 5 nên ngành cung 50. Trong dài hạn, nếu các doanh nghiệp giống nhau, tự do gia nhập và việc mở rộng ngành không làm đổi giá đầu vào hay chi phí, giá trở về mức chi phí bình quân dài hạn thấp nhất. Nếu dùng cùng hàm chi phí làm mốc dài hạn thì mức đó là P = 12, mỗi doanh nghiệp sản xuất Q = 4. Với các giả định trên, cầu ngành thay đổi có thể làm đổi số doanh nghiệp mà không làm đổi giá dài hạn.",
        ),
      ],
    ],
    p(
      "At price 12, demand rises from 80 to 100. Under the constant-cost assumptions, how many firms of size 4 now operate in long-run equilibrium? Why might price fail to return to 12 if land is scarce?",
      "Tại giá 12, lượng cầu tăng từ 80 lên 100. Theo giả định chi phí không đổi, trong cân bằng dài hạn mới có bao nhiêu doanh nghiệp, mỗi nơi sản xuất 4? Vì sao giá có thể không trở lại 12 nếu mặt bằng khan hiếm?",
    ),
    p(
      "At that price 25 firms supply 100, versus 20 before. If industry entry drives up rent, the same 12 may no longer cover minimum long-run average cost. The constant-cost prediction would not apply.",
      "Ở giá đó, 25 doanh nghiệp cung 100, thay vì 20 như ban đầu. Nếu gia nhập làm tiền thuê mặt bằng tăng, giá 12 có thể không còn đủ bù chi phí bình quân dài hạn thấp nhất. Khi đó không áp dụng được kết luận dựa vào giả định chi phí không đổi.",
    ),
    book(
      "§8.3",
      "8-3-entry-and-exit-decisions-in-the-long-run",
      p(
        "Compare the fixed set of firms in the short run with the adjustment of firm count in the long run.",
        "So một số doanh nghiệp cố định trong ngắn hạn với sự thay đổi số doanh nghiệp trong dài hạn.",
      ),
    ),
  ),
} as const;
