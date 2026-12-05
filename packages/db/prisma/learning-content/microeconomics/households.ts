import { concept as c, mit, openstax, type ChapterContent } from "./types";

export const households: ChapterContent[] = [
  {
    key: "foundations",
    title: ["Economics and the economy", "Kinh tế học và nền kinh tế"],
    goals: [
      "Explain scarcity and opportunity cost, use a marginal decision rule, and read a production possibilities frontier.",
      "Giải thích sự khan hiếm và chi phí cơ hội, áp dụng quy tắc quyết định cận biên và đọc đường giới hạn khả năng sản xuất.",
    ],
    reference: [
      "OpenStax, Choice in a World of Scarcity",
      `${openstax}/2-key-concepts-and-summary`,
    ],
    concepts: [
      c(
        "scarcity",
        [
          "Scarcity, choice, and the next best alternative",
          "Khan hiếm, lựa chọn và phương án tốt nhất bị bỏ qua",
        ],
        [
          "Scarcity means the available time, money, and productive resources cannot satisfy every use we can imagine. It persists even if a product is free: someone still gives up time or another use of the resources. Opportunity cost is the value of the single best forgone alternative, not the sum of every option you rejected.",
          "Khan hiếm nghĩa là thời gian, tiền và nguồn lực sản xuất có hạn so với mọi mục đích sử dụng. Ngay cả khi không phải trả tiền, bạn vẫn có thể phải đánh đổi thời gian hoặc cách dùng nguồn lực khác. Chi phí cơ hội là giá trị của một phương án tốt nhất bị bỏ qua, không phải tổng mọi phương án không chọn.",
        ],
        [
          "A student can tutor for 100 thousand VND, translate for 75 thousand VND, or attend a free workshop at the same time. If these two paid jobs are the only alternatives, the forgone earnings from choosing the workshop are 100 thousand VND, not 175 thousand.",
          "Một sinh viên có thể dạy kèm được 100 nghìn đồng, dịch tài liệu được 75 nghìn đồng hoặc dự hội thảo miễn phí trong cùng khung giờ. Nếu chỉ có hai công việc thay thế đó, thu nhập bỏ qua khi dự hội thảo là 100 nghìn đồng, không phải 175 nghìn.",
        ],
        [
          "If tutoring is cancelled, the monetary opportunity cost falls to 75 thousand VND. What if the workshop saves the student two hours of preparation later? List the benefit separately from the forgone earnings.",
          "Nếu buổi dạy kèm bị hủy, chi phí cơ hội tính bằng tiền giảm còn 75 nghìn đồng. Nếu hội thảo giúp tiết kiệm hai giờ chuẩn bị sau này thì sao? Hãy ghi lợi ích đó riêng, không gộp vào thu nhập bỏ qua.",
        ],
        [
          "Which amount was forgone before tutoring was cancelled?",
          "Trước khi buổi dạy kèm bị hủy, khoản thu nhập bỏ qua là bao nhiêu?",
        ],
        [
          ["75 thousand", "75 nghìn"],
          ["100 thousand", "100 nghìn"],
          ["175 thousand", "175 nghìn"],
        ],
        1,
      ),
      c(
        "margin",
        ["Make decisions at the margin", "Ra quyết định ở cận biên"],
        [
          "A marginal benefit or cost is the change caused by one additional unit. Compare the next unit's benefit with its extra cost, not with average benefit or total spending. If the choices are discrete and marginal net benefits fall, stop before the first unit whose marginal cost exceeds its marginal benefit. An unrecoverable past payment is sunk and does not change either value.",
          "Lợi ích hay chi phí cận biên là phần thay đổi do thêm một đơn vị. Hãy so sánh lợi ích và chi phí của đơn vị tiếp theo, không dùng lợi ích bình quân hay tổng chi tiêu. Nếu các lựa chọn rời rạc và lợi ích ròng cận biên giảm dần, dừng trước đơn vị đầu tiên có chi phí cận biên lớn hơn lợi ích. Khoản đã trả không thu hồi được là chi phí chìm và không làm đổi phép so sánh.",
        ],
        [
          "An extra study hour yields benefits valued at 90, 65, then 35 units. Each hour costs 50. The first two add 40 and 15 to net benefit; the third subtracts 15. Two hours give 55 net rather than the 40 from three.",
          "Ba giờ học thêm lần lượt mang lại lợi ích quy đổi là 90, 65 và 35 đơn vị. Mỗi giờ tốn 50. Hai giờ đầu làm lợi ích ròng tăng 40 và 15; giờ thứ ba làm giảm 15. Hai giờ được 55 lợi ích ròng, cao hơn mức 40 của ba giờ.",
        ],
        [
          "At a cost of 70 per hour, take only one hour. Explain why a subscription already paid for should not change the choice if it cannot be refunded.",
          "Khi mỗi giờ tốn 70, chỉ chọn một giờ. Giải thích vì sao khoản đăng ký đã trả và không hoàn lại không làm đổi quyết định.",
        ],
        [
          "At a cost of 50, which hour first reduces net benefit?",
          "Khi chi phí là 50, giờ nào đầu tiên làm giảm lợi ích ròng?",
        ],
        [
          ["First", "Giờ thứ nhất"],
          ["Second", "Giờ thứ hai"],
          ["Third", "Giờ thứ ba"],
        ],
        2,
      ),
      c(
        "ppf",
        [
          "Draw and interpret a production possibilities frontier",
          "Vẽ và đọc đường giới hạn khả năng sản xuất",
        ],
        [
          "A PPF shows the largest feasible combinations of two outputs for fixed resources and technology. Points on it are productively efficient, points inside it are feasible but can leave resources idle, and points outside it are infeasible for now. The absolute slope, measured as units of vertical output sacrificed per extra horizontal unit, is marginal opportunity cost. A bowed-out frontier reflects resources better suited to one activity than another.",
          "PPF biểu diễn các phối hợp sản lượng tối đa của hai sản phẩm khi giữ nguyên nguồn lực và công nghệ. Điểm trên đường có hiệu quả sản xuất, điểm bên trong khả thi nhưng có thể để nguồn lực nhàn rỗi, còn điểm bên ngoài chưa khả thi. Độ dốc tuyệt đối là số đơn vị trên trục đứng phải hy sinh để tăng một đơn vị trên trục ngang. PPF cong ra ngoài phản ánh nguồn lực phù hợp với các hoạt động ở mức độ khác nhau.",
        ],
        [
          "The chart connects (0,30), (10,25), (20,15), and (30,0). From 10 to 20 bags of rice the economy sacrifices 10 baskets of vegetables, or 1 basket per bag. From 20 to 30 it sacrifices 15, or 1.5 per bag. These are average slopes over the stated segments.",
          "Đồ thị nối (0,30), (10,25), (20,15) và (30,0). Từ 10 lên 20 bao gạo phải bỏ 10 giỏ rau, tức 1 giỏ mỗi bao. Từ 20 lên 30 bao phải bỏ 15 giỏ, tức 1,5 giỏ mỗi bao. Đây là độ dốc bình quân trên từng đoạn.",
        ],
        [
          "Plot (10,10) and (20,25). At 10 bags the maximum vegetables are 25, so (10,10) is feasible and inefficient. At 20 bags the maximum is 15, so (20,25) is outside. A better rice technology can rotate the frontier outward rather than move the economy along the old frontier.",
          "Đặt (10,10) và (20,25) lên đồ thị. Với 10 bao gạo, tối đa 25 giỏ rau nên (10,10) khả thi nhưng chưa hiệu quả. Với 20 bao, tối đa 15 giỏ nên (20,25) nằm ngoài. Công nghệ làm gạo tốt hơn có thể xoay đường ra ngoài thay vì di chuyển dọc đường cũ.",
        ],
        [
          "What is the cost per bag from 20 to 30 bags?",
          "Từ 20 lên 30 bao, chi phí cơ hội trên mỗi bao là bao nhiêu?",
        ],
        [
          ["0.5 basket", "0,5 giỏ"],
          ["1 basket", "1 giỏ"],
          ["1.5 baskets", "1,5 giỏ"],
        ],
        2,
        "ppf",
      ),
      c(
        "claims",
        [
          "Separate positive and normative claims",
          "Phân biệt nhận định thực chứng và chuẩn tắc",
        ],
        [
          "A positive claim describes or predicts what happens and is open to evidence, even if it turns out to be false. A normative claim uses a value judgment about what ought to happen. A policy argument often contains both: a causal prediction and a reason some outcomes matter more than others.",
          "Nhận định thực chứng mô tả hoặc dự đoán điều xảy ra và có thể đối chiếu với bằng chứng, kể cả khi nhận định sai. Nhận định chuẩn tắc dựa trên đánh giá điều gì nên xảy ra. Lập luận về chính sách thường có cả hai: dự đoán nhân quả và lý do coi trọng kết quả này hơn kết quả khác.",
        ],
        [
          "“A fare cut will raise bus trips next month” is positive; compare comparable routes and time periods, controlling for other changes. “The city should cut the fare to improve access” is normative; it values access and may accept a budget cost.",
          "“Giảm giá vé sẽ làm tăng lượt đi xe buýt tháng sau” là thực chứng; có thể so sánh các tuyến và thời kỳ tương đồng, xét các thay đổi khác. “Thành phố nên giảm giá vé để cải thiện khả năng tiếp cận” là chuẩn tắc; lập luận coi trọng tiếp cận và có thể chấp nhận chi phí ngân sách.",
        ],
        [
          "Turn a claim about rent into two sentences: one predicting the quantity landlords offer at a binding cap, and another stating how you value affordability versus availability.",
          "Tách một lập luận về tiền thuê thành hai câu: một dự đoán lượng nhà cho thuê khi giá trần có hiệu lực, một nêu cách bạn đánh giá giá thuê thấp so với khả năng tìm được nhà.",
        ],
        [
          "Which statement can be tested directly with evidence?",
          "Câu nào có thể kiểm tra trực tiếp bằng bằng chứng?",
        ],
        [
          ["The policy is fair.", "Chính sách này công bằng."],
          [
            "The policy reduced listed rents.",
            "Chính sách đã làm giảm giá thuê niêm yết.",
          ],
          ["The mayor should adopt it.", "Thị trưởng nên áp dụng nó."],
        ],
        1,
      ),
      c(
        "systems",
        [
          "Economic systems and the scale of the question",
          "Hệ thống kinh tế và phạm vi phân tích",
        ],
        [
          "A market system coordinates decentralized decisions through prices and institutions. A command system relies more on administrative decisions about production and allocation. Actual economies are mixed: markets coexist with rules, taxes, public provision, and social objectives. The micro–macro distinction concerns the unit studied, not the physical size of a country or firm.",
          "Hệ thống thị trường điều phối quyết định phân tán thông qua giá và thể chế. Hệ thống mệnh lệnh dựa nhiều hơn vào quyết định hành chính về sản xuất và phân bổ. Nền kinh tế thực tế thường hỗn hợp: thị trường cùng tồn tại với quy định, thuế, dịch vụ công và mục tiêu xã hội. Phân biệt vi mô và vĩ mô dựa vào đối tượng phân tích, không phải kích thước địa lý hay quy mô doanh nghiệp.",
        ],
        [
          "A stall deciding its lunch price is a micro decision. Asking why the national price index increased is macro. A city deciding how to allocate limited road space combines regulated public infrastructure with private choices; congestion pricing changes the cost of an extra trip.",
          "Một quán quyết định giá cơm trưa là vấn đề vi mô. Hỏi vì sao chỉ số giá quốc gia tăng là vĩ mô. Thành phố phân bổ không gian đường có hạn bằng quản lý hạ tầng công và quyết định cá nhân; phí ùn tắc làm đổi chi phí của chuyến đi tăng thêm.",
        ],
        [
          "Compare allocating 100 market stalls by auction, lottery, or priority to local traders. Each can allocate the same number of stalls but changes incentives and which applicants benefit.",
          "So sánh phân bổ 100 quầy chợ bằng đấu giá, bốc thăm hay ưu tiên hộ địa phương. Số quầy có thể vẫn là 100, nhưng động cơ và nhóm hưởng lợi sẽ khác nhau.",
        ],
        [
          "Which is a microeconomic question?",
          "Câu hỏi nào thuộc kinh tế vi mô?",
        ],
        [
          [
            "How will one café respond to a higher wage?",
            "Một quán cà phê phản ứng thế nào khi lương tăng?",
          ],
          [
            "Why did national inflation rise?",
            "Vì sao lạm phát quốc gia tăng?",
          ],
          [
            "What drives total national output?",
            "Điều gì chi phối tổng sản lượng quốc gia?",
          ],
        ],
        0,
      ),
    ],
  },
  {
    key: "markets",
    title: [
      "Demand, supply, and market equilibrium",
      "Cầu, cung hàng hóa và cân bằng thị trường",
    ],
    goals: [
      "Translate schedules into curves, solve equilibrium before and after shocks, calculate elasticities and surplus, and compare policy effects.",
      "Chuyển biểu cung cầu thành đồ thị, tìm cân bằng trước và sau cú sốc, tính độ co giãn và thặng dư, so sánh tác động chính sách.",
    ],
    reference: [
      "MIT OpenCourseWare, Supply and Demand",
      `${mit}/unit-1-supply-and-demand/`,
    ],
    concepts: [
      c(
        "market-boundary",
        [
          "Define the market and build a demand schedule",
          "Xác định thị trường và lập biểu cầu",
        ],
        [
          "State the product, geography, period, and units before drawing a curve. Demand is a schedule of quantities buyers are willing and able to purchase at alternative prices, holding other determinants fixed. A demand curve links those pairs. It usually slopes down: at a higher own price, buyers substitute away and lose some purchasing power.",
          "Hãy xác định mặt hàng, địa bàn, thời kỳ và đơn vị trước khi vẽ. Cầu là biểu các lượng người mua muốn và có khả năng mua ứng với nhiều mức giá, khi yếu tố khác không đổi. Đường cầu nối các cặp đó. Đường thường dốc xuống: giá của chính mặt hàng cao hơn khiến người mua chuyển sang hàng khác và giảm sức mua.",
        ],
        [
          "For weekly meals, Qd = 40 − 2P, where P is in thousand VND and Q is hundreds of meals. At P = 6, 8, and 10, Qd is 28, 24, and 20. Plot Q horizontally and P vertically. Inverse demand is P = 20 − 0.5Q.",
          "Với suất ăn mỗi tuần, Qd = 40 − 2P, P tính bằng nghìn đồng, Q tính bằng trăm suất. Tại P = 6, 8 và 10, Qd lần lượt là 28, 24 và 20. Đặt Q ngang và P đứng. Hàm cầu ngược là P = 20 − 0,5Q.",
        ],
        [
          "At P = 12, buyers demand 16. Explain why the change from 24 to 16 reflects a movement along the same demand curve, not a new curve.",
          "Tại P = 12, lượng cầu là 16. Giải thích vì sao thay đổi từ 24 xuống 16 là di chuyển dọc cùng một đường cầu, không phải tạo đường cầu mới.",
        ],
        ["Which axis usually shows price?", "Giá thường nằm trên trục nào?"],
        [
          ["Horizontal", "Trục ngang"],
          ["Vertical", "Trục đứng"],
        ],
        1,
        "equilibrium",
      ),
      c(
        "supply-shifts",
        [
          "Build supply and distinguish movements from shifts",
          "Lập biểu cung và phân biệt di chuyển với dịch chuyển",
        ],
        [
          "Supply is a schedule of quantities sellers would offer at each own price. A higher own price can make higher-cost units worthwhile, moving along the curve. An input price increase generally reduces supply at each output price; better technology can increase it. On the demand side, a higher income shifts demand right for a normal good; it need not do so for an inferior good. Define both axes before saying a curve shifts left or right.",
          "Cung là biểu lượng người bán sẵn sàng chào ở mỗi mức giá của chính hàng hóa. Giá cao hơn có thể khiến các đơn vị chi phí cao vẫn đáng sản xuất, tạo di chuyển dọc đường cung. Giá đầu vào tăng thường giảm cung ở mọi mức giá đầu ra; công nghệ tốt hơn có thể tăng cung. Thu nhập tăng làm cầu hàng thông thường dịch phải, nhưng không nhất thiết với hàng thứ cấp. Hãy xác định hai trục trước khi nói đường dịch trái hay phải.",
        ],
        [
          "With Qs = 4P − 8, sellers offer 16 at P = 6 and 24 at P = 8. After an input cost increase, suppose Qs′ = 4P − 16. At those same prices they offer 8 and 16. Quantities below zero are treated as zero in this introductory linear model.",
          "Với Qs = 4P − 8, người bán chào 16 tại P = 6 và 24 tại P = 8. Sau khi chi phí đầu vào tăng, giả sử Qs′ = 4P − 16. Ở cùng hai mức giá, họ chỉ chào 8 và 16. Trong mô hình tuyến tính này, lượng âm được coi là 0.",
        ],
        [
          "If the price of a substitute for meals falls, expect meal demand to fall, holding other things fixed. If delivery becomes cheaper instead, the change acts on the supply side.",
          "Nếu giá hàng thay thế cho suất ăn giảm, cầu suất ăn giảm khi các yếu tố khác không đổi. Nếu chi phí giao hàng giảm thì thay đổi tác động lên phía cung.",
        ],
        [
          "An input price rise changes supply at every output price. What is this?",
          "Giá đầu vào tăng làm cung đổi tại mọi mức giá đầu ra. Đây là gì?",
        ],
        [
          ["Movement along supply", "Di chuyển dọc đường cung"],
          ["Leftward supply shift", "Đường cung dịch trái"],
          ["Rightward demand shift", "Đường cầu dịch phải"],
        ],
        1,
      ),
      c(
        "equilibrium",
        [
          "Find equilibrium and trace simultaneous shocks",
          "Tìm cân bằng và phân tích các cú sốc đồng thời",
        ],
        [
          "At equilibrium Qd = Qs. Below equilibrium, excess demand can create upward price pressure; above it, excess supply can push price down. With fixed curves, quantities in the two schedules need not equal actual sales away from equilibrium. When both curves shift, one direction can be clear while the other depends on relative shifts and slopes.",
          "Ở cân bằng Qd = Qs. Dưới giá cân bằng, dư cầu có thể tạo áp lực tăng giá; trên giá cân bằng, dư cung có thể kéo giá xuống. Khi chưa cân bằng, lượng trên biểu cung cầu không nhất thiết là lượng bán thực tế. Nếu cả hai đường dịch chuyển, một biến có thể đổi theo hướng rõ ràng còn biến kia phụ thuộc độ dịch chuyển và độ dốc.",
        ],
        [
          "Solve 40 − 2P = 4P − 8, so 48 = 6P, P* = 8, and Q* = 24. At P = 6, Qd = 28 and Qs = 16, a shortage of 12. With Qs′ = 4P − 16, the new price is 56/6 ≈ 9.33 and quantity is about 21.33.",
          "Giải 40 − 2P = 4P − 8, ta được 48 = 6P, P* = 8 và Q* = 24. Tại P = 6, Qd = 28 và Qs = 16, thiếu hụt 12. Với Qs′ = 4P − 16, giá mới là 56/6 ≈ 9,33 và lượng xấp xỉ 21,33.",
        ],
        [
          "Let demand also increase to 46 − 2P. Price rises to 62/6 ≈ 10.33 and quantity to about 25.33. Compare with 24: the price direction was clear with both shocks, but the quantity required calculation.",
          "Cho cầu đồng thời tăng thành 46 − 2P. Giá lên 62/6 ≈ 10,33 và lượng khoảng 25,33. So với 24: hướng thay đổi của giá rõ ngay khi biết hai cú sốc, còn hướng của lượng phải tính.",
        ],
        [
          "With original curves at P = 6, what is the shortage?",
          "Với hai đường ban đầu và P = 6, thị trường thiếu bao nhiêu?",
        ],
        [
          ["8", "8"],
          ["12", "12"],
          ["24", "24"],
        ],
        1,
        "equilibrium",
      ),
      c(
        "price-elasticity",
        [
          "Calculate own-price elasticity and interpret revenue",
          "Tính độ co giãn theo giá và giải thích doanh thu",
        ],
        [
          "Elasticity divides a percent quantity change by a percent price change. The midpoint method uses averages in both denominators so reversing the trip does not change its magnitude. Unlike slope, elasticity has no units. Demand elasticity is normally negative; use its absolute value when classifying elastic, unit elastic, or inelastic.",
          "Độ co giãn lấy phần trăm thay đổi lượng chia phần trăm thay đổi giá. Phương pháp trung điểm dùng giá trị trung bình ở cả hai mẫu số để đảo chiều thay đổi không làm đổi độ lớn. Khác độ dốc, độ co giãn không có đơn vị. Co giãn cầu theo giá thường âm; dùng trị tuyệt đối để phân loại co giãn, đơn vị hay kém co giãn.",
        ],
        [
          "When P rises from 6 to 8 and Q falls from 60 to 40, percent changes are −20/50 = −40% and 2/7 ≈ 28.57%. Elasticity is −1.4. Revenue falls from 360 to 320 because the quantity effect outweighs the price effect over this interval.",
          "Khi P tăng từ 6 lên 8 và Q giảm từ 60 xuống 40, các thay đổi là −20/50 = −40% và 2/7 ≈ 28,57%. Độ co giãn là −1,4. Doanh thu giảm từ 360 xuống 320 vì tác động lượng lớn hơn tác động giá trong khoảng này.",
        ],
        [
          "Reverse the two observations: both percentage changes reverse signs, so elasticity still equals −1.4. For a linear demand curve the slope is fixed, but the point elasticity varies with P/Q.",
          "Đảo hai quan sát: cả hai thay đổi phần trăm đổi dấu nên độ co giãn vẫn là −1,4. Với cầu tuyến tính, độ dốc không đổi nhưng độ co giãn điểm thay đổi theo P/Q.",
        ],
        [
          "Is demand elastic over the given interval?",
          "Trong khoảng đã cho, cầu thuộc loại nào?",
        ],
        [
          ["Inelastic", "Kém co giãn"],
          ["Unit elastic", "Co giãn đơn vị"],
          ["Elastic", "Co giãn"],
        ],
        2,
      ),
      c(
        "other-elasticities",
        [
          "Measure supply, income, and cross-price responses",
          "Đo phản ứng của cung, thu nhập và giá chéo",
        ],
        [
          "Supply elasticity uses percent quantity supplied over percent own-price change, generally positive in a competitive market. Income elasticity uses income instead of own price; a negative value defines an inferior good in the measured range. Cross-price elasticity uses the price of another good; positive suggests substitutes, negative suggests complements. Each calculation holds competing explanations fixed.",
          "Co giãn cung lấy phần trăm thay đổi lượng cung chia thay đổi giá của chính hàng hóa, thường dương trong thị trường cạnh tranh. Co giãn theo thu nhập dùng thu nhập thay cho giá; giá trị âm xác định hàng thứ cấp trong khoảng xét. Co giãn chéo dùng giá một hàng khác; dương gợi ý hàng thay thế, âm gợi ý hàng bổ sung. Mỗi phép tính giữ các yếu tố gây nhiễu không đổi.",
        ],
        [
          "A 10% income increase raises meal demand by 5%, giving income elasticity 0.5. A 4% rise in the price of a substitute raises meal demand by 2%, giving cross elasticity 0.5. A 5% price increase raises quantity supplied 10%, giving supply elasticity 2.",
          "Thu nhập tăng 10% khiến cầu suất ăn tăng 5%, co giãn theo thu nhập là 0,5. Giá hàng thay thế tăng 4% làm cầu suất ăn tăng 2%, co giãn chéo là 0,5. Giá suất ăn tăng 5% làm lượng cung tăng 10%, co giãn cung là 2.",
        ],
        [
          "If a 6% rise in the price of coffee reduces demand for pastries by 3%, cross elasticity is −0.5. Explain why this is not pastries' own-price elasticity.",
          "Nếu giá cà phê tăng 6% làm cầu bánh giảm 3%, co giãn chéo là −0,5. Giải thích vì sao đây không phải co giãn cầu bánh theo giá của chính nó.",
        ],
        [
          "A negative cross-price elasticity suggests what?",
          "Độ co giãn chéo âm gợi ý quan hệ nào?",
        ],
        [
          ["Substitutes", "Hàng thay thế"],
          ["Complements", "Hàng bổ sung"],
          ["Perfectly elastic supply", "Cung co giãn hoàn toàn"],
        ],
        1,
      ),
      c(
        "surplus",
        [
          "Calculate consumer surplus and producer surplus",
          "Tính thặng dư tiêu dùng và thặng dư sản xuất",
        ],
        [
          "For each unit sold, consumer surplus is willingness to pay minus what the buyer pays. Producer surplus is the seller's receipt minus marginal willingness to sell. On straight curves the totals are triangle areas measured in price units times quantity units. Producer surplus is not necessarily profit: fixed costs still need to be subtracted.",
          "Với mỗi đơn vị bán, thặng dư tiêu dùng là mức sẵn lòng trả trừ số tiền thực trả. Thặng dư sản xuất là số tiền người bán nhận trừ mức chấp nhận bán cận biên. Với đường thẳng, tổng thặng dư là diện tích tam giác, đơn vị là giá nhân lượng. Thặng dư sản xuất không nhất thiết là lợi nhuận vì chưa trừ chi phí cố định.",
        ],
        [
          "At (Q,P) = (24,8), demand intercepts at 20 and supply at 2. CS = ½ × 24 × (20 − 8) = 144 and PS = ½ × 24 × (8 − 2) = 72, for total 216. If Q is hundreds of meals and P thousand VND, each area unit represents 100 thousand VND.",
          "Tại (Q,P) = (24,8), đường cầu cắt trục giá tại 20, cung tại 2. CS = ½ × 24 × (20 − 8) = 144 và PS = ½ × 24 × (8 − 2) = 72, tổng bằng 216. Nếu Q tính bằng trăm suất và P bằng nghìn đồng, mỗi đơn vị diện tích là 100 nghìn đồng.",
        ],
        [
          "If a binding restriction leaves some willing buyers unserved, identify which trades are missing before calling the whole reduction in CS a social loss. Transfers to sellers and net lost gains from trade are different.",
          "Nếu ràng buộc làm một số người sẵn lòng mua không tiếp cận được hàng, xác định giao dịch nào mất đi trước khi gọi toàn bộ CS giảm là tổn thất xã hội. Chuyển giao sang người bán khác với phần lợi ích giao dịch mất ròng.",
        ],
        [
          "What is producer surplus before any policy?",
          "Thặng dư sản xuất trước can thiệp là bao nhiêu?",
        ],
        [
          ["72", "72"],
          ["144", "144"],
          ["216", "216"],
        ],
        0,
        "surplus",
      ),
      c(
        "controls",
        [
          "Diagnose price ceilings, price floors, and rationing",
          "Phân tích giá trần, giá sàn và phân phối hàng thiếu",
        ],
        [
          "A ceiling is a maximum legal price and binds below the free-market price; a floor sets a minimum and binds above it. Compare quantities at that regulated price. Under a ceiling, the smaller supply usually limits formal sales. A floor can produce stocks the government buys or stock firms cannot sell. Allocation by queue or connections can change welfare even when the posted price is low.",
          "Giá trần là giá tối đa và có hiệu lực khi thấp hơn giá thị trường tự do; giá sàn là mức tối thiểu và có hiệu lực khi cao hơn. So sánh hai lượng tại giá quy định. Với giá trần, cung nhỏ hơn thường giới hạn lượng bán chính thức. Giá sàn có thể tạo tồn kho do nhà nước mua hoặc doanh nghiệp không bán được. Xếp hàng hoặc quan hệ có thể làm thay đổi phúc lợi dù giá niêm yết thấp.",
        ],
        [
          "At a ceiling of 6, Qd = 28 and Qs = 16: shortage 12. At a floor of 11, Qd = 18 and Qs = 36: surplus 18. Without government buying under the floor, trades are limited to 18 in this example.",
          "Với giá trần 6, Qd = 28 và Qs = 16: thiếu 12. Với giá sàn 11, Qd = 18 và Qs = 36: dư 18. Nếu nhà nước không mua phần dư, lượng giao dịch ở giá sàn trong ví dụ chỉ là 18.",
        ],
        [
          "A ceiling of 10 is nonbinding because the market clears at 8. Sketch both ceilings and explain why only the line at 6 changes the predicted market outcome.",
          "Giá trần 10 không ràng buộc vì thị trường đã cân bằng ở 8. Vẽ cả hai giá trần và giải thích tại sao chỉ đường ở 6 làm đổi kết quả thị trường dự đoán.",
        ],
        [
          "With a ceiling of 6 and no extra supply, how many units can trade?",
          "Với giá trần 6 và không bổ sung cung, tối đa giao dịch bao nhiêu?",
        ],
        [
          ["16", "16"],
          ["24", "24"],
          ["28", "28"],
        ],
        0,
        "ceiling",
      ),
      c(
        "tax-subsidy",
        [
          "Solve a tax wedge and compare a subsidy",
          "Giải chênh lệch thuế và so sánh trợ cấp",
        ],
        [
          "A tax of t per unit creates Pb − Ps = t, where Pb is paid by the buyer and Ps received by the seller after tax. In a competitive model, who remits the tax does not alone determine who bears the burden. The relatively less elastic side bears more. A subsidy reverses the wedge: Ps − Pb = s. Include tax revenue or subsidy outlays when comparing welfare.",
          "Thuế t trên mỗi đơn vị tạo Pb − Ps = t, với Pb là giá người mua trả, Ps là giá người bán nhận sau thuế. Trong mô hình cạnh tranh, bên nộp thuế theo luật không nhất thiết là bên gánh thuế. Phía tương đối kém co giãn hơn gánh nhiều hơn. Trợ cấp đảo chênh lệch: Ps − Pb = s. Khi so sánh phúc lợi phải tính thu thuế hoặc chi trợ cấp.",
        ],
        [
          "Use inverse curves Pb = 20 − 0.5Q and Ps = 2 + 0.25Q. For t = 3, solve 18 − 0.75Q = 3 to get Q = 20, Pb = 10 and Ps = 7. Revenue is 3 × 20 = 60. Without external effects, the lost trades imply DWL = ½ × 3 × (24 − 20) = 6.",
          "Dùng hàm ngược Pb = 20 − 0,5Q và Ps = 2 + 0,25Q. Với t = 3, giải 18 − 0,75Q = 3 được Q = 20, Pb = 10, Ps = 7. Thu thuế là 3 × 20 = 60. Nếu không có ngoại tác, tổn thất vô ích do giao dịch mất đi là ½ × 3 × (24 − 20) = 6.",
        ],
        [
          "For a subsidy of 3, equation 18 − 0.75Q = −3 gives Q = 28, Pb = 6, Ps = 9, and public outlay 84. Calculate the excess output relative to Q = 24 and distinguish the government outlay from the efficiency loss.",
          "Với trợ cấp 3, phương trình 18 − 0,75Q = −3 cho Q = 28, Pb = 6, Ps = 9 và chi ngân sách 84. Tính lượng tăng quá mức Q = 24 và phân biệt khoản chi ngân sách với tổn thất hiệu quả.",
        ],
        [
          "Under the tax, how much less does a seller receive per unit than before?",
          "Sau thuế, mỗi đơn vị người bán nhận ít hơn bao nhiêu so với trước?",
        ],
        [
          ["1", "1"],
          ["2", "2"],
          ["3", "3"],
        ],
        0,
        "tax",
      ),
    ],
  },
  {
    key: "consumer",
    title: ["Consumer choice", "Lý thuyết lựa chọn của người tiêu dùng"],
    goals: [
      "Describe preferences, draw a budget line, solve interior and corner choices, and derive individual and market demand.",
      "Mô tả sở thích, vẽ đường ngân sách, giải lựa chọn nội biên và góc, suy ra cầu cá nhân và cầu thị trường.",
    ],
    reference: [
      "MIT OpenCourseWare, Consumer Theory",
      `${mit}/unit-2-consumer-theory/`,
    ],
    concepts: [
      c(
        "preferences",
        [
          "Preferences, utility, and diminishing marginal utility",
          "Sở thích, độ thỏa dụng và thỏa dụng biên giảm dần",
        ],
        [
          "A utility function ranks bundles; its numerical scale does not let us compare satisfaction across people. Completeness lets a consumer rank any two bundles, and transitivity gives consistent rankings. With total utility for one good, marginal utility is the extra utility from the next unit while other goods are fixed.",
          "Hàm thỏa dụng xếp hạng các giỏ hàng; thang đo số không cho phép so sánh mức hài lòng giữa người với người. Tính đầy đủ cho phép xếp hạng mọi cặp giỏ, tính bắc cầu bảo đảm thứ tự nhất quán. Với tổng thỏa dụng của một hàng, thỏa dụng biên là phần tăng thêm từ đơn vị tiếp theo khi giữ các hàng khác không đổi.",
        ],
        [
          "If the first three cups give total utility 12, 21, and 26, their marginal utilities are 12, 9, and 5 given zero utility from no cups. The total is still rising while the increments fall.",
          "Nếu ba cốc đầu cho tổng thỏa dụng 12, 21 và 26, thỏa dụng biên tương ứng là 12, 9 và 5 khi không uống cốc nào có mức 0. Tổng vẫn tăng dù phần tăng thêm giảm.",
        ],
        [
          "A fourth cup raises the total to 28; its marginal utility is 2. Explain why comparing a cup's total benefit to the price is not a marginal decision.",
          "Cốc thứ tư làm tổng lên 28; thỏa dụng biên là 2. Giải thích vì sao so tổng thỏa dụng với giá không phải quyết định cận biên.",
        ],
        [
          "What is the marginal utility of the third cup?",
          "Thỏa dụng biên của cốc thứ ba là bao nhiêu?",
        ],
        [
          ["5", "5"],
          ["9", "9"],
          ["26", "26"],
        ],
        0,
      ),
      c(
        "indifference",
        [
          "Read indifference curves and the marginal rate of substitution",
          "Đọc đường bàng quan và tỷ lệ thay thế cận biên",
        ],
        [
          "An indifference curve holds the preference rank constant. With more of both goods preferred, higher curves are preferred and curves cannot cross. The slope is −MUx/MUy for differentiable utility with positive marginal utilities. The absolute value, MRS, measures units of Y a person would give up for a small extra amount of X.",
          "Đường bàng quan giữ nguyên thứ hạng sở thích. Khi nhiều hơn cả hai hàng là tốt hơn, đường cao hơn được ưa thích và các đường không thể cắt nhau. Độ dốc bằng −MUx/MUy với hàm khả vi có thỏa dụng biên dương. Trị tuyệt đối MRS đo số đơn vị Y người tiêu dùng sẵn sàng bỏ để có thêm một lượng nhỏ X.",
        ],
        [
          "For U = XY, (2,9), (3,6), and (6,3) all give U = 18. At (3,6), MRS = Y/X = 2. Compare a small trade near that point with a big jump to another bundle: the slope need not remain 2.",
          "Với U = XY, các giỏ (2,9), (3,6) và (6,3) đều cho U = 18. Tại (3,6), MRS = Y/X = 2. So sánh thay đổi nhỏ quanh điểm đó với bước nhảy lớn sang giỏ khác: độ dốc không nhất thiết luôn bằng 2.",
        ],
        [
          "Compute MRS at (6,3): it is 0.5. As X becomes more abundant along the curve, the consumer gives up less Y for one extra small unit of X.",
          "Tính MRS tại (6,3): bằng 0,5. Dọc đường bàng quan, X càng dồi dào thì người tiêu dùng càng bỏ ít Y để có thêm một đơn vị X nhỏ.",
        ],
        [
          "What is MRS at (3,6) for U = XY?",
          "MRS tại (3,6) với U = XY bằng bao nhiêu?",
        ],
        [
          ["0.5", "0,5"],
          ["2", "2"],
          ["18", "18"],
        ],
        1,
        "consumer",
      ),
      c(
        "budget",
        [
          "Draw the budget line and its pivots",
          "Vẽ đường ngân sách và sự xoay chuyển",
        ],
        [
          "The feasible set satisfies PxX + PyY ≤ M. Its upper boundary has intercepts M/Px and M/Py, and slope −Px/Py. Holding prices fixed, more income shifts the line outward in parallel. An own-price change rotates the line around the intercept of the good whose price did not change.",
          "Tập khả thi thỏa PxX + PyY ≤ M. Biên trên cắt trục tại M/Px và M/Py, độ dốc −Px/Py. Giữ giá cố định, thu nhập tăng làm đường tịnh tiến song song ra ngoài. Giá một hàng thay đổi làm đường xoay quanh giao điểm trên trục hàng có giá không đổi.",
        ],
        [
          "At M = 60, Px = 10 and Py = 5, the intercepts are (6,0) and (0,12). Bundle (2,5) costs 45 and is inside; (5,4) costs 70 and is infeasible. If Px falls to 5, the X-intercept becomes 12 while the Y-intercept stays 12.",
          "Với M = 60, Px = 10, Py = 5, hai giao điểm là (6,0) và (0,12). Giỏ (2,5) tốn 45, nằm trong; (5,4) tốn 70, không khả thi. Nếu Px giảm còn 5, giao điểm trục X thành 12 còn trục Y vẫn 12.",
        ],
        [
          "Instead raise M to 90 at the old prices. Intercepts become 9 and 18. Verify the slope remains −2 and explain why this is a parallel shift.",
          "Thay vào đó tăng M lên 90 ở mức giá ban đầu. Hai giao điểm thành 9 và 18. Kiểm tra độ dốc vẫn là −2 và giải thích vì sao đường dịch song song.",
        ],
        [
          "What happens to the Y-intercept when only Px falls?",
          "Giao điểm trục Y ra sao khi chỉ Px giảm?",
        ],
        [
          ["Rises", "Tăng"],
          ["Falls", "Giảm"],
          ["Stays the same", "Không đổi"],
        ],
        2,
        "budget",
      ),
      c(
        "optimal-bundle",
        [
          "Find an interior optimum and test corners",
          "Tìm tối ưu nội biên và kiểm tra nghiệm góc",
        ],
        [
          "With smooth convex preferences and an interior optimum, MRS = Px/Py, and the budget is exhausted if more is better. Rearranged, marginal utility per dollar is equal across goods. This tangency is not a universal rule: perfect substitutes can produce a corner, and perfect complements produce a kink. Verify feasibility and compare applicable candidates.",
          "Với sở thích lồi, trơn và nghiệm nội biên, MRS = Px/Py, đồng thời dùng hết ngân sách nếu nhiều hơn là tốt hơn. Viết lại, thỏa dụng biên trên mỗi đồng bằng nhau giữa các hàng. Không phải bài nào cũng có tiếp xúc: hàng thay thế hoàn hảo có thể cho nghiệm góc, hàng bổ sung hoàn hảo cho điểm gấp. Hãy kiểm tra tính khả thi và so sánh các phương án ứng viên.",
        ],
        [
          "For U = XY and P = (10,5), MRS = Y/X = 2. Substitute Y = 2X into 10X + 5Y = 60: X = 3, Y = 6 and U = 18. In contrast, if U = 3X + Y, utility per unit of money is 0.3 on X and 0.2 on Y, so spend all 60 on X.",
          "Với U = XY và P = (10,5), MRS = Y/X = 2. Thay Y = 2X vào 10X + 5Y = 60: X = 3, Y = 6 và U = 18. Ngược lại, với U = 3X + Y, thỏa dụng trên mỗi đồng là 0,3 cho X và 0,2 cho Y, nên dùng cả 60 mua X.",
        ],
        [
          "With U = min(X,Y), use X = Y and the same prices. The best bundle is (4,4), not the point of smooth tangency.",
          "Với U = min(X,Y), dùng X = Y và cùng mức giá. Giỏ tốt nhất là (4,4), không phải tiếp điểm của hai đường trơn.",
        ],
        [
          "For U = XY with the original budget, how many units of X are optimal?",
          "Với U = XY và ngân sách ban đầu, lượng X tối ưu là bao nhiêu?",
        ],
        [
          ["3", "3"],
          ["4", "4"],
          ["6", "6"],
        ],
        0,
        "consumer",
      ),
      c(
        "derived-demand",
        [
          "Derive individual demand and aggregate it horizontally",
          "Suy ra cầu cá nhân và cộng ngang thành cầu thị trường",
        ],
        [
          "Holding nominal income and other prices fixed, solve the consumer problem at several prices of X. Those optima trace an individual demand curve. A price fall has a substitution effect toward the relatively cheaper good; the associated gain in real purchasing power has an income effect that depends on the type of good. To make market demand, add quantities at the same price, not prices at the same quantity.",
          "Giữ thu nhập danh nghĩa và giá hàng khác không đổi, giải bài toán tiêu dùng tại nhiều mức giá X. Các nghiệm tạo đường cầu cá nhân. Giá giảm gây hiệu ứng thay thế theo hướng tăng dùng hàng tương đối rẻ hơn; sức mua thực tăng tạo hiệu ứng thu nhập tùy loại hàng. Cầu thị trường cộng lượng tại cùng giá, không cộng giá tại cùng lượng.",
        ],
        [
          "With U = XY the consumer spends half the budget on each good. At Px = 10 and M = 60, X = 3; at Px = 5, X = 6. If two consumers at the same price demand 6 and 4, market demand is 10.",
          "Với U = XY, người tiêu dùng chi nửa ngân sách cho mỗi hàng. Tại Px = 10 và M = 60, X = 3; tại Px = 5, X = 6. Nếu hai người tại cùng mức giá mua 6 và 4, cầu thị trường là 10.",
        ],
        [
          "At a price where one person would buy zero, only the other person contributes. For a linear individual demand equation, cap quantities at zero before summing.",
          "Tại giá khiến một người mua 0, chỉ người kia đóng góp vào cầu thị trường. Với hàm cầu cá nhân tuyến tính, lấy lượng không thấp hơn 0 trước khi cộng.",
        ],
        [
          "At the same price two buyers demand 6 and 4. What is market quantity?",
          "Tại cùng mức giá, hai người mua 6 và 4. Lượng cầu thị trường là bao nhiêu?",
        ],
        [
          ["2", "2"],
          ["5", "5"],
          ["10", "10"],
        ],
        2,
      ),
    ],
  },
];
