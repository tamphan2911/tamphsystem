import { openStax, p, type Concept, type ReviewItem } from "./model";

type Pair = ReturnType<typeof p>;
export type MicroTopic = {
  reading: Omit<Concept, "after">;
  check: ReviewItem;
};

export function microTopic(
  key: string,
  passage: string,
  title: Pair,
  focus: Pair,
  definition: Pair,
  mechanism: Pair,
  limit: Pair,
  check: ReviewItem,
): MicroTopic {
  return {
    reading: {
      key,
      title,
      passage: openStax(
        "micro",
        passage,
        passage === "b-indifference-curves"
          ? "OpenStax, Appendix B"
          : "OpenStax §" + passage.split("-").slice(0, 2).join("."),
      ),
      focus,
      theory: [
        [p("What the concept means", "Khái niệm"), definition],
        [p("How the reasoning works", "Cách lập luận"), mechanism],
        [p("Assumptions and limits", "Giả định và giới hạn"), limit],
      ],
    },
    check,
  };
}

export const microDepthFoundations = {
  foundations: [
    microTopic(
      "scope-and-models",
      "1-3-how-economists-use-theories-and-models-to-understand-economic-issues",
      p(
        "Economic questions, assumptions, and models",
        "Câu hỏi kinh tế, giả định và mô hình",
      ),
      p(
        "Trace how an assumption makes a particular relationship easier to study.",
        "Chú ý cách một giả định giúp ta tập trung vào mối quan hệ cần phân tích.",
      ),
      p(
        "Microeconomics studies choices by households, firms and other decision-makers, and how those choices interact. A model is a simplified account of those choices. It specifies which outcomes it is trying to explain and which conditions it takes as given.",
        "Kinh tế học vi mô nghiên cứu lựa chọn của hộ gia đình, doanh nghiệp và các chủ thể khác, cũng như cách các lựa chọn đó tác động lẫn nhau. Mô hình là cách mô tả giản lược. Mô hình nêu rõ kết quả cần giải thích và những điều kiện được xem là cho trước.",
      ),
      p(
        "Holding other things equal isolates one change. In a model of buying decisions, keeping income fixed helps separate the response to a price change from the response to a change in purchasing power caused by higher income. A prediction is conditional on what the model holds fixed.",
        "Giả định các yếu tố khác không đổi giúp tách riêng tác động cần xét. Chẳng hạn, giữ thu nhập cố định giúp phân biệt phản ứng trước thay đổi giá với phản ứng khi thu nhập tăng. Vì vậy, dự đoán chỉ có ý nghĩa trong những điều kiện mà mô hình đã nêu.",
      ),
      p(
        "A model need not reproduce every real detail. Judge it by whether it helps answer the stated question and by whether its assumptions fit the situation. An explanation of what is likely to happen does not establish what ought to happen.",
        "Mô hình không cần phản ánh mọi chi tiết ngoài thực tế. Cần xem mô hình có giúp trả lời câu hỏi đặt ra hay không và giả định có phù hợp với tình huống hay không. Giải thích điều có thể xảy ra không đồng nghĩa với kết luận về điều nên làm.",
      ),
      [
        p(
          "Why can two models of the same market reach different predictions without either making an algebra error?",
          "Vì sao hai mô hình về cùng một thị trường có thể đưa ra dự đoán khác nhau dù cả hai đều tính đúng?",
        ),
        p(
          "They can hold different conditions fixed or allow different behavior. Compare their questions and assumptions before comparing the conclusions.",
          "Hai mô hình có thể giữ cố định những điều kiện khác nhau hoặc giả định hành vi khác nhau. Hãy đối chiếu câu hỏi và giả định trước khi so kết luận.",
        ),
      ],
    ),
    microTopic(
      "production-frontier-efficiency",
      "2-2-the-production-possibilities-frontier-and-social-choices",
      p(
        "The production frontier and productive efficiency",
        "Đường giới hạn khả năng sản xuất và hiệu quả sản xuất",
      ),
      p(
        "Compare feasible and efficient points, then distinguish movement on the frontier from a shift.",
        "So sánh điểm khả thi với điểm hiệu quả, rồi phân biệt di chuyển trên đường giới hạn với dịch chuyển cả đường.",
      ),
      p(
        "The production possibilities frontier shows the greatest attainable output of one good for each output of another, given resources and technology. On the frontier, one output cannot increase without reducing the other. An interior point is feasible but not productively efficient in this model.",
        "Đường giới hạn khả năng sản xuất cho biết lượng tối đa có thể làm ra của một hàng hóa ứng với từng mức sản lượng của hàng kia, với nguồn lực và công nghệ cho trước. Trên đường này, muốn tăng sản lượng một hàng phải giảm sản lượng hàng kia. Điểm bên trong vẫn khả thi nhưng chưa đạt hiệu quả sản xuất trong mô hình.",
      ),
      p(
        "The absolute slope measures the output forgone per extra unit of the horizontal-axis output. When resources are better suited to one activity than the other, successive reallocations can raise the opportunity cost of expanding that activity. A technological gain specific to one sector can expand the frontier unevenly.",
        "Trị tuyệt đối của độ dốc cho biết phải từ bỏ bao nhiêu sản lượng hàng trên trục đứng để làm thêm một đơn vị hàng trên trục ngang. Khi nguồn lực phù hợp với các ngành ở mức khác nhau, chuyển thêm nguồn lực sang một ngành có thể làm chi phí cơ hội tăng dần. Tiến bộ công nghệ chỉ ở một ngành có thể làm đường giới hạn mở rộng không đều.",
      ),
      p(
        "The frontier describes possibilities, not which mix is socially preferred. A move from inside the frontier toward it may use idle resources without changing technology; that is not evidence that the frontier expanded.",
        "Đường giới hạn mô tả những gì có thể sản xuất, không cho biết xã hội muốn chọn cơ cấu sản lượng nào. Tiến từ điểm bên trong ra gần đường giới hạn có thể là do tận dụng nguồn lực nhàn rỗi, không nhất thiết do công nghệ tiến bộ hay đường giới hạn mở rộng.",
      ),
      [
        p(
          "Can output of both goods increase without any change in technology or resources?",
          "Có thể tăng sản lượng cả hai hàng hóa khi công nghệ và nguồn lực không đổi không?",
        ),
        p(
          "Yes, from some interior points. On the frontier, increasing both is not feasible under the stated resources and technology.",
          "Có, nếu xuất phát từ một số điểm bên trong. Nếu đã ở trên đường giới hạn thì không thể tăng cả hai với nguồn lực và công nghệ đã cho.",
        ),
      ],
    ),
  ],
  markets: [
    microTopic(
      "market-adjustment",
      "3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process",
      p(
        "Supply, demand, and shifts in equilibrium",
        "Cung, cầu và thay đổi của điểm cân bằng",
      ),
      p(
        "Follow the comparison from the initial curves to the new equilibrium; identify the shock before drawing a shift.",
        "Theo dõi từ các đường ban đầu tới điểm cân bằng mới; xác định yếu tố thay đổi trước khi vẽ đường dịch chuyển.",
      ),
      p(
        "Demand describes quantities buyers are willing and able to buy at different prices; supply describes quantities sellers will offer. Equilibrium is the price and quantity where the plans agree. At a lower price, a shortage means intended purchases exceed offerings, not that actual purchases exceed actual sales.",
        "Cầu mô tả lượng người mua muốn và có khả năng mua ở từng mức giá; cung mô tả lượng người bán muốn bán. Cân bằng là giá và lượng tại đó kế hoạch mua và bán khớp nhau. Ở mức giá thấp hơn, thiếu hụt nghĩa là lượng muốn mua lớn hơn lượng chào bán, không phải lượng thực mua lớn hơn lượng thực bán.",
      ),
      p(
        "Changing the good's own price moves both quantities along fixed curves. A change in demand or supply instead changes intended purchases or sales at the same price. Draw the initial equilibrium, identify which schedule changes and in which direction, then compare the intersections.",
        "Khi giá của chính mặt hàng đổi, lượng cầu và lượng cung di chuyển dọc theo các đường đã có. Khi cầu hoặc cung dịch chuyển, lượng muốn mua hoặc bán thay đổi ngay cả tại cùng một mức giá. Hãy xác định điểm cân bằng ban đầu, chọn đường dịch chuyển và hướng dịch chuyển, rồi so hai giao điểm.",
      ),
      p(
        "When both curves move, one equilibrium result can be ambiguous without information on the size of the shifts. An observed change in price alone does not reveal which curve moved.",
        "Khi cả hai đường cùng dịch chuyển, có thể chưa xác định được hướng thay đổi của giá hoặc lượng nếu không biết mức dịch chuyển. Chỉ quan sát giá thay đổi không đủ để biết đường nào đã dịch chuyển.",
      ),
      [
        p(
          "Demand and supply both increase. Which equilibrium result can you sign without knowing the size of either shift?",
          "Cầu và cung cùng tăng. Có thể xác định hướng thay đổi của đại lượng cân bằng nào mà chưa biết mức dịch chuyển?",
        ),
        p(
          "With ordinary downward demand and upward supply, the quantity increases. Demand pushes price up while supply pushes it down, so the net price change is ambiguous.",
          "Với đường cầu dốc xuống và đường cung dốc lên, lượng cân bằng tăng. Cầu đẩy giá lên còn cung kéo giá xuống, nên chưa biết giá ròng tăng hay giảm.",
        ),
      ],
    ),
    microTopic(
      "price-rules-and-surplus",
      "3-5-demand-supply-and-efficiency",
      p(
        "Price controls, surplus, and gains from trade",
        "Kiểm soát giá, thặng dư và lợi ích từ giao dịch",
      ),
      p(
        "Separate a transfer between buyers and sellers from surplus lost when a trade no longer occurs.",
        "Phân biệt phần thặng dư chuyển giữa người mua và người bán với phần mất đi khi giao dịch không còn diễn ra.",
      ),
      p(
        "Consumer surplus is willingness to pay minus the price paid. Producer surplus is revenue minus the minimum sellers would accept for the units exchanged. Total surplus measures the combined gains from trade, not how evenly those gains are shared.",
        "Thặng dư tiêu dùng là mức sẵn lòng trả trừ giá thực trả. Thặng dư sản xuất là doanh thu trừ mức tối thiểu người bán chấp nhận cho số hàng đã bán. Tổng thặng dư đo lợi ích chung từ giao dịch, chứ không đo mức độ chia đều lợi ích.",
      ),
      p(
        "A legal ceiling below equilibrium can bind: buyers want more units but sellers offer fewer. A floor above equilibrium can bind in the opposite way. A different price redistributes gains on units still sold; lost exchanges can also reduce total surplus. A control on the other side of equilibrium need not change the outcome.",
        "Giá trần thấp hơn giá cân bằng có thể thực sự ràng buộc: người mua muốn mua thêm còn người bán chào bán ít đi. Giá sàn cao hơn giá cân bằng có thể tạo tác động ngược lại. Giá mới phân phối lại lợi ích trên những đơn vị vẫn bán được; giao dịch bị mất cũng có thể làm giảm tổng thặng dư. Mức giá quy định ở phía còn lại của giá cân bằng có thể không làm thay đổi kết quả.",
      ),
      p(
        "The basic surplus comparison assumes competitive trade and no external cost or benefit. With rationing or a queue, the identity of the buyers and the time spent waiting can affect welfare too.",
        "Phép so sánh thặng dư cơ bản giả định thị trường cạnh tranh và không có chi phí hay lợi ích ngoại tác. Nếu phải phân phối theo suất hoặc xếp hàng, ai mua được và thời gian chờ cũng ảnh hưởng đến phúc lợi.",
      ),
      [
        p(
          "Why is the gain of buyers who still obtain the product not the whole welfare calculation under a price ceiling?",
          "Vì sao không thể chỉ tính phần lợi của những người vẫn mua được hàng khi đánh giá giá trần?",
        ),
        p(
          "Some gain comes at sellers' expense, and some mutually beneficial trades may no longer occur. If access is rationed, who gets the good can change the result as well.",
          "Một phần lợi của người mua là phần người bán mất đi; một số giao dịch có lợi cho cả hai bên có thể không còn. Nếu hàng được phân phối theo suất, ai nhận được hàng cũng ảnh hưởng đến kết quả.",
        ),
      ],
    ),
  ],
  consumer: [
    microTopic(
      "consumer-income-price",
      "6-2-how-changes-in-income-and-prices-affect-consumption-choices",
      p(
        "Income, relative prices, and consumption choices",
        "Thu nhập, giá tương đối và lựa chọn tiêu dùng",
      ),
      p(
        "Identify changes in purchasing power and the substitution incentive separately.",
        "Tách ảnh hưởng của sức mua khỏi động cơ thay thế giữa các hàng hóa.",
      ),
      p(
        "The budget set lists affordable bundles; preferences rank those bundles. Higher income at fixed prices expands the budget. A fall in one price changes both the trade-off between goods and the purchasing power of a given income.",
        "Tập hợp ngân sách gồm các giỏ hàng mua được; sở thích xếp hạng các giỏ đó. Thu nhập tăng khi giá không đổi mở rộng khả năng mua. Giá một hàng giảm làm thay đổi cả tỷ lệ đánh đổi giữa các hàng và sức mua của cùng một mức thu nhập.",
      ),
      p(
        "The substitution effect asks what changing relative prices does if the consumer is compensated to hold well-being fixed: the now relatively cheaper good is more attractive. The income effect is the remaining response to purchasing power. For a normal good, more purchasing power raises demand; for an inferior good, it lowers demand over the range considered.",
        "Hiệu ứng thay thế xét phản ứng khi giá tương đối thay đổi nhưng người mua được bù để giữ nguyên mức thỏa mãn: hàng trở nên rẻ hơn tương đối hấp dẫn hơn. Hiệu ứng thu nhập là phần phản ứng do sức mua thay đổi. Trong phạm vi đang xét, sức mua tăng làm cầu hàng thông thường tăng nhưng làm cầu hàng thứ cấp giảm.",
      ),
      p(
        "Inferior does not mean low quality. It describes an income response. It also does not imply upward-sloping demand: that would require the income effect to overwhelm the substitution effect in the opposite direction.",
        "Hàng thứ cấp không có nghĩa là hàng kém chất lượng. Tên gọi chỉ mô tả cách lượng mua phản ứng với thu nhập. Đường cầu cũng không nhất thiết dốc lên: điều đó chỉ xảy ra nếu hiệu ứng thu nhập ngược chiều mạnh hơn hiệu ứng thay thế.",
      ),
      [
        p(
          "Does an increase in affordable options prove that the consumer buys more of each good?",
          "Có thêm nhiều giỏ hàng mua được có chứng minh người tiêu dùng mua nhiều hơn mọi mặt hàng không?",
        ),
        p(
          "No. It expands the feasible set, not the quantities chosen. A consumer can buy less of an inferior good when purchasing power rises.",
          "Không. Tập hợp giỏ hàng mua được mở rộng, nhưng lượng mua do người tiêu dùng chọn. Khi sức mua tăng, họ có thể mua ít hàng thứ cấp hơn.",
        ),
      ],
    ),
    microTopic(
      "consumer-indifference",
      "b-indifference-curves",
      p(
        "Indifference curves, substitution, and corner choices",
        "Đường bàng quan, sự thay thế và lựa chọn ở điểm góc",
      ),
      p(
        "Compare the slope of an indifference curve with the budget slope and note when tangency is not available.",
        "So sánh độ dốc của đường bàng quan với đường ngân sách và chú ý khi nào không có tiếp điểm.",
      ),
      p(
        "An indifference curve groups bundles the consumer ranks equally. Its slope describes how much of one good the consumer is willing to exchange for a little more of the other without changing that ranking. The budget slope instead describes the market trade-off determined by prices.",
        "Đường bàng quan tập hợp những giỏ hàng mà người tiêu dùng ưa thích như nhau. Độ dốc cho biết họ sẵn lòng đổi bao nhiêu hàng này để có thêm một ít hàng kia mà mức thỏa mãn không đổi. Ngược lại, độ dốc đường ngân sách phản ánh tỷ lệ đánh đổi do giá thị trường quy định.",
      ),
      p(
        "For smooth convex preferences and a positive choice of both goods, an interior optimum equates the two trade-offs in absolute value. If they differ, the consumer can make a feasible exchange that improves the bundle. The chosen bundle lies on the highest attainable indifference curve.",
        "Với sở thích lồi, trơn và lựa chọn có cả hai hàng hóa, tại điểm tối ưu phía trong, trị tuyệt đối của hai độ dốc bằng nhau. Nếu còn khác nhau, người mua có thể đổi thành phần giỏ hàng trong phạm vi ngân sách để đạt mức thỏa mãn cao hơn. Giỏ được chọn nằm trên đường bàng quan cao nhất có thể đạt tới.",
      ),
      p(
        "Tangency alone is not a universal test. Check corners, kinks, and multiple candidates if the curves do not satisfy the assumptions. The comparison ranks bundles for one person; it does not compare preferences across people.",
        "Không phải lúc nào cũng dùng được điều kiện tiếp xúc. Nếu các đường không thỏa giả định, cần xét điểm góc, điểm gấp khúc hoặc nhiều phương án khả thi. Mô hình chỉ xếp hạng giỏ hàng của một người, không so mức thỏa mãn giữa nhiều người.",
      ),
      [
        p(
          "A consumer chooses zero units of one good. Is a missing tangency evidence of a mistake?",
          "Người tiêu dùng không mua hàng hóa thứ nhất. Không có tiếp điểm có chứng minh họ chọn sai không?",
        ),
        p(
          "No. A corner can be optimal when feasible movements away from it cannot improve the bundle. The tangency condition is for an interior solution.",
          "Không. Điểm góc vẫn có thể tối ưu nếu không thể đổi sang giỏ hàng tốt hơn trong phạm vi ngân sách. Điều kiện tiếp xúc dành cho nghiệm phía trong.",
        ),
      ],
    ),
  ],
} as const;
