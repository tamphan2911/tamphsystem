import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

export const marketReadingRevisions = {
  "markets-supply-shifts": lesson(
    p(
      "Build supply and distinguish movements from shifts",
      "Lập biểu cung và phân biệt di chuyển với dịch chuyển",
    ),
    [
      [
        p(
          "The curve holds production conditions fixed",
          "Đường cung giả định điều kiện sản xuất không đổi",
        ),
        p(
          "A supply schedule shows how much sellers are willing and able to offer at each own price, per period. A change in the good's own price changes quantity supplied along the same curve. A change in input cost, technology, or the number of sellers can change supply: at the same price, the market now offers a different quantity. A change in buyers' preferences for a substitute belongs on the demand side, not the supply schedule.",
          "Biểu cung cho biết tại mỗi mức giá của chính hàng hóa, người bán sẵn sàng và có khả năng bán bao nhiêu trong một kỳ. Giá của hàng hóa thay đổi thì lượng cung thay đổi dọc theo đường cung cũ. Còn chi phí đầu vào, công nghệ hoặc số người bán thay đổi có thể làm đường cung dịch chuyển: ở cùng mức giá, thị trường chào bán một lượng khác. Người mua đổi sở thích đối với hàng hóa thay thế sẽ tác động đến cầu, không làm thay đổi biểu cung.",
        ),
      ],
      [
        p(
          "Compare quantities at the same price",
          "So sánh lượng cung ở cùng mức giá",
        ),
        p(
          "Initially, weekly supply is Qₛ = max(0, 4P − 8). At P = 7, sellers offer 20 units. If input costs rise and supply becomes Qₛ = max(0, 4P − 16), sellers offer 12 at the same price. The change from 20 to 12 identifies a leftward shift. It does not tell us the new market price; determining that also requires demand.\n\n::reading-figure micro-supply-shift",
          "Ban đầu, lượng cung mỗi tuần là Qₛ = max(0, 4P − 8). Khi P = 7, người bán chào bán 20 đơn vị. Nếu chi phí đầu vào tăng và biểu cung trở thành Qₛ = max(0, 4P − 16), ở cùng mức giá người bán chỉ chào bán 12 đơn vị. Từ 20 giảm còn 12 ở cùng một mức giá cho thấy đường cung dịch sang trái. Muốn biết giá thị trường mới, ta còn cần biết cầu.\n\n::reading-figure micro-supply-shift",
        ),
      ],
    ],
    p(
      "Use the original schedule. Price falls from 8 to 7 with input costs unchanged. Find both quantities and say whether the curve moves. Then classify a fall in the price of a substitute that buyers use.",
      "Dùng biểu cung ban đầu. Giá giảm từ 8 xuống 7, chi phí đầu vào không đổi. Tính hai mức lượng cung và cho biết đường cung có dịch chuyển không. Sau đó cho biết đường nào thay đổi khi giá của một hàng hóa thay thế mà người mua sử dụng giảm.",
    ),
    p(
      "Quantity supplied falls from 24 to 20 along the original curve. A cheaper substitute reduces demand for this good at a given price, other things equal. It does not alter this supply schedule.",
      "Lượng cung giảm từ 24 xuống 20 dọc theo đường cung ban đầu. Khi hàng hóa thay thế rẻ hơn, cầu đối với hàng đang xét giảm ở cùng một mức giá nếu các yếu tố khác không đổi. Biểu cung không thay đổi.",
    ),
    book(
      "§3.2",
      "3-2-shifts-in-demand-and-supply-for-goods-and-services",
      p(
        "Focus on determinants of supply and the difference between a shift and movement along a curve.",
        "Đọc các yếu tố làm đường cung dịch chuyển; đối chiếu với trường hợp chỉ thay đổi lượng cung.",
      ),
    ),
  ),
  "markets-equilibrium": lesson(
    p(
      "Solve market equilibrium and compare shocks",
      "Tìm cân bằng thị trường và so sánh tác động của các cú sốc",
    ),
    [
      [
        p("What clears a market?", "Khi nào thị trường cân bằng?"),
        p(
          "At a competitive equilibrium in this model, the quantities buyers and sellers plan at a common price match. Below that price, the demand schedule gives more units than the supply schedule. Above it, the supply schedule gives more. This is a prediction conditional on the schedules and flexible prices; equilibrium is not an assertion that the allocation is fair or that every buyer gets what they want.",
          "Trong mô hình cạnh tranh này, thị trường cân bằng tại mức giá mà lượng người mua muốn mua bằng lượng người bán muốn bán. Dưới mức giá đó, lượng cầu lớn hơn lượng cung; trên mức giá đó thì ngược lại. Dự đoán này dựa vào các biểu cung, cầu đã cho và giả định giá có thể điều chỉnh. Cân bằng không có nghĩa là phân bổ công bằng hay ai cũng mua được như mong muốn.",
        ),
      ],
      [
        p(
          "Change one schedule before comparing both",
          "Đổi một biểu trước khi xét cả hai",
        ),
        p(
          "Set Qd = 40 − 2P equal to Qₛ = 4P − 8. This gives 6P = 48, so P = 8 and Q = 24. If costs rise and supply becomes Qₛ = 4P − 16 while demand stays fixed, P = 56/6 and Q is about 21.33. Higher costs therefore raise price and reduce quantity here. With an increase in demand too, both changes push price up, but their effects on quantity oppose each other. The model cannot tell which effect wins without knowing the size of the shifts.\n\n![Supply and demand at the original equilibrium](/api/learn/microeconomics/figures/equilibrium?lang=en)\n\n::economics-lab market",
          "Cho Qd = 40 − 2P bằng Qₛ = 4P − 8. Ta được 6P = 48, tức P = 8 và Q = 24. Nếu chi phí tăng làm cung đổi thành Qₛ = 4P − 16 còn cầu giữ nguyên, P = 56/6 và Q xấp xỉ 21,33. Trong trường hợp này, chi phí tăng làm giá tăng và lượng giao dịch giảm. Nếu cầu cũng tăng, cả hai thay đổi đều đẩy giá lên nhưng tác động đến lượng giao dịch lại ngược chiều. Chưa biết mỗi đường dịch bao xa thì chưa biết lượng giao dịch tăng hay giảm.\n\n![Cung và cầu tại điểm cân bằng ban đầu](/api/learn/microeconomics/figures/equilibrium?lang=vi)\n\n::economics-lab market",
        ),
      ],
    ],
    p(
      "Keep the higher-cost supply schedule, Qₛ = 4P − 16. Solve once with Qd = 46 − 2P and once with Qd = 42 − 2P. In each case, compare price and quantity with the original equilibrium, not with each other.",
      "Giữ biểu cung sau khi chi phí tăng: Qₛ = 4P − 16. Tìm cân bằng lần lượt với Qd = 46 − 2P và Qd = 42 − 2P. So giá và lượng trong từng trường hợp với điểm cân bằng ban đầu, không so hai trường hợp với nhau.",
    ),
    p(
      "With Qd = 46 − 2P, P = 62/6 and Q ≈ 25.33. With Qd = 42 − 2P, P = 58/6 and Q ≈ 22.67. Both prices exceed 8; the first quantity exceeds 24 and the second falls below it. The sign of the quantity change depends on the size of the demand shift.",
      "Với Qd = 46 − 2P, P = 62/6 và Q ≈ 25,33. Với Qd = 42 − 2P, P = 58/6 và Q ≈ 22,67. Cả hai mức giá đều cao hơn 8, nhưng lượng ở trường hợp đầu cao hơn 24 còn trường hợp sau thấp hơn 24. Lượng tăng hay giảm còn tùy đường cầu dịch bao xa.",
    ),
    book(
      "§3.3",
      "3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process",
      p(
        "Trace which curve moves before comparing the old and new equilibria.",
        "Theo dõi đường nào dịch chuyển trước khi so sánh cân bằng cũ và mới.",
      ),
    ),
  ),
  "markets-controls": lesson(
    p(
      "Distinguish binding from nonbinding price controls",
      "Phân biệt khi nào giá trần và giá sàn có tác động",
    ),
    [
      [
        p(
          "Compare the legal limit with equilibrium",
          "So mức giá được phép với giá cân bằng",
        ),
        p(
          "A price ceiling is a legal maximum, not a required price. If it is above equilibrium, trade can still take place at the equilibrium price. A binding ceiling is below equilibrium: at the permitted maximum, buyers want more than sellers offer. A price floor is a legal minimum. It is binding above equilibrium, where sellers want to sell more than buyers want to buy. In these statements demand and supply are held fixed.",
          "Giá trần là mức giá cao nhất được phép, không phải mức giá bắt buộc. Nếu trần cao hơn giá cân bằng, các bên vẫn có thể giao dịch ở giá cân bằng. Nếu đặt trần thấp hơn giá cân bằng, tại mức giá tối đa được phép, lượng cầu lớn hơn lượng cung. Giá sàn là mức giá thấp nhất được phép. Sàn cao hơn giá cân bằng tạo ra dư cung: lượng muốn bán lớn hơn lượng muốn mua. Các kết luận này giả định đường cung và đường cầu không đổi.",
        ),
      ],
      [
        p(
          "A gap is not an allocation",
          "Chênh lệch về lượng không cho biết ai mua được",
        ),
        p(
          "With weekly demand Qd = 40 − 2P and supply Qₛ = 4P − 8, equilibrium is P = 8 and Q = 24. A ceiling of 6 gives Qd = 28 and Qₛ = 16: the gap is 12 units per week. It does not tell us whether goods go to the first people in line or to customers with priority. At a floor of 11, Qₛ = 36 and Qd = 18, so the surplus is 18 units per week; a legal minimum does not guarantee sellers can sell all 36.\n\n![Demand and supply at a binding ceiling](/api/learn/microeconomics/figures/ceiling?lang=en)",
          "Với cầu và cung mỗi tuần lần lượt là Qd = 40 − 2P và Qₛ = 4P − 8, cân bằng tại P = 8 và Q = 24. Nếu giá trần là 6, Qd = 28 và Qₛ = 16: thiếu 12 đơn vị mỗi tuần. Chưa thể nói hàng sẽ đến tay người xếp hàng trước hay người được ưu tiên. Nếu giá sàn là 11, Qₛ = 36 và Qd = 18, nên dư 18 đơn vị mỗi tuần. Mức giá tối thiểu không bảo đảm người bán bán được cả 36 đơn vị.\n\n![Cung và cầu khi giá trần thấp hơn giá cân bằng](/api/learn/microeconomics/figures/ceiling?lang=vi)",
        ),
      ],
    ],
    p(
      "Would a ceiling of 10 change trade in this model? Then calculate the gap at a ceiling of 7. Does the result tell you how many households are unable to buy? What would you need to know?",
      "Giá trần 10 có làm thay đổi giao dịch trong mô hình không? Sau đó tính lượng thiếu hụt khi giá trần là 7. Kết quả có cho biết bao nhiêu hộ không mua được hàng không? Cần biết thêm gì?",
    ),
    p(
      "The ceiling of 10 is nonbinding. At 7, Qd = 26 and Qₛ = 20, so there is a shortage of 6 units per week, not necessarily 6 households. We would need the desired quantities per household and the rule or observed outcome for allocating the available units.",
      "Trần 10 cao hơn giá cân bằng nên không làm thay đổi giao dịch. Tại giá 7, Qd = 26 và Qₛ = 20, thiếu 6 đơn vị mỗi tuần chứ không nhất thiết có 6 hộ không mua được. Cần biết mỗi hộ muốn mua bao nhiêu và hàng được phân bổ theo quy tắc nào hoặc thực tế từng hộ mua được bao nhiêu.",
    ),
    book(
      "§3.4",
      "3-4-price-ceilings-and-price-floors",
      p(
        "Look at the quantities at the controlled price, then distinguish them from what actually trades.",
        "Xem lượng cung và lượng cầu tại mức giá bị kiểm soát rồi phân biệt với lượng thực tế giao dịch.",
      ),
    ),
  ),
  "markets-other-elasticities": lesson(
    p(
      "Identify supply, income, and cross-price elasticities",
      "Phân biệt độ co giãn của cung, theo thu nhập và theo giá chéo",
    ),
    [
      [
        p(
          "Identify the changed variable first",
          "Xác định trước yếu tố nào thay đổi",
        ),
        p(
          "An elasticity divides a percentage change in a quantity by a percentage change in another variable. For the price elasticity of supply, use quantity supplied and the good's own price. For the income elasticity of demand, use quantity demanded and income. A positive value identifies a normal good in the income range studied; a negative value identifies an inferior good, a term about buying behavior rather than quality. For the cross-price elasticity of demand, use the demand for one good and the price of another. A positive sign indicates substitutes; a negative sign indicates complements, other relevant conditions held fixed.",
          "Độ co giãn là tỷ số giữa phần trăm thay đổi của lượng và phần trăm thay đổi của một yếu tố khác. Với độ co giãn của cung theo giá, xét lượng cung và giá của chính hàng hóa đó. Với độ co giãn của cầu theo thu nhập, xét lượng cầu và thu nhập: hệ số dương chỉ hàng hóa thông thường, hệ số âm chỉ hàng hóa thứ cấp trong khoảng thu nhập đang xét. Tên gọi thứ cấp nói về hành vi mua, không hàm ý chất lượng kém. Với độ co giãn chéo, xét cầu của một hàng hóa và giá của hàng hóa khác. Nếu các yếu tố liên quan không đổi, hệ số dương chỉ hai hàng hóa thay thế, hệ số âm chỉ hai hàng hóa bổ sung.",
        ),
      ],
    ],
    p(
      "The price of tea rises 8% and demand for coffee rises 4% at the same coffee price and income. Compute the relevant elasticity and interpret it. If income rose at the same time, could you still attribute all 4% to the tea price?",
      "Giá trà tăng 8% và lượng cầu cà phê tăng 4%, trong khi giá cà phê và thu nhập không đổi. Tính độ co giãn thích hợp và giải thích kết quả. Nếu thu nhập cũng tăng cùng lúc, có còn quy toàn bộ mức tăng 4% cho giá trà được không?",
    ),
    p(
      "The cross-price elasticity of coffee demand with respect to the tea price is +0.5, consistent with substitutes. With simultaneous income growth, coffee demand might also move because of income. The ratio of the observed changes then does not isolate the response to the tea price.",
      "Độ co giãn chéo của cầu cà phê theo giá trà là +0,5, phù hợp với quan hệ thay thế. Nếu thu nhập tăng cùng lúc, lượng cầu cà phê có thể đổi một phần do thu nhập. Chia hai tỷ lệ quan sát khi đó không tách được tác động riêng của giá trà.",
    ),
    book(
      "§5.4",
      "5-4-elasticity-in-areas-other-than-price",
      p(
        "Compare the quantity and the changed variable in each elasticity, not just the sign.",
        "Đối chiếu đại lượng ở tử số và yếu tố thay đổi ở mẫu số của từng hệ số, không chỉ nhìn dấu.",
      ),
    ),
  ),
  "markets-tax-subsidy": lesson(
    p(
      "Compare tax, subsidy, and the change in total surplus",
      "So sánh thuế, trợ cấp và phần thay đổi tổng thặng dư",
    ),
    [
      [
        p(
          "The wedge is a difference between two prices",
          "Chênh lệch giữa giá người mua trả và giá người bán nhận",
        ),
        p(
          "A per-unit tax makes the buyer's price exceed the amount the seller keeps; a per-unit subsidy makes the seller receive more than the buyer pays. That gap is not the burden on either side by itself. Compare each side's price with the original price. To compare total surplus, count tax revenue as a transfer to the government and subsidy spending as a cost to the budget. Deadweight loss is a loss of total surplus, not the size of that transfer.",
          "Thuế tính theo đơn vị làm giá người mua trả cao hơn số tiền người bán giữ lại. Với trợ cấp theo đơn vị, người bán nhận nhiều hơn số tiền người mua trả. Để biết mỗi bên chịu bao nhiêu thuế hoặc hưởng bao nhiêu trợ cấp, phải so giá của bên đó với giá ban đầu. Khi tính tổng thặng dư, cộng thu thuế vào phần của ngân sách và trừ chi trợ cấp. Tổn thất vô ích là phần tổng thặng dư bị mất, không phải toàn bộ khoản thu hay chi của ngân sách.",
        ),
      ],
      [
        p("Start from the untaxed market", "Lấy cân bằng chưa có thuế làm mốc"),
        p(
          "Let the inverse curves be Pᵦ = 20 − 0.5Q and Pₛ = 2 + 0.25Q. With no tax, Q = 24 and both prices are 8. For a tax of 3, set Pᵦ − Pₛ = 3: solve 18 − 0.75Q = 3 to get Q = 20, Pᵦ = 10 and Pₛ = 7. Buyers bear 2 per unit and sellers bear 1. Tax revenue is 3 × 20 = 60; four trades are lost. With linear curves and no externalities, their lost gains are the triangle ½ × 4 × 3 = 6.\n\n![Buyer and seller prices after tax](/api/learn/microeconomics/figures/tax?lang=en)",
          "Cho đường cầu và cung ngược là Pᵦ = 20 − 0,5Q và Pₛ = 2 + 0,25Q. Khi chưa có thuế, Q = 24 và cả hai mức giá đều bằng 8. Thuế 3 mỗi đơn vị cho Pᵦ − Pₛ = 3. Giải 18 − 0,75Q = 3 được Q = 20, Pᵦ = 10 và Pₛ = 7. Người mua chịu 2, người bán chịu 1 trên mỗi đơn vị. Ngân sách thu 3 × 20 = 60 và lượng giao dịch giảm 4 đơn vị. Với hai đường thẳng và không có ngoại tác, lợi ích mất đi là diện tích tam giác ½ × 4 × 3 = 6.\n\n![Giá người mua trả và giá người bán nhận sau thuế](/api/learn/microeconomics/figures/tax?lang=vi)",
        ),
      ],
    ],
    p(
      "Replace the tax with a subsidy of 3 per unit. Find Q, the two prices and budget spending. Explain why spending is not the deadweight loss in this market.",
      "Thay thuế bằng trợ cấp 3 mỗi đơn vị. Tính Q, hai mức giá và khoản chi ngân sách. Giải thích vì sao khoản chi không bằng tổn thất vô ích trong thị trường này.",
    ),
    p(
      "Set Pₛ − Pᵦ = 3. Then Q = 28, Pᵦ = 6 and Pₛ = 9. The budget pays 3 × 28 = 84. That payment is a transfer; the welfare loss instead comes from the four extra units, which cost more to produce than buyers value them at the margin. With no externality or extra cost of raising funds, their net loss is ½ × 4 × 3 = 6. With a positive external benefit, the welfare benchmark could differ.",
      "Đặt Pₛ − Pᵦ = 3. Ta có Q = 28, Pᵦ = 6 và Pₛ = 9. Ngân sách chi 3 × 28 = 84. Đây là khoản chuyển giao; tổn thất phát sinh vì ở 4 đơn vị bán thêm, chi phí biên cao hơn mức người mua sẵn lòng trả. Nếu không có ngoại tác hoặc chi phí huy động ngân sách, tổn thất ròng là ½ × 4 × 3 = 6. Nếu hàng hóa tạo lợi ích cho bên thứ ba, mốc để đánh giá phúc lợi có thể khác.",
    ),
    book(
      "§5.3",
      "5-3-elasticity-and-pricing",
      p(
        "Read the tax-incidence discussion. The subsidy calculation above reverses the price gap to build on that discussion.",
        "Đọc phần phân chia gánh nặng thuế. Bài trợ cấp ở trên vận dụng lập luận đó bằng cách đảo chiều chênh lệch giá.",
      ),
    ),
  ),
} as const;
