import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const figure = "/api/learn/microeconomics/figures";
const differentiation = (en: string, vi: string) =>
  book("§10.1", "10-1-monopolistic-competition", p(en, vi));
const models =
  "https://open.oregonstate.education/intermediatemicroeconomics/chapter/module-18/";
const oligopoly = (en: string, vi: string) =>
  p(
    `[Intermediate Microeconomics: Models of oligopoly](${models}). ${en}`,
    `[Intermediate Microeconomics: Các mô hình độc quyền nhóm](${models}) (tiếng Anh). ${vi}`,
  );

export const imperfectReadingRevisions = {
  "imperfect-differentiation": lesson(
    p(
      "Distinguish product differentiation from barriers to entry",
      "Phân biệt khác biệt hóa sản phẩm với rào cản gia nhập",
    ),
    [
      [
        p(
          "Why buyers do not switch all at once",
          "Vì sao khách không chuyển sang đối thủ cùng lúc",
        ),
        p(
          "Differentiated products are imperfect substitutes: buyers may care about access, quality, hours, or design as well as price. In monopolistic competition, many sellers offer such products and entry barriers are low. An individual seller still faces downward-sloping demand because its offering is not identical to its rivals'. Monopoly instead depends on a lack of close alternatives within the relevant market and barriers that can sustain that position. Oligopoly is a separate distinction: relatively few firms are large enough that their choices affect one another.",
          "Sản phẩm khác biệt là hàng thay thế không hoàn hảo: ngoài giá, khách có thể quan tâm đến vị trí, chất lượng, giờ phục vụ hoặc thiết kế. Trong cạnh tranh độc quyền, nhiều doanh nghiệp bán các sản phẩm như vậy và rào cản gia nhập thấp. Đường cầu của từng doanh nghiệp vẫn dốc xuống vì hàng của họ không hoàn toàn giống đối thủ. Độc quyền lại dựa vào việc thiếu lựa chọn thay thế gần trong thị trường liên quan và các rào cản giúp duy trì vị thế đó. Độc quyền nhóm là trường hợp khác: chỉ có một số ít doanh nghiệp đủ lớn để quyết định của họ tác động lẫn nhau.",
        ),
      ],
      [
        p(
          "Entry changes the available alternatives",
          "Gia nhập tạo thêm lựa chọn thay thế",
        ),
        p(
          "A café can have loyal customers and positive profit today. A new café serving the same area may draw some of them away at unchanged posted prices. This can lower the incumbent's demand without directly changing its cost of making coffee. Do not infer higher costs or a lower market price simply from observing the entry.",
          "Một quán cà phê có thể có khách quen và đang có lãi. Khi một quán mới mở cùng khu vực, một số khách có thể chuyển sang dù giá niêm yết không đổi. Cầu đối với quán cũ có thể giảm mà chi phí pha cà phê của quán đó không đổi. Chỉ thấy có đối thủ mới chưa đủ để kết luận chi phí tăng hay giá thị trường giảm.",
        ),
      ],
    ],
    p(
      "Two stalls sell similar drinks, but one opens earlier. Both face entry by nearby sellers over time. What can explain a price difference, and what does it not prove?",
      "Hai quầy bán đồ uống tương tự, nhưng một quầy mở sớm hơn. Theo thời gian có thêm người bán mới vào khu vực. Điều gì có thể giải thích chênh lệch giá, và chênh lệch đó chưa chứng minh được gì?",
    ),
    p(
      "An earlier opening can make the drinks less interchangeable for some buyers. The price difference is compatible with differentiation, but it does not establish a monopoly or rule out a cost difference.",
      "Giờ mở cửa sớm làm hai quầy khó thay thế cho nhau đối với một số khách. Chênh lệch giá phù hợp với khác biệt hóa, nhưng chưa chứng minh có độc quyền và cũng chưa loại trừ chênh lệch chi phí.",
    ),
    differentiation(
      "Read the characteristics of monopolistic competition and why entry changes incumbent demand.",
      "Đọc các đặc điểm của cạnh tranh độc quyền và vì sao gia nhập làm thay đổi cầu của doanh nghiệp đang hoạt động.",
    ),
  ),
  "imperfect-long-run": lesson(
    p(
      "Distinguish zero economic profit from a zero markup",
      "Phân biệt lợi nhuận kinh tế bằng 0 với giá bằng chi phí cận biên",
    ),
    [
      [
        p(
          "Three conditions answer different questions",
          "Ba điều kiện trả lời ba câu hỏi khác nhau",
        ),
        p(
          "At a smooth interior optimum, the firm chooses output where marginal revenue crosses marginal cost from above. With free entry in the symmetric textbook model, economic profit is driven to zero: at positive output P = ATC. Downward-sloping firm demand implies MR < P, so the optimizing firm can still have P > MC. Break-even therefore does not establish allocative efficiency or production at minimum ATC. Consumers may also value variety; the markup by itself does not measure that benefit.",
          "Tại điểm tối đa trơn nằm trong miền khả thi, doanh nghiệp chọn sản lượng nơi doanh thu cận biên cắt chi phí cận biên từ trên xuống. Trong mô hình đối xứng có tự do gia nhập, lợi nhuận kinh tế về 0: ở sản lượng dương, P = ATC. Đường cầu doanh nghiệp dốc xuống nên MR < P, do đó doanh nghiệp tối ưu vẫn có thể bán với P > MC. Hòa vốn chưa chứng minh phân bổ hiệu quả hay sản xuất đúng nơi ATC thấp nhất. Khách còn có thể hưởng lợi từ sự đa dạng sản phẩm; chỉ nhìn phần chênh giữa giá và MC không đo được lợi ích đó.",
        ),
      ],
      [
        p(
          "Read price and marginal revenue at the same quantity",
          "Đọc giá và doanh thu cận biên ở cùng sản lượng",
        ),
        p(
          `In the figure, Q = 4 gives P = ATC = 12 and MR = MC = 10. Profit is zero, the markup is 2, and ATC is still falling there. The firm's cost function is TC = 16 + 6Q + 0.5Q², so ATC reaches its minimum at Q = √32, about 5.66.\n\n![Demand touches ATC at (4,12); MR and MC meet at (4,10)](${figure}/mono-competition?lang=en)\n\n[Open full-size figure](${figure}/mono-competition?lang=en)`,
          `Trên hình, tại Q = 4 có P = ATC = 12 và MR = MC = 10. Lợi nhuận bằng 0, giá cao hơn chi phí cận biên 2 đơn vị, và ATC vẫn đang giảm. Hàm chi phí là TC = 16 + 6Q + 0,5Q² nên ATC thấp nhất tại Q = √32, xấp xỉ 5,66.\n\n![Đường cầu tiếp xúc ATC tại (4; 12); MR và MC gặp nhau tại (4; 10)](${figure}/mono-competition?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/mono-competition?lang=vi)`,
        ),
      ],
    ],
    p(
      "At another firm's best positive output, P = ATC = 12, with MR = MC = 8. Which comparison establishes zero economic profit? Does the result show zero markup?",
      "Tại mức sản lượng dương tốt nhất của doanh nghiệp khác, P = ATC = 12 và MR = MC = 8. Phép so nào cho biết lợi nhuận kinh tế bằng 0? Giá có bằng chi phí cận biên không?",
    ),
    p(
      "P = ATC establishes zero economic profit. P − MC = 4, so price exceeds marginal cost. MR = MC concerns the output choice.",
      "P = ATC cho biết lợi nhuận kinh tế bằng 0. P − MC = 4 nên giá cao hơn chi phí cận biên. MR = MC là điều kiện dùng để xét sản lượng.",
    ),
    differentiation(
      "Compare the long-run break-even diagram with the point of minimum average cost.",
      "So điểm hòa vốn trong dài hạn với điểm có chi phí bình quân thấp nhất.",
    ),
  ),
  "imperfect-game": lesson(
    p(
      "Find Nash equilibrium by checking both best responses",
      "Tìm cân bằng Nash bằng cách kiểm tra phản ứng tốt nhất của cả hai bên",
    ),
    [
      [
        p(
          "Read one player's payoff at a time",
          "Mỗi lần chỉ so phần lợi ích của một bên",
        ),
        p(
          "In a two-player payoff table, each cell is one joint action. The first value belongs to the row player and the second to the column player. A best response gives the largest payoff holding the other player's action fixed. A pure Nash equilibrium is a cell where neither player gains from changing alone. A dominant action is stronger: it is a best response to every possible rival action. Nash equilibrium need not maximize joint profit.",
          "Trong bảng lợi ích của hai bên, mỗi ô ứng với một cặp hành động. Số thứ nhất là lợi ích của bên chọn hàng, số thứ hai là của bên chọn cột. Phản ứng tốt nhất là hành động cho lợi ích cao nhất khi giữ nguyên lựa chọn của đối phương. Cân bằng Nash thuần túy là ô mà không bên nào có lợi nếu tự đổi hành động. Hành động trội có điều kiện mạnh hơn: nó là phản ứng tốt nhất trước mọi lựa chọn của đối phương. Cân bằng Nash không nhất thiết tối đa hóa tổng lợi nhuận.",
        ),
      ],
      [
        p(
          "Compare unilateral changes, not diagonal cells",
          "So lựa chọn khi chỉ một bên đổi, không so chéo hai ô",
        ),
        p(
          `With both shops choosing Hold or Cut, the cells (Hold, Hold), (Hold, Cut), (Cut, Hold), and (Cut, Cut) yield (8, 8), (3, 11), (11, 3), and (5, 5). Against Hold, cutting earns 11 rather than 8. Against Cut, cutting earns 5 rather than 3. Both cut, even though both holding would yield higher profit for each.\n\n![Payoffs for the two shops holding or cutting prices](${figure}/payoff?lang=en)\n\n[Open full-size figure](${figure}/payoff?lang=en)`,
          `Khi mỗi cửa hàng chọn Giữ giá hoặc Giảm giá, bốn ô (Giữ, Giữ), (Giữ, Giảm), (Giảm, Giữ) và (Giảm, Giảm) lần lượt cho (8; 8), (3; 11), (11; 3) và (5; 5). Nếu đối thủ giữ giá, giảm giá thu 11 thay vì 8. Nếu đối thủ giảm, giảm theo thu 5 thay vì 3. Cả hai đều giảm dù nếu cùng giữ thì mỗi bên có lợi nhuận cao hơn.\n\n![Lợi ích của hai cửa hàng khi giữ hoặc giảm giá](${figure}/payoff?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/payoff?lang=vi)`,
        ),
      ],
    ],
    p(
      "Change only (Cut, Cut) to (2, 2). Find the pure Nash equilibria. Is cutting still a dominant action?",
      "Chỉ đổi ô (Giảm, Giảm) thành (2; 2). Tìm các cân bằng Nash thuần túy. Giảm giá còn là hành động trội không?",
    ),
    p(
      "Against Hold, Cut still earns 11 rather than 8. Against Cut, Hold now earns 3 rather than 2. The mutual best responses are (Cut, Hold) and (Hold, Cut), with no dominant action.",
      "Nếu đối thủ giữ, giảm vẫn thu 11 thay vì 8. Nếu đối thủ giảm, giữ thu 3 thay vì 2. Hai cặp phản ứng tốt nhất là (Giảm, Giữ) và (Giữ, Giảm). Không còn hành động trội.",
    ),
    p(
      "Use the assigned §10.2 excerpt to compare the prisoner's dilemma with the modified payoff table.",
      "Dùng trích đoạn mục 10.2 đi kèm để đối chiếu thế lưỡng nan của người tù với bảng lợi ích đã sửa.",
    ),
  ),
  "imperfect-cournot": lesson(
    p(
      "Compare joint output with Cournot best responses",
      "So sản lượng phối hợp với phản ứng tốt nhất trong mô hình Cournot",
    ),
    [
      [
        p(
          "The objectives are not the same",
          "Hai cách ra quyết định có mục tiêu khác nhau",
        ),
        p(
          "A cartel maximizes joint profit, taking into account how increased production lowers the price on every member's sales. In Cournot competition each firm chooses its own quantity holding the other firm's quantity fixed. Its choice accounts for the price effect on its own sales, not the rival's. The Nash outcome is the intersection of the firms' quantity best responses, not the joint-profit maximum.",
          "Cartel tối đa hóa tổng lợi nhuận và tính đến việc sản lượng tăng làm giảm giá trên lượng bán của mọi thành viên. Trong cạnh tranh Cournot, mỗi doanh nghiệp chọn sản lượng riêng khi giữ sản lượng của đối thủ cố định. Doanh nghiệp tính ảnh hưởng của giá lên lượng bán của mình, không tính phần doanh thu đối thủ mất đi. Cân bằng Nash là giao điểm các đường phản ứng tốt nhất về lượng, không phải điểm tối đa tổng lợi nhuận.",
        ),
      ],
      [
        p(
          "Hold the rival's output fixed when solving one response",
          "Giữ sản lượng đối thủ cố định khi tìm một phản ứng",
        ),
        p(
          `Let P = 60 − q₁ − q₂ and MC = 12 for both firms. The joint-profit condition 60 − 2Q = 12 gives total Q = 24 and P = 36. Firm 1's own condition 60 − 2q₁ − q₂ = 12 gives q₁ = (48 − q₂)/2 when positive and zero if the expression is negative. At mutual best responses each produces 16, so total Q = 32 and P = 28.\n\n![Both quantity best responses meet at (16,16), away from an equal cartel split](${figure}/cournot?lang=en)\n\n[Open full-size figure](${figure}/cournot?lang=en)`,
          `Cho P = 60 − q₁ − q₂ và MC = 12 của cả hai doanh nghiệp. Điều kiện tối đa tổng lợi nhuận 60 − 2Q = 12 cho Q = 24 và P = 36. Điều kiện riêng của doanh nghiệp 1 là 60 − 2q₁ − q₂ = 12, nên q₁ = (48 − q₂)/2 nếu dương và bằng 0 nếu biểu thức âm. Tại hai phản ứng tốt nhất gặp nhau, mỗi bên sản xuất 16, nên Q = 32 và P = 28.\n\n![Hai phản ứng tốt nhất gặp nhau tại (16; 16), khác điểm chia đều của cartel](${figure}/cournot?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/cournot?lang=vi)`,
        ),
      ],
    ],
    p(
      "At the cartel split (12, 12), hold firm 2 at 12. What would firm 1 choose, and why does this matter for the agreement?",
      "Tại cách chia của cartel (12; 12), giữ doanh nghiệp 2 ở 12. Doanh nghiệp 1 sẽ chọn mức nào và vì sao điều đó quan trọng với thỏa thuận?",
    ),
    p(
      "Firm 1's best response is (48 − 12)/2 = 18. At the split it earns (36 − 12) × 12 = 288; after deviating it earns (30 − 12) × 18 = 324. The split does not hold as a one-shot Nash equilibrium.",
      "Phản ứng tốt nhất của doanh nghiệp 1 là (48 − 12)/2 = 18. Khi giữ thỏa thuận, lợi nhuận là (36 − 12) × 12 = 288; nếu tự tăng lượng, lợi nhuận là (30 − 12) × 18 = 324. Cách chia ban đầu không phải cân bằng Nash của trò chơi một lần.",
    ),
    oligopoly(
      "Read the Cournot section on how each firm's residual demand depends on its rival's quantity.",
      "Đọc phần Cournot để xem cầu còn lại của một doanh nghiệp phụ thuộc vào sản lượng đối thủ thế nào.",
    ),
  ),
  "imperfect-bertrand": lesson(
    p(
      "Choose between price and quantity models by their assumptions",
      "Chọn mô hình cạnh tranh giá hay lượng dựa vào giả định",
    ),
    [
      [
        p(
          "Identify what firms choose and what buyers can switch to",
          "Xác định doanh nghiệp chọn gì và khách có thể chuyển sang đâu",
        ),
        p(
          "Cournot treats quantity as the strategic choice. In the simplest Bertrand model firms instead choose prices for identical goods, have the same constant marginal cost, and can each serve the market if they quote the lower price. At a common price above marginal cost, undercutting by a small amount can capture demand while keeping a positive margin. Pricing below marginal cost loses money on incremental sales. These arguments do not establish the same outcome with limited capacity, differentiated goods, or unequal costs.",
          "Trong Cournot, doanh nghiệp chọn sản lượng. Trong Bertrand đơn giản, doanh nghiệp chọn giá cho hàng đồng nhất, cùng có chi phí cận biên không đổi và mỗi bên đủ khả năng phục vụ cả thị trường nếu báo giá thấp hơn. Nếu cùng đặt giá cao hơn chi phí cận biên, giảm giá một chút có thể giành khách mà vẫn lãi trên mỗi đơn vị bán thêm. Giá thấp hơn chi phí cận biên lại làm lỗ trên lượng bán tăng thêm. Không thể áp dụng nguyên kết quả này nếu công suất hạn chế, hàng hóa khác biệt hoặc chi phí hai bên khác nhau.",
        ),
      ],
      [
        p(
          "Use a complete shared baseline",
          "Dùng cùng bộ dữ kiện đã nêu đầy đủ",
        ),
        p(
          "Take market demand P = 60 − Q and two firms with MC = 12. With the Bertrand assumptions and prices that can vary continuously, the symmetric equilibrium price is 12 and total demand is 48. If they divide the market equally at that quote, each sells 24. In the Cournot model with the same demand and cost, each chooses 16 and price is 28; joint-profit maximization gives total 24 and price 36. Those are predictions of three different strategic settings.",
          "Cho cầu thị trường P = 60 − Q và hai doanh nghiệp cùng có MC = 12. Với giả định Bertrand và giá có thể thay đổi liên tục, cân bằng đối xứng có giá 12, tổng cầu 48. Nếu hai bên chia đều khách tại giá đó thì mỗi bên bán 24. Với cùng cầu và chi phí trong mô hình Cournot, mỗi doanh nghiệp chọn 16, giá là 28; nếu tối đa tổng lợi nhuận thì tổng lượng là 24, giá là 36. Đó là dự đoán của ba cách ra quyết định khác nhau.",
        ),
      ],
    ],
    p(
      "Now each firm can supply at most 20 units. At P = 12, how much demand can both firms serve together? Does the original Bertrand result still follow?",
      "Giờ mỗi doanh nghiệp chỉ cung tối đa 20 đơn vị. Tại P = 12, cả hai đáp ứng được bao nhiêu so với lượng cầu? Còn suy ra kết quả Bertrand ban đầu được không?",
    ),
    p(
      "Together they can supply 40 while demand is 48, leaving 8 units unserved. A single undercutting firm also cannot serve everyone. The original argument no longer applies; solving a capacity-constrained price game requires a rule for how unmet demand is allocated.",
      "Hai doanh nghiệp chỉ cung được 40 trong khi lượng cầu là 48, thiếu 8 đơn vị. Riêng một doanh nghiệp hạ giá cũng không phục vụ được toàn bộ khách. Lập luận ban đầu không còn áp dụng; muốn giải trò chơi có giới hạn công suất phải nêu cách phân bổ lượng cầu chưa được đáp ứng.",
    ),
    oligopoly(
      "Read the Bertrand assumptions and compare the strategic choice with the Cournot section.",
      "Đọc các giả định Bertrand rồi so biến mà doanh nghiệp chọn với phần Cournot.",
    ),
  ),
} as const;
