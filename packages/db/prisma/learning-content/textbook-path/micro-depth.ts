import { microDepthFoundations } from "./micro-depth-foundations";
import { microDepthModels } from "./micro-depth-models";
import { microFoundations } from "./micro-foundations";
import { microModels } from "./micro-models";
import { chapterExercises, openStax, p, type TextbookSection } from "./model";

const topics = { ...microDepthFoundations, ...microDepthModels };
type Unit = keyof typeof topics;
type Pair = ReturnType<typeof p>;

const addedChapterChecks: Partial<Record<Unit, TextbookSection["review"]>> = {
  review: [
    [
      p(
        "A price ceiling is followed by lower sales and lower input costs. Can the before-and-after difference in sales identify the effect of the ceiling?",
        "Sau khi áp giá trần, lượng bán giảm và chi phí đầu vào cũng giảm. Có thể dùng chênh lệch lượng bán trước và sau để tách tác động của giá trần không?",
      ),
      p(
        "No. The cost change can shift supply on its own. Use a credible comparison for what sales would have been without the ceiling, accounting for the cost change and other simultaneous changes.",
        "Không. Chi phí thay đổi có thể tự làm dịch chuyển cung. Cần mốc so sánh đáng tin cậy cho lượng bán nếu không có giá trần, có tính đến thay đổi chi phí và các thay đổi cùng lúc.",
      ),
    ],
    [
      p(
        "A pollution charge sends money to the government and firms spend resources on cleaner production. In a welfare comparison, should you treat both payments as resource costs?",
        "Khoản thu ô nhiễm đem tiền về ngân sách, còn doanh nghiệp dùng nguồn lực để sản xuất sạch hơn. Khi so phúc lợi, có nên tính cả hai khoản là chi phí nguồn lực không?",
      ),
      p(
        "No. Charge payments are transfers between firms and the government. Cleaner production uses real resources, and avoided pollution is a real benefit to affected people. Count administration or collection costs separately if they exist.",
        "Không. Tiền thu là khoản chuyển giao giữa doanh nghiệp và ngân sách. Sản xuất sạch hơn dùng nguồn lực thực; ô nhiễm giảm đem lại lợi ích thực cho người bị ảnh hưởng. Nếu có chi phí quản lý hay thu phí thì tính riêng.",
      ),
    ],
  ],
  markets: [
    [
      p(
        "A subsidy increases trade and makes both buyers and sellers better off. Is that enough to conclude that total surplus increased?",
        "Trợ cấp làm lượng giao dịch tăng và cả người mua lẫn người bán đều có lợi hơn. Như vậy đã đủ kết luận tổng thặng dư tăng chưa?",
      ),
      p(
        "No. Count the government's payment and compare the marginal benefits and costs of the extra units. In a competitive market without external benefits, the extra units can cost more to make than buyers value them, even though both traders gain after the transfer.",
        "Chưa. Phải tính cả khoản ngân sách chi và so lợi ích biên với chi phí biên của những đơn vị bán thêm. Trong thị trường cạnh tranh không có lợi ích ngoại tác, các đơn vị bán thêm có thể tốn nhiều chi phí hơn mức người mua sẵn lòng trả, dù hai bên đều có lợi sau khi nhận trợ cấp.",
      ),
    ],
  ],
  consumer: [
    [
      p(
        "At a high price only one of two consumers buys a good. At a lower price both buy it. Why can the market demand curve have a kink even if each consumer's demand falls smoothly while they buy?",
        "Ở mức giá cao chỉ một trong hai người mua hàng. Ở mức giá thấp hơn, cả hai đều mua. Vì sao đường cầu thị trường có thể gãy khúc dù lượng cầu của mỗi người thay đổi đều theo giá trong khoảng họ còn mua?",
      ),
      p(
        "At each price, add only quantities actually chosen at that price. Once the second consumer starts buying, their response also contributes to the market response. The two price ranges need not have the same slope.",
        "Tại mỗi mức giá, chỉ cộng lượng mà từng người chọn mua ở giá đó. Khi người thứ hai bắt đầu mua, phản ứng của họ cũng làm lượng cầu thị trường thay đổi. Hai khoảng giá vì vậy không nhất thiết có cùng độ dốc.",
      ),
    ],
  ],
  production: [
    [
      p(
        "Two input bundles lie on the same isoquant. Must they also lie on the same isocost?",
        "Hai tổ hợp đầu vào cùng nằm trên một đường đồng lượng. Chúng có nhất thiết nằm trên cùng một đường đồng phí không?",
      ),
      p(
        "No. They make the same output but can require different spending at the given input prices. Compare the cost of each bundle before choosing.",
        "Không. Hai tổ hợp làm ra cùng sản lượng nhưng có thể có chi phí khác nhau với mức giá đầu vào đã cho. Cần so chi phí của từng tổ hợp trước khi chọn.",
      ),
    ],
    [
      p(
        "Both inputs double and output doubles. Is it possible that adding labor alone gives successively smaller additions to output?",
        "Khi gấp đôi cả hai đầu vào, sản lượng cũng gấp đôi. Nếu chỉ tăng lao động, sản lượng tăng thêm qua mỗi lần có thể nhỏ dần không?",
      ),
      p(
        "Yes. The first result compares proportional changes in all inputs. The second holds nonlabor inputs fixed, so the two comparisons describe different properties of the same technology.",
        "Có. Phép so thứ nhất thay đổi mọi đầu vào theo cùng tỷ lệ. Phép so thứ hai giữ các đầu vào ngoài lao động cố định. Hai phép so đo hai tính chất khác nhau của cùng một công nghệ.",
      ),
    ],
  ],
  costs: [
    [
      p(
        "The same plant is cheapest at two output levels. Does that rule out economies of scale between those levels?",
        "Một nhà xưởng rẻ nhất ở cả hai mức sản lượng. Điều đó có loại trừ tính kinh tế theo quy mô giữa hai mức không?",
      ),
      p(
        "No. Compare the lowest total cost per unit at each level. It can fall even when the same plant remains cheapest.",
        "Không. Cần so tổng chi phí thấp nhất tính trên mỗi đơn vị ở hai mức sản lượng. Chi phí bình quân vẫn có thể giảm dù không đổi xưởng.",
      ),
    ],
    [
      p(
        "A firm's marginal revenue remains above marginal cost throughout the feasible range. Must it find an output where the two are equal to maximize profit?",
        "Doanh thu cận biên luôn lớn hơn chi phí cận biên trong khoảng sản lượng có thể sản xuất. Muốn tối đa lợi nhuận có bắt buộc tìm mức làm hai đại lượng bằng nhau không?",
      ),
      p(
        "No. Profit rises throughout that range, so among those feasible outputs the highest is best. If another option such as shutdown avoids a separate cost, compare its profit as well.",
        "Không. Lợi nhuận tăng trong cả khoảng nên trong số các mức khả thi đó, mức cao nhất cho lợi nhuận lớn nhất. Nếu có phương án khác như tạm ngừng và nhờ đó tránh được một khoản chi riêng, cần so cả lợi nhuận của phương án ấy.",
      ),
    ],
  ],
  competition: [
    [
      p(
        "Why can a price-taking firm's demand curve be horizontal while the market demand curve slopes down?",
        "Vì sao đường cầu của một doanh nghiệp chấp nhận giá có thể nằm ngang dù đường cầu thị trường dốc xuống?",
      ),
      p(
        "One firm changes its own output at the existing market price. Market demand instead compares purchases by all buyers at different prices.",
        "Một doanh nghiệp thay đổi sản lượng riêng tại mức giá thị trường cho trước. Đường cầu thị trường so lượng mua của tất cả người mua ở các mức giá khác nhau.",
      ),
    ],
    [
      p(
        "An increase in demand attracts entrants, but their arrival also drives up rent. Should the long-run price necessarily return to its earlier level?",
        "Cầu tăng thu hút doanh nghiệp gia nhập, nhưng họ cũng làm tiền thuê mặt bằng tăng. Giá dài hạn có nhất thiết trở lại mức cũ không?",
      ),
      p(
        "No. Entry still changes total supply, but higher rent can raise the minimum sustainable average cost. The return to the original price assumes constant costs as the industry expands.",
        "Không. Gia nhập vẫn làm đổi cung ngành, nhưng tiền thuê cao hơn có thể làm tăng chi phí bình quân thấp nhất. Kết luận giá trở về mức cũ đòi hỏi chi phí không đổi khi ngành mở rộng.",
      ),
    ],
  ],
  monopoly: [
    [
      p(
        "If a monopoly's price falls, is the additional consumer surplus necessarily all newly created surplus?",
        "Khi giá độc quyền giảm, toàn bộ thặng dư tiêu dùng tăng thêm có phải là lợi ích mới tạo ra không?",
      ),
      p(
        "No. On units already sold, a lower price shifts surplus from the seller to buyers. Newly created gains come from additional trades whose willingness to pay exceeds marginal cost, assuming no externalities or other changes.",
        "Không. Trên hàng vốn đã bán, giá thấp hơn chuyển thặng dư từ người bán sang người mua. Lợi ích mới đến từ giao dịch phát sinh thêm có mức sẵn lòng trả cao hơn chi phí cận biên, nếu không có ngoại tác hay thay đổi khác.",
      ),
    ],
    [
      p(
        "A regulator wants a network to charge marginal cost, but at that price it cannot cover fixed costs. Is an efficient usage price enough to keep service running?",
        "Cơ quan điều tiết muốn mạng lưới thu giá bằng chi phí cận biên, nhưng ở giá đó không bù được chi phí cố định. Chỉ có giá sử dụng hiệu quả đã đủ duy trì dịch vụ chưa?",
      ),
      p(
        "No. Usage and long-run funding are separate problems. The regulator must account for how fixed costs are paid, such as a separately funded subsidy or a higher price that can reduce usage.",
        "Chưa. Sử dụng dịch vụ và nguồn tiền duy trì lâu dài là hai vấn đề khác nhau. Phải tính cách trang trải chi phí cố định, chẳng hạn dùng nguồn trợ cấp riêng hoặc đặt giá cao hơn dù lượng sử dụng có thể giảm.",
      ),
    ],
  ],
  imperfect: [
    [
      p(
        "A seller earns zero economic profit but charges more than marginal cost. Which comparisons can both be true?",
        "Một doanh nghiệp có lợi nhuận kinh tế bằng 0 nhưng bán cao hơn chi phí cận biên. Hai phép so nào có thể cùng đúng?",
      ),
      p(
        "Price can equal average total cost and exceed marginal cost. The first compares revenue with total cost; the second compares the buyer price with the cost of a marginal unit.",
        "Giá có thể bằng tổng chi phí bình quân nhưng cao hơn chi phí cận biên. Phép so thứ nhất đối chiếu doanh thu với tổng chi phí; phép so thứ hai đối chiếu giá với chi phí của một đơn vị tăng thêm.",
      ),
    ],
    [
      p(
        "A price cut gives the lower-price firm some new customers, but both firms are capacity constrained. Why is the simplest Bertrand prediction not established?",
        "Hạ giá giúp doanh nghiệp giá thấp có thêm một số khách, nhưng cả hai doanh nghiệp đều bị giới hạn công suất. Vì sao chưa thể suy ra dự đoán của Bertrand đơn giản?",
      ),
      p(
        "The firm cannot automatically serve all customers willing to switch. One must specify who gets served and what the remaining customers do. The ability to undercut is not enough on its own.",
        "Doanh nghiệp không thể mặc nhiên phục vụ mọi khách muốn chuyển sang. Cần biết khách nào mua được và những khách còn lại sẽ làm gì. Chỉ có khả năng hạ giá chưa đủ.",
      ),
    ],
  ],
  factors: [
    [
      p(
        "Total land is fixed, but building permits allow parcels to change from shops to homes. Can the supply of land for homes change?",
        "Tổng diện tích đất cố định, nhưng giấy phép cho phép đổi đất cửa hàng sang nhà ở. Cung đất cho nhà ở có thể thay đổi không?",
      ),
      p(
        "Yes. The total physical stock is unchanged, but a different share can be offered for housing. The curve must describe the specific use being studied.",
        "Có. Tổng quỹ đất không đổi nhưng tỷ lệ đưa vào sử dụng cho nhà ở có thể đổi. Đường cung phải mô tả đúng mục đích sử dụng đang xét.",
      ),
    ],
    [
      p(
        "A competitive wage floor creates excess supply of ten hours. Does that prove ten people are unemployed?",
        "Trong mô hình cạnh tranh, mức lương tối thiểu làm dư cung mười giờ lao động. Có chứng minh được mười người thất nghiệp không?",
      ),
      p(
        "No. Hours and people are different units. You would need to know which workers were affected, their desired and actual hours, and how work was allocated.",
        "Không. Giờ lao động và số người là hai đơn vị khác nhau. Cần biết ai bị ảnh hưởng, họ muốn làm và thực tế làm bao nhiêu giờ, và việc làm được phân bổ thế nào.",
      ),
    ],
  ],
};

const chapters: Record<
  Unit,
  { order: readonly string[]; map: Pair; tryNext: Pair }
> = {
  foundations: {
    order: ["scope-and-models", "budget-set", "production-frontier-efficiency"],
    map: p(
      "Ch. 1: questions and models. Ch. 2: scarcity, budgets and the production frontier. Then use the existing workshop to practice distinguishing positive from normative claims.",
      "Chương 1: câu hỏi kinh tế và mô hình. Chương 2: khan hiếm, ngân sách và đường giới hạn khả năng sản xuất. Sau đó, dùng bài thực hành để phân biệt nhận định thực chứng với nhận định chuẩn tắc.",
    ),
    tryNext: p(
      "In Ch. 1, start with questions on what a model explains. In Ch. 2, choose the questions on budget shifts, opportunity cost and points inside or on the production frontier.",
      "Ở chương 1, chọn câu hỏi về vai trò giải thích của mô hình. Ở chương 2, làm các câu về thay đổi ngân sách, chi phí cơ hội và các điểm nằm trong hoặc trên đường giới hạn khả năng sản xuất.",
    ),
  },
  markets: {
    order: [
      "market-adjustment",
      "price-rules-and-surplus",
      "elasticity-and-slope",
    ],
    map: p(
      "Ch. 3: market schedules and equilibrium, followed by controls and gains from trade. Ch. 5: elasticity and the response of quantities, revenues and tax burdens.",
      "Chương 3: biểu cung, cầu và cân bằng, rồi đến kiểm soát giá và lợi ích từ giao dịch. Chương 5: độ co giãn và mức phản ứng của lượng, doanh thu và gánh nặng thuế.",
    ),
    tryNext: p(
      "Ch. 3 self-checks 2–4 and 7–11 cover assumptions, shifts and price controls. In Ch. 5, use review questions 15–20 for responsiveness and tax burden, then 21–22 to distinguish income from cross-price elasticity.",
      "Câu tự kiểm tra 2–4 và 7–11 ở chương 3 ôn giả định, dịch chuyển và kiểm soát giá. Ở chương 5, dùng câu ôn tập 15–20 để ôn mức độ phản ứng và gánh nặng thuế, rồi làm câu 21–22 để phân biệt độ co giãn theo thu nhập và theo giá chéo.",
    ),
  },
  consumer: {
    order: [
      "marginal-utility",
      "consumer-income-price",
      "consumer-indifference",
    ],
    map: p(
      "Ch. 6: utility and the allocation rule, then income and price effects. Appendix B extends the model to indifference curves, after the main chapter.",
      "Chương 6: lợi ích và cách phân bổ ngân sách, rồi đến ảnh hưởng của thu nhập và giá. Học phần mở rộng về đường bàng quan ở phụ lục B sau nội dung chính.",
    ),
    tryNext: p(
      "Try Ch. 6 review questions 7–10 on marginal utility and the allocation rule, and 11–12 on price and income changes. Use Appendix B to revisit the smooth tangency graph; do not use tangency as a rule for every possible choice.",
      "Làm câu ôn tập 7–10 ở chương 6 về lợi ích cận biên và quy tắc phân bổ chi tiêu, rồi làm câu 11–12 về thay đổi giá và thu nhập. Xem lại hình điểm tiếp xúc trơn trong phụ lục B; không coi tiếp xúc là điều kiện cho mọi lựa chọn.",
    ),
  },
  production: {
    order: ["product-measures", "short-and-long-run"],
    map: p(
      "Ch. 7 §§7.2 and 7.4: first vary one input while keeping another fixed, then vary scale. The existing input-mix material is a course extension and follows those prerequisites.",
      "Chương 7, mục 7.2 và 7.4: trước hết thay đổi một đầu vào và giữ đầu vào khác cố định, rồi xét thay đổi quy mô. Phần chọn tổ hợp đầu vào của khóa học là nội dung mở rộng, học sau hai mục này.",
    ),
    tryNext: p(
      "In Ch. 7, start with review 12–15 and self-check 5 on input horizons and marginal product. After the input-mix extension, use review 24–25 and self-check 6 to explain a change in relative input prices.",
      "Ở chương 7, bắt đầu với câu ôn tập 12–15 và câu tự kiểm tra 5 về thời hạn điều chỉnh đầu vào và sản phẩm cận biên. Sau phần mở rộng về tổ hợp đầu vào, dùng câu ôn tập 24–25 và câu tự kiểm tra 6 để giải thích tác động khi giá tương đối của đầu vào thay đổi.",
    ),
  },
  costs: {
    order: ["avoidable-vs-sunk", "cost-curves-and-scale"],
    map: p(
      "Return to §7.1 for explicit and implicit costs, then compare short-run cost in §7.3 with long-run cost in §7.5. Production measures from the previous section are prerequisites.",
      "Quay lại mục 7.1 để học chi phí hiện và chi phí ẩn, rồi so chi phí ngắn hạn ở mục 7.3 với chi phí dài hạn ở mục 7.5. Cần nắm các thước đo sản xuất ở phần trước.",
    ),
    tryNext: p(
      "Start with Ch. 7 review 9–11 and 17–23 on accounting, economic profit and cost measures. Use review 26–29 for long-run average cost. Then try self-checks 1–4 for calculations and interpretation.",
      "Bắt đầu với câu ôn tập 9–11 và 17–23 ở chương 7 về kế toán, lợi nhuận kinh tế và thước đo chi phí. Dùng câu 26–29 cho chi phí bình quân dài hạn. Sau đó làm câu tự kiểm tra 1–4 để tính và giải thích kết quả.",
    ),
  },
  competition: {
    order: ["competition-output-and-shutdown", "entry-and-exit"],
    map: p(
      "Ch. 8: price taking and output, then the decision to suspend production, then long-run entry and exit. Distinguish all three decisions before using firm and industry diagrams.",
      "Chương 8: chấp nhận giá và chọn sản lượng, rồi quyết định tạm ngừng, sau đó mới xét gia nhập và rời ngành trong dài hạn. Phân biệt ba quyết định trước khi dùng đồ thị doanh nghiệp và ngành.",
    ),
    tryNext: p(
      "Use Ch. 8 review 15–23 to separate price taking, output choice, profit, and shutdown. Then try 24–27 on entry and exit. Explain each decision before using a cost table.",
      "Dùng câu ôn tập 15–23 ở chương 8 để phân biệt chấp nhận giá, chọn sản lượng, lợi nhuận và tạm ngừng. Sau đó làm câu 24–27 về gia nhập và rời ngành. Giải thích từng quyết định trước khi tính bảng chi phí.",
    ),
  },
  monopoly: {
    order: ["barriers-and-monopoly-welfare", "price-and-marginal-revenue"],
    map: p(
      "Ch. 9: barriers to entry before output and pricing. Ch. 11 and the course extension cover regulation and discriminatory pricing after the single-price model.",
      "Chương 9: học rào cản gia nhập trước sản lượng và giá. Chương 11 và phần mở rộng của khóa học đề cập điều tiết và phân biệt giá sau mô hình một mức giá.",
    ),
    tryNext: p(
      "Use Ch. 9 review 7–10 on barriers and 20–24 on output, price, and efficiency. In Ch. 11, choose only the questions on natural-monopoly regulation after reading §11.3.",
      "Dùng câu ôn tập 7–10 ở chương 9 về rào cản và câu 20–24 về sản lượng, giá và hiệu quả. Ở chương 11, chỉ chọn câu về điều tiết độc quyền tự nhiên sau khi đọc mục 11.3.",
    ),
  },
  imperfect: {
    order: ["differentiation-and-entry", "best-responses"],
    map: p(
      "Ch. 10: differentiation and long-run entry before oligopoly and best responses. The quantity and price games later in this unit are separate model extensions.",
      "Chương 10: học khác biệt hóa và gia nhập dài hạn trước độc quyền nhóm và phản ứng tốt nhất. Trò chơi chọn sản lượng và chọn giá ở phần sau là hai mô hình mở rộng riêng.",
    ),
    tryNext: p(
      "Use Ch. 10 review 5–10 for differentiation, entry, and efficiency; then use 11–13 for oligopoly and strategic incentives. For the extension, compare what each firm takes as fixed in Cournot and Bertrand.",
      "Dùng câu ôn tập 5–10 ở chương 10 về khác biệt hóa, gia nhập và hiệu quả; sau đó làm câu 11–13 về độc quyền nhóm và động cơ chiến lược. Ở phần mở rộng, so đại lượng được giữ cố định trong Cournot và Bertrand.",
    ),
  },
  factors: {
    order: ["marginal-revenue-product", "factor-supply-and-rent"],
    map: p(
      "Use Ch. 4 as the labor-market application of supply and demand. Then use §14.1 for the demand for labor and the competitive baseline before extending to land, capital and economic rent.",
      "Dùng chương 4 để xem cách áp dụng cung cầu vào thị trường lao động. Sau đó dùng mục 14.1 để học cầu lao động và mô hình cạnh tranh cơ sở trước khi mở rộng sang đất đai, vốn và tô kinh tế.",
    ),
    tryNext: p(
      "Use the Ch. 4 questions on labor supply, demand and wage floors, not loans. Use Ch. 14 review 12–14 for derived demand and the competitive benchmark, and 22–24 for the monopsony contrast. Apply the capital and land checks separately.",
      "Ở chương 4, chọn câu về cung, cầu lao động và lương tối thiểu, không cần làm phần vốn vay. Dùng câu ôn tập 12–14 ở chương 14 cho cầu phái sinh và mô hình cạnh tranh, rồi dùng câu 22–24 để đối chiếu độc quyền mua lao động. Làm riêng các câu tự kiểm tra về vốn và đất.",
    ),
  },
  review: {
    order: ["private-and-social-cost", "externality-policy-instruments"],
    map: p(
      "Return to Ch. 3 for the competitive baseline. Ch. 12 adds external costs and policy instruments. Read these foundations before assessing the evidence or writing the policy memo.",
      "Ôn chương 3 để nắm mô hình thị trường cạnh tranh làm mốc so sánh. Chương 12 bổ sung chi phí ngoại tác và công cụ chính sách. Đọc phần nền này trước khi đánh giá bằng chứng hoặc viết bản đề xuất chính sách.",
    ),
    tryNext: p(
      "Begin with Ch. 3 review 31–33 on who receives surplus, then use Ch. 12 review 14–17 to add external costs and 20–21 to compare a charge with marketable permits.",
      "Bắt đầu với câu ôn tập 31–33 ở chương 3 về bên nào nhận thặng dư. Sau đó dùng câu 14–17 ở chương 12 để xét thêm chi phí ngoại tác và câu 20–21 để so khoản thu với giấy phép có thể mua bán.",
    ),
  },
};

export const microTextbookDepth = [...microFoundations, ...microModels].map(
  (previous) => {
    const key = previous.moduleId.slice("microeconomics-".length) as Unit;
    const chapter = chapters[key];
    const fresh = topics[key];
    const readings = [
      ...previous.concepts,
      ...fresh.map(({ reading }) => ({ ...reading, after: previous.introKey })),
    ];
    const concepts = chapter.order.map((key) => {
      const reading = readings.find((entry) => entry.key === key);
      if (!reading) throw new Error(`Missing Microeconomics reading: ${key}`);
      return { ...reading, after: previous.introKey };
    });
    if (
      concepts.length !== readings.length ||
      new Set(concepts.map(({ key }) => key)).size !== readings.length
    )
      throw new Error(`Incomplete Microeconomics chapter: ${key}`);
    const next: TextbookSection = {
      ...previous,
      map: chapter.map,
      concepts,
      review: [
        ...previous.review,
        ...fresh.map(({ check }) => check),
        ...(addedChapterChecks[key] ?? []),
      ],
      practiceSource: chapter.tryNext,
      reviewLinks:
        key === "foundations"
          ? [
              openStax(
                "micro",
                "1-review-questions",
                "Ch. 1: Review questions",
              ),
              ...chapterExercises("micro", 2),
            ]
          : previous.reviewLinks,
    };
    return { previous, next };
  },
);
