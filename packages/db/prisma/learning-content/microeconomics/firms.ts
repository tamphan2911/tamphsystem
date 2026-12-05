import { concept as c, mit, openstax, type ChapterContent } from "./types";

export const firms: ChapterContent[] = [
  {
    key: "production",
    title: ["Production theory", "Lý thuyết sản xuất"],
    goals: [
      "Distinguish short-run productivity from returns to scale and choose a least-cost input mix.",
      "Phân biệt năng suất ngắn hạn với lợi tức theo quy mô và chọn phối hợp đầu vào tối thiểu chi phí.",
    ],
    reference: [
      "MIT OpenCourseWare, Producer Theory",
      `${mit}/unit-3-producer-theory/`,
    ],
    concepts: [
      c(
        "technology",
        [
          "Production functions and time horizons",
          "Hàm sản xuất và các thời hạn",
        ],
        [
          "A production function gives the highest output attainable from an input bundle at a stated technology. It is not a revenue or profit equation. In the short run at least one input, such as oven capacity, is fixed. In the long run all inputs in the model can change. The horizon therefore depends on what the firm can adjust, not how many calendar months have passed.",
          "Hàm sản xuất cho sản lượng tối đa đạt được từ một phối hợp đầu vào với công nghệ cho trước. Nó không phải phương trình doanh thu hay lợi nhuận. Trong ngắn hạn, ít nhất một đầu vào như công suất lò là cố định. Trong dài hạn, mọi đầu vào trong mô hình đều thay đổi được. Thời hạn phụ thuộc khả năng điều chỉnh, không phụ thuộc số tháng theo lịch.",
        ],
        [
          "If Q = √(LK), with labor L = 4 and capital K = 9, output is 6. With K fixed at 9, raising L to 9 gives Q = 9. Output rises less than proportionately to labor because capital did not change.",
          "Nếu Q = √(LK), lao động L = 4 và vốn K = 9, sản lượng là 6. Giữ K = 9 và tăng L lên 9 thì Q = 9. Sản lượng tăng ít hơn tỷ lệ tăng lao động vì vốn không thay đổi.",
        ],
        [
          "A business can change shifts this month but cannot move factory until next year. Decide which input is fixed in each decision and state what else you are holding constant.",
          "Doanh nghiệp có thể đổi ca trong tháng nhưng chưa thể chuyển nhà xưởng đến năm sau. Xác định đầu vào nào cố định cho từng quyết định và nêu những yếu tố khác giữ nguyên.",
        ],
        ["What defines the short run?", "Điều gì xác định ngắn hạn?"],
        [
          ["At least one fixed input", "Có ít nhất một đầu vào cố định"],
          ["Exactly one year", "Chính xác một năm"],
          ["Constant output", "Sản lượng không thể đổi"],
        ],
        0,
      ),
      c(
        "productivity",
        [
          "Calculate total, average, and marginal product",
          "Tính tổng sản phẩm, năng suất bình quân và năng suất biên",
        ],
        [
          "Total product is Q; average product of labor is Q/L for L > 0; marginal product is ΔQ/ΔL with other inputs fixed. Compare marginal with average: an extra worker above the previous average raises the average; below it lowers the average. A falling marginal product does not mean total output is falling while marginal product is still positive.",
          "Tổng sản phẩm là Q; năng suất bình quân của lao động là Q/L khi L > 0; năng suất biên là ΔQ/ΔL khi đầu vào khác cố định. So sánh biên với bình quân: lao động bổ sung có năng suất cao hơn bình quân cũ sẽ kéo bình quân lên; thấp hơn sẽ kéo xuống. Năng suất biên giảm không có nghĩa tổng sản phẩm giảm nếu năng suất biên vẫn dương.",
        ],
        [
          "For L = 0, 1, 2, 3, 4, suppose Q = 0, 12, 28, 39, 48. Marginal products are 12, 16, 11, 9. At L = 3, AP = 13. The fourth worker adds 9, so average falls to 48/4 = 12, even though total output rises.",
          "Với L = 0, 1, 2, 3, 4, giả sử Q = 0, 12, 28, 39, 48. Năng suất biên là 12, 16, 11, 9. Tại L = 3, AP = 13. Người thứ tư thêm 9 nên bình quân giảm còn 48/4 = 12 dù tổng sản phẩm tăng.",
        ],
        [
          "Add a fifth worker and let Q reach 52. Compute MP = 4 and AP = 10.4, then sketch why total product bends flatter as extra labor adds less.",
          "Thêm người thứ năm và cho Q lên 52. Tính MP = 4, AP = 10,4, rồi phác thảo vì sao đường tổng sản phẩm thoải dần khi mỗi lao động thêm đóng góp ít hơn.",
        ],
        [
          "What is the marginal product of the fourth worker?",
          "Năng suất biên của lao động thứ tư là bao nhiêu?",
        ],
        [
          ["9", "9"],
          ["12", "12"],
          ["48", "48"],
        ],
        0,
        "production",
      ),
      c(
        "scale",
        [
          "Compare diminishing marginal product with returns to scale",
          "So sánh năng suất biên giảm dần và lợi tức theo quy mô",
        ],
        [
          "Diminishing marginal product varies one input with other inputs fixed. Returns to scale varies all inputs by the same factor. If doubling all inputs causes output to double, more than double, or less than double, the technology has constant, increasing, or decreasing returns at that comparison. A firm can have diminishing marginal product of one input and constant returns to scale.",
          "Năng suất biên giảm dần thay đổi một đầu vào và giữ các đầu vào khác cố định. Lợi tức theo quy mô thay đổi tất cả đầu vào theo cùng tỷ lệ. Khi gấp đôi mọi đầu vào làm sản lượng gấp đôi, hơn gấp đôi hoặc chưa gấp đôi, công nghệ có lợi tức không đổi, tăng hoặc giảm ở phép so sánh đó. Năng suất biên của một đầu vào vẫn có thể giảm với lợi tức không đổi theo quy mô.",
        ],
        [
          "For Q = √(LK), doubling both L and K multiplies Q by √4 = 2. Doubling L alone multiplies Q by √2, not 2. Compare Q = LK, which quadruples if both double, and Q = (LK)¹⁄⁴, which rises by √2.",
          "Với Q = √(LK), gấp đôi cả L và K làm Q nhân √4 = 2. Chỉ gấp đôi L làm Q nhân √2, không phải 2. So sánh Q = LK, tăng gấp bốn khi gấp đôi cả hai, và Q = (LK)¹⁄⁴, chỉ tăng √2 lần.",
        ],
        [
          "If a firm doubles workers but keeps machines fixed, explain why the resulting output cannot by itself tell you its returns to scale.",
          "Nếu doanh nghiệp gấp đôi lao động nhưng giữ máy móc, giải thích vì sao không thể dùng riêng sản lượng mới để kết luận về lợi tức theo quy mô.",
        ],
        [
          "For Q = √(LK), what happens when both inputs double?",
          "Với Q = √(LK), điều gì xảy ra khi cả hai đầu vào gấp đôi?",
        ],
        [
          ["Q doubles", "Q gấp đôi"],
          ["Q quadruples", "Q gấp bốn"],
          ["Q is unchanged", "Q không đổi"],
        ],
        0,
      ),
      c(
        "isocost",
        [
          "Draw isoquants and isocost lines",
          "Vẽ đường đồng lượng và đường đồng phí",
        ],
        [
          "An isoquant holds output fixed. An isocost line holds spending fixed: wL + rK = C, with labor price w and rental rate of capital r. With L horizontal, the isocost slope is −w/r. The isoquant slope at a smooth point is −MPL/MPK, the rate at which capital can be replaced by a small increase in labor while holding output constant.",
          "Đường đồng lượng giữ sản lượng cố định. Đường đồng phí giữ chi tiêu cố định: wL + rK = C, với giá lao động w và giá thuê vốn r. Khi đặt L trên trục ngang, độ dốc đồng phí là −w/r. Tại điểm trơn, độ dốc đồng lượng là −MPL/MPK, tỷ lệ có thể giảm vốn nhờ tăng nhẹ lao động mà sản lượng giữ nguyên.",
        ],
        [
          "At w = 2, r = 8, and C = 48, the intercepts are 24 units of labor and 6 of capital, with slope −¼. With Q = √(LK), target Q = 6 means LK = 36. Points (6,6), (12,3), and (18,2) are on that isoquant.",
          "Với w = 2, r = 8 và C = 48, các giao điểm là 24 đơn vị lao động và 6 đơn vị vốn, độ dốc −¼. Với Q = √(LK), mục tiêu Q = 6 nghĩa là LK = 36. Các điểm (6,6), (12,3), (18,2) nằm trên đường đồng lượng đó.",
        ],
        [
          "Raise the wage to 4 with C and r fixed. L-intercept falls to 12 while K-intercept stays 6. Draw the change and label the steeper line.",
          "Tăng tiền công lên 4, giữ C và r. Giao điểm trục L giảm còn 12, giao điểm trục K vẫn 6. Vẽ thay đổi và ghi đường nào dốc hơn.",
        ],
        [
          "Which combination minimizes spending only after we compare costs?",
          "Phối hợp nào ít tốn chi phí nhất sau khi so sánh?",
        ],
        [
          ["(6,6)", "(6,6)"],
          ["(12,3)", "(12,3)"],
          ["(18,2)", "(18,2)"],
        ],
        1,
        "isoquant",
      ),
      c(
        "min-cost",
        [
          "Minimize cost and compare a technological improvement",
          "Tối thiểu chi phí và phân tích cải tiến công nghệ",
        ],
        [
          "Choose the lowest isocost that reaches the target isoquant. For a smooth interior solution, MPL/w = MPK/r: the last unit of money yields the same extra output in either input. If one ratio is larger, moving some spending toward it raises output; under the usual convexity conditions, tangency identifies a cost minimum. Always check corners or fixed proportions if the technology is not smooth.",
          "Chọn đường đồng phí thấp nhất chạm đường đồng lượng mục tiêu. Với nghiệm nội biên trơn, MPL/w = MPK/r: đồng cuối cùng đem lại cùng sản lượng tăng thêm với mỗi đầu vào. Nếu một tỷ số lớn hơn, chuyển chi tiêu về phía đó giúp tăng sản lượng; với điều kiện lồi thông thường, tiếp điểm là nghiệm chi phí tối thiểu. Kiểm tra nghiệm góc hoặc tỷ lệ cố định nếu công nghệ không trơn.",
        ],
        [
          "For Q = √(LK), MRTS = K/L. At w/r = 1/4 set K = L/4 and LK = 36. Thus L = 12, K = 3, C = 2 × 12 + 8 × 3 = 48. Compare C = 60 at (6,6) and 52 at (18,2). With the improved Q = 2√(LK), the same target needs LK = 9; at the same prices the least-cost inputs are (6,1.5) and cost is 24.",
          "Với Q = √(LK), MRTS = K/L. Tại w/r = 1/4, đặt K = L/4 và LK = 36. Suy ra L = 12, K = 3, C = 2 × 12 + 8 × 3 = 48. So sánh C = 60 tại (6,6), 52 tại (18,2). Với Q = 2√(LK) sau cải tiến, cùng mục tiêu chỉ cần LK = 9; ở cùng giá, đầu vào tối ưu là (6;1,5) và chi phí 24.",
        ],
        [
          "Check maximum output at the budget C = 48 by drawing the same tangency. Explain why solving max output for the matching budget returns the same input mix under these assumptions.",
          "Kiểm tra sản lượng tối đa với ngân sách C = 48 bằng cách vẽ cùng tiếp điểm. Giải thích vì sao tối đa hóa sản lượng với ngân sách tương ứng cho cùng phối hợp đầu vào theo các giả định này.",
        ],
        [
          "What is minimum cost before the improvement?",
          "Chi phí tối thiểu trước cải tiến là bao nhiêu?",
        ],
        [
          ["24", "24"],
          ["48", "48"],
          ["60", "60"],
        ],
        1,
        "isoquant",
      ),
    ],
  },
  {
    key: "costs",
    title: [
      "Production costs, revenue, and profit",
      "Chi phí sản xuất, doanh thu và lợi nhuận",
    ],
    goals: [
      "Calculate short-run and long-run costs, distinguish average and marginal measures, and compare maximum revenue with maximum profit.",
      "Tính chi phí ngắn hạn và dài hạn, phân biệt bình quân và biên, so sánh tối đa doanh thu với tối đa lợi nhuận.",
    ],
    reference: [
      "OpenStax, Production, Costs, and Industry Structure",
      `${openstax}/7-introduction-to-production-costs-and-industry-structure`,
    ],
    concepts: [
      c(
        "economic-cost",
        [
          "Separate explicit, implicit, fixed, and sunk costs",
          "Phân biệt chi phí hiện, ẩn, cố định và chìm",
        ],
        [
          "Economic cost includes explicit expenses and the value of resources the owner gives up, such as forgone wages or rent on their own premises. Accounting cost typically records monetary expenses. Fixed means a cost does not vary with current output; sunk means it cannot be recovered. A fixed payment may be avoidable by exiting later without being avoidable this month.",
          "Chi phí kinh tế gồm chi phí hiện và giá trị nguồn lực chủ sở hữu từ bỏ, như tiền lương hay tiền cho thuê mặt bằng của mình bị bỏ qua. Chi phí kế toán thường ghi các khoản tiền thực chi. Cố định nghĩa là không đổi theo sản lượng hiện tại; chìm nghĩa là không thể thu hồi. Một khoản cố định có thể tránh được khi rời thị trường về sau dù tháng này vẫn phải trả.",
        ],
        [
          "A shop earns 110, pays 70 out of pocket, and uses an owner's time worth 30 elsewhere. Accounting profit is 40, economic profit is 10. A previously paid nonrefundable renovation is irrelevant to a new output choice, while an alternative rental income still matters.",
          "Một cửa hàng thu 110, thực chi 70 và sử dụng thời gian của chủ có giá trị 30 ở nơi khác. Lợi nhuận kế toán là 40, lợi nhuận kinh tế là 10. Chi phí cải tạo đã trả không hoàn lại không chi phối lựa chọn sản lượng mới, còn tiền cho thuê bỏ qua vẫn liên quan.",
        ],
        [
          "If the owner's alternative wage rises to 45, economic profit becomes −5 although accounting profit stays 40. Explain how this can affect the exit decision.",
          "Nếu lương ở phương án thay thế tăng lên 45, lợi nhuận kinh tế thành −5 dù kế toán vẫn 40. Giải thích tác động đến quyết định rời thị trường.",
        ],
        [
          "What is economic profit in the original shop example?",
          "Lợi nhuận kinh tế ban đầu của cửa hàng là bao nhiêu?",
        ],
        [
          ["10", "10"],
          ["40", "40"],
          ["70", "70"],
        ],
        0,
      ),
      c(
        "short-run-cost",
        [
          "Compute total, average, and marginal cost",
          "Tính tổng chi phí, chi phí bình quân và chi phí biên",
        ],
        [
          "TC = FC + VC. For Q > 0, AFC = FC/Q, AVC = VC/Q, and ATC = TC/Q = AFC + AVC. Marginal cost is the additional total cost per extra unit, so fixed cost does not enter MC when it stays fixed. For a differentiable curve use the derivative; for a discrete table use the interval difference and identify the interval.",
          "TC = FC + VC. Với Q > 0, AFC = FC/Q, AVC = VC/Q và ATC = TC/Q = AFC + AVC. Chi phí biên là chi phí tổng tăng thêm trên một đơn vị sản lượng; chi phí cố định không vào MC nếu thật sự không đổi. Với đường khả vi dùng đạo hàm; với bảng rời rạc dùng chênh lệch trên khoảng và nêu rõ khoảng đó.",
        ],
        [
          "Let TC = 16 + 4Q + Q². At Q = 4, VC = 32, TC = 48, AFC = 4, AVC = 8, and ATC = 12. MC at the point Q = 4 is 4 + 2 × 4 = 12, but the cost of moving from 4 to 5 is TC(5) − TC(4) = 61 − 48 = 13.",
          "Cho TC = 16 + 4Q + Q². Tại Q = 4: VC = 32, TC = 48, AFC = 4, AVC = 8, ATC = 12. MC tại điểm Q = 4 là 4 + 2 × 4 = 12, nhưng chi phí để tăng từ 4 lên 5 là TC(5) − TC(4) = 61 − 48 = 13.",
        ],
        [
          "At Q = 2, ATC is 14 and MC is 8, so ATC is falling locally. At Q = 6, ATC is about 12.67 and MC is 16, so ATC is rising.",
          "Tại Q = 2, ATC là 14 và MC là 8, nên ATC đang giảm. Tại Q = 6, ATC khoảng 12,67 và MC là 16, nên ATC đang tăng.",
        ],
        ["At Q = 4, what is AVC?", "Tại Q = 4, AVC là bao nhiêu?"],
        [
          ["4", "4"],
          ["8", "8"],
          ["12", "12"],
        ],
        1,
        "cost-curves",
      ),
      c(
        "long-run-cost",
        [
          "Compare plants and identify economies of scale",
          "So sánh quy mô nhà xưởng và tính kinh tế theo quy mô",
        ],
        [
          "Long-run total cost chooses the cheapest feasible plant for each output. The long-run average cost curve is the lower envelope of available short-run average cost curves, not necessarily a connection of all their minimum points. Falling LRAC means economies of scale; rising LRAC means diseconomies. Returns to scale describes physical production, while LRAC also depends on input prices and cost minimization.",
          "Chi phí tổng dài hạn chọn nhà xưởng khả thi rẻ nhất cho từng sản lượng. Đường chi phí bình quân dài hạn là đường bao dưới của các đường bình quân ngắn hạn khả dụng, không nhất thiết nối tất cả điểm cực tiểu của chúng. LRAC giảm là kinh tế theo quy mô; tăng là phi kinh tế. Lợi tức theo quy mô nói về sản lượng vật chất, còn LRAC phụ thuộc cả giá đầu vào và tối thiểu hóa chi phí.",
        ],
        [
          "Plant A costs 20 + 6Q and plant B costs 60 + 2Q. Equate them: 40 = 4Q, so both cost 80 at Q = 10. At Q = 5 choose A (50 vs 70); at Q = 15 choose B (90 vs 110). At Q = 15 the LRAC among these two plants is 90/15 = 6.",
          "Nhà xưởng A tốn 20 + 6Q, B tốn 60 + 2Q. Cho bằng nhau: 40 = 4Q, hai nhà xưởng đều tốn 80 tại Q = 10. Tại Q = 5 chọn A (50 so với 70); Q = 15 chọn B (90 so với 110). Tại Q = 15, LRAC giữa hai lựa chọn là 90/15 = 6.",
        ],
        [
          "At the switch point, the least-cost plant changes. With more plant sizes the envelope may be smoother. Identify the slope of each long-run total cost branch: 6 below the switch and 2 above it.",
          "Tại ngưỡng, nhà xưởng rẻ nhất thay đổi. Khi có nhiều quy mô nhà xưởng hơn, đường bao có thể trơn hơn. Xác định độ dốc từng đoạn chi phí tổng dài hạn: 6 dưới ngưỡng, 2 trên ngưỡng.",
        ],
        [
          "At Q = 15, which plant minimizes cost?",
          "Tại Q = 15, nhà xưởng nào tối thiểu chi phí?",
        ],
        [
          ["A", "A"],
          ["B", "B"],
          ["Both tie", "Hai nhà xưởng bằng nhau"],
        ],
        1,
        "plant-choice",
      ),
      c(
        "revenue-profit",
        [
          "Separate revenue, profit, and constrained choices",
          "Phân biệt doanh thu, lợi nhuận và lựa chọn có ràng buộc",
        ],
        [
          "TR = P(Q)Q; profit = TR − TC. Revenue is highest at MR = 0 for an interior concave revenue function. Profit is highest at MR = MC only when this is an admissible maximum; compare boundaries, shutdown, and any capacity constraint. Average cost minimization is a third objective, identified by MC = ATC at a smooth minimum.",
          "TR = P(Q)Q; lợi nhuận = TR − TC. Doanh thu tối đa tại MR = 0 nếu hàm doanh thu lõm có nghiệm nội biên. Lợi nhuận tối đa tại MR = MC chỉ khi đó là cực đại khả thi; cần so sánh biên, đóng cửa và ràng buộc công suất. Tối thiểu chi phí bình quân là mục tiêu thứ ba, xác định bởi MC = ATC tại cực tiểu trơn.",
        ],
        [
          "For P = 30 − Q, TR = 30Q − Q² and MR = 30 − 2Q, so revenue peaks at Q = 15 with TR = 225. If TC = 20 + 6Q, profit instead peaks where 30 − 2Q = 6, giving Q = 12, P = 18, and profit = 216 − 92 = 124.",
          "Với P = 30 − Q, TR = 30Q − Q² và MR = 30 − 2Q, doanh thu lớn nhất tại Q = 15, TR = 225. Nếu TC = 20 + 6Q, lợi nhuận tối đa ở 30 − 2Q = 6, suy ra Q = 12, P = 18 và lợi nhuận = 216 − 92 = 124.",
        ],
        [
          "If capacity is only 10, profit is still rising there under the model: MR(10) = 10 > MC = 6. Choose Q = 10 and compute profit 200 − 80 = 120. Explain why no feasible interior equality is needed.",
          "Nếu công suất chỉ 10, lợi nhuận vẫn đang tăng tại đó: MR(10) = 10 > MC = 6. Chọn Q = 10, lợi nhuận 200 − 80 = 120. Giải thích vì sao không cần một nghiệm nội biên thỏa đẳng thức khả thi.",
        ],
        [
          "Which output maximizes unconstrained profit in the example?",
          "Sản lượng nào tối đa hóa lợi nhuận khi không có ràng buộc?",
        ],
        [
          ["10", "10"],
          ["12", "12"],
          ["15", "15"],
        ],
        1,
      ),
    ],
  },
  {
    key: "competition",
    title: ["Perfect competition", "Thị trường cạnh tranh hoàn hảo"],
    goals: [
      "Choose output as a price taker, find break-even and shutdown prices, and distinguish firm supply from industry supply.",
      "Chọn sản lượng khi chấp nhận giá, tìm mức giá hòa vốn và đóng cửa, phân biệt cung doanh nghiệp với cung ngành.",
    ],
    reference: [
      "MIT OpenCourseWare, Productivity, costs and competition",
      `${mit}/unit-3-producer-theory/`,
    ],
    concepts: [
      c(
        "price-taking",
        [
          "A price-taking firm faces a flat demand curve",
          "Doanh nghiệp chấp nhận giá có đường cầu ngang",
        ],
        [
          "In the competitive model many firms sell a standardized good and no individual seller can move the market price. Entry and exit affect the long run. Market demand can slope down even though the firm faces a horizontal demand curve at the given market price. For the individual firm, P = AR = MR.",
          "Trong mô hình cạnh tranh, nhiều doanh nghiệp bán hàng đồng nhất và riêng từng người bán không làm đổi giá thị trường. Gia nhập và rời ngành tác động dài hạn. Cầu thị trường có thể dốc xuống dù doanh nghiệp đối diện đường cầu ngang tại giá thị trường. Với doanh nghiệp, P = AR = MR.",
        ],
        [
          "At price 14, a firm selling 4 units receives 56, and selling 5 gives 70. The fifth unit adds exactly 14 to revenue. The firm chooses quantity, not a new price.",
          "Tại giá 14, doanh nghiệp bán 4 đơn vị thu 56, bán 5 thu 70. Đơn vị thứ năm làm doanh thu tăng đúng 14. Doanh nghiệp chọn lượng chứ không định giá mới.",
        ],
        [
          "Explain the difference between the supply of a single firm and the market intersection that determines the price the firm takes as given.",
          "Giải thích khác biệt giữa cung của một doanh nghiệp và giao điểm cung cầu thị trường quyết định giá mà doanh nghiệp chấp nhận.",
        ],
        [
          "Which equals marginal revenue for the competitive firm?",
          "Đại lượng nào bằng doanh thu biên của doanh nghiệp cạnh tranh?",
        ],
        [
          ["Price", "Giá"],
          [
            "Average total cost at every output",
            "Chi phí bình quân ở mọi sản lượng",
          ],
          ["Market demand", "Cầu thị trường"],
        ],
        0,
      ),
      c(
        "profit-output",
        [
          "Choose output and calculate economic profit",
          "Chọn sản lượng và tính lợi nhuận kinh tế",
        ],
        [
          "For positive output at a smooth optimum, use the rising MC branch where P = MC. Units with MC below P raise profit; units with MC above P reduce it. Then calculate profit from the chosen quantity. P = MC identifies the quantity, not whether the business earns positive profit.",
          "Với sản lượng dương tại tối ưu trơn, dùng nhánh MC tăng nơi P = MC. Đơn vị có MC thấp hơn P làm tăng lợi nhuận; đơn vị có MC cao hơn P làm giảm. Sau đó tính lợi nhuận từ lượng đã chọn. P = MC xác định lượng, không cho biết lợi nhuận có dương hay không.",
        ],
        [
          "Let TC = 16 + 4Q + Q² and P = 14. Set 14 = 4 + 2Q to get Q = 5. Then TR = 70, TC = 61, and profit = 9. Profit can also be read as (P − ATC)Q = (14 − 12.2) × 5.",
          "Cho TC = 16 + 4Q + Q² và P = 14. Giải 14 = 4 + 2Q được Q = 5. TR = 70, TC = 61 và lợi nhuận = 9. Có thể tính bằng (P − ATC)Q = (14 − 12,2) × 5.",
        ],
        [
          "At P = 12, Q = 4 and profit is zero. Compare ATC = 12 at that output. Zero economic profit includes the normal return to owned inputs.",
          "Tại P = 12, Q = 4 và lợi nhuận bằng 0. So sánh ATC = 12 tại sản lượng đó. Lợi nhuận kinh tế bằng 0 vẫn bao gồm lợi tức bình thường của đầu vào tự sở hữu.",
        ],
        ["At P = 14, what is profit?", "Tại P = 14, lợi nhuận là bao nhiêu?"],
        [
          ["5", "5"],
          ["9", "9"],
          ["14", "14"],
        ],
        1,
        "competitive-firm",
      ),
      c(
        "shutdown",
        [
          "Distinguish temporary shutdown from break-even",
          "Phân biệt đóng cửa tạm thời với hòa vốn",
        ],
        [
          "In the short run unavoidable fixed costs are paid even when Q = 0. Operate if revenue covers variable cost at the best positive output; otherwise shut down and lose only fixed cost. The standard thresholds are min AVC for shutdown and min ATC for break-even. A firm can rationally operate at a loss between them.",
          "Trong ngắn hạn, chi phí cố định không tránh được vẫn trả dù Q = 0. Sản xuất nếu doanh thu tại sản lượng dương tối ưu bù chi phí biến đổi; nếu không thì đóng cửa và chỉ mất chi phí cố định. Ngưỡng chuẩn là min AVC cho đóng cửa và min ATC cho hòa vốn. Doanh nghiệp có thể hợp lý khi sản xuất dù lỗ giữa hai mức đó.",
        ],
        [
          "With TC = 16 + 4Q + Q² and P = 10, Q = 3, revenue = 30, VC = 21, and loss = 7. Shutdown would lose 16, so operate. Here AVC = 4 + Q approaches 4 as output tends to zero. At P = 3 no positive quantity covers variable cost.",
          "Với TC = 16 + 4Q + Q² và P = 10, Q = 3, doanh thu 30, VC = 21 và lỗ 7. Đóng cửa sẽ lỗ 16, nên sản xuất. Ở đây AVC = 4 + Q tiến tới 4 khi Q tiến về 0. Với P = 3, không có lượng dương nào bù chi phí biến đổi.",
        ],
        [
          "Find break-even by minimizing 16/Q + 4 + Q: the lowest ATC is 12 at Q = 4. Why is 12 higher than the short-run shutdown threshold of 4 in this model?",
          "Tìm hòa vốn bằng cách tối thiểu 16/Q + 4 + Q: ATC thấp nhất là 12 tại Q = 4. Vì sao 12 cao hơn ngưỡng đóng cửa ngắn hạn 4 trong mô hình này?",
        ],
        [
          "At P = 10, which action loses less?",
          "Tại P = 10, lựa chọn nào lỗ ít hơn?",
        ],
        [
          ["Operate at Q = 3", "Sản xuất Q = 3"],
          ["Shut down", "Đóng cửa"],
          ["Operate at Q = 4", "Sản xuất Q = 4"],
        ],
        0,
        "competitive-firm",
      ),
      c(
        "industry-supply",
        [
          "From firm supply to industry supply and entry",
          "Từ cung doanh nghiệp đến cung ngành và gia nhập",
        ],
        [
          "Short-run firm supply is its rising MC above the shutdown cutoff, with zero output below. Sum firms' quantities horizontally at each price to obtain short-run industry supply. Long run allows entry or exit. In a constant-cost industry with identical firms and free entry, positive economic profits attract firms until the price reaches minimum long-run average cost. If input prices rise as the industry expands, the long-run industry supply need not be flat.",
          "Cung ngắn hạn của doanh nghiệp là nhánh MC tăng trên ngưỡng đóng cửa, dưới ngưỡng thì sản lượng bằng 0. Cộng ngang lượng của các doanh nghiệp tại cùng giá để có cung ngành ngắn hạn. Dài hạn cho phép gia nhập hoặc rút lui. Trong ngành chi phí không đổi, doanh nghiệp giống nhau và gia nhập tự do, lợi nhuận kinh tế dương thu hút hãng đến khi giá bằng chi phí bình quân dài hạn tối thiểu. Nếu giá đầu vào tăng khi ngành mở rộng, cung ngành dài hạn không nhất thiết nằm ngang.",
        ],
        [
          "With individual Q = max(0,(P − 4)/2) at prices in this model, 10 identical firms supply 50 at P = 14. If the long-run efficient scale is 4 and long-run break-even price 12, market demand of 80 at that price can support 20 firms.",
          "Với lượng cá nhân Q = max(0,(P − 4)/2) theo mô hình này, 10 doanh nghiệp giống nhau cung 50 tại P = 14. Nếu quy mô hiệu quả dài hạn là 4 và giá hòa vốn dài hạn 12, lượng cầu 80 tại giá đó có thể hỗ trợ 20 doanh nghiệp.",
        ],
        [
          "If market demand rises at P = 12 from 80 to 100 and costs remain constant, long-run output per firm stays 4 but the number of firms grows to 25.",
          "Nếu cầu thị trường ở P = 12 tăng từ 80 lên 100 và chi phí không đổi, sản lượng dài hạn mỗi doanh nghiệp vẫn 4 nhưng số doanh nghiệp lên 25.",
        ],
        [
          "In the short-run example, what do 10 firms supply at P = 14?",
          "Trong ví dụ ngắn hạn, 10 doanh nghiệp cung bao nhiêu tại P = 14?",
        ],
        [
          ["5", "5"],
          ["14", "14"],
          ["50", "50"],
        ],
        2,
      ),
    ],
  },
];
