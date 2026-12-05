import { concept as c, mit, openstax, type ChapterContent } from "./types";

export const structures: ChapterContent[] = [
  {
    key: "monopoly",
    title: ["Monopoly and regulation", "Thị trường độc quyền và điều tiết"],
    goals: [
      "Explain barriers to entry, solve a monopolist's pricing problem, and evaluate discrimination and regulation using welfare.",
      "Giải thích rào cản gia nhập, giải bài toán định giá độc quyền và đánh giá phân biệt giá, điều tiết thông qua phúc lợi.",
    ],
    reference: [
      "MIT OpenCourseWare, Monopoly I and II",
      `${mit}/unit-5-monopoly-and-oligopoly/`,
    ],
    concepts: [
      c(
        "barriers",
        [
          "Identify monopoly and its barriers to entry",
          "Nhận diện độc quyền và rào cản gia nhập",
        ],
        [
          "A monopoly is a single seller in a defined market with no close substitutes. Defining the product and geographic market matters: being the only vendor of an exact brand is not enough. Sustainable monopoly may result from control of an essential input, exclusive legal rights, network effects, or natural monopoly costs. A natural monopoly can supply relevant demand more cheaply as one firm than as multiple firms.",
          "Độc quyền là một người bán trong thị trường xác định, không có hàng thay thế gần. Phạm vi sản phẩm và địa lý rất quan trọng: bán duy nhất một nhãn hiệu chưa đủ để kết luận. Độc quyền bền vững có thể do kiểm soát đầu vào thiết yếu, quyền độc quyền, hiệu ứng mạng hoặc cấu trúc chi phí độc quyền tự nhiên. Với độc quyền tự nhiên, một doanh nghiệp phục vụ lượng cầu liên quan rẻ hơn nhiều doanh nghiệp.",
        ],
        [
          "A local pipe network with TC = 100 + 2Q costs 180 to serve Q = 40. Two identical parallel networks serving 20 each cost 140 + 140 = 280. This example identifies a cost reason to avoid duplicate networks, not a reason to accept any price the operator chooses.",
          "Mạng ống địa phương với TC = 100 + 2Q tốn 180 để cung cấp Q = 40. Hai mạng song song giống nhau, mỗi mạng phục vụ 20, tốn 140 + 140 = 280. Ví dụ cho thấy lý do chi phí để tránh trùng lặp hạ tầng, không phải lý do chấp nhận mọi mức giá của nhà vận hành.",
        ],
        [
          "Distinguish a legally protected exclusive seller from a natural monopoly. Could removing an exclusive right lower price without duplicating infrastructure? State the access assumption you need.",
          "Phân biệt người bán độc quyền do quyền pháp lý với độc quyền tự nhiên. Bỏ quyền độc quyền có thể giảm giá mà không phải xây trùng hạ tầng không? Nêu điều kiện tiếp cận hạ tầng cần có.",
        ],
        [
          "Which mechanism explains the pipe example?",
          "Cơ chế nào giải thích ví dụ mạng ống?",
        ],
        [
          ["A duplicated fixed cost", "Chi phí cố định bị lặp lại"],
          ["An increase in marginal cost", "Chi phí biên tăng"],
          [
            "A perfectly elastic market demand",
            "Cầu thị trường co giãn hoàn toàn",
          ],
        ],
        0,
      ),
      c(
        "optimal-price",
        [
          "Use marginal revenue to choose quantity and price",
          "Dùng doanh thu biên để chọn lượng và giá",
        ],
        [
          "A uniform-price monopolist faces the market demand curve. Selling one more unit usually requires lowering the price of preceding units, so MR is below price. For linear P = a − bQ, TR = aQ − bQ² and MR = a − 2bQ. Solve MR = MC on the relevant range, then read price from demand, not from MR.",
          "Nhà độc quyền một giá đối diện cầu thị trường. Bán thêm một đơn vị thường phải hạ giá các đơn vị trước, nên MR thấp hơn giá. Với P = a − bQ, TR = aQ − bQ² và MR = a − 2bQ. Giải MR = MC trong miền phù hợp rồi đọc giá trên đường cầu, không đọc trên đường MR.",
        ],
        [
          "With P = 40 − Q and MC = 8, solve 40 − 2Q = 8, giving Qm = 16. Demand gives Pm = 24. With fixed cost 32, profit is (24 − 8) × 16 − 32 = 224.",
          "Với P = 40 − Q và MC = 8, giải 40 − 2Q = 8 cho Qm = 16. Từ cầu, Pm = 24. Nếu chi phí cố định 32, lợi nhuận là (24 − 8) × 16 − 32 = 224.",
        ],
        [
          "If MC rises to 12, solve at Q = 14 and P = 26. The quantity falls by 2 and price rises by 2; the price does not necessarily rise by the full 4-unit cost increase.",
          "Nếu MC lên 12, giải được Q = 14 và P = 26. Lượng giảm 2 và giá tăng 2; giá không nhất thiết tăng đủ 4 đơn vị của thay đổi chi phí.",
        ],
        [
          "From which curve do we read the monopoly price at Qm?",
          "Tại Qm, đọc giá độc quyền từ đường nào?",
        ],
        [
          ["Demand", "Cầu"],
          ["Marginal revenue", "Doanh thu biên"],
          ["Marginal cost", "Chi phí biên"],
        ],
        0,
        "monopoly",
      ),
      c(
        "welfare",
        [
          "Compare monopoly and competition with surplus",
          "So sánh độc quyền và cạnh tranh bằng thặng dư",
        ],
        [
          "Holding demand and marginal cost fixed, an efficient output in this simple model satisfies willingness to pay = marginal cost. A uniform-price monopolist can stop earlier because its MR is below willingness to pay. Some consumer surplus transfers to the firm through the higher price, but trades between the monopoly and efficient quantities are lost. Their surplus is the deadweight loss.",
          "Giữ nguyên cầu và chi phí biên, trong mô hình này sản lượng hiệu quả thỏa mức sẵn lòng trả bằng chi phí biên. Độc quyền một giá dừng sớm hơn vì MR thấp hơn mức sẵn lòng trả. Một phần thặng dư tiêu dùng chuyển sang doanh nghiệp qua giá cao hơn; các giao dịch từ lượng độc quyền đến lượng hiệu quả mất đi tạo tổn thất vô ích.",
        ],
        [
          "For P = 40 − Q and MC = 8, efficient Qc = 32. The monopolist sells 16 at 24. Lost gains from trade are the triangle ½ × (32 − 16) × (24 − 8) = 128. At Qm, CS = ½ × 16 × (40 − 24) = 128; producer surplus before fixed costs is 256.",
          "Với P = 40 − Q và MC = 8, lượng hiệu quả Qc = 32. Độc quyền bán 16 ở giá 24. Lợi ích mất đi là tam giác ½ × (32 − 16) × (24 − 8) = 128. Tại Qm, CS = ½ × 16 × (40 − 24) = 128; thặng dư sản xuất trước chi phí cố định là 256.",
        ],
        [
          "Check whether an additional unit around Q = 20 is valuable to society. Demand gives willingness to pay 20, above MC = 8, even though the monopolist's MR there is zero.",
          "Kiểm tra đơn vị tăng thêm quanh Q = 20 có giá trị xã hội không. Mức sẵn lòng trả từ cầu là 20, cao hơn MC = 8, dù MR của nhà độc quyền ở đó bằng 0.",
        ],
        [
          "What is the deadweight loss in the example?",
          "Tổn thất vô ích trong ví dụ bằng bao nhiêu?",
        ],
        [
          ["16", "16"],
          ["128", "128"],
          ["256", "256"],
        ],
        1,
        "monopoly",
      ),
      c(
        "discrimination",
        [
          "Distinguish the three degrees of price discrimination",
          "Phân biệt ba cấp độ phân biệt giá",
        ],
        [
          "First-degree discrimination charges each unit its willingness to pay; under ideal information and no resale it can expand output to P = MC while capturing surplus. Second-degree discrimination offers a menu of quantities or qualities so buyers self-select. Third-degree discrimination assigns different prices to identifiable groups with separate demand. Preventing resale and identifying types are practical limits.",
          "Phân biệt giá cấp một thu đúng mức sẵn lòng trả cho từng đơn vị; với thông tin lý tưởng và không bán lại, sản lượng có thể tăng đến P = MC nhưng doanh nghiệp chiếm thặng dư. Cấp hai đưa ra các gói lượng hoặc chất lượng để khách tự chọn. Cấp ba đặt giá khác nhau cho những nhóm nhận diện được có đường cầu riêng. Hạn chế thực tế là nhận diện nhóm và ngăn bán lại.",
        ],
        [
          "Group A has P = 40 − QA and B has P = 28 − QB. Both face the same MC = 8. Set each group's MR to 8: QA = 16 at PA = 24; QB = 10 at PB = 18. Do not equate the two prices; the common optimal marginal revenue is what is equal.",
          "Nhóm A có P = 40 − QA, nhóm B có P = 28 − QB. Chi phí biên chung là 8. Đặt MR từng nhóm bằng 8: QA = 16 ở PA = 24; QB = 10 ở PB = 18. Không cho hai mức giá bằng nhau; đại lượng bằng nhau ở tối ưu là doanh thu biên.",
        ],
        [
          "If group B can buy at 18 and resell to A readily, the two-price plan may not be sustainable. Compare this with a data plan menu where customers choose their own tier.",
          "Nếu nhóm B dễ mua ở 18 rồi bán lại cho A, kế hoạch hai giá có thể không bền. So sánh với bảng gói dữ liệu nơi khách tự chọn bậc.",
        ],
        [
          "Which degree uses observable buyer groups?",
          "Cấp nào dựa vào nhóm người mua nhận diện được?",
        ],
        [
          ["First", "Cấp một"],
          ["Second", "Cấp hai"],
          ["Third", "Cấp ba"],
        ],
        2,
      ),
      c(
        "pricing-designs",
        [
          "Peak pricing, two-part tariffs, and bundles",
          "Định giá cao điểm, giá hai phần và giá gộp",
        ],
        [
          "Peak-load pricing can reflect a real opportunity cost of scarce capacity at a busy time, not just differences in willingness to pay. A two-part tariff combines access fee and per-unit charge. Bundling sells several goods together; tying conditions sale of one good on obtaining another. These arrangements are analytically distinct even when a seller combines them.",
          "Định giá cao điểm có thể phản ánh chi phí cơ hội thực của công suất khan hiếm lúc đông, không chỉ khác biệt mức sẵn lòng trả. Giá hai phần gồm phí tiếp cận và giá theo đơn vị. Giá gộp bán nhiều hàng cùng một gói; bán ràng buộc đặt điều kiện mua một hàng phải mua hàng khác. Đây là các cơ chế khác nhau dù người bán có thể kết hợp.",
        ],
        [
          "For one consumer with inverse demand P = 20 − Q and MC = 4, charging 4 per unit gives consumption 16. Gross surplus above the unit price is ½ × 16 × 16 = 128, the largest access fee under the simple participation assumption. Heterogeneous consumers may not all accept that fee.",
          "Với một khách có cầu ngược P = 20 − Q, MC = 4, thu 4 mỗi đơn vị cho lượng 16. Thặng dư trước phí tiếp cận là ½ × 16 × 16 = 128, mức phí tiếp cận tối đa với giả định tham gia đơn giản. Khách không đồng nhất có thể không cùng chấp nhận mức phí đó.",
        ],
        [
          "Two buyers value A and B at (9,2) and (2,9). Each values the bundle at 11. A menu offering the bundle at 11 can sell two bundles if buyers agree to buy at equality; describe why separate prices might serve a different set of transactions.",
          "Hai người định giá A và B là (9,2) và (2,9). Mỗi người định giá gói là 11. Gói giá 11 có thể bán hai gói nếu khách mua cả ở mức bằng sẵn lòng trả; mô tả vì sao bán riêng có thể tạo tập giao dịch khác.",
        ],
        [
          "Which component is fixed with respect to units consumed in a two-part tariff?",
          "Thành phần nào không đổi theo lượng tiêu dùng trong giá hai phần?",
        ],
        [
          ["The total per-unit payment", "Tổng khoản trả theo đơn vị"],
          ["The access fee", "Phí tiếp cận"],
          ["Marginal cost", "Chi phí biên"],
        ],
        1,
      ),
      c(
        "regulation",
        [
          "Compare a price cap, unit tax, and fixed tax",
          "So sánh giá trần, thuế theo lượng và thuế cố định",
        ],
        [
          "A per-unit tax raises marginal cost and therefore can change monopoly output and price. A fixed tax reduces profit but leaves marginal cost and interior output unchanged if the firm still operates. A price cap may increase output for a binding cap above marginal cost, but a cap below cost can cause no supply. For natural monopoly, marginal-cost pricing can leave fixed costs uncovered; average-cost pricing, a subsidy, or another funding arrangement changes incentives and incidence.",
          "Thuế trên mỗi đơn vị làm tăng chi phí biên, nên có thể đổi lượng và giá độc quyền. Thuế cố định làm giảm lợi nhuận nhưng không đổi MC hay sản lượng tối ưu nội biên nếu doanh nghiệp vẫn hoạt động. Giá trần có hiệu lực và cao hơn MC có thể tăng lượng, nhưng trần dưới chi phí có thể làm mất cung. Với độc quyền tự nhiên, định giá bằng MC có thể không bù chi phí cố định; định giá theo AC, trợ cấp hoặc cơ chế tài trợ khác làm đổi động cơ và phân bổ gánh nặng.",
        ],
        [
          "Starting from P = 40 − Q and MC = 8, a unit tax of 4 gives MC with tax = 12, Q = 14, P = 26, revenue to government = 56. A fixed tax of 56 leaves Q = 16 and P = 24 if the firm remains active. A cap of 20 makes marginal revenue 20 over the range up to Q = 20; immediately after that point MR from the original demand is at most zero, so choose Q = 20.",
          "Từ P = 40 − Q và MC = 8, thuế đơn vị 4 cho MC sau thuế = 12, Q = 14, P = 26, thu ngân sách = 56. Thuế cố định 56 giữ Q = 16 và P = 24 nếu doanh nghiệp tiếp tục hoạt động. Trần 20 khiến MR bằng 20 đến Q = 20; ngay sau đó MR theo cầu ban đầu không dương, nên chọn Q = 20.",
        ],
        [
          "If a tax is large enough to make a firm exit, the fixed-tax 'no output change' statement fails at the participation margin. State that assumption in policy comparisons.",
          "Nếu thuế đủ lớn để doanh nghiệp rút lui, kết luận thuế cố định không đổi sản lượng không còn đúng ở quyết định tham gia. Nêu rõ giả định đó khi so sánh chính sách.",
        ],
        [
          "What is government revenue from the unit tax in the example?",
          "Thu ngân sách từ thuế theo lượng trong ví dụ là bao nhiêu?",
        ],
        [
          ["14", "14"],
          ["56", "56"],
          ["64", "64"],
        ],
        1,
      ),
    ],
  },
  {
    key: "imperfect",
    title: [
      "Monopolistic competition and oligopoly",
      "Cạnh tranh độc quyền và độc quyền nhóm",
    ],
    goals: [
      "Compare differentiation and entry with strategic interdependence. Solve a simple payoff game and compare cooperative and noncooperative quantities.",
      "So sánh khác biệt hóa và gia nhập với phụ thuộc chiến lược. Giải trò chơi đơn giản và so sánh lượng khi hợp tác và không hợp tác.",
    ],
    reference: [
      "OpenStax, Monopolistic Competition and Oligopoly",
      `${openstax}/10-2-oligopoly`,
    ],
    concepts: [
      c(
        "differentiation",
        [
          "Understand differentiated products and entry",
          "Hiểu khác biệt hóa sản phẩm và gia nhập",
        ],
        [
          "In monopolistic competition there are many firms and differentiated products, such as cafés with different locations and menus. Each faces downward-sloping firm demand. In the short run choose MR = MC and read P from demand as under monopoly. But low barriers allow entry: profitable incumbents can lose demand as buyers gain substitutes.",
          "Trong cạnh tranh độc quyền có nhiều doanh nghiệp và sản phẩm khác biệt, chẳng hạn quán cà phê khác vị trí và thực đơn. Mỗi doanh nghiệp đối diện cầu dốc xuống. Trong ngắn hạn chọn MR = MC rồi đọc P trên cầu như độc quyền. Nhưng rào cản thấp cho phép gia nhập: doanh nghiệp có lãi có thể mất cầu khi khách có thêm hàng thay thế.",
        ],
        [
          "If a café faces P = 22 − Q and MC = 6, then Q = 8 and P = 14. With ATC = 12 at that output, profit is (14 − 12) × 8 = 16. Entry may shift its individual demand left; it does not imply a lower marginal cost in the existing café.",
          "Nếu một quán có P = 22 − Q và MC = 6 thì Q = 8, P = 14. Với ATC = 12 tại lượng đó, lợi nhuận = (14 − 12) × 8 = 16. Hãng mới gia nhập có thể làm cầu riêng của quán dịch trái; điều này không có nghĩa MC của quán giảm.",
        ],
        [
          "Identify two dimensions of differentiation in a retail market and explain whether those differences change own demand, costs, or both.",
          "Chỉ ra hai chiều khác biệt hóa trong thị trường bán lẻ và phân tích tác động lên cầu riêng, chi phí hay cả hai.",
        ],
        [
          "Which feature distinguishes monopolistic competition from pure monopoly here?",
          "Yếu tố nào phân biệt cạnh tranh độc quyền với độc quyền thuần túy?",
        ],
        [
          [
            "Low barriers and entry of substitutes",
            "Rào cản thấp và hàng thay thế gia nhập",
          ],
          [
            "The firm's downward-sloping demand",
            "Cầu của doanh nghiệp dốc xuống",
          ],
          ["MR can differ from price", "MR có thể khác giá"],
        ],
        0,
      ),
      c(
        "long-run",
        [
          "Explain long-run zero profit without P = MC",
          "Giải thích lợi nhuận dài hạn bằng 0 dù P không bằng MC",
        ],
        [
          "With free entry, long-run equilibrium can have demand tangent to ATC, so P = ATC and economic profit is zero. Since firm demand slopes down, MR < P. Optimizing output also requires MR = MC, so P can exceed MC. The firm may produce below the output minimizing ATC, or have excess capacity. Product variety may still benefit buyers.",
          "Khi gia nhập tự do, cân bằng dài hạn có thể có cầu tiếp xúc ATC, nên P = ATC và lợi nhuận kinh tế bằng 0. Vì cầu doanh nghiệp dốc xuống, MR < P. Tối ưu sản lượng còn yêu cầu MR = MC, nên P có thể lớn hơn MC. Doanh nghiệp có thể sản xuất dưới lượng tối thiểu hóa ATC, tức công suất dư thừa. Sự đa dạng vẫn có thể có ích cho người mua.",
        ],
        [
          "A firm at Q = 4 faces P = 12, ATC = 12, and MC = MR = 10. Profit is zero but the markup is 2. The graph uses ATC = 16/Q + 6 + 0.5Q and demand P = 14 − 0.5Q, tangent at Q = 4. ATC is still falling there.",
          "Doanh nghiệp tại Q = 4 có P = 12, ATC = 12 và MC = MR = 10. Lợi nhuận bằng 0 nhưng giá cao hơn MC là 2. Đồ thị dùng ATC = 16/Q + 6 + 0,5Q, cầu P = 14 − 0,5Q, tiếp xúc tại Q = 4. ATC vẫn đang giảm ở đó.",
        ],
        [
          "Using the demand and cost equations, verify MR = 14 − Q and MC = 6 + Q. They cross at Q = 4, although ATC reaches its own minimum later at Q = √32 ≈ 5.66.",
          "Từ hàm cầu và chi phí, kiểm tra MR = 14 − Q và MC = 6 + Q. Hai đường cắt tại Q = 4, mặc dù ATC đạt cực tiểu muộn hơn tại Q = √32 ≈ 5,66.",
        ],
        ["What does P = ATC establish?", "P = ATC cho biết điều gì?"],
        [
          ["No economic profit", "Lợi nhuận kinh tế bằng 0"],
          ["Markup is always zero", "Luôn không có chênh giá so với MC"],
          ["Output minimizes ATC", "Sản lượng tối thiểu hóa ATC"],
        ],
        0,
        "mono-competition",
      ),
      c(
        "game",
        [
          "Read a payoff matrix and find Nash equilibrium",
          "Đọc ma trận lợi ích và tìm cân bằng Nash",
        ],
        [
          "An oligopoly has a few strategically interdependent firms. A payoff table lists profit for each joint action. For each action by the rival, mark your best response; a Nash equilibrium has mutual best responses. It need not maximize total profit, and a dominant strategy is stronger than simply being a best response to one rival action.",
          "Độc quyền nhóm có ít doanh nghiệp phụ thuộc chiến lược lẫn nhau. Ma trận lợi ích ghi lợi nhuận ứng với từng cặp hành động. Với mỗi hành động của đối thủ, đánh dấu phản ứng tốt nhất; cân bằng Nash là phản ứng tốt nhất của cả hai. Kết quả này không nhất thiết tối đa hóa tổng lợi nhuận; chiến lược trội phải tốt nhất trước mọi hành động của đối thủ.",
        ],
        [
          "In the table each shop chooses Hold or Cut. Hold/Hold gives (8,8); Cut/Hold gives (11,3); Hold/Cut gives (3,11); Cut/Cut gives (5,5). Against Hold, Cut yields 11 instead of 8. Against Cut, Cut yields 5 instead of 3. Therefore both cut, even though both holding would give larger joint profits.",
          "Trong bảng, mỗi cửa hàng chọn Giữ hoặc Giảm. Giữ/Giữ cho (8,8); Giảm/Giữ cho (11,3); Giữ/Giảm cho (3,11); Giảm/Giảm cho (5,5). Trước đối thủ Giữ, Giảm cho 11 thay vì 8. Trước đối thủ Giảm, Giảm cho 5 thay vì 3. Vì vậy cả hai giảm dù cùng giữ cho tổng lợi nhuận cao hơn.",
        ],
        [
          "If cutting against a cut yielded only 2 while holding against a cut still gave 3, Cut would no longer dominate. Re-mark the arrows instead of assuming the original equilibrium still holds.",
          "Nếu giảm giá trước đối thủ giảm chỉ cho 2 trong khi giữ giá vẫn cho 3, Giảm không còn trội. Hãy đánh dấu lại các phản ứng tốt nhất.",
        ],
        [
          "Which is the Nash equilibrium in the original game?",
          "Cân bằng Nash trong trò chơi ban đầu là gì?",
        ],
        [
          ["Both hold", "Cả hai giữ"],
          ["Both cut", "Cả hai giảm"],
          ["Both earn 11", "Cả hai được 11"],
        ],
        1,
        "payoff",
      ),
      c(
        "cournot",
        [
          "Compare cartel and Cournot quantities",
          "So sánh sản lượng cartel và Cournot",
        ],
        [
          "A cartel behaves as one decision maker and maximizes joint profit. Cournot competitors each choose their quantity taking the rival's quantity as given. A firm that increases its quantity captures extra sales but also depresses the market price on both firms' sales. It internalizes only its own lost revenue, so the noncooperative total is larger in the symmetric linear model.",
          "Cartel hành động như một chủ thể và tối đa hóa lợi nhuận chung. Các hãng Cournot chọn lượng riêng, coi lượng đối thủ là cho trước. Sản xuất thêm giúp một hãng bán nhiều hơn nhưng làm giảm giá cho cả hai hãng; hãng chỉ tính phần doanh thu mất của chính mình, nên tổng lượng không hợp tác lớn hơn trong mô hình tuyến tính đối xứng.",
        ],
        [
          "Let P = 60 − q₁ − q₂ and MC = 12 for both. With cooperation, MR for total Q is 60 − 2Q; set it to 12 for Q = 24 and P = 36. In Cournot, q₁'s best response is (48 − q₂)/2 when positive. Symmetry gives 3q = 48 so each produces 16; total Q = 32 and P = 28.",
          "Cho P = 60 − q₁ − q₂ và MC = 12 cho cả hai. Hợp tác: MR theo tổng Q là 60 − 2Q; đặt bằng 12 được Q = 24, P = 36. Với Cournot, phản ứng tốt nhất của hãng 1 là (48 − q₂)/2 nếu dương. Đối xứng cho 3q = 48, mỗi hãng sản xuất 16; tổng Q = 32 và P = 28.",
        ],
        [
          "At the equal cartel split q₂ = 12, firm 1's best response is 18 rather than 12. Calculate the resulting market price: 60 − 18 − 12 = 30. This unilateral incentive helps explain why cooperation can be unstable.",
          "Khi chia đều cartel với q₂ = 12, phản ứng tốt nhất của hãng 1 là 18 thay vì 12. Tính giá sau thay đổi: 60 − 18 − 12 = 30. Động cơ đơn phương này giải thích vì sao hợp tác có thể không bền.",
        ],
        [
          "What is total Cournot output?",
          "Tổng sản lượng Cournot là bao nhiêu?",
        ],
        [
          ["16", "16"],
          ["24", "24"],
          ["32", "32"],
        ],
        2,
        "cournot",
      ),
      c(
        "bertrand",
        [
          "Compare quantity and price competition",
          "So sánh cạnh tranh theo lượng và theo giá",
        ],
        [
          "Cournot specifies quantity as the strategic choice. In the simplest Bertrand model, firms with identical products, equal constant marginal costs, and enough capacity to serve the whole market compete in price. At a common price above MC a firm can slightly undercut and win demand; below MC it loses on each sale. This logic breaks with product differentiation, capacity constraints, or different costs.",
          "Cournot chọn lượng làm biến chiến lược. Trong mô hình Bertrand đơn giản nhất, các hãng có hàng đồng nhất, MC cố định bằng nhau và đủ công suất phục vụ cả thị trường cạnh tranh bằng giá. Nếu cùng đặt giá trên MC, một hãng có thể giảm nhẹ để giành cầu; dưới MC thì mỗi đơn vị đều lỗ. Lập luận này đổi khi có khác biệt hóa, giới hạn công suất hoặc chi phí khác nhau.",
        ],
        [
          "In the preceding demand example, Bertrand gives P = 12 and total Q = 48; with equal splitting each sells 24. Compare price 28 for Cournot and 36 for the cartel. These are predictions under different assumptions, not interchangeable facts about every two-firm market.",
          "Với cầu ở ví dụ trước, Bertrand cho P = 12 và tổng Q = 48; nếu chia đều thì mỗi hãng bán 24. So sánh giá 28 của Cournot và 36 của cartel. Đây là dự đoán từ các giả định khác nhau, không phải kết luận chung cho mọi thị trường hai hãng.",
        ],
        [
          "If each firm can supply at most 20, at P = 12 their combined capacity 40 falls short of demand 48. Explain why the unconstrained Bertrand calculation can no longer describe this market.",
          "Nếu mỗi hãng chỉ cung được 20, ở P = 12 tổng công suất 40 không đủ cầu 48. Giải thích vì sao kết quả Bertrand không ràng buộc không còn mô tả được thị trường.",
        ],
        [
          "Which assumption is essential for the simple Bertrand undercutting story?",
          "Giả định nào cần cho lập luận giảm giá Bertrand đơn giản?",
        ],
        [
          ["Significant fixed quantities", "Sản lượng bị cố định đáng kể"],
          [
            "Identical goods and enough capacity",
            "Hàng đồng nhất và đủ công suất",
          ],
          ["A single seller", "Chỉ một người bán"],
        ],
        1,
      ),
    ],
  },
  {
    key: "factors",
    title: [
      "Markets for labor, capital, and land",
      "Thị trường lao động, vốn và đất đai",
    ],
    goals: [
      "Draw factor markets, distinguish derived demand from factor supply, and analyze rents and adjustment over time.",
      "Vẽ thị trường yếu tố, phân biệt cầu dẫn xuất và cung yếu tố, phân tích tô và điều chỉnh theo thời gian.",
    ],
    reference: [
      "MIT OpenCourseWare, Factor Markets",
      `${mit}/unit-6-topics-in-intermediate-microeconomics/factor-markets/`,
    ],
    concepts: [
      c(
        "derived-labor",
        [
          "Derive a firm's demand for labor",
          "Suy ra cầu lao động của doanh nghiệp",
        ],
        [
          "Demand for labor is derived from the value labor contributes to sales. For a firm with a competitive output market, the value of marginal product is P × MPL. More generally marginal revenue product is MR × MPL. Compare that contribution with the additional hiring cost, which equals the wage only for a price-taking employer without additional hiring costs.",
          "Cầu lao động là cầu dẫn xuất từ giá trị lao động đóng góp vào bán hàng. Với doanh nghiệp cạnh tranh trên thị trường đầu ra, giá trị sản phẩm biên là P × MPL. Tổng quát hơn, doanh thu sản phẩm biên là MR × MPL. So sánh với chi phí thuê tăng thêm, chỉ bằng tiền lương khi doanh nghiệp chấp nhận mức lương và không có chi phí thuê khác.",
        ],
        [
          "At P = 4 and MPL values 10, 7, and 4, the workers contribute 40, 28, and 16. At a wage of 24, hire two; the third adds 16 at a cost of 24. If P falls to 3, those contributions become 30, 21, and 12; hire only the first.",
          "Tại P = 4 và MPL là 10, 7, 4, đóng góp lần lượt 40, 28, 16. Với lương 24, thuê hai người; người thứ ba đem lại 16 nhưng tốn 24. Nếu P xuống 3, đóng góp thành 30, 21 và 12; chỉ thuê người thứ nhất.",
        ],
        [
          "At P = 4 and wage 16, the firm is indifferent at the third worker's margin. Identify the assumption that the wage for existing workers does not rise when one more is hired.",
          "Với P = 4 và lương 16, doanh nghiệp bàng quan ở người thứ ba tại cận biên. Chỉ ra giả định mức lương của lao động hiện tại không tăng khi thuê thêm.",
        ],
        [
          "At P = 4 and wage 24, how many are hired?",
          "Tại P = 4 và lương 24, thuê bao nhiêu người?",
        ],
        [
          ["1", "1"],
          ["2", "2"],
          ["3", "3"],
        ],
        1,
      ),
      c(
        "labor-equilibrium",
        [
          "Analyze labor supply and industry wages",
          "Phân tích cung lao động và lương ngành",
        ],
        [
          "Workers compare wages with the value of leisure and alternative jobs. A higher wage makes leisure more expensive (substitution effect), while increased income can raise desired leisure (income effect). A benchmark industry curve generally slopes upward because higher wages attract additional workers and hours. Training and migration can make supply more responsive over time.",
          "Người lao động so sánh lương với giá trị thời gian nghỉ và việc làm thay thế. Lương cao làm nghỉ ngơi đắt hơn (hiệu ứng thay thế), còn thu nhập tăng có thể làm nhu cầu nghỉ tăng (hiệu ứng thu nhập). Cung ngành trong mô hình chuẩn thường dốc lên vì lương cao thu hút thêm lao động và giờ làm. Đào tạo và di cư có thể làm cung phản ứng mạnh hơn theo thời gian.",
        ],
        [
          "Inverse labor demand is W = 36 − 2L and supply W = 6 + L. At equality 30 = 3L, so L = 10 and W = 16. If demand becomes W = 42 − 2L, then L = 12 and W = 18.",
          "Cầu lao động ngược là W = 36 − 2L và cung W = 6 + L. Tại cân bằng, 30 = 3L, L = 10 và W = 16. Nếu cầu thành W = 42 − 2L thì L = 12 và W = 18.",
        ],
        [
          "Draw short-run supply steeper than long-run supply through the original equilibrium. For the same rightward demand shift, the long run will generally show more employment adjustment and less wage adjustment under these curves.",
          "Vẽ cung ngắn hạn dốc hơn cung dài hạn qua cân bằng ban đầu. Với cùng cú dịch cầu phải, các đường này hàm ý dài hạn thường tăng việc làm nhiều hơn và tăng lương ít hơn.",
        ],
        [
          "In the original market, what is the equilibrium wage?",
          "Trong thị trường ban đầu, lương cân bằng là bao nhiêu?",
        ],
        [
          ["10", "10"],
          ["16", "16"],
          ["18", "18"],
        ],
        1,
        "labor",
      ),
      c(
        "capital",
        [
          "Distinguish capital services, asset prices, and present value",
          "Phân biệt dịch vụ vốn, giá tài sản và giá trị hiện tại",
        ],
        [
          "A machine is a capital stock; the hours you rent are a flow of services. The rental rate is the price of that flow, not the asset's purchase price or the interest rate on a loan. Firms demand services for marginal revenue product. In the short run the number of installed machines can be hard to change; construction or purchases make supply more adjustable in the long run.",
          "Máy móc là tồn lượng vốn; số giờ thuê là dòng dịch vụ. Giá thuê là giá của dòng dịch vụ đó, không phải giá mua tài sản hay lãi suất vay. Doanh nghiệp cầu dịch vụ vì doanh thu sản phẩm biên. Số máy đã lắp khó đổi trong ngắn hạn; xây dựng hoặc mua thêm làm cung linh hoạt hơn dài hạn.",
        ],
        [
          "A machine promises net receipts of 110 at the end of one year and nothing later. At a discount rate of 10%, present value is 110/1.10 = 100. If it costs 95 today, the model gives NPV = 5. The example uses one certain future cash flow and ignores resale and maintenance beyond the stated net receipt.",
          "Máy tạo khoản thu ròng 110 vào cuối năm thứ nhất, sau đó không thu thêm. Với tỷ lệ chiết khấu 10%, giá trị hiện tại 110/1,10 = 100. Nếu giá mua hôm nay 95 thì NPV = 5. Ví dụ chỉ có một dòng tiền chắc chắn và không xét bán lại hay bảo trì ngoài khoản ròng đã nêu.",
        ],
        [
          "If receipts are 121 after two years at 10%, PV is 121/(1.10)² = 100. Dividing by 1.10 only once would compare a second-year cash flow with the wrong date.",
          "Nếu nhận 121 sau hai năm với 10%, PV = 121/(1,10)² = 100. Chỉ chia 1,10 một lần là đặt dòng tiền năm thứ hai sai thời điểm.",
        ],
        [
          "At 10%, what is today's value of 110 received in one year?",
          "Với 10%, giá trị hiện tại của 110 nhận sau một năm là bao nhiêu?",
        ],
        [
          ["95", "95"],
          ["100", "100"],
          ["121", "121"],
        ],
        1,
        "capital",
      ),
      c(
        "land",
        [
          "Analyze land rent and the alternative use of a site",
          "Phân tích địa tô và cách sử dụng đất thay thế",
        ],
        [
          "Physical land in a small area may be fixed, giving a vertical supply curve for total space. The quantity assigned to one use need not be fixed if land can move between farming, housing, and commerce. Economic rent is payment above the minimum needed to keep a resource in its current use. Draw the supply curve for the actual market you defined.",
          "Tổng đất vật chất trong một khu vực nhỏ có thể cố định, khiến đường cung tổng diện tích thẳng đứng. Lượng dành cho một mục đích không nhất thiết cố định nếu đất chuyển được giữa nông nghiệp, nhà ở và thương mại. Tô kinh tế là khoản trả vượt mức tối thiểu để giữ nguồn lực trong mục đích đang xét. Hãy vẽ cung theo đúng thị trường đã định nghĩa.",
        ],
        [
          "At fixed L = 20 and inverse demand R = 50 − L, rent is 30. After demand rises to R = 60 − L, rent is 40 but total land remains 20. For a parcel earning 30 in this use but 12 in the next best use, economic rent over the transfer payment is 18.",
          "Với L cố định = 20 và cầu ngược R = 50 − L, giá thuê là 30. Khi cầu lên R = 60 − L, giá thuê lên 40 nhưng lượng đất vẫn 20. Một mảnh đất thu 30 ở mục đích này và 12 ở mục đích tốt nhất thay thế, tô kinh tế vượt khoản chuyển dụng là 18.",
        ],
        [
          "Explain why a policy that makes conversion easier can change the supply of land for housing while leaving total physical land unchanged.",
          "Giải thích vì sao chính sách giúp chuyển mục đích dễ hơn có thể làm đổi cung đất ở dù tổng diện tích vật chất không đổi.",
        ],
        [
          "With perfectly fixed land supply, what changes when demand rises?",
          "Với tổng cung đất hoàn toàn cố định, điều gì đổi khi cầu tăng?",
        ],
        [
          ["Rent, not quantity", "Giá thuê, không đổi lượng"],
          ["Only quantity", "Chỉ lượng"],
          ["Neither", "Không đại lượng nào"],
        ],
        0,
        "land",
      ),
      c(
        "factor-policy",
        [
          "Evaluate adjustment and policy across factor markets",
          "Đánh giá điều chỉnh và chính sách trên các thị trường yếu tố",
        ],
        [
          "Always name the factor, its price, adjustment horizon, and the counterfactual. A higher output price can raise demand for labor and capital. In the short run with installed capital fixed, firms may bid up wages or rental rates; in the long run substitution and entry can change which inputs are used. Distributional claims require relative elasticities and the institutional setting.",
          "Luôn nêu yếu tố nào, giá của nó, thời hạn điều chỉnh và tình huống so sánh. Giá đầu ra tăng có thể tăng cầu lao động và vốn. Ngắn hạn với vốn lắp đặt cố định, doanh nghiệp có thể trả lương hoặc giá thuê cao hơn; dài hạn thay thế đầu vào và gia nhập làm đổi phối hợp sử dụng. Nhận định phân phối cần biết độ co giãn tương đối và thể chế.",
        ],
        [
          "In the competitive labor example, set a wage floor of 20. Labor demanded is 8, supplied is 14; excess supply is 6 in the model. This result depends on a competitive labor market; a monopsony faces increasing additional hiring cost and can respond differently over some wage ranges.",
          "Trong ví dụ lao động cạnh tranh, đặt sàn lương 20. Cầu lao động là 8, cung 14; dư cung là 6 trong mô hình. Kết luận dựa trên thị trường lao động cạnh tranh; độc quyền mua lao động đối diện chi phí thuê bổ sung tăng và có thể phản ứng khác trong một số khoảng lương.",
        ],
        [
          "Write a two-sentence memo identifying who might benefit from the floor and who might not find work at the posted wage. Then name one observation you would want before drawing a causal conclusion from data.",
          "Viết hai câu nêu ai có thể hưởng lợi từ lương sàn và ai có thể không tìm được việc ở mức đó. Nêu thêm một quan sát cần có trước khi kết luận nhân quả từ dữ liệu.",
        ],
        [
          "In the stated competitive case, what is excess supply at W = 20?",
          "Trong trường hợp cạnh tranh đã nêu, dư cung ở W = 20 là bao nhiêu?",
        ],
        [
          ["4", "4"],
          ["6", "6"],
          ["14", "14"],
        ],
        1,
        "labor",
      ),
    ],
  },
];
