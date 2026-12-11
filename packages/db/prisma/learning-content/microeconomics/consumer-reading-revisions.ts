import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const appendix = (en: string, vi: string) =>
  book("Appendix B", "b-indifference-curves", p(en, vi));

const optimumSources = appendix(
  "Read the smooth tangency case. For the other curve shapes, see [Intermediate Microeconomics, §1.5, figures 1.5.1–1.5.2](https://www.saskoer.ca/econ211/chapter/module-1/).",
  "Đọc trường hợp tiếp xúc giữa hai đường trơn. Để xem các dạng đường còn lại, đọc [Intermediate Microeconomics, mục 1.5, hình 1.5.1–1.5.2](https://www.saskoer.ca/econ211/chapter/module-1/) (tiếng Anh).",
);

export const consumerReadingRevisions = {
  "consumer-budget": lesson(
    p(
      "Distinguish budget shifts from pivots",
      "Phân biệt đường ngân sách dịch chuyển và xoay",
    ),
    [
      [
        p(
          "Affordability is not a preference",
          "Mua được không có nghĩa là muốn mua",
        ),
        p(
          "The budget constraint lists the bundles a consumer can afford at given prices and money income. With two goods it is PₓX + PᵧY ≤ M. On the budget line the consumer spends all M. Below it they can afford the bundle and still have money left. The line's slope, −Pₓ/Pᵧ, tells how much Y an extra unit of X costs in forgone purchases of Y. The constraint alone does not say which bundle they prefer.",
          "Ràng buộc ngân sách cho biết người tiêu dùng mua được những giỏ hàng nào với mức giá và thu nhập bằng tiền đã cho. Với hai hàng hóa, điều kiện là PₓX + PᵧY ≤ M. Trên đường ngân sách, người tiêu dùng chi hết M; bên dưới đường này, họ mua được giỏ hàng mà vẫn còn tiền. Độ dốc −Pₓ/Pᵧ cho biết muốn mua thêm một đơn vị X thì phải bớt mua bao nhiêu Y. Chỉ nhìn ngân sách chưa biết người tiêu dùng thích giỏ nào hơn.",
        ),
      ],
      [
        p(
          "What stays fixed when the line moves?",
          "Điều gì giữ nguyên khi đường ngân sách thay đổi?",
        ),
        p(
          "With M = 60, Pₓ = 10 and Pᵧ = 5, the intercepts are 6 units of X and 12 of Y. If Pₓ falls to 5, the X intercept rises to 12 but the Y intercept stays at 12. The line pivots around the Y intercept because the number of Y units affordable on an all-Y budget is unchanged. A change in income alone instead moves both intercepts by the same proportion and leaves the slope unchanged.\n\n![The budget line pivots around the unchanged Y intercept](/api/learn/microeconomics/figures/budget?lang=en)\n\n[Open full-size figure](/api/learn/microeconomics/figures/budget?lang=en)\n\n::economics-lab budget",
          "Với M = 60, Pₓ = 10 và Pᵧ = 5, nếu mua riêng từng loại thì mua tối đa được 6 đơn vị X hoặc 12 đơn vị Y. Nếu Pₓ giảm xuống 5, điểm cắt trục X tăng lên 12 nhưng điểm cắt trục Y vẫn là 12. Đường ngân sách xoay quanh điểm cắt trục Y vì dồn hết tiền mua Y thì vẫn mua được cùng số lượng. Nếu chỉ thu nhập thay đổi, cả hai điểm cắt thay đổi theo cùng tỷ lệ và độ dốc không đổi.\n\n![Đường ngân sách xoay quanh điểm cắt trục Y không đổi](/api/learn/microeconomics/figures/budget?lang=vi)\n\n[Mở hình cỡ lớn](/api/learn/microeconomics/figures/budget?lang=vi)\n\n::economics-lab budget",
        ),
      ],
    ],
    p(
      "Return to the original prices and income. First let only income fall to 45; then, starting again from the original line, let only Pᵧ rise to 10. Give both intercepts in each case and say whether either intercept stays unchanged.",
      "Trở về mức giá và thu nhập ban đầu. Xét hai trường hợp riêng: chỉ thu nhập giảm xuống 45; sau đó quay lại đường ban đầu và chỉ tăng Pᵧ lên 10. Tìm hai điểm cắt trục trong từng trường hợp và cho biết điểm nào giữ nguyên, nếu có.",
    ),
    p(
      "Lower income reduces the intercepts to 4.5 of X and 9 of Y; the slope is still −2. At the original income with Pᵧ = 10, the intercepts are 6 of X and 6 of Y, so the line pivots at the unchanged X intercept. Neither observation alone tells us the bundle the consumer will choose.",
      "Thu nhập giảm làm hai điểm cắt còn 4,5 đơn vị X và 9 đơn vị Y; độ dốc vẫn là −2. Với thu nhập ban đầu nhưng Pᵧ = 10, hai điểm cắt là 6 đơn vị X và 6 đơn vị Y. Đường ngân sách xoay quanh điểm cắt trục X không đổi. Cả hai kết quả đều chưa đủ để biết người tiêu dùng sẽ chọn giỏ hàng nào.",
    ),
    book(
      "§2.1",
      "2-1-how-individuals-make-choices-based-on-their-budget-constraint",
      p(
        "Read how a budget constraint records opportunity cost, then return to the lab to compare a change in income with a change in one price.",
        "Đọc cách ràng buộc ngân sách thể hiện chi phí cơ hội, rồi quay lại mô phỏng để so việc đổi thu nhập với việc đổi một mức giá.",
      ),
    ),
  ),
  "consumer-indifference": lesson(
    p(
      "Read indifference curves and the marginal rate of substitution",
      "Đọc đường bàng quan và tỷ lệ thay thế cận biên",
    ),
    [
      [
        p("Utility ranks bundles", "Hàm hữu dụng dùng để xếp hạng giỏ hàng"),
        p(
          "An indifference curve connects bundles the same consumer ranks equally. A utility function assigns numbers that represent the ranking. Its numbers do not measure how much happier the consumer is, and they cannot compare well-being across people. This makes an indifference curve a description of preferences, independent of what the consumer can afford.",
          "Đường bàng quan nối những giỏ hàng mà cùng một người tiêu dùng ưa thích như nhau. Hàm hữu dụng gán số để biểu diễn thứ tự ưa thích. Các con số đó không cho biết người này hài lòng hơn bao nhiêu, cũng không dùng để so mức độ hài lòng giữa hai người. Đường bàng quan mô tả sở thích, tách biệt với việc giỏ hàng có vừa túi tiền hay không.",
        ),
      ],
      [
        p(
          "A marginal trade is local",
          "Tỷ lệ thay thế cận biên phụ thuộc vào điểm đang xét",
        ),
        p(
          "The marginal rate of substitution of X for Y is the amount of Y the consumer would give up for slightly more X while staying on the same indifference curve. We report its positive magnitude, the negative of the curve's slope where it slopes down. For U = XY, the bundles (2, 9), (3, 6), and (6, 3) all give U = 18. The marginal rate is Y/X: it falls from 4.5 to 2 to 0.5 as X rises. Equal ranking does not mean the rate is the same at every bundle.",
          "Tỷ lệ thay thế cận biên của X cho Y cho biết tại điểm đang xét, người tiêu dùng sẵn sàng bớt bao nhiêu Y để có thêm một lượng rất nhỏ X mà vẫn ở cùng đường bàng quan. Ta lấy trị tuyệt đối của độ dốc khi đường dốc xuống. Với U = XY, ba giỏ (2; 9), (3; 6) và (6; 3) đều cho U = 18. Tỷ lệ cận biên là Y/X: khi X tăng qua ba giỏ, tỷ lệ giảm từ 4,5 xuống 2 rồi xuống 0,5. Các giỏ được ưa thích như nhau không có nghĩa tỷ lệ này giống nhau ở mọi điểm.",
        ),
      ],
    ],
    p(
      "Moving from (3, 6) to (6, 3) keeps utility constant. How much Y is given up per extra X on average over that move? Why does it differ from the marginal rate at the starting bundle?",
      "Chuyển từ (3; 6) sang (6; 3) không đổi mức hữu dụng. Tính trung bình mỗi đơn vị X tăng thêm phải bớt bao nhiêu Y trong cả đoạn. Vì sao kết quả khác tỷ lệ cận biên ở giỏ ban đầu?",
    ),
    p(
      "Over the whole move, the consumer gives up 3 of Y for 3 extra X, or 1 Y per X on average. The marginal rate at (3, 6) is 2 and describes a very small change near that bundle. The curve flattens as X rises, so the average over the interval is lower than the starting rate.",
      "Trong cả đoạn, người tiêu dùng bớt 3 đơn vị Y để có thêm 3 đơn vị X, tức trung bình 1 Y cho 1 X. Tỷ lệ cận biên tại (3; 6) bằng 2 và chỉ mô tả thay đổi rất nhỏ quanh giỏ đó. Đường bàng quan thoải dần khi X tăng nên tỷ lệ trung bình của cả đoạn thấp hơn tỷ lệ tại điểm xuất phát.",
    ),
    appendix(
      "Focus on curves as rankings and why their slopes can change along a curve.",
      "Tập trung vào cách đường bàng quan biểu diễn thứ tự ưa thích và vì sao độ dốc có thể thay đổi dọc theo đường.",
    ),
  ),
  "consumer-optimal-bundle": lesson(
    p(
      "Check whether tangency actually gives an optimum",
      "Kiểm tra khi nào điểm tiếp xúc là lựa chọn tối ưu",
    ),
    [
      [
        p(
          "Compare the gain per unit of money",
          "So lợi ích tăng thêm trên mỗi đơn vị tiền",
        ),
        p(
          "A consumer maximizes utility over affordable bundles. When both goods are purchased and utility is smooth, a small reallocation toward the larger marginal utility per unit of money (MUₓ/Pₓ versus MUᵧ/Pᵧ) improves utility. At a smooth interior optimum the two ratios are equal. With convex preferences a tangency can identify the optimum; it is not a universal rule. An optimum might buy only one good, occur at a kink, or include a whole set of bundles.",
          "Người tiêu dùng chọn giỏ hàng vừa túi tiền đem lại mức hữu dụng cao nhất. Khi mua cả hai hàng hóa và hàm hữu dụng trơn, có thể tăng mức hữu dụng bằng cách chuyển một khoản tiền nhỏ sang hàng hóa có ích lợi cận biên trên mỗi đơn vị tiền cao hơn (so MUₓ/Pₓ với MUᵧ/Pᵧ). Ở nghiệm nội biên trơn, hai tỷ số bằng nhau. Với sở thích lồi, điều kiện tiếp xúc có thể xác định giỏ tối ưu, nhưng không phải lúc nào cũng áp dụng được. Giỏ tốt nhất có thể chỉ gồm một loại hàng, nằm ở một điểm gấp khúc, hoặc có nhiều giỏ cùng tối ưu.",
        ),
      ],
      [
        p(
          "Hold the budget fixed and change preferences",
          "Giữ nguyên ngân sách, thay đổi sở thích",
        ),
        p(
          "Use M = 60, Pₓ = 10 and Pᵧ = 5. With U = XY, the equality Y/10 = X/5 implies Y = 2X. Substituting into the budget line gives (3, 6), an interior solution with both goods. With U = 3X + Y, each unit of money spent on X yields 0.3 utility units versus 0.2 on Y. The optimum is the corner (6, 0); requiring tangency would miss it.\n\n![For U = XY, the budget line is tangent at X = 3 and Y = 6](/api/learn/microeconomics/figures/consumer?lang=en)\n\n[Open full-size figure](/api/learn/microeconomics/figures/consumer?lang=en)",
          "Dùng M = 60, Pₓ = 10 và Pᵧ = 5. Với U = XY, điều kiện Y/10 = X/5 cho Y = 2X. Thay vào phương trình đường ngân sách được (3; 6), là nghiệm nội biên vì mua cả hai loại. Với U = 3X + Y, mỗi đơn vị tiền mua X đem lại 0,3 đơn vị hữu dụng, còn mua Y chỉ đem lại 0,2. Giỏ tốt nhất là nghiệm góc (6; 0); nếu cứ tìm điểm tiếp xúc thì sẽ bỏ qua nghiệm này.\n\n![Với U = XY, đường ngân sách tiếp xúc tại X = 3 và Y = 6](/api/learn/microeconomics/figures/consumer?lang=vi)\n\n[Mở hình cỡ lớn](/api/learn/microeconomics/figures/consumer?lang=vi)",
        ),
      ],
    ],
    p(
      "Keep the same budget and prices. First find the optimal bundle for U = min(X, Y). Then describe the optimal bundles for U = 2X + Y. Explain why neither case requires a unique smooth tangency.",
      "Giữ nguyên ngân sách và giá. Trước hết tìm giỏ tối ưu khi U = min(X, Y). Sau đó mô tả các giỏ tối ưu khi U = 2X + Y. Giải thích vì sao không cần tìm một điểm tiếp xúc trơn duy nhất trong hai trường hợp này.",
    ),
    p(
      "For perfect complements, extra units of just one good do not help. A matched pair costs 15, so the best affordable bundle is (4, 4) at the kink. With U = 2X + Y, an extra unit of money buys 0.2 utility units in either good, so every bundle on the budget line is optimal. Buying only X is then one optimum, not the only one.",
      "Với hai hàng bổ sung hoàn hảo, mua thêm riêng một loại không tăng mức hữu dụng. Một cặp X và Y có giá 15 nên giỏ tốt nhất là (4; 4), tại điểm gấp khúc. Với U = 2X + Y, mỗi đơn vị tiền mua loại nào cũng làm hữu dụng tăng 0,2. Do đó mọi giỏ trên đường ngân sách đều tối ưu. Chỉ mua X là một cách chọn tối ưu, không phải cách duy nhất.",
    ),
    optimumSources,
  ),
  "consumer-derived-demand": lesson(
    p(
      "Build market demand from individual choices",
      "Lập đường cầu thị trường từ lựa chọn của từng người",
    ),
    [
      [
        p(
          "Construct a demand schedule, one price at a time",
          "Lập biểu cầu bằng cách xét từng mức giá",
        ),
        p(
          "Individual demand records how much of a good a consumer chooses at each price, holding money income, the other prices, and preferences fixed. Changing the good's price changes the budget constraint and may change the optimal bundle. Market demand sums consumers' chosen quantities at the same price. It does not average them or add the prices people would pay.",
          "Biểu cầu cá nhân cho biết người tiêu dùng chọn mua bao nhiêu ở từng mức giá của một hàng hóa, khi thu nhập bằng tiền, giá các hàng hóa khác và sở thích giữ nguyên. Giá hàng đó thay đổi làm đường ngân sách thay đổi và có thể làm người tiêu dùng chọn giỏ khác. Lượng cầu thị trường là tổng lượng từng người chọn mua tại cùng một mức giá; không lấy trung bình và cũng không cộng các mức giá.",
        ),
      ],
      [
        p(
          "Stop adding a buyer who chooses zero",
          "Không cộng thêm người mua đã chọn lượng bằng không",
        ),
        p(
          "Let A demand max(0, 12 − 2P) and B demand max(0, 8 − P). At P = 4, both choose 4, so the market demands 8. Below P = 6 both buyers contribute. From 6 up to 8, only B contributes. At 8 and above, neither buys. This is why a market demand curve can bend when prices change which buyers take part.",
          "Giả sử A có lượng cầu max(0, 12 − 2P) và B có lượng cầu max(0, 8 − P). Tại P = 4, mỗi người mua 4 đơn vị nên thị trường có lượng cầu 8. Dưới mức giá 6, cả hai cùng mua. Từ 6 đến dưới 8 chỉ còn B mua. Từ 8 trở lên, không ai mua. Đường cầu thị trường có thể gãy khúc khi giá thay đổi khiến một số người ngừng mua.",
        ),
      ],
    ],
    p(
      "Find market demand at P = 7 and then at P = 8. Explain why adding the two unbounded formulas gives the wrong result at 7. Does this information alone tell you the number of units traded at equilibrium?",
      "Tính lượng cầu thị trường lần lượt tại P = 7 và P = 8. Giải thích vì sao cứ cộng hai biểu thức mà không chặn ở 0 thì sai tại giá 7. Chỉ có thông tin này đã đủ để biết lượng giao dịch cân bằng chưa?",
    ),
    p(
      "At 7, A chooses zero and B chooses 1, so the total is 1. The negative value from 12 − 2P is not a negative purchase. At 8 both quantities are zero. Equilibrium trade is not known until we also have supply.",
      "Tại giá 7, A không mua còn B mua 1 đơn vị, nên tổng là 1. Kết quả âm của 12 − 2P không phải lượng mua âm. Tại giá 8, cả hai đều không mua. Chưa thể biết lượng giao dịch cân bằng nếu chưa có biểu cung.",
    ),
    book(
      "§6.2",
      "6-2-how-changes-in-income-and-prices-affect-consumption-choices",
      p(
        "Follow how a price change leads to a new optimal bundle and a new point on an individual demand curve.",
        "Xem giá thay đổi dẫn đến một giỏ tối ưu mới và một điểm mới trên đường cầu cá nhân như thế nào.",
      ),
    ),
  ),
} as const;
