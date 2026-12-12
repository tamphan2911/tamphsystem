import { t, visual, type ChapterReading } from "./textbook-visual-model";

export const competitionMonopolyDepth: Readonly<
  Record<string, ChapterReading>
> = {
  "competition-textbook-competition-output-and-shutdown-v1": {
    theory: [
      [
        t(
          "The market sets a price; the firm chooses output",
          "Thị trường xác định giá, doanh nghiệp chọn sản lượng",
        ),
        t(
          "In perfect competition, many small sellers offer a homogeneous product and cannot materially affect its market price by changing their own output. Market demand slopes down, but the individual firm treats the current market price as given. Its demand curve is horizontal at that price over the relevant range. Selling one more unit earns the same price, so marginal revenue (MR) equals P. This is a statement about one firm's options, not a claim that total market demand is horizontal.",
          "Trong cạnh tranh hoàn hảo, nhiều doanh nghiệp nhỏ bán sản phẩm đồng nhất. Sản lượng của riêng một doanh nghiệp quá nhỏ để làm giá thị trường thay đổi đáng kể. Đường cầu thị trường dốc xuống, nhưng từng doanh nghiệp xem giá hiện hành là cho trước. Với doanh nghiệp đó, đường cầu nằm ngang ở mức giá thị trường trong phạm vi đang xét. Bán thêm một đơn vị thu thêm đúng giá bán, nên doanh thu cận biên (MR) bằng P. Đường nằm ngang nói về lựa chọn của một doanh nghiệp, không phải cầu của cả thị trường.",
        ),
      ],
      [
        t("Find the best positive output", "Tìm mức sản lượng dương tốt nhất"),
        t(
          "Profit changes at the rate MR − MC. When producing a little more adds more revenue than cost, increasing output improves profit; when MC exceeds MR, it does the opposite. A candidate maximum occurs where the difference changes from positive to negative, typically P = MC on the rising branch. A crossing on a falling MC branch is not a maximum. Check the boundaries too: zero, capacity, or nearby feasible quantities when units cannot be split.",
          "Phần lợi nhuận tăng thêm trên mỗi đơn vị sản lượng bằng MR − MC. Nếu làm thêm đem lại doanh thu lớn hơn chi phí phát sinh, tăng sản lượng có lợi. Nếu MC lớn hơn MR thì ngược lại. Điểm có khả năng tối đa hóa lợi nhuận là nơi chênh lệch đổi dấu từ dương sang âm, thường là P = MC trên nhánh MC đi lên. Giao điểm trên nhánh MC đi xuống không phải điểm cực đại. Cũng phải xét các mốc biên như sản lượng bằng 0, giới hạn công suất hoặc những mức nguyên lân cận nếu không thể chia nhỏ sản phẩm.",
        ),
      ],
      [
        t(
          "Operating at a loss can beat closing for the period",
          "Có thể nên sản xuất dù đang lỗ",
        ),
        t(
          "Compare the best operating plan with zero output. With fixed costs unavoidable this period and all variable costs avoidable, operate if revenue exceeds variable cost; at equality either choice yields the same profit. At positive output this is P versus AVC. Profit is Q(P − ATC), so P below ATC does not alone justify shutdown. If P lies between AVC and ATC, production covers variable cost and pays part of fixed cost. If an opening fee can also be avoided, count that fee in the shutdown comparison.",
          "So phương án sản xuất tốt nhất với phương án không sản xuất. Nếu chi phí cố định không tránh được trong kỳ còn chi phí biến đổi có thể tránh hết, nên sản xuất khi doanh thu lớn hơn chi phí biến đổi. Nếu hai khoản bằng nhau, hai phương án cho cùng lợi nhuận. Khi sản lượng dương, phép so này chính là so P với AVC. Lợi nhuận bằng Q(P − ATC), nên P dưới ATC chưa đủ để kết luận phải nghỉ. Nếu P nằm giữa AVC và ATC, doanh thu vẫn trả đủ chi phí biến đổi và bù được một phần chi phí cố định. Nếu nghỉ giúp tránh cả phí mở cửa, hãy tính khoản tiết kiệm đó khi so hai phương án.",
        ),
      ],
    ],
    illustration: t(
      `Let variable cost be 2q + q²/2 and unavoidable fixed cost be 8. The table separates the meaning of three comparisons. Move the market price in the graph; the fixed cost and marginal cost line stay unchanged.\n\n${visual("shutdown-table")}\n\n::economics-lab chapter-price-taker`,
      `Giả sử chi phí biến đổi là 2q + q²/2 và chi phí cố định không tránh được là 8. Bảng phân biệt ý nghĩa của ba phép so sánh. Hãy đổi giá thị trường trên đồ thị. Chi phí cố định và đường chi phí cận biên giữ nguyên.\n\n${visual("shutdown-table")}\n\n::economics-lab chapter-price-taker`,
    ),
    practice: [
      t(
        "Set price to 5. The firm makes a loss; should it stop producing this period? Compare both profits.",
        "Đặt giá bằng 5. Doanh nghiệp bị lỗ; kỳ này có nên ngừng sản xuất không? So lợi nhuận của hai phương án.",
      ),
      t(
        "At q = 3, revenue is 15, variable cost is 10.5, and profit is −3.5. Closing loses the unavoidable 8. Producing earns 4.5 toward the fixed cost and is better for this period.",
        "Tại q = 3, doanh thu là 15, chi phí biến đổi là 10,5 và lợi nhuận là −3,5. Nếu nghỉ, doanh nghiệp vẫn mất 8 chi phí cố định. Sản xuất bù được 4,5 cho khoản đó nên là phương án tốt hơn trong kỳ này.",
      ),
    ],
  },
  "competition-textbook-entry-and-exit-v1": {
    theory: [
      [
        t(
          "Short-run changes occur with the existing firms",
          "Trong ngắn hạn, số doanh nghiệp chưa đổi",
        ),
        t(
          "The supply of a competitive industry adds the quantities existing firms supply at each price. A sustained increase in demand initially raises price and quantity along that supply curve if the industry cannot adjust capacity or the number of firms immediately. Each operating firm reevaluates output at the higher price. It may move from loss to profit, or from profit to a larger profit; the direction of the price change alone does not identify the new profit level.",
          "Cung ngành cạnh tranh là tổng lượng chào bán của các doanh nghiệp hiện có tại từng mức giá. Khi cầu tăng và duy trì, lúc đầu giá và sản lượng tăng dọc đường cung đó nếu chưa thể điều chỉnh công suất hoặc số doanh nghiệp. Mỗi doanh nghiệp đang hoạt động sẽ tính lại mức sản lượng theo giá mới. Doanh nghiệp có thể từ lỗ chuyển sang lãi, hoặc từ lãi ít sang lãi nhiều. Chỉ biết giá tăng chưa đủ để biết mức lợi nhuận mới.",
        ),
      ],
      [
        t(
          "Profit signals entry; loss signals exit",
          "Lợi nhuận khuyến khích gia nhập, thua lỗ thúc đẩy rút lui",
        ),
        t(
          "Economic profit subtracts explicit expenses and the opportunity cost of owned resources, including the owner's time and invested funds. Positive expected economic profit attracts entrants if they can enter. Their output increases total supply at any given price, putting downward pressure on price at unchanged demand. Losses expected to continue can lead firms to redeploy resources elsewhere; exit reduces industry supply. A temporary closure keeps the option to reopen, while exit releases some resources previously committed to the industry.",
          "Lợi nhuận kinh tế trừ cả khoản chi trả trực tiếp lẫn chi phí cơ hội của nguồn lực thuộc sở hữu doanh nghiệp, kể cả thời gian và vốn của chủ. Nếu kỳ vọng lợi nhuận kinh tế dương và không có rào cản đáng kể, doanh nghiệp mới có động lực gia nhập. Sản lượng của họ làm cung ngành tăng tại cùng giá, gây sức ép giảm giá nếu cầu giữ nguyên. Khi dự kiến lỗ kéo dài, doanh nghiệp có thể đưa nguồn lực sang hoạt động khác. Số doanh nghiệp rút lui làm cung ngành giảm. Tạm ngừng vẫn giữ khả năng mở lại; rút khỏi ngành giải phóng một phần nguồn lực đã dành cho ngành.",
        ),
      ],
      [
        t(
          "What the long-run equilibrium assumes",
          "Điều kiện để có cân bằng dài hạn",
        ),
        t(
          "With free entry and exit, identical cost opportunities, and firms able to choose scale, the standard long-run equilibrium has no economic profit for the marginal entrant. Zero economic profit covers the normal return of the owner; it is not zero accounting profit. If entry does not change input prices, long-run industry supply in this benchmark is horizontal at minimum long-run average cost. If the industry bids up scarce inputs, that minimum itself can rise. With heterogeneous firms or exclusive resources, incumbent returns can differ from those available to new entrants.",
          "Khi gia nhập và rút lui tự do, các doanh nghiệp tiếp cận cùng điều kiện chi phí và có thể chọn quy mô, mô hình chuẩn dự đoán doanh nghiệp ở ngưỡng gia nhập không còn lợi nhuận kinh tế dương. Lợi nhuận kinh tế bằng 0 vẫn bù mức sinh lời thông thường của chủ, không đồng nghĩa lợi nhuận kế toán bằng 0. Nếu mở rộng ngành không làm giá đầu vào đổi, đường cung ngành dài hạn trong mô hình này nằm ngang ở mức thấp nhất của chi phí bình quân dài hạn. Nếu mở rộng làm đầu vào khan hiếm đắt hơn, chính mức chi phí thấp nhất cũng có thể tăng. Khi các doanh nghiệp khác nhau hoặc có nguồn lực độc quyền, cơ hội sinh lời của doanh nghiệp cũ có thể khác doanh nghiệp mới.",
        ),
      ],
    ],
    illustration: t(
      `Follow a lasting demand increase in a constant-cost industry. Distinguish output per incumbent from total industry output.\n\n${visual("entry-process")}`,
      `Theo dõi tác động của một đợt tăng cầu kéo dài trong ngành có chi phí đầu vào không đổi khi mở rộng. Phân biệt sản lượng của mỗi doanh nghiệp với tổng sản lượng ngành.\n\n${visual("entry-process")}`,
    ),
    practice: [
      t(
        "The initial long-run price is 12. Demand rises, then entry pushes it down from 18 to 14. Is 14 alone evidence that entry was blocked?",
        "Giá dài hạn ban đầu là 12. Cầu tăng; sau khi có doanh nghiệp gia nhập, giá từ 18 giảm còn 14. Chỉ dựa vào giá 14 có thể kết luận có rào cản gia nhập không?",
      ),
      t(
        "No. Adjustment might be incomplete, or the industry's expansion might raise input prices and minimum average cost. Check entry, input prices and long-run cost before deciding which explanation fits.",
        "Không. Quá trình điều chỉnh có thể chưa xong, hoặc ngành mở rộng khiến đầu vào đắt hơn và chi phí bình quân tối thiểu tăng. Cần kiểm tra số doanh nghiệp gia nhập, giá đầu vào và chi phí dài hạn để biết khả năng nào phù hợp.",
      ),
    ],
  },
  "monopoly-textbook-barriers-and-monopoly-welfare-v1": {
    theory: [
      [
        t(
          "Market power starts with the available substitutes",
          "Muốn xét quyền lực thị trường, trước hết xét hàng thay thế",
        ),
        t(
          "A monopoly is the only supplier in a defined market without close substitutes. A brand is not automatically a market: buyers might switch products, platforms, locations or methods of delivery. Market power means the seller can raise price above marginal cost without losing all sales, not that it can name any price. Start by describing what buyers could realistically switch to within the location and time period under study.",
          "Doanh nghiệp độc quyền là nhà cung cấp duy nhất trong một thị trường đã xác định và không có hàng thay thế gần. Không nên mặc định mỗi nhãn hiệu là một thị trường: khách hàng có thể đổi sản phẩm, nền tảng, địa điểm hoặc cách nhận hàng. Có quyền lực thị trường nghĩa là doanh nghiệp có thể đặt giá cao hơn chi phí cận biên mà không mất toàn bộ khách, chứ không phải muốn đặt giá bao nhiêu cũng được. Hãy bắt đầu bằng những phương án khách thực sự có thể chuyển sang trong địa bàn và kỳ đang xét.",
        ),
      ],
      [
        t(
          "Barriers explain why rivals do not enter",
          "Rào cản giải thích vì sao đối thủ không gia nhập",
        ),
        t(
          "Entry barriers can come from exclusive access to an essential input, legal rights, or a cost advantage newcomers cannot match. A natural monopoly is a cost condition: one supplier can serve the relevant market at a lower total cost than several suppliers splitting the same output. High fixed costs and falling average cost over market demand can generate that condition; high fixed cost or a sole incumbent alone does not establish it. Market boundaries and technology can change whether an entry barrier still matters.",
          "Rào cản gia nhập có thể đến từ quyền tiếp cận độc quyền đầu vào thiết yếu, quyền pháp lý hoặc lợi thế chi phí mà đối thủ mới không đạt được. Độc quyền tự nhiên là một điều kiện về chi phí: một nhà cung cấp phục vụ cả thị trường với tổng chi phí thấp hơn nhiều nhà cung cấp cùng chia mức sản lượng đó. Chi phí cố định cao và chi phí bình quân còn giảm trong phạm vi cầu thị trường có thể tạo ra điều kiện này. Nhưng chỉ thấy chi phí cố định cao hoặc chỉ có một doanh nghiệp đang bán thì chưa đủ để kết luận. Ranh giới thị trường và công nghệ có thể đổi, khiến rào cản cũ không còn đáng kể.",
        ),
      ],
      [
        t(
          "Separate surplus transfers from lost trades",
          "Tách phần thặng dư chuyển giao khỏi lợi ích giao dịch bị mất",
        ),
        t(
          "An efficient benchmark with no spillovers compares buyers' marginal willingness to pay with the cost of supplying one more unit. A uniform-price monopolist instead compares MR with MC, which can lead it to produce less. The higher price on units still sold transfers surplus from buyers to the firm. The missing mutually beneficial units create deadweight loss. With natural monopoly, pricing at MC may maximize gains on units served but fail to cover total cost when MC is below ATC; average-cost pricing can cover cost at a different output. A cost-recovery comparison must specify how any shortfall would be funded.",
          "Nếu không có ngoại tác, mốc hiệu quả so mức sẵn lòng trả cho đơn vị tiếp theo với chi phí làm ra đơn vị đó. Doanh nghiệp độc quyền áp dụng một giá lại so MR với MC nên có thể chọn sản lượng thấp hơn. Giá cao hơn trên những đơn vị vẫn bán làm thặng dư chuyển từ người mua sang doanh nghiệp. Các giao dịch đôi bên cùng có lợi nhưng không còn diễn ra mới tạo tổn thất vô ích. Với độc quyền tự nhiên, đặt giá bằng MC có thể tăng lợi ích từ các giao dịch nhưng không đủ bù tổng chi phí nếu MC dưới ATC. Đặt giá theo chi phí bình quân để đủ bù chi phí thường cho sản lượng khác. Khi so hai cách, phải nói rõ sẽ lấy nguồn nào bù phần thiếu nếu có.",
        ),
      ],
    ],
    illustration: t(
      `The chart compares one seller charging a uniform price with a marginal-cost benchmark using the same demand and constant cost. Read the two quantities first, then locate the interval of lost trades.\n\n${visual("monopoly-welfare")}`,
      `Hình so sánh một doanh nghiệp bán cùng một giá với mốc giá bằng chi phí cận biên, giữ nguyên cầu và chi phí. Trước hết đọc hai mức sản lượng, rồi tìm đoạn sản lượng có giao dịch bị mất.\n\n${visual("monopoly-welfare")}`,
    ),
    practice: [
      t(
        "In the chart, does the higher price on the first ten units count as deadweight loss? What produces the loss instead?",
        "Trên hình, phần giá tăng trên mười đơn vị đầu có tính vào tổn thất vô ích không? Tổn thất thực sự đến từ đâu?",
      ),
      t(
        "No. On those units a higher payment goes from buyers to the seller. Between 10 and 20, no sale takes place despite willingness to pay exceeding marginal cost. The triangular loss is (20 − 10) × (14 − 4) / 2 = 50.",
        "Không. Với những đơn vị vẫn bán, phần người mua trả thêm là phần người bán nhận thêm. Trên đoạn từ 10 đến 20, giao dịch không diễn ra dù mức sẵn lòng trả còn cao hơn chi phí cận biên. Diện tích tam giác tổn thất bằng (20 − 10) × (14 − 4) / 2 = 50.",
      ),
    ],
  },
  "monopoly-textbook-price-and-marginal-revenue-v1": {
    theory: [
      [
        t(
          "Demand links the price to the quantity",
          "Đường cầu ràng buộc giá và lượng bán",
        ),
        t(
          "A uniform-price monopolist faces the market demand curve. It cannot independently choose a high price and a high quantity: once the desired quantity is set, demand limits the price it can charge for that amount. Total revenue is P(Q) × Q. With a downward-sloping demand curve, selling additional units has two opposing effects on revenue: revenue from the added units increases, while the reduction in price lowers revenue on the units already being sold.",
          "Doanh nghiệp độc quyền bán cùng một giá đối diện với đường cầu thị trường. Không thể tùy ý chọn cả giá cao lẫn lượng lớn: khi chọn lượng bán, đường cầu cho biết mức giá cao nhất còn bán được lượng đó. Tổng doanh thu bằng P(Q) × Q. Khi cầu dốc xuống, bán thêm làm doanh thu thay đổi theo hai chiều: có tiền từ phần hàng bán thêm, nhưng phải giảm giá cả những đơn vị vốn đã bán được.",
        ),
      ],
      [
        t(
          "Read quantity from MR and price from demand",
          "Tìm lượng từ MR, tìm giá từ đường cầu",
        ),
        t(
          "For smooth demand, marginal revenue equals P + Q × dP/dQ, so it lies below price at positive output if the slope is negative. With linear inverse demand P = a − bQ, MR = a − 2bQ: same vertical intercept, twice the slope in absolute value. Use MR = MC on a crossing where MR goes from above MC to below it, compare feasible boundaries, then move up to demand at that Q. The vertical coordinate where MR and MC cross is not the selling price.",
          "Khi đường cầu trơn, doanh thu cận biên bằng P + Q × dP/dQ. Vì độ dốc âm, MR thấp hơn giá tại mức sản lượng dương. Với cầu ngược tuyến tính P = a − bQ, ta có MR = a − 2bQ: cùng tung độ gốc nhưng độ dốc lớn gấp đôi về trị tuyệt đối. Tìm điểm MR cắt MC từ trên xuống, kiểm tra các mức biên khả thi rồi từ Q đó dóng lên đường cầu để đọc giá bán. Tung độ giao điểm MR và MC không phải giá bán.",
        ),
      ],
      [
        t(
          "A markup does not measure profit",
          "Chênh lệch giá và MC không đo lợi nhuận",
        ),
        t(
          "Price minus MC compares price with the cost of the last unit; profit uses total cost, or Q(P − ATC) at positive output. A firm can have a positive markup and still make a loss. A monopolist has no supply curve independent of demand: different demand shapes imply different marginal revenue schedules, so MC alone does not tell what quantity the monopolist would choose at a given price.",
          "Giá trừ MC là chênh lệch giữa giá và chi phí của đơn vị cuối cùng. Muốn tính lợi nhuận phải trừ tổng chi phí, hoặc dùng Q(P − ATC) khi sản lượng dương. Giá cao hơn MC chưa chắc doanh nghiệp có lãi. Độc quyền không có một đường cung độc lập với cầu: khi hình dạng đường cầu đổi, đường MR cũng đổi. Do đó, chỉ biết MC không đủ để cho biết doanh nghiệp sẽ chọn lượng bán nào tại một mức giá.",
        ),
      ],
    ],
    illustration: t(
      `Use the sequence diagram, then change constant marginal cost in a market with demand P = 90 − Q. The chosen price follows the demand curve; it is not the new height of the MC line.\n\n${visual("monopoly-sequence")}\n\n::economics-lab monopoly`,
      `Đọc sơ đồ các bước, rồi thay đổi chi phí cận biên không đổi theo sản lượng trong thị trường có cầu P = 90 − Q. Giá được đọc trên đường cầu; không lấy độ cao mới của đường MC làm giá.\n\n${visual("monopoly-sequence")}\n\n::economics-lab monopoly`,
    ),
    practice: [
      t(
        "Set MC to 30. What output and uniform price does the graph show? Is the fixed cost needed to find them, or to infer profit?",
        "Đặt MC bằng 30. Đồ thị cho lượng bán và giá chung bao nhiêu? Cần chi phí cố định để tìm hai mức đó hay để kết luận về lợi nhuận?",
      ),
      t(
        "Equate 90 − 2Q to 30, giving Q = 30 and P = 60. An unavoidable fixed cost does not change the best output for an operating firm; it is needed to infer total profit, and avoidable fixed costs can matter for exit.",
        "Cho 90 − 2Q bằng 30, được Q = 30 và P = 60. Chi phí cố định không tránh được không làm đổi lượng tốt nhất khi doanh nghiệp đang sản xuất. Nhưng cần biết chi phí cố định để tính lợi nhuận, và khoản cố định có thể tránh được có ý nghĩa khi cân nhắc rút lui.",
      ),
    ],
  },
};
