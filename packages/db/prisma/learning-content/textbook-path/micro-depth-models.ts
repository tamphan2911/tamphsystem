import { microTopic } from "./micro-depth-foundations";
import { p } from "./model";

export const microDepthModels = {
  production: [
    microTopic(
      "short-and-long-run",
      "7-4-production-in-the-long-run",
      p(
        "Fixed inputs, scale, and production horizons",
        "Đầu vào cố định, quy mô và thời hạn sản xuất",
      ),
      p(
        "Compare increasing one input with increasing every input in the same proportion.",
        "So sánh tăng một đầu vào với tăng tất cả đầu vào theo cùng tỷ lệ.",
      ),
      p(
        "A production function describes feasible output from a combination of inputs and a given technology. In the short run at least one input is fixed. In the long run the firm can adjust all inputs. These are descriptions of flexibility, not calendar periods.",
        "Hàm sản xuất mô tả sản lượng có thể đạt được từ một tổ hợp đầu vào với công nghệ cho trước. Trong ngắn hạn, ít nhất một đầu vào cố định. Trong dài hạn, doanh nghiệp có thể điều chỉnh mọi đầu vào. Sự phân biệt dựa vào khả năng điều chỉnh, không dựa vào số tháng hay số năm.",
      ),
      p(
        "Marginal product concerns a change in one input while other inputs stay fixed. Returns to scale compare output before and after all inputs are multiplied by the same factor. If output grows more than proportionally, the technology exhibits increasing returns over that comparison.",
        "Sản phẩm cận biên xét việc thay đổi một đầu vào trong khi giữ nguyên các đầu vào còn lại. Hiệu suất theo quy mô so sánh sản lượng trước và sau khi mọi đầu vào cùng tăng theo một tỷ lệ. Nếu sản lượng tăng nhanh hơn tỷ lệ đó, công nghệ có hiệu suất tăng theo quy mô trong phạm vi đang xét.",
      ),
      p(
        "Diminishing marginal product and increasing returns to scale can coexist. Neither statement alone establishes the least-cost input mix; choosing that mix also requires input prices and a target output.",
        "Sản phẩm cận biên giảm dần vẫn có thể đi cùng hiệu suất tăng theo quy mô. Chưa thể dùng riêng kết quả nào để chọn tổ hợp đầu vào ít tốn kém nhất; cần biết thêm giá đầu vào và sản lượng cần đạt.",
      ),
      [
        p(
          "The next worker adds less output when equipment is fixed. Does that show output rises less than proportionally if labor and equipment both double?",
          "Khi thiết bị cố định, người lao động tiếp theo làm sản lượng tăng ít hơn. Điều đó có cho thấy sản lượng tăng chưa đến gấp đôi khi cả lao động và thiết bị cùng tăng gấp đôi không?",
        ),
        p(
          "No. The first finding varies labor alone; the second question changes every input. They concern different comparisons.",
          "Không. Nhận xét đầu chỉ thay đổi lao động, còn câu hỏi sau thay đổi tất cả đầu vào. Đó là hai phép so sánh khác nhau.",
        ),
      ],
    ),
  ],
  costs: [
    microTopic(
      "cost-curves-and-scale",
      "7-5-costs-in-the-long-run",
      p(
        "Short-run cost curves and the long-run choice of scale",
        "Đường chi phí ngắn hạn và lựa chọn quy mô dài hạn",
      ),
      p(
        "Distinguish moving along a plant's cost curve from choosing a different plant.",
        "Phân biệt di chuyển trên đường chi phí của một nhà máy với chọn quy mô nhà máy khác.",
      ),
      p(
        "Average total cost is total cost per unit at a positive output. Marginal cost is the additional cost of more output. A short-run cost curve is conditional on the fixed inputs. Long-run average cost compares the least costly available plant or input mix at each output.",
        "Chi phí bình quân là tổng chi phí chia cho sản lượng dương. Chi phí cận biên là phần chi phí tăng thêm khi tăng sản lượng. Đường chi phí ngắn hạn gắn với các đầu vào cố định. Chi phí bình quân dài hạn lấy mức thấp nhất trong các quy mô hoặc tổ hợp đầu vào có thể chọn ở từng mức sản lượng.",
      ),
      p(
        "When producing the next unit costs less than the current average, it pulls the average down; when it costs more, it pulls the average up. Long-run economies of scale mean average cost falls as output expands after the firm is free to choose all inputs.",
        "Nếu chi phí làm thêm một đơn vị thấp hơn mức bình quân hiện tại, nó kéo mức bình quân xuống; nếu cao hơn, nó kéo mức bình quân lên. Lợi thế kinh tế theo quy mô trong dài hạn nghĩa là chi phí bình quân giảm khi tăng sản lượng và doanh nghiệp được điều chỉnh mọi đầu vào.",
      ),
      p(
        "Falling average cost as a fixed rent is spread over more units is not enough to establish long-run economies of scale. The firm must compare alternatives that allow plant size and other inputs to adjust.",
        "Chi phí bình quân giảm khi tiền thuê cố định được chia cho nhiều đơn vị hơn chưa chứng minh có lợi thế kinh tế theo quy mô trong dài hạn. Cần so sánh các phương án cho phép đổi quy mô nhà máy và điều chỉnh các đầu vào khác.",
      ),
      [
        p(
          "At current output, marginal cost exceeds average total cost. What does that tell us about short-run average cost and long-run scale?",
          "Tại mức sản lượng đang xét, chi phí cận biên lớn hơn chi phí bình quân. Điều đó cho biết gì về chi phí bình quân ngắn hạn và quy mô dài hạn?",
        ),
        p(
          "An extra unit raises the current average. This alone does not tell us how the lowest average cost changes if the firm may select a different plant.",
          "Thêm một đơn vị làm chi phí bình quân hiện tại tăng. Chưa thể biết chi phí bình quân thấp nhất thay đổi ra sao khi doanh nghiệp được chọn quy mô nhà máy khác.",
        ),
      ],
    ),
  ],
  competition: [
    microTopic(
      "competition-output-and-shutdown",
      "8-2-how-perfectly-competitive-firms-make-output-decisions",
      p(
        "Price taking, output, and the shutdown decision",
        "Chấp nhận giá, chọn sản lượng và quyết định tạm ngừng",
      ),
      p(
        "Compare the output condition, the shutdown condition, and the break-even condition.",
        "So sánh điều kiện chọn sản lượng, điều kiện tạm ngừng và điều kiện hòa vốn.",
      ),
      p(
        "A price-taking firm treats the market price as given, so each additional unit sold adds the same revenue. This describes the individual firm's demand, not the market demand curve.",
        "Doanh nghiệp chấp nhận mức giá thị trường cho trước, nên mỗi đơn vị bán thêm mang lại cùng một khoản doanh thu. Điều này mô tả cầu đối với sản phẩm của một doanh nghiệp, không phải đường cầu toàn thị trường.",
      ),
      p(
        "When positive output is worthwhile, an interior choice under the usual cost conditions occurs at price equal to marginal cost on the rising portion of marginal cost. The firm still compares operating with producing nothing. If fixed costs cannot be avoided, operating is worthwhile only when revenue covers variable cost, with indifference at equality.",
        "Nếu đáng sản xuất, tại nghiệm phía trong với dạng chi phí thông thường, doanh nghiệp chọn nơi giá bằng chi phí cận biên trên đoạn chi phí cận biên đang tăng. Doanh nghiệp vẫn phải so sản xuất với không sản xuất. Nếu không tránh được chi phí cố định, chỉ đáng hoạt động khi doanh thu bù được chi phí biến đổi; bằng nhau thì hai phương án cho cùng kết quả.",
      ),
      p(
        "Break-even requires revenue to cover total cost. A loss does not itself imply shutdown now, and the short-run shutdown rule does not decide whether to leave when commitments can be changed.",
        "Hòa vốn đòi hỏi doanh thu bù cả tổng chi phí. Thua lỗ chưa đủ để kết luận phải tạm ngừng ngay. Quy tắc tạm ngừng ngắn hạn cũng không quyết định có nên rời ngành khi đã có thể thay đổi các cam kết chi phí.",
      ),
      [
        p(
          "Price covers average variable cost but not average total cost at the best positive output. With unavoidable fixed costs, why might the firm continue for now?",
          "Giá bù được chi phí biến đổi bình quân nhưng chưa bù được tổng chi phí bình quân tại mức sản lượng dương tốt nhất. Nếu không tránh được chi phí cố định, vì sao doanh nghiệp có thể tiếp tục sản xuất?",
        ),
        p(
          "Operating covers variable cost and contributes toward fixed cost, so the loss is smaller than the unavoidable fixed cost paid under shutdown. The firm is not breaking even.",
          "Hoạt động bù chi phí biến đổi và trang trải được một phần chi phí cố định. Do đó khoản lỗ nhỏ hơn chi phí cố định vẫn phải trả nếu tạm ngừng. Doanh nghiệp chưa hòa vốn.",
        ),
      ],
    ),
  ],
  monopoly: [
    microTopic(
      "barriers-and-monopoly-welfare",
      "9-1-how-monopolies-form-barriers-to-entry",
      p(
        "Barriers to entry and monopoly power",
        "Rào cản gia nhập và quyền lực độc quyền",
      ),
      p(
        "Separate cost advantages, control of key inputs and legal barriers.",
        "Phân biệt lợi thế chi phí, quyền kiểm soát đầu vào thiết yếu và rào cản pháp lý.",
      ),
      p(
        "Market power is the ability to influence price; being the only seller in a relevant market is an extreme case. Entry barriers limit the ability of rivals to respond. Possible barriers include control over an essential input, legal exclusivity, or large economies of scale relative to market demand.",
        "Quyền lực thị trường là khả năng tác động đến giá; là người bán duy nhất trong thị trường đang xét là trường hợp cực đoan. Rào cản gia nhập hạn chế khả năng đối thủ tham gia. Ví dụ gồm quyền kiểm soát đầu vào thiết yếu, quyền khai thác độc quyền theo luật hoặc lợi thế quy mô lớn so với cầu thị trường.",
      ),
      p(
        "A natural monopoly can supply the relevant market demand at lower total cost as one firm than as multiple firms. That cost advantage alone does not make the unregulated price efficient. A single-price seller can restrict output relative to the quantity at which willingness to pay matches marginal cost.",
        "Trong độc quyền tự nhiên, một doanh nghiệp có thể đáp ứng cầu của thị trường với tổng chi phí thấp hơn nhiều doanh nghiệp cùng cung cấp. Lợi thế chi phí này không có nghĩa mức giá khi không điều tiết là hiệu quả. Doanh nghiệp áp một mức giá có thể hạn chế sản lượng so với mức mà người mua sẵn lòng trả đúng bằng chi phí cận biên.",
      ),
      p(
        "Define the relevant market before counting sellers; close substitutes matter. For a natural monopoly, setting price equal to marginal cost may leave revenue below total cost. Cost recovery and efficient output are then distinct issues.",
        "Cần xác định thị trường đang xét trước khi đếm người bán; hàng thay thế gần có thể làm kết luận khác đi. Với độc quyền tự nhiên, đặt giá bằng chi phí cận biên có thể khiến doanh thu không bù tổng chi phí. Khi đó, thu hồi chi phí và đạt sản lượng hiệu quả là hai vấn đề khác nhau.",
      ),
      [
        p(
          "If one network can serve the market more cheaply than two, does that establish that its profit-maximizing price is efficient?",
          "Nếu một mạng phục vụ thị trường với chi phí thấp hơn hai mạng, điều đó có chứng minh giá tối đa hóa lợi nhuận là hiệu quả không?",
        ),
        p(
          "No. The network comparison concerns production cost. Efficiency also depends on whether units whose benefits exceed marginal cost are supplied.",
          "Không. So sánh số mạng chỉ nói về chi phí sản xuất. Hiệu quả còn phụ thuộc vào việc có cung cấp những đơn vị mà lợi ích lớn hơn chi phí cận biên hay không.",
        ),
      ],
    ),
  ],
  imperfect: [
    microTopic(
      "differentiation-and-entry",
      "10-1-monopolistic-competition",
      p(
        "Product differentiation and the role of entry",
        "Khác biệt hóa sản phẩm và vai trò của gia nhập",
      ),
      p(
        "Compare an incumbent firm's pricing power with the effect of free entry on economic profit.",
        "So sánh quyền định giá của doanh nghiệp hiện có với tác động của tự do gia nhập lên lợi nhuận kinh tế.",
      ),
      p(
        "In monopolistic competition, many firms sell products that are close substitutes but not identical. Each faces its own downward-sloping demand, yet customers can switch. In oligopoly, a few firms are important enough that each must consider the likely decisions of its rivals.",
        "Trong cạnh tranh độc quyền, nhiều doanh nghiệp bán sản phẩm có thể thay thế nhau nhưng không giống hệt nhau. Mỗi doanh nghiệp đối mặt với đường cầu riêng dốc xuống, song khách có thể đổi sang hãng khác. Trong độc quyền nhóm, chỉ có một số ít hãng đủ lớn để mỗi hãng phải tính đến quyết định của đối thủ.",
      ),
      p(
        "In the standard model with free entry, positive economic profit attracts rivals. The demand available to an incumbent falls as buyers gain alternatives. Long-run zero economic profit means price covers average total cost at the chosen output; price can still exceed marginal cost.",
        "Trong mô hình chuẩn với tự do gia nhập, lợi nhuận kinh tế dương thu hút đối thủ. Khi người mua có thêm lựa chọn, cầu mà doanh nghiệp hiện có nhận được giảm. Lợi nhuận kinh tế bằng không trong dài hạn nghĩa là giá bù chi phí bình quân tại sản lượng đã chọn; giá vẫn có thể cao hơn chi phí cận biên.",
      ),
      p(
        "The zero-profit prediction is conditional on entry. A differentiated product does not by itself tell us whether entry is easy or whether strategic reactions should be modeled explicitly.",
        "Dự đoán lợi nhuận kinh tế bằng không phụ thuộc vào điều kiện gia nhập. Chỉ biết sản phẩm khác biệt chưa đủ để biết gia nhập có dễ không, hay có cần đưa phản ứng chiến lược của đối thủ vào mô hình không.",
      ),
      [
        p(
          "Can differentiated firms have long-run zero economic profit and still set price above marginal cost?",
          "Doanh nghiệp bán sản phẩm khác biệt có thể có lợi nhuận kinh tế bằng không trong dài hạn mà giá vẫn cao hơn chi phí cận biên không?",
        ),
        p(
          "Yes. Entry can drive price to average total cost at the chosen quantity without making it equal marginal cost. The two cost measures answer different questions.",
          "Có. Gia nhập có thể làm giá bằng chi phí bình quân tại sản lượng được chọn mà không làm giá bằng chi phí cận biên. Hai thước đo chi phí trả lời hai câu hỏi khác nhau.",
        ),
      ],
    ),
  ],
  factors: [
    microTopic(
      "factor-supply-and-rent",
      "14-1-the-theory-of-labor-markets",
      p(
        "Factor supply, outside options, and economic rent",
        "Cung yếu tố sản xuất, lựa chọn thay thế và tô kinh tế",
      ),
      p(
        "Identify the assumptions behind the competitive labor-market baseline before studying other factor markets.",
        "Xác định giả định của mô hình thị trường lao động cạnh tranh trước khi học các thị trường yếu tố khác.",
      ),
      p(
        "A factor market trades the services of labor, land, or capital. In the competitive labor model, firms and workers take the wage as given. A worker's reservation wage is the lowest wage they would accept for the job given their alternatives and conditions.",
        "Thị trường yếu tố sản xuất là nơi giao dịch dịch vụ của lao động, đất đai hoặc vốn. Trong mô hình lao động cạnh tranh, doanh nghiệp và người lao động chấp nhận mức lương thị trường. Mức lương bảo lưu là mức thấp nhất người lao động chấp nhận cho công việc, xét đến điều kiện làm việc và các lựa chọn khác.",
      ),
      p(
        "The supply of a factor to a particular use depends on what it can earn elsewhere. Economic rent is the part of the payment above what is needed to keep the factor in that use. A supply curve that responds little to price can leave a larger share of a payment increase as rent rather than attracting many extra units.",
        "Lượng cung một yếu tố cho một mục đích phụ thuộc vào thu nhập có thể kiếm được ở nơi khác. Tô kinh tế là phần chi trả vượt mức cần để giữ yếu tố đó ở công dụng hiện tại. Khi lượng cung ít phản ứng với giá, tăng mức trả có thể làm tô tăng đáng kể mà không thu hút thêm nhiều đơn vị đầu vào.",
      ),
      p(
        "Specify the use and the time horizon. Total land area may be fixed while the amount offered for one activity can change. Neither a high wage nor a high lease payment alone tells us how much is economic rent.",
        "Cần nêu rõ công dụng và thời hạn đang xét. Tổng diện tích đất có thể cố định trong khi diện tích dành cho một hoạt động vẫn thay đổi. Chỉ biết lương cao hoặc tiền thuê cao chưa đủ để xác định phần tô kinh tế.",
      ),
      [
        p(
          "Why can a higher payment be largely rent when factor supply to a use is fixed?",
          "Vì sao khi lượng cung cho một công dụng cố định, phần tăng chi trả có thể chủ yếu là tô kinh tế?",
        ),
        p(
          "There are no extra units to attract at the higher payment. If the existing units would still be supplied at the previous payment, that extra amount is above the relevant opportunity cost.",
          "Mức trả cao hơn không thu hút thêm đơn vị nào. Nếu các đơn vị hiện có vẫn được cung ứng ở mức trả cũ, phần tăng là khoản vượt chi phí cơ hội của chúng.",
        ),
      ],
    ),
  ],
  review: [
    microTopic(
      "externality-policy-instruments",
      "12-3-market-oriented-environmental-tools",
      p(
        "Policy tools for external costs",
        "Công cụ chính sách đối với chi phí ngoại tác",
      ),
      p(
        "Compare which variable a charge or a permit limit controls directly.",
        "So sánh khoản thu và hạn mức giấy phép theo đại lượng mà mỗi công cụ kiểm soát trực tiếp.",
      ),
      p(
        "A negative externality creates a wedge between private and social marginal cost. An emissions charge sets a price for each unit emitted. A tradable permit scheme sets a maximum covered quantity and lets the permit price adjust as firms exchange permits.",
        "Ngoại tác tiêu cực tạo chênh lệch giữa chi phí tư nhân và chi phí xã hội cận biên. Khoản thu phát thải quy định giá phải trả cho mỗi đơn vị phát thải. Cơ chế giấy phép chuyển nhượng ấn định tổng lượng được phép phát thải trong phạm vi điều chỉnh, còn giá giấy phép thay đổi khi doanh nghiệp mua bán.",
      ),
      p(
        "With a charge, a firm has an incentive to reduce emissions whenever doing so costs less than paying for the next unit. With tradable permits, reducing emissions instead can free a permit for sale. If compliance and exchange work, low-cost reductions tend to occur first under either design.",
        "Khi có khoản thu, doanh nghiệp có động cơ giảm phát thải nếu giảm một đơn vị rẻ hơn nộp tiền cho đơn vị đó. Nếu dùng giấy phép chuyển nhượng, giảm phát thải có thể giúp doanh nghiệp bán lại giấy phép dư. Nếu giám sát và giao dịch hoạt động tốt, cả hai cơ chế đều khuyến khích thực hiện những biện pháp giảm ít tốn kém trước.",
      ),
      p(
        "A charge leaves total emissions uncertain if reduction costs are unknown; a cap leaves the permit price uncertain. When harm depends on location, equal quantities in different locations may not be equivalent. Neither instrument removes the need for measurement and enforcement.",
        "Khi chưa biết chi phí giảm phát thải, khoản thu không bảo đảm trước tổng lượng phát thải; hạn mức thì không ấn định trước giá giấy phép. Nếu thiệt hại tùy địa điểm, cùng lượng phát thải ở hai nơi có thể không gây tác động như nhau. Cả hai công cụ đều cần đo lường và thực thi.",
      ),
      [
        p(
          "Which tool sets the covered quantity directly, and what remains uncertain?",
          "Công cụ nào trực tiếp ấn định lượng phát thải trong phạm vi điều chỉnh và điều gì vẫn chưa biết trước?",
        ),
        p(
          "A binding permit cap limits covered emissions if enforced. The permit price still depends on demand and the cost of reducing emissions.",
          "Hạn mức giấy phép thực sự ràng buộc sẽ giới hạn lượng phát thải nếu được thực thi. Giá giấy phép vẫn phụ thuộc vào cầu và chi phí giảm phát thải.",
        ),
      ],
    ),
  ],
} as const;
