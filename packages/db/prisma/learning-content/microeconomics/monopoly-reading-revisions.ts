import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const priceSlug =
  "9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price";
const pricingNotes =
  "https://ocw.mit.edu/courses/15-010-economic-analysis-for-business-decisions-fall-2004/resources/prc_disc_and_tar/";
const lab =
  "/courses/microeconomics/sessions/microeconomics-monopoly-lab-monopoly";
const figure = "/api/learn/microeconomics/figures/monopoly";

export const monopolyReadingRevisions = {
  "monopoly-barriers": lesson(
    p(
      "Define the market before identifying a monopoly",
      "Xác định thị trường trước khi kết luận có độc quyền",
    ),
    [
      [
        p(
          "One storefront does not define the market",
          "Một cửa hàng không đủ để xác định cả thị trường",
        ),
        p(
          "A monopoly is the only seller in a relevant market with no close substitutes. The market depends on which products, places, and sellers customers can realistically switch to. Entry barriers help market power persist: a legal right can exclude rivals, control over a key input can block them, and cost advantages can make separate networks uneconomic. Do not infer the type of barrier from the seller count alone.",
          "Doanh nghiệp độc quyền là bên bán duy nhất trong một thị trường liên quan không có hàng thay thế gần. Muốn xác định thị trường, cần xem khách có thể chuyển sang sản phẩm, khu vực hoặc nhà cung cấp nào trong thực tế. Rào cản gia nhập giúp quyền lực thị trường kéo dài: quyền độc quyền theo luật có thể ngăn đối thủ, quyền kiểm soát đầu vào thiết yếu có thể chặn họ, còn chênh lệch chi phí có thể khiến việc xây mạng lưới thứ hai không kinh tế. Chỉ đếm số người bán chưa cho biết loại rào cản.",
        ),
      ],
      [
        p(
          "A natural monopoly is a claim about the cost of serving demand",
          "Độc quyền tự nhiên nói về chi phí đáp ứng nhu cầu",
        ),
        p(
          "In a natural monopoly, one producer can serve relevant demand at lower total cost than splitting the same output among multiple producers. A pipe network with TC = 100 + 2Q costs 180 for 40 units. Two identical networks serving 20 units each cost 280 because the fixed cost is duplicated. This supports using one network, not automatically letting its owner set any retail price. Retail rivalry could still be possible if competitors can share the network on workable terms.",
          "Có độc quyền tự nhiên khi một nhà cung cấp đáp ứng nhu cầu thị trường với tổng chi phí thấp hơn so với chia cùng lượng đó cho nhiều nhà cung cấp. Mạng ống có TC = 100 + 2Q sẽ tốn 180 để cung cấp 40 đơn vị. Hai mạng giống nhau, mỗi mạng phục vụ 20 đơn vị, tốn tổng cộng 280 vì phải trả chi phí cố định hai lần. Điều này giải thích lợi ích của việc dùng một mạng, không có nghĩa chủ mạng nên được đặt bất kỳ giá bán lẻ nào. Vẫn có thể có cạnh tranh bán lẻ nếu các bên dùng chung mạng với điều kiện phù hợp.",
        ),
      ],
    ],
    p(
      "A town has one local seller. Buyers can get the same product delivered cheaply from elsewhere. What should you check before calling the local seller a monopolist?",
      "Một thị trấn chỉ có một cửa hàng tại chỗ. Khách có thể đặt cùng sản phẩm từ nơi khác với phí giao thấp. Cần kiểm tra gì trước khi gọi cửa hàng địa phương là doanh nghiệp độc quyền?",
    ),
    p(
      "Check whether buyers can actually switch at comparable delivered prices, quality, and lead times. If so, the market is wider than the town's storefronts. The seller count inside the town is not enough.",
      "Kiểm tra xem khách có thật sự chuyển được với giá đã gồm giao hàng, chất lượng và thời gian chờ tương đương không. Nếu được, thị trường rộng hơn các cửa hàng trong thị trấn. Đếm số cửa hàng tại chỗ chưa đủ.",
    ),
    book(
      "§9.1",
      "9-1-how-monopolies-form-barriers-to-entry",
      p(
        "Compare natural monopoly with barriers created by law or control of an input.",
        "Phân biệt độc quyền tự nhiên với rào cản do luật hoặc do kiểm soát đầu vào.",
      ),
    ),
  ),
  "monopoly-optimal-price": lesson(
    p(
      "Choose monopoly output with MR and read price on demand",
      "Dùng doanh thu cận biên để chọn sản lượng rồi đọc giá trên đường cầu",
    ),
    [
      [
        p(
          "Marginal revenue is not what each buyer pays",
          "Doanh thu cận biên không phải giá người mua trả",
        ),
        p(
          "A uniform-price monopolist faces market demand. When it lowers price to sell more, it also receives less on the units it would already have sold. That is why marginal revenue lies below price on a downward-sloping demand curve at positive quantity. With P = a − bQ, total revenue is aQ − bQ² and MR = a − 2bQ. For an interior maximum look for MR crossing MC from above, check feasibility and staying open, then read price from demand at the chosen quantity.",
          "Doanh nghiệp độc quyền áp một mức giá đối mặt với đường cầu thị trường. Khi hạ giá để bán thêm, doanh nghiệp cũng thu ít hơn trên những đơn vị vốn bán được trước đó. Vì vậy, với đường cầu dốc xuống và sản lượng dương, doanh thu cận biên thấp hơn giá. Nếu P = a − bQ thì tổng doanh thu là aQ − bQ² và MR = a − 2bQ. Để tìm điểm tối đa nội biên, xét nơi MR cắt MC từ trên xuống, kiểm tra mức đó khả thi và có đáng tiếp tục hoạt động không, rồi đọc giá từ đường cầu tại sản lượng đã chọn.",
        ),
      ],
      [
        p("Find quantity first", "Tìm sản lượng trước"),
        p(
          `With P = 40 − Q and constant MC = 8, marginal revenue is 40 − 2Q. Set it to 8 to get Q = 16. Demand gives P = 24, not 8. With fixed cost 32, economic profit is (24 − 8) × 16 − 32 = 224. [Change demand or costs in the interactive lab](${lab}).`,
          `Với P = 40 − Q và MC không đổi bằng 8, doanh thu cận biên là 40 − 2Q. Cho biểu thức này bằng 8 được Q = 16. Thay vào đường cầu được P = 24, không phải 8. Nếu chi phí cố định là 32, lợi nhuận kinh tế bằng (24 − 8) × 16 − 32 = 224. [Thử thay đổi cầu hoặc chi phí trong bài thực hành tương tác](${lab}).`,
        ),
      ],
    ],
    p(
      "Keep the original demand and raise MC from 8 to 12. Find output and price. Does the price rise by all four units of the cost increase?",
      "Giữ đường cầu ban đầu và tăng MC từ 8 lên 12. Tìm sản lượng và giá mới. Giá có tăng đủ 4 đơn vị như mức tăng chi phí không?",
    ),
    p(
      "Solving 40 − 2Q = 12 gives Q = 14; demand gives P = 26. Quantity falls by 2 and price rises by 2. Full pass-through is not a rule of the model.",
      "Giải 40 − 2Q = 12 được Q = 14; thay vào đường cầu được P = 26. Sản lượng giảm 2 và giá chỉ tăng 2. Không thể mặc định chi phí tăng bao nhiêu thì giá tăng bấy nhiêu.",
    ),
    p(
      "Use the assigned §9.2 excerpt and follow the separate steps for finding output and price.",
      "Dùng trích đoạn mục 9.2 đi kèm, chú ý hai bước riêng để tìm sản lượng và tìm giá.",
    ),
  ),
  "monopoly-welfare": lesson(
    p(
      "Separate monopoly transfers from lost gains from trade",
      "Tách phần thặng dư chuyển giao khỏi lợi ích giao dịch bị mất",
    ),
    [
      [
        p(
          "The seller and society compare different margins",
          "Doanh nghiệp và xã hội so sánh hai đại lượng cận biên khác nhau",
        ),
        p(
          "For a one-price seller, expanding output pays privately when MR exceeds MC. For total surplus with no externalities, the extra unit is worthwhile when its buyer's willingness to pay exceeds the extra resource cost. The two decisions can differ because the price reduction on units already sold is a revenue loss to the seller but a gain to those buyers. A transfer redistributes surplus on traded units; deadweight loss comes from trades that no longer occur despite a positive gain.",
          "Với doanh nghiệp bán một mức giá, làm thêm có lợi riêng khi MR lớn hơn MC. Nếu không có ngoại tác, xét tổng thặng dư thì nên làm thêm khi mức người mua sẵn lòng trả vượt chi phí nguồn lực tăng thêm. Hai quyết định có thể khác nhau vì hạ giá trên những đơn vị đã bán làm doanh nghiệp mất doanh thu nhưng người mua được lợi. Khoản chuyển giao chỉ làm đổi bên nhận thặng dư trên hàng đã bán; tổn thất vô ích là phần lợi ích không còn vì giao dịch có lợi cho cả hai bên đã không xảy ra.",
        ),
      ],
      [
        p("Find the trades that are missing", "Tìm những giao dịch bị bỏ lỡ"),
        p(
          `At P = 40 − Q and MC = 8, the monopolist sells 16 at price 24. The efficient quantity is 32, where willingness to pay equals 8. Lost surplus is ½ × (32 − 16) × (24 − 8) = 128. At monopoly output, consumer surplus is also 128 in this example, but it is a different region: above the price for the units sold, not the lost gains from the units that were not sold.\n\n![The gap between willingness to pay and cost on units above monopoly output is lost surplus](${figure}?lang=en)\n\n[Open full-size figure](${figure}?lang=en)`,
          `Với P = 40 − Q và MC = 8, doanh nghiệp độc quyền bán 16 đơn vị ở giá 24. Sản lượng hiệu quả là 32, nơi mức sẵn lòng trả bằng 8. Thặng dư bị mất bằng ½ × (32 − 16) × (24 − 8) = 128. Trong ví dụ này thặng dư tiêu dùng tại sản lượng độc quyền cũng bằng 128, nhưng đó là vùng khác: phần phía trên giá đối với hàng đã bán, không phải lợi ích mất đi trên hàng chưa bán.\n\n![Phần chênh giữa mức sẵn lòng trả và chi phí trên những đơn vị bán thiếu là thặng dư bị mất](${figure}?lang=vi)\n\n[Mở hình cỡ lớn](${figure}?lang=vi)`,
        ),
      ],
    ],
    p(
      "At Q = 20 in this model, can an extra small increase in output be valuable to society even though the monopolist will not want it? Compare both margins.",
      "Tại Q = 20 trong mô hình, tăng thêm một lượng nhỏ có thể có lợi cho xã hội dù doanh nghiệp độc quyền không muốn tăng không? So sánh hai đại lượng cận biên.",
    ),
    p(
      "Yes. Willingness to pay is 20, so the local gain per unit is 20 − 8 = 12. MR is 40 − 2 × 20 = 0, below MC of 8. The private loss is not evidence that the extra trade wastes resources.",
      "Có. Mức sẵn lòng trả là 20, nên lợi ích ròng trên mỗi đơn vị quanh mức này là 20 − 8 = 12. MR bằng 40 − 2 × 20 = 0, thấp hơn MC là 8. Doanh nghiệp bị thiệt nếu tăng sản lượng không có nghĩa giao dịch thêm làm lãng phí nguồn lực.",
    ),
    book(
      "§9.2",
      priceSlug,
      p(
        "Read the monopoly efficiency comparison; distinguish lost surplus from a change in who receives it.",
        "Đọc phần so sánh hiệu quả của độc quyền; tách thặng dư bị mất khỏi phần chỉ thay đổi bên nhận.",
      ),
    ),
  ),
  "monopoly-discrimination": lesson(
    p(
      "Distinguish price discrimination by how buyers are sorted",
      "Phân biệt các cấp độ phân biệt giá theo cách phân nhóm người mua",
    ),
    [
      [
        p(
          "Sort by willingness to pay, choice, or a known group",
          "Phân theo mức sẵn lòng trả, lựa chọn hoặc nhóm nhận diện được",
        ),
        p(
          "Price discrimination charges different effective prices beyond differences explained by cost. In first-degree discrimination the seller ideally charges each buyer their willingness to pay for each unit. In second-degree discrimination buyers choose among packages or plans; the seller need not know each buyer's type in advance. In third-degree discrimination the seller observes a group identifier and quotes a group-specific price. Effective segmentation requires some market power and limited resale. It does not guarantee higher or lower total surplus in general.",
          "Phân biệt giá là áp các mức giá thực trả khác nhau mà chênh lệch chi phí không giải thích hết. Ở cấp một, trong mô hình lý tưởng người bán thu đúng mức sẵn lòng trả của từng người cho từng đơn vị. Ở cấp hai, người mua tự chọn trong các gói; người bán không cần biết trước từng khách thuộc loại nào. Ở cấp ba, người bán nhận diện được nhóm và báo giá riêng cho nhóm đó. Để duy trì các mức giá khác nhau, người bán cần có quyền lực thị trường và hạn chế được việc mua đi bán lại. Tổng thặng dư không nhất thiết tăng hay giảm trong mọi trường hợp.",
        ),
      ],
      [
        p(
          "Separate group prices from a common marginal cost",
          "Tách giá theo nhóm khỏi chi phí cận biên chung",
        ),
        p(
          "If group A has P = 40 − Q and B has P = 28 − Q, with MC = 8 and no resale, the seller can optimize separately in both groups. Setting each group's MR to 8 gives prices 24 and 18 respectively. These prices need not be equal. If B can freely resell to A, the segmentation assumption breaks down even if the seller observes group certificates.",
          "Nếu nhóm A có P = 40 − Q, nhóm B có P = 28 − Q, MC = 8 và không có mua đi bán lại, người bán có thể chọn mức bán tối ưu riêng cho từng nhóm. Cho MR của mỗi nhóm bằng 8 được giá lần lượt là 24 và 18. Hai giá không cần bằng nhau. Nếu B có thể dễ dàng bán lại cho A thì việc tách nhóm không còn hiệu quả, ngay cả khi người bán kiểm tra được giấy tờ nhận diện nhóm.",
        ),
      ],
    ],
    p(
      "Compare a discount available only with a student ID and a volume discount open to all buyers. Which uses observable groups, and which uses a choice of plans?",
      "So chiết khấu chỉ áp dụng khi có thẻ sinh viên với chiết khấu theo số lượng mà ai cũng có thể chọn. Cơ chế nào dựa vào nhóm quan sát được và cơ chế nào dựa vào gói khách tự chọn?",
    ),
    p(
      "The ID discount uses an observable group (third degree). With a volume menu, buyers self-select (second degree). This classification assumes the discounts are not simply passing on differences in cost.",
      "Giảm giá theo thẻ dùng nhóm nhận diện được (cấp ba). Với giá theo số lượng, khách tự chọn gói (cấp hai). Phân loại này giả định mức giảm không chỉ phản ánh khác biệt về chi phí.",
    ),
    p(
      `[MIT OpenCourseWare: Price discrimination and two-part tariffs](${pricingNotes}). Start with the three sorting mechanisms and the conditions for separating buyers.`,
      `[MIT OpenCourseWare: Phân biệt giá và biểu giá hai phần](${pricingNotes}) (tiếng Anh). Đọc ba cách phân nhóm và các điều kiện để giữ mức giá riêng.`,
    ),
  ),
  "monopoly-pricing-designs": lesson(
    p(
      "Distinguish capacity pricing, access fees, and bundles",
      "Phân biệt giá theo công suất, phí tham gia và bán theo gói",
    ),
    [
      [
        p(
          "Ask what the price varies with",
          "Xem khoản phải trả thay đổi theo yếu tố nào",
        ),
        p(
          "Peak pricing varies by time. A higher peak price can reflect the opportunity cost of scarce capacity, so a peak/off-peak difference is not by itself evidence of discrimination. A two-part tariff combines a fixed access fee with a separate charge per unit: it affects the decision to join separately from how much to use. Bundling offers goods together as a package. Tying goes further by making a purchase conditional on obtaining another good. A mixed bundle can leave stand-alone alternatives available.",
          "Giá cao điểm thay đổi theo thời gian. Giá cao hơn lúc cao điểm có thể phản ánh chi phí cơ hội của công suất khan hiếm, nên chỉ nhìn chênh lệch giá giữa hai khung giờ chưa đủ để kết luận phân biệt giá. Biểu giá hai phần gồm phí tham gia cố định và giá riêng cho mỗi đơn vị sử dụng: quyết định có tham gia hay không tách khỏi quyết định dùng bao nhiêu. Bán theo gói là chào bán nhiều hàng cùng nhau. Bán kèm theo điều kiện là buộc người mua lấy thêm hàng khác mới được mua hàng đang xét. Khi có cả gói lẫn lựa chọn mua lẻ, khách không nhất thiết phải mua kèm.",
        ),
      ],
      [
        p(
          "Separate participation from usage",
          "Tách việc tham gia khỏi lượng sử dụng",
        ),
        p(
          "A customer with demand P = 20 − Q faces a per-unit charge of 4. If they join, they use 16 units and have surplus before the access fee of ½ × 16 × 16 = 128. With no better outside option they will not pay more than 128 for access; at exactly 128 they are indifferent. A fixed fee that one customer will pay need not attract others.",
          "Khách có đường cầu P = 20 − Q và trả 4 mỗi đơn vị. Nếu tham gia, khách dùng 16 đơn vị và có thặng dư trước phí tham gia bằng ½ × 16 × 16 = 128. Nếu không có lựa chọn bên ngoài tốt hơn, khách không trả quá 128 để tham gia; ở đúng 128 thì tham gia hay không đều cho cùng mức lợi ích ròng. Phí một khách chấp nhận chưa chắc phù hợp với các khách khác.",
        ),
      ],
    ],
    p(
      "A service raises only its access fee. For a customer who stays, does the cost of using one more unit change? Who might leave?",
      "Một dịch vụ chỉ tăng phí tham gia. Với khách vẫn sử dụng dịch vụ, chi phí của một đơn vị dùng thêm có đổi không? Ai có thể rời đi?",
    ),
    p(
      "The per-unit charge has not changed. In the simple demand model conditional usage is unchanged. Buyers whose gain before the fee no longer covers it may leave.",
      "Giá trên mỗi đơn vị không đổi. Trong mô hình cầu đơn giản, lượng sử dụng của người tiếp tục tham gia giữ nguyên. Những khách có thặng dư trước phí không còn đủ bù phí có thể rời đi.",
    ),
    p(
      `[MIT OpenCourseWare: Price discrimination and two-part tariffs](${pricingNotes}). Read the two-part tariff section for the two decisions in the example.`,
      `[MIT OpenCourseWare: Phân biệt giá và biểu giá hai phần](${pricingNotes}) (tiếng Anh). Đọc phần biểu giá hai phần để đối chiếu hai quyết định trong ví dụ.`,
    ),
  ),
  "monopoly-regulation": lesson(
    p(
      "Compare a cap or tax by what it changes",
      "So sánh giá trần và thuế theo đại lượng chúng làm thay đổi",
    ),
    [
      [
        p(
          "Distinguish marginal incentives from the decision to stay",
          "Tách động cơ tăng sản lượng khỏi quyết định tiếp tục hoạt động",
        ),
        p(
          "A per-unit tax raises the private cost of selling another unit. A flat tax independent of quantity changes profit, not marginal cost, so the best positive output is unchanged if the firm stays. It can still change whether the firm participates when tax must be paid to operate. A binding price cap changes the revenue schedule. It may raise output relative to unregulated monopoly but is not guaranteed to do so. A cap below variable cost or a cap that cannot fund ongoing fixed costs can make service unsustainable.",
          "Thuế trên mỗi đơn vị làm tăng chi phí riêng khi bán thêm một đơn vị. Thuế cố định không phụ thuộc sản lượng làm đổi lợi nhuận chứ không làm đổi chi phí cận biên, nên nếu doanh nghiệp vẫn hoạt động thì mức sản lượng dương tốt nhất không đổi. Thuế vẫn có thể làm doanh nghiệp rời thị trường nếu phải nộp mới được hoạt động. Giá trần có tác động sẽ làm biểu doanh thu thay đổi. Sản lượng có thể tăng so với độc quyền không điều tiết, nhưng không bảo đảm. Nếu mức trần không đủ bù chi phí biến đổi hoặc không đủ trang trải các khoản cố định cần duy trì, doanh nghiệp có thể không tiếp tục cung cấp dịch vụ.",
        ),
      ],
      [
        p(
          "Compare equivalent revenue at one outcome, not equivalent incentives",
          "Thu ngân sách bằng nhau tại một kết quả không có nghĩa động cơ như nhau",
        ),
        p(
          "At P = 40 − Q and MC = 8, the unrestricted monopoly sells 16 at 24. A tax of 4 per unit makes private MC 12; output falls to 14, price rises to 26, and tax revenue is 56. A fixed tax of 56 leaves output at 16 and price at 24 if the firm stays. With no tax, a cap of 20 permits selling up to 20 units while earning 20 per additional unit; just beyond 20, MR on demand is below 8. The best positive quantity is 20, assuming the firm stays.",
          "Với P = 40 − Q và MC = 8, doanh nghiệp chưa bị điều tiết bán 16 đơn vị ở giá 24. Thuế 4 mỗi đơn vị nâng MC mà doanh nghiệp phải chịu lên 12: lượng giảm còn 14, giá tăng lên 26, ngân sách thu 56. Nếu thu cố định 56, lượng vẫn là 16 và giá vẫn là 24 với điều kiện doanh nghiệp tiếp tục hoạt động. Khi không có thuế, giá trần 20 cho phép bán tới 20 đơn vị và thu 20 cho mỗi đơn vị tăng thêm trong đoạn đó. Ngay sau 20, MR trên đường cầu thấp hơn 8. Vì vậy, nếu doanh nghiệp vẫn cung cấp, mức sản lượng dương tốt nhất là 20.",
        ),
      ],
    ],
    p(
      "A natural monopoly's fixed cost must be funded over time. Its marginal cost is below its average total cost at the desired output. Would a price equal to marginal cost cover total cost? What trade-off does average-cost pricing introduce?",
      "Một doanh nghiệp độc quyền tự nhiên cần nguồn thu để trang trải chi phí cố định về lâu dài. Tại sản lượng mong muốn, chi phí cận biên thấp hơn tổng chi phí bình quân. Đặt giá bằng chi phí cận biên có đủ bù tổng chi phí không? Đặt giá bằng chi phí bình quân có đánh đổi gì?",
    ),
    p(
      "No. At that output, price times quantity is below total cost. Average-cost pricing can cover costs, but the higher price can exclude buyers who value units above marginal cost and below the regulated price. Funding the gap separately is another policy choice.",
      "Không. Tại lượng đó, giá nhân sản lượng thấp hơn tổng chi phí. Giá bằng chi phí bình quân có thể bù đủ chi phí, nhưng mức giá cao hơn có thể khiến những khách sẵn lòng trả trên chi phí cận biên và dưới giá điều tiết không mua nữa. Dùng nguồn khác để bù phần thiếu là một lựa chọn chính sách khác.",
    ),
    book(
      "§11.3",
      "11-3-regulating-natural-monopolies",
      p(
        "Focus on why marginal-cost and average-cost pricing yield different outcomes. The tax comparison above is a separate application of the monopoly model.",
        "Chú ý vì sao định giá theo chi phí cận biên và theo chi phí bình quân dẫn đến kết quả khác nhau. Phần so thuế ở trên là ứng dụng riêng của mô hình độc quyền.",
      ),
    ),
  ),
} as const;
