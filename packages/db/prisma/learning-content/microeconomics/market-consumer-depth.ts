import { t, visual, type ChapterReading } from "./textbook-visual-model";

export const marketConsumerDepth: Readonly<Record<string, ChapterReading>> = {
  "markets-textbook-market-adjustment-v1": {
    source: [
      "§3.1",
      "3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services",
    ],
    theory: [
      [
        t("One market, two schedules", "Một thị trường, hai biểu cung và cầu"),
        t(
          "Define the product, location, time period and unit before drawing either curve. Demand is a schedule of how much buyers are willing and able to purchase at alternative prices, holding other determinants fixed. Supply describes how much sellers are willing and able to offer under the same convention. A schedule is a set of hypothetical plans, not a list of actual trades. A point is a quantity at one price; the curve describes quantities at many prices. Market demand and supply add quantities across buyers or sellers at the same price, not prices across participants.",
          "Trước khi vẽ, xác định mặt hàng, địa bàn, kỳ tính và đơn vị đo. Cầu cho biết người mua muốn và có khả năng mua bao nhiêu ở từng mức giá, khi các yếu tố khác giữ nguyên. Cung cho biết người bán muốn và có khả năng bán bao nhiêu theo cùng cách xét. Hai biểu này mô tả những gì các bên dự định làm ở mỗi mức giá, không phải danh sách giao dịch đã xảy ra. Một điểm biểu diễn lượng tại một giá; cả đường biểu diễn lượng ở nhiều mức giá. Muốn tính cung hoặc cầu thị trường, cộng lượng của các bên tại cùng một giá, không cộng các mức giá.",
        ),
      ],
      [
        t(
          "Equilibrium and the signals away from it",
          "Cân bằng và tín hiệu khi giá lệch khỏi cân bằng",
        ),
        t(
          "At a market-clearing price, quantity demanded equals quantity supplied. Below it, a shortage means buyers plan to buy more than sellers offer; above it, a surplus means sellers offer more than buyers plan to buy. Actual purchases still equal actual sales. The excess plans create pressure to change price when prices are flexible: buyers may bid more under shortage; sellers may cut price when inventory remains unsold. The diagram compares outcomes under assumptions. It does not tell you how fast prices change, whether waiting lists form, or how many trades occur if prices cannot move.",
          "Tại giá cân bằng, lượng cầu bằng lượng cung. Nếu giá thấp hơn mức đó, thiếu hụt nghĩa là người mua muốn mua nhiều hơn lượng người bán chào bán. Nếu giá cao hơn, dư thừa nghĩa là lượng chào bán lớn hơn lượng người mua muốn mua. Số hàng thực tế mua vẫn bằng số hàng thực tế bán. Nếu giá có thể điều chỉnh, thiếu hàng có thể khiến người mua chấp nhận trả cao hơn, còn hàng tồn có thể khiến người bán hạ giá. Đồ thị so các kết quả dưới những giả định nhất định, không cho biết giá đổi nhanh đến đâu, có hình thành hàng chờ hay không, hoặc sẽ bán được bao nhiêu nếu giá không thể đổi.",
        ),
      ],
      [
        t(
          "Isolate the event before drawing a shift",
          "Xác định sự kiện trước khi dịch đường",
        ),
        t(
          "A change in the good's own price moves quantity along fixed schedules. A change in buyer income, related goods or tastes may shift demand. A change in input costs, technology or the number of sellers may shift supply. First establish the initial intersection, then decide which schedule changes, compare quantities at the same price to identify the direction, and finally locate the new intersection. With simultaneous shifts, compare their effects on price and quantity separately: one outcome may be determinate while the other depends on the sizes of the shifts.",
          "Giá của chính mặt hàng làm lượng thay đổi dọc các đường đang giữ nguyên. Thu nhập, giá hàng liên quan hay sở thích có thể làm đường cầu dịch. Chi phí đầu vào, công nghệ hoặc số người bán có thể làm đường cung dịch. Trước hết tìm giao điểm ban đầu. Sau đó xác định đường nào đổi, so lượng ở cùng một mức giá để biết chiều dịch chuyển, rồi tìm giao điểm mới. Nếu hai đường cùng dịch, xét riêng tác động lên giá và lượng: có thể biết chắc một đại lượng đổi theo chiều nào nhưng đại lượng kia còn tùy độ lớn của hai thay đổi.",
        ),
      ],
    ],
    illustration: t(
      `A teaching market has weekly demand Qd = 40 − 2P and supply Qs = 4P − 8 near equilibrium. Q is in hundreds of meals per week; P is in thousand VND per meal. Read the table at the same price first. Then use the graph to increase demand while holding supply fixed; the past equilibrium remains marked.\n\n${visual("market-schedule")}\n\n::economics-lab chapter-demand-shift`,
      `Thị trường giả định có cầu tuần Qd = 40 − 2P và cung Qs = 4P − 8 quanh mức cân bằng. Q tính bằng trăm suất ăn mỗi tuần, P tính bằng nghìn đồng mỗi suất. Trước hết so lượng cung và lượng cầu tại cùng một giá trong bảng. Sau đó tăng cầu trên đồ thị và giữ nguyên cung. Điểm cân bằng ban đầu vẫn được đánh dấu.\n\n${visual("market-schedule")}\n\n::economics-lab chapter-demand-shift`,
    ),
    practice: [
      t(
        "Raise the demand parameter from 40 to 52. What happens to equilibrium? Is the change in quantity supplied a shift of supply?",
        "Tăng tham số cầu từ 40 lên 52. Cân bằng thay đổi ra sao? Lượng cung thay đổi có phải là đường cung dịch chuyển không?",
      ),
      t(
        "The new equation is 52 − 2P = 4P − 8. Equilibrium moves from (24, 8) to (32, 10), in quantity-price order. The amount sellers offer rises along the unchanged supply curve because the price is higher.",
        "Phương trình mới là 52 − 2P = 4P − 8. Tọa độ cân bằng theo thứ tự lượng, giá đổi từ (24; 8) sang (32; 10). Lượng chào bán tăng dọc đường cung cũ vì giá cao hơn.",
      ),
    ],
  },
  "markets-textbook-price-rules-and-surplus-v1": {
    source: ["§3.4", "3-4-price-ceilings-and-price-floors"],
    theory: [
      [
        t(
          "Price ceiling, price floor, and a binding restriction",
          "Giá trần, giá sàn và ràng buộc có hiệu lực",
        ),
        t(
          "A price ceiling limits how high a legal price can be; a price floor limits how low it can be. Compare the rule with the unconstrained equilibrium, not with an arbitrary price. A ceiling below equilibrium rules out the clearing price and can produce a shortage. A floor above equilibrium can produce a surplus. A ceiling above or floor below equilibrium leaves the clearing price available if nothing else changes. The legal rule does not mechanically shift supply or demand; it restricts the price at which plans can be carried out.",
          "Giá trần là mức giá hợp pháp cao nhất; giá sàn là mức thấp nhất. Hãy so mức giá quy định với giá cân bằng khi chưa có kiểm soát, không so với một mức giá tùy ý. Giá trần thấp hơn giá cân bằng loại bỏ mức giá làm cung bằng cầu và có thể gây thiếu hụt. Giá sàn cao hơn giá cân bằng có thể gây dư thừa. Giá trần cao hơn hoặc giá sàn thấp hơn giá cân bằng thì vẫn cho phép giao dịch ở giá cân bằng nếu không có thay đổi khác. Quy định không tự làm dịch đường cung hay cầu; nó giới hạn mức giá để hai bên thực hiện kế hoạch.",
        ),
      ],
      [
        t(
          "Gains from the trades that actually happen",
          "Lợi ích từ các giao dịch thực sự diễn ra",
        ),
        t(
          "For an exchanged unit, consumer surplus is willingness to pay minus the price; producer surplus is the sale price minus the minimum needed to supply that unit. Their sum cancels the shared payment. Changing the price on units still traded can therefore transfer surplus without destroying it. Trades that disappear can destroy gains when willingness to pay exceeds marginal cost. The usual diagram shades the areas only over quantities actually exchanged. A triangular shortcut requires straight lines and the conventional allocation of buyers and sellers.",
          "Với một đơn vị được giao dịch, thặng dư tiêu dùng là mức sẵn lòng trả trừ giá thực trả; thặng dư sản xuất là giá bán trừ số tiền tối thiểu cần để cung ứng đơn vị đó. Khi cộng lại, tiền người mua trả cũng là tiền người bán nhận nên triệt tiêu. Vì vậy đổi giá của các đơn vị vẫn bán có thể chuyển thặng dư từ bên này sang bên kia mà không làm mất thặng dư. Nếu giao dịch không còn diễn ra dù mức sẵn lòng trả cao hơn chi phí cận biên, phần lợi ích đó mất đi. Trên hình, chỉ tô diện tích trên đoạn lượng thực sự giao dịch. Công thức diện tích tam giác cần các đường thẳng và giả định phân bổ phù hợp.",
        ),
      ],
      [
        t(
          "A shortage does not identify who gets served",
          "Biết thiếu bao nhiêu chưa biết ai mua được",
        ),
        t(
          "The shorter side of the market limits trades. At a binding ceiling, sellers cannot supply all the units desired at that price. Who gets them depends on the allocation rule: time in a queue, eligibility, a lottery, or another mechanism. The textbook welfare baseline assumes competitive exchange and no external costs or benefits. If queues waste time, high-value buyers are excluded, or the policy pursues access for a particular group, report those effects separately. Total surplus alone is not a judgment about fairness.",
          "Bên có lượng nhỏ hơn đặt giới hạn cho số giao dịch. Khi giá trần thực sự ràng buộc, người bán không cung đủ lượng người mua muốn mua. Ai mua được còn tùy quy tắc phân bổ: đến trước, đủ điều kiện, bốc thăm hay cách khác. Mốc so sánh phúc lợi trong giáo trình giả định cạnh tranh và không có lợi ích hay chi phí ngoại tác. Nếu xếp hàng tốn thời gian, người sẵn lòng trả cao không mua được, hoặc chính sách muốn hỗ trợ riêng một nhóm, cần báo các tác động đó riêng. Tổng thặng dư không phải là kết luận về công bằng.",
        ),
      ],
    ],
    illustration: t(
      `Keep the market schedules from the previous lesson. At a ceiling of 6, locate what buyers want and what sellers offer on the same horizontal line. Both values are plans, not the number of trades.\n\n${visual("price-ceiling")}`,
      `Giữ nguyên biểu cung cầu của bài trước. Tại giá trần 6, đọc lượng cầu và lượng cung trên cùng đường ngang. Hai giá trị đều là lượng dự kiến, không phải số giao dịch đã diễn ra.\n\n${visual("price-ceiling")}`,
    ),
    practice: [
      t(
        "At a ceiling of 7, how wide is the shortage? What extra assumption would let you compute the lost gains from a triangle?",
        "Tại giá trần 7, thị trường thiếu bao nhiêu? Cần thêm giả định nào để tính phần lợi ích mất đi bằng diện tích tam giác?",
      ),
      t(
        "Demand is 26, supply 20, so the shortage is six hundred meals per week. To draw the usual triangular loss, assume all 20 supplied units exchange and go to the buyers with the highest willingness to pay, with no extra waiting costs or external effects.",
        "Lượng cầu là 26 còn lượng cung là 20, nên thiếu 6 trăm suất mỗi tuần. Muốn dùng tam giác tổn thất thông thường, giả định cả 20 trăm suất được bán cho những người sẵn lòng trả cao nhất, không có chi phí xếp hàng hay ngoại tác.",
      ),
    ],
  },
  "markets-textbook-elasticity-and-slope-v1": {
    source: ["§5.3", "5-3-elasticity-and-pricing"],
    theory: [
      [
        t(
          "Elasticity compares proportional changes",
          "Độ co giãn so các mức thay đổi tương đối",
        ),
        t(
          "Own-price elasticity of demand compares the proportional change in quantity demanded with the proportional change in the good's own price, for the same demand curve. It is usually negative; its magnitude tells us whether quantity changes by more than, less than, or the same percentage as price. It has no units. A slope measured in meals per thousand VND changes if you count hundreds of meals instead. The corresponding elasticity does not.",
          "Độ co giãn của cầu theo giá so tỷ lệ thay đổi của lượng cầu với tỷ lệ thay đổi giá của chính hàng hóa, trên cùng đường cầu. Hệ số thường âm. Dựa vào trị tuyệt đối để biết lượng cầu thay đổi theo tỷ lệ lớn hơn, nhỏ hơn hay bằng tỷ lệ đổi giá. Hệ số không có đơn vị. Độ dốc đo bằng số suất ăn trên mỗi nghìn đồng sẽ đổi nếu chuyển sang tính theo trăm suất, nhưng độ co giãn tương ứng không đổi.",
        ),
      ],
      [
        t("Choose the relevant measure", "Chọn cách đo phù hợp"),
        t(
          "For a finite price change, divide each difference by the average of its two endpoint values, then take the ratio. The midpoint method gives the same magnitude in either direction. For a very small change around a point on a differentiable curve, use the derivative of quantity with respect to price multiplied by P/Q. This explains why elasticity can vary along a straight demand curve: the derivative is constant while P/Q changes. Do not divide by a zero base.",
          "Với một khoảng thay đổi giá, chia mỗi chênh lệch cho trung bình hai giá trị ở hai đầu khoảng, rồi lấy tỷ số giữa hai mức thay đổi. Phương pháp trung điểm cho cùng trị tuyệt đối dù tính theo chiều nào. Với thay đổi rất nhỏ quanh một điểm trên đường khả vi, lấy đạo hàm của lượng theo giá nhân với P/Q. Vì vậy độ co giãn có thể đổi ngay trên đường cầu thẳng: đạo hàm không đổi nhưng P/Q thay đổi. Không dùng công thức khi mẫu số bằng 0.",
        ),
      ],
      [
        t(
          "Connect elasticity to revenue, not profit",
          "Nối độ co giãn với doanh thu, không phải lợi nhuận",
        ),
        t(
          "Revenue is price times quantity. When price rises along a demand curve, each sale brings in more but fewer units sell. Where demand is elastic, the quantity effect dominates; where inelastic, the price effect dominates. The midpoint classification also gives the direction for the two endpoints being compared. Profit additionally depends on costs. A pair of observations does not identify elasticity if income, tastes or another determinant shifted the demand curve between observations.",
          "Doanh thu bằng giá nhân lượng. Khi tăng giá dọc đường cầu, mỗi đơn vị bán được nhiều tiền hơn nhưng số đơn vị bán giảm. Ở đoạn cầu co giãn, tác động của lượng lấn át; ở đoạn kém co giãn, tác động của giá lấn át. Phân loại bằng trung điểm cũng cho biết doanh thu đổi chiều nào giữa hai đầu khoảng đang xét. Lợi nhuận còn phụ thuộc vào chi phí. Hai quan sát chưa cho biết độ co giãn nếu thu nhập, sở thích hoặc yếu tố khác làm đường cầu dịch giữa hai lần đo.",
        ),
      ],
    ],
    illustration: t(
      `The two panels use the same straight demand curve, Q = 12 − P. The first shows the trade-off along the line. The second shows why the revenue effect reverses: revenue peaks in the middle at P = 6, Q = 6, not at either intercept.\n\n${visual("elasticity")}`,
      `Hai ô dùng cùng một đường cầu thẳng Q = 12 − P. Ô đầu cho thấy giá và lượng thay đổi dọc đường cầu. Ô sau cho thấy vì sao tác động lên doanh thu đổi chiều: doanh thu cao nhất tại P = 6, Q = 6 ở giữa, không phải ở giao điểm với các trục.\n\n${visual("elasticity")}`,
    ),
    practice: [
      t(
        "On the same line, compare price 8 with price 10. Is the interval elastic and what happens to revenue?",
        "Trên cùng đường cầu, so giá 8 với giá 10. Đoạn này có co giãn không và doanh thu thay đổi thế nào?",
      ),
      t(
        "Quantity falls from four to two. The midpoint change in quantity is −2/3 and that in price is 2/9, giving elasticity −3. Revenue falls from 32 to 20. This is a price increase along the same demand curve, not a shift in demand.",
        "Lượng giảm từ 4 xuống 2. Tỷ lệ đổi lượng theo trung điểm là −2/3, tỷ lệ đổi giá là 2/9, nên độ co giãn bằng −3. Doanh thu giảm từ 32 xuống 20. Đây là tăng giá dọc cùng đường cầu, không phải cầu dịch chuyển.",
      ),
    ],
  },
  "consumer-textbook-marginal-utility-v1": {
    theory: [
      [
        t(
          "Preferences, utility, and incremental satisfaction",
          "Sở thích, mức thỏa dụng và phần tăng thêm",
        ),
        t(
          "Preferences rank feasible and infeasible bundles alike; a budget separately determines which are affordable. A utility function assigns higher numbers to bundles the same person prefers. The numbers by themselves do not measure how much happier one person is than another. Total utility refers to the whole bundle; marginal utility is the change from one more unit, holding other quantities fixed. Diminishing marginal utility means that extra units yield smaller increments, not that the total must fall.",
          "Sở thích xếp hạng cả giỏ hàng mua được lẫn giỏ chưa mua được. Ngân sách mới xác định giỏ nào khả thi. Hàm thỏa dụng gán số cao hơn cho giỏ mà cùng một người thích hơn. Các số đó không đo được người này hài lòng hơn người kia bao nhiêu. Tổng thỏa dụng nói về cả giỏ; thỏa dụng cận biên là phần thay đổi khi thêm một đơn vị và giữ nguyên lượng các hàng khác. Thỏa dụng cận biên giảm dần nghĩa là mỗi đơn vị tăng thêm đóng góp ít hơn, không có nghĩa tổng thỏa dụng phải giảm.",
        ),
      ],
      [
        t(
          "Compare extra benefit per unit of spending",
          "So lợi ích tăng thêm trên mỗi đồng chi",
        ),
        t(
          "At positive prices, another unit of a high-utility good can still be a poor use of the remaining budget if it costs much more. Divide marginal utility by price to express the two extra benefits on the same spending basis. At a smooth interior optimum where both goods are consumed and the budget is spent, a small transfer of spending cannot raise utility: the two ratios agree. If one ratio is higher, moving a small amount toward that use increases utility under the stated assumptions.",
          "Khi giá dương, một đơn vị hàng đem lại nhiều thỏa dụng vẫn có thể không đáng mua bằng hàng khác nếu giá cao hơn nhiều. Chia thỏa dụng cận biên cho giá để quy phần tăng thêm về cùng một đơn vị chi tiêu. Tại lựa chọn tối ưu nội biên, khi mua cả hai hàng, dùng hết ngân sách và sở thích đủ trơn, chuyển một khoản chi nhỏ không thể làm thỏa dụng tăng: hai tỷ số bằng nhau. Nếu một tỷ số lớn hơn, chuyển một ít tiền theo hướng đó sẽ cải thiện giỏ hàng trong điều kiện đã nêu.",
        ),
      ],
      [
        t(
          "When equal ratios are not the right test",
          "Khi nào không dùng điều kiện hai tỷ số bằng nhau?",
        ),
        t(
          "A corner uses none of one good. An indivisible choice can force a jump to a distant bundle. In either case, test feasible alternatives rather than forcing an equality. The table compares adding successive units of a single good while all other quantities are held fixed; it is not a complete ranking of multi-good bundles.",
          "Lựa chọn góc không mua một trong hai hàng. Nếu hàng không chia nhỏ được, đổi cách chi có thể buộc ta chuyển sang một giỏ khác hẳn. Trong hai trường hợp này, hãy so các phương án khả thi thay vì cố làm hai tỷ số bằng nhau. Bảng dưới giữ nguyên lượng các hàng khác khi thêm từng đơn vị của một hàng; không dùng bảng này để xếp hạng toàn bộ giỏ gồm nhiều hàng.",
        ),
      ],
    ],
    illustration: t(
      `Read marginal utility as the difference between adjacent totals. The price is 2 in the same money unit for every additional item.\n\n${visual("utility")}`,
      `Thỏa dụng cận biên là chênh lệch giữa hai mức tổng cạnh nhau. Mỗi đơn vị mua thêm có giá 2 theo cùng một đơn vị tiền.\n\n${visual("utility")}`,
    ),
    practice: [
      t(
        "At the margin, one more trip yields 9 points for a price of 3. Is that a better use of spending than the second item in the table? Why does this comparison not solve a whole-unit allocation problem by itself?",
        "Thêm một lượt đi được 9 điểm, với giá 3. Khoản chi này có hiệu quả hơn mua đơn vị thứ hai trong bảng không? Vì sao chỉ so như vậy chưa giải được bài toán nếu mỗi hàng chỉ mua theo đơn vị nguyên?",
      ),
      t(
        "A trip adds 3 points per money unit; the second item adds 4. The second item has the higher ratio, but whole-unit choices can leave different amounts unspent. Compare complete affordable bundles for a final choice.",
        "Một lượt đi tăng 3 điểm trên mỗi đơn vị tiền; đơn vị thứ hai tăng 4 điểm. Đơn vị thứ hai có tỷ số cao hơn, nhưng mua nguyên đơn vị có thể để dư những khoản khác nhau. Muốn chọn cuối cùng phải so cả các giỏ mua được.",
      ),
    ],
  },
  "consumer-textbook-consumer-income-price-v1": {
    theory: [
      [
        t(
          "Start with the choice set and the ranking",
          "Bắt đầu từ tập hợp khả thi và sở thích",
        ),
        t(
          "A price change affects the cost of bundles; an income change affects what can be spent. Neither directly changes a person's preferences in the model. With both prices fixed, more income expands affordability without changing relative price. A change in one price rotates the boundary and alters both what one good costs in units of the other and how much the same income can buy. Those two effects must not be treated as independent observed transactions.",
          "Giá thay đổi làm chi phí mua các giỏ thay đổi; thu nhập thay đổi làm số tiền có thể chi thay đổi. Trong mô hình, cả hai không trực tiếp làm đổi sở thích. Khi hai giá giữ nguyên, thu nhập tăng mở rộng tập hợp mua được nhưng không đổi giá tương đối. Nếu chỉ một giá đổi, đường ngân sách xoay: mức đánh đổi giữa hai hàng và sức mua của cùng khoản thu nhập đều đổi. Hai tác động này không phải hai giao dịch riêng mà ta trực tiếp quan sát được.",
        ),
      ],
      [
        t(
          "Use a compensated comparison",
          "Dùng một phép so sánh giữ nguyên mức thỏa dụng",
        ),
        t(
          "Compare the original choice with a hypothetical bundle at the new relative prices on the original indifference curve. The difference isolates substitution while holding utility fixed. Then compare that hypothetical bundle with the final choice at actual income and new prices: the remaining difference is the income effect. The compensated bundle is a tool for reasoning; the consumer does not have to buy it along the way.",
          "So giỏ ban đầu với một giỏ giả định ở giá tương đối mới nhưng vẫn nằm trên đường bàng quan cũ. Chênh lệch này tách riêng hiệu ứng thay thế, vì mức thỏa dụng được giữ nguyên. Sau đó so giỏ giả định với giỏ được chọn ở thu nhập thực tế và giá mới: phần chênh lệch còn lại là hiệu ứng thu nhập. Giỏ giả định chỉ để phân tích; người mua không nhất thiết phải mua giỏ đó trước.",
        ),
      ],
      [
        t(
          "Normal and inferior are responses, not quality labels",
          "Hàng thông thường và hàng thứ cấp nói về phản ứng với thu nhập",
        ),
        t(
          "Over the range considered, demand for a normal good rises when income rises at fixed prices; demand for an inferior good falls. An inferior good can be valuable or high-quality. If that good gets cheaper, substitution favors it but the income effect can oppose that movement. Only if the opposing income effect is larger does total demand for that good fall when its price falls. This is the Giffen case, not a general property of inferior goods.",
          "Trong khoảng đang xét, cầu đối với hàng thông thường tăng khi thu nhập tăng mà giá giữ nguyên; cầu đối với hàng thứ cấp giảm. ‘Thứ cấp’ không có nghĩa hàng kém chất lượng. Khi giá hàng đó giảm, hiệu ứng thay thế làm lượng mua tăng nhưng hiệu ứng thu nhập có thể kéo theo chiều ngược lại. Chỉ khi hiệu ứng thu nhập ngược chiều đủ lớn thì tổng lượng mua mới giảm khi giá giảm. Đó là trường hợp hàng Giffen, không phải đặc điểm chung của hàng thứ cấp.",
        ),
      ],
    ],
    illustration: t(
      `Read the three bundles in sequence. The middle bundle is chosen at the new relative prices but on the original indifference curve; it is not the final choice.\n\n${visual("consumer-effects")}`,
      `Đọc ba giỏ theo thứ tự. Giỏ giữa dùng giá tương đối mới nhưng vẫn giữ mức thỏa dụng cũ; đây không phải giỏ được mua cuối cùng.\n\n${visual("consumer-effects")}`,
    ),
    practice: [
      t(
        "If a price cut leads to two more units in the compensated comparison but one fewer unit from the income effect, what is the overall response? Does this alone make it Giffen?",
        "Nếu giảm giá làm lượng mua tăng 2 đơn vị do thay thế nhưng giảm 1 đơn vị do thu nhập, lượng mua cuối cùng thay đổi bao nhiêu? Đây có phải trường hợp Giffen không?",
      ),
      t(
        "The net response is one additional unit. The income effect opposes substitution but does not reverse it. Giffen behavior would require a decrease overall when the price falls.",
        "Lượng mua tăng ròng 1 đơn vị. Hiệu ứng thu nhập ngược chiều nhưng không lấn át hiệu ứng thay thế. Với hàng Giffen, tổng lượng mua phải giảm khi giá giảm.",
      ),
    ],
  },
  "consumer-textbook-consumer-indifference-v1": {
    theory: [
      [
        t(
          "What an indifference curve represents",
          "Đường bàng quan biểu diễn điều gì?",
        ),
        t(
          "An indifference curve collects bundles the same consumer ranks equally. Completeness means the consumer can compare two bundles; transitivity means those comparisons are consistent. Under the usual assumption that more of either good is preferred, curves slope down and a curve farther from the origin is preferred in the northeast direction. Curves at different preference levels cannot cross: at a crossing the same bundle would have to belong to two different rankings.",
          "Đường bàng quan tập hợp những giỏ mà cùng một người coi là ngang nhau. Tính đầy đủ nghĩa là có thể so mọi cặp giỏ; tính bắc cầu nghĩa là các so sánh nhất quán. Theo giả định thông thường là có thêm mỗi hàng đều tốt hơn, đường dốc xuống và đường về phía trên bên phải biểu diễn các giỏ được ưa thích hơn. Hai đường ứng với hai mức ưa thích khác nhau không thể cắt nhau vì giỏ tại giao điểm không thể thuộc hai mức khác nhau.",
        ),
      ],
      [
        t(
          "Two slopes answer different questions",
          "Hai độ dốc trả lời hai câu hỏi khác nhau",
        ),
        t(
          "The marginal rate of substitution (MRS) measures the amount of the vertical good that a person is willing to give up for a little more of the horizontal good at constant utility. The budget slope gives the amount they actually must give up at market prices. At a smooth, convex interior optimum these magnitudes agree. If willingness to trade exceeds the market trade-off, a small feasible move toward the horizontal good raises utility. Diminishing MRS describes the usual flattening of the curve as the consumer acquires more of the horizontal good.",
          "Tỷ lệ thay thế cận biên (MRS) cho biết người mua sẵn sàng bớt bao nhiêu hàng trên trục đứng để có thêm một ít hàng ngang mà vẫn giữ nguyên thỏa dụng. Độ dốc đường ngân sách cho biết trên thị trường họ thực sự phải bớt bao nhiêu. Tại nghiệm nội biên với sở thích trơn và lồi, hai trị tuyệt đối bằng nhau. Nếu sẵn lòng đánh đổi nhiều hơn mức thị trường yêu cầu, có thể mua thêm một ít hàng ngang và được lợi. MRS giảm dần giải thích vì sao đường thường thoải hơn khi người mua đã có nhiều hàng ngang.",
        ),
      ],
      [
        t(
          "Check feasibility and boundaries before accepting a tangency",
          "Kiểm tra tính khả thi và các điểm biên trước khi chọn điểm tiếp xúc",
        ),
        t(
          "The goal is the highest attainable curve, not just crossing or touching a line. With perfect substitutes, one good may give more utility per unit of spending at every bundle; the optimum can put all spending on it. With perfect complements, the best bundle may be at a kink. If one point satisfies a slope equality but is not feasible, or another feasible point is preferred, it is not the optimum.",
          "Mục tiêu là đường bàng quan cao nhất có thể đạt tới, không phải cứ tìm chỗ cắt hay tiếp xúc với đường ngân sách. Với hai hàng thay thế hoàn hảo, một hàng có thể luôn đem lại nhiều thỏa dụng hơn trên mỗi đồng chi, nên có thể dồn hết tiền mua hàng đó. Với hai hàng bổ sung hoàn hảo, giỏ tốt nhất có thể nằm tại chỗ gấp khúc. Nếu điểm có hai độ dốc bằng nhau nhưng không mua được, hoặc có điểm khả thi khác được ưa thích hơn, thì đó không phải giỏ tối ưu.",
        ),
      ],
    ],
    illustration: t(
      `The diagram uses U = xy, equal prices, and a budget of eight units. The affordable boundary is x + y = 8. The middle curve touches at (4, 4); a higher curve is out of reach. The points marked are synthetic, not survey data.\n\n${visual("consumer-tangency")}`,
      `Hình dùng U = xy, hai giá bằng nhau và ngân sách mua được tổng cộng 8 đơn vị. Đường ngân sách là x + y = 8. Đường bàng quan giữa tiếp xúc tại (4; 4), còn đường cao hơn không đạt được. Đây là số liệu minh họa, không phải dữ liệu khảo sát.\n\n${visual("consumer-tangency")}`,
    ),
    practice: [
      t(
        "Keeping the same budget and prices, change preferences to U = 3x + y. Which point now maximizes utility? Why is there no need to search for a tangency?",
        "Giữ ngân sách và giá nhưng đổi sở thích thành U = 3x + y. Điểm nào tối ưu? Vì sao không cần tìm điểm tiếp xúc?",
      ),
      t(
        "With equal prices, each unit of spending buys three times the utility in x as in y. The best feasible point is (8, 0). The preference slope is constant and does not match the budget slope; the optimum is a corner.",
        "Do giá bằng nhau, cùng một khoản chi cho x đem lại thỏa dụng gấp ba so với chi cho y. Điểm tốt nhất là (8; 0). Độ dốc đường bàng quan không đổi và khác độ dốc ngân sách; tối ưu nằm ở góc.",
      ),
    ],
  },
};
