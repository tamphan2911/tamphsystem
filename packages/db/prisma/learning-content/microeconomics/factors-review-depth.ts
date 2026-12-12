import { t, visual, type ChapterReading } from "./textbook-visual-model";

export const factorsReviewDepth: Readonly<Record<string, ChapterReading>> = {
  "factors-textbook-marginal-revenue-product-v1": {
    theory: [
      [
        t(
          "Labor demand is derived from output demand",
          "Cầu lao động bắt nguồn từ cầu sản phẩm",
        ),
        t(
          "Firms hire labor because the services of workers help produce output that earns revenue. Marginal product of labor (MPL) measures extra physical output from an extra unit of labor, holding other inputs fixed. Marginal revenue product of labor (MRP) measures the change in revenue from that extra labor. In a continuous model, MRP = MPL × MR. If the firm takes the output price as given, MR = P and this is also the value of the marginal product, MPL × P. If selling additional output requires lowering the price, use marginal revenue rather than multiplying by price alone.",
          "Doanh nghiệp thuê lao động vì công việc của họ giúp tạo ra sản phẩm đem lại doanh thu. Sản phẩm cận biên của lao động (MPL) là lượng sản phẩm tăng thêm khi thêm một đơn vị lao động và giữ nguyên các đầu vào khác. Doanh thu sản phẩm cận biên của lao động (MRP) là phần doanh thu tăng thêm nhờ đơn vị lao động đó. Trong mô hình liên tục, MRP = MPL × MR. Nếu doanh nghiệp chấp nhận giá đầu ra, MR = P và MRP cũng bằng giá trị sản phẩm cận biên, MPL × P. Nếu để bán thêm phải giảm giá, dùng doanh thu cận biên thay vì chỉ nhân với giá bán.",
        ),
      ],
      [
        t(
          "Compare incremental revenue with incremental hiring cost",
          "So doanh thu tăng thêm với chi phí thuê thêm",
        ),
        t(
          "Marginal factor cost is the extra cost of hiring another unit. For a wage-taking firm with no other incremental labor costs, it is the wage per unit of labor. Hire additional units while MRP exceeds that cost. With diminishing MRP, stop before the next unit adds less revenue than it costs; at equality adjacent discrete options may tie. A large employer facing upward-sloping labor supply may have to raise wages for existing workers to hire another one; marginal factor cost can then exceed the wage. In every case, compare values in the same money units and period.",
          "Chi phí yếu tố cận biên là khoản tăng thêm khi thuê thêm một đơn vị đầu vào. Với doanh nghiệp chấp nhận lương thị trường và không có khoản chi nào khác phát sinh khi thuê, chi phí đó bằng lương trên một đơn vị lao động. Nên thuê thêm khi MRP vượt chi phí này. Nếu MRP giảm dần, dừng trước đơn vị đem lại doanh thu tăng thêm thấp hơn chi phí thuê; nếu hai khoản bằng nhau thì hai phương án liền kề có thể ngang nhau. Doanh nghiệp lớn gặp cung lao động dốc lên có thể phải nâng lương cả người đang làm để tuyển thêm người; khi đó chi phí yếu tố cận biên có thể cao hơn lương. Luôn so các khoản theo cùng đơn vị tiền và cùng kỳ.",
        ),
      ],
      [
        t(
          "A wage change and a productivity change do different things",
          "Lương thay đổi khác với năng suất thay đổi",
        ),
        t(
          "A different wage moves a wage-taking firm's choice along a given hiring schedule. Higher output prices can raise MRP at each level of employment and shift labor demand. Technology can raise the marginal product of one kind of labor while replacing another. Distinguish the worker's physical contribution from the price consumers pay for output, and an individual firm's conditional demand from an economy-wide change in employment.",
          "Đối với doanh nghiệp chấp nhận lương, mức lương khác làm lựa chọn dịch dọc biểu cầu lao động hiện có. Giá đầu ra cao hơn có thể làm MRP tăng ở mỗi mức sử dụng lao động và dịch chuyển đường cầu. Công nghệ có thể làm sản phẩm cận biên của nhóm lao động này tăng nhưng thay thế nhóm khác. Hãy phân biệt lượng sản phẩm người lao động làm thêm với giá người mua trả, và phân biệt cầu có điều kiện của một doanh nghiệp với thay đổi việc làm trên toàn nền kinh tế.",
        ),
      ],
    ],
    illustration: t(
      `A price-taking firm sells each unit for 3 money units. All workers are hired for the same shift, other inputs are fixed, and the wage per worker per shift is 14. Read across a row before deciding which hire pays.\n\n${visual("hiring-schedule")}`,
      `Doanh nghiệp chấp nhận giá bán 3 đơn vị tiền mỗi sản phẩm. Mọi người cùng làm một ca, các đầu vào khác giữ nguyên, lương mỗi người mỗi ca là 14. Hãy đọc ngang từng dòng trước khi quyết định có nên thuê đến người đó không.\n\n${visual("hiring-schedule")}`,
    ),
    practice: [
      t(
        "If the wage stays 14 but the output price rises from 3 to 4, how many workers are hired? Has the firm moved along its old labor demand schedule?",
        "Lương vẫn là 14 nhưng giá đầu ra tăng từ 3 lên 4. Doanh nghiệp thuê mấy người? Có phải chỉ dịch dọc biểu cầu lao động cũ không?",
      ),
      t(
        "The successive MRP values become 40, 28, 16 and 8; three workers are hired. MRP has risen at every row, shifting demand rather than moving along the old schedule.",
        "MRP lần lượt thành 40, 28, 16 và 8 nên doanh nghiệp thuê ba người. MRP tăng ở tất cả các dòng, tức cầu lao động đã dịch chứ không chỉ di chuyển dọc đường cũ.",
      ),
    ],
  },
  "factors-textbook-factor-supply-and-rent-v1": {
    theory: [
      [
        t(
          "Define the service and its next-best use",
          "Xác định dịch vụ đầu vào và phương án thay thế tốt nhất",
        ),
        t(
          "Factor markets trade the use of labor, land and productive capital. A machine's rental payment for one month purchases its services, not ownership of the asset. Transfer earnings are the minimum payment needed to keep an input in the use being studied. For a worker, the reservation wage depends on other job offers, benefits, commuting and the value of time not spent at that job. For a site, compare what it could earn in alternative permitted uses, net of relevant costs. State the use and the period; the alternatives can change over time.",
          "Thị trường yếu tố sản xuất là nơi giao dịch quyền sử dụng lao động, đất đai hay tư liệu sản xuất. Tiền thuê máy một tháng là khoản trả để dùng máy, không phải để sở hữu máy. Khoản thu nhập tối thiểu để giữ một đầu vào ở công dụng đang xét là mức bù cho phương án thay thế tốt nhất. Với người lao động, mức lương thấp nhất họ chấp nhận phụ thuộc vào việc khác có thể làm, phúc lợi, đi lại và giá trị thời gian không dành cho công việc này. Với mặt bằng, hãy so thu nhập ròng có thể nhận từ công dụng hợp pháp khác. Nêu rõ công dụng và kỳ tính vì các lựa chọn có thể đổi theo thời gian.",
        ),
      ],
      [
        t(
          "Why the quantity supplied can respond differently",
          "Vì sao lượng cung phản ứng khác nhau?",
        ),
        t(
          "A higher wage makes an hour of leisure more costly in forgone income, encouraging more work through substitution. It also raises purchasing power; if leisure is a normal good, that income effect can encourage less work. For a market or occupation, entry, training, relocation, and movement between employers also matter. Total land area can be fixed while land offered to one activity expands. The relevant supply elasticity depends on how narrowly the use is defined and how much time suppliers have to adjust.",
          "Lương cao hơn làm một giờ nghỉ có chi phí cơ hội lớn hơn vì bỏ qua nhiều thu nhập hơn; hiệu ứng thay thế có xu hướng khuyến khích làm thêm. Lương cao cũng làm sức mua tăng. Nếu thời gian nghỉ là một hàng hóa thông thường, hiệu ứng thu nhập có thể khiến người lao động muốn nghỉ nhiều hơn. Với cả thị trường hay một nghề, còn phải xét gia nhập nghề, đào tạo, chuyển nơi ở và đổi chỗ làm. Tổng diện tích đất có thể cố định nhưng diện tích cho một hoạt động vẫn tăng được. Độ co giãn cung phụ thuộc vào việc ta khoanh công dụng hẹp đến đâu và bên cung có bao lâu để điều chỉnh.",
        ),
      ],
      [
        t(
          "Economic rent is the amount above the threshold",
          "Tô kinh tế là phần vượt mức tối thiểu",
        ),
        t(
          "Subtract transfer earnings from actual factor income to find economic rent. A high payment may contain little rent if the input has nearly as good an alternative. Conversely, an input with no valuable alternative could receive mostly rent. In a competitive supply diagram, the supply schedule shows the minimum payment needed for successive units in this use, and the area above that schedule and below the market payment represents aggregate rent. The contractual rent paid on a lease is not automatically all economic rent.",
          "Lấy khoản thực nhận trừ mức tối thiểu để giữ yếu tố ở công dụng đang xét sẽ ra tô kinh tế. Mức trả cao có thể chỉ chứa ít tô nếu đầu vào có phương án khác gần tốt bằng. Ngược lại, khi phương án thay thế gần như không mang lại gì, phần lớn khoản trả có thể là tô. Trên đồ thị cung cạnh tranh, đường cung biểu diễn mức trả tối thiểu để đưa từng đơn vị đầu vào vào công dụng đó; diện tích trên đường cung và dưới đường mức trả thị trường là tổng tô. Tiền thuê theo hợp đồng không tự động là tô kinh tế toàn bộ.",
        ),
      ],
    ],
    illustration: t(
      `The same monthly payment can include very different amounts of rent. The table assumes all amounts are net and refer to the same month.\n\n${visual("factor-rent-table")}`,
      `Cùng mức trả mỗi tháng có thể chứa phần tô rất khác nhau. Bảng dùng các khoản ròng và tính cho cùng một tháng.\n\n${visual("factor-rent-table")}`,
    ),
    practice: [
      t(
        "A site earns 18 in its current use. Its best alternative rises from 12 to 17 while the current payment stays at 18. By how much does measured economic rent change?",
        "Một mặt bằng nhận 18 ở công dụng hiện tại. Phương án thay thế tốt nhất tăng từ 12 lên 17, còn khoản đang nhận vẫn là 18. Tô kinh tế thay đổi bao nhiêu?",
      ),
      t(
        "Rent falls from 6 to 1, a decline of 5. The payment is unchanged, but the opportunity cost of keeping the site there is higher.",
        "Tô giảm từ 6 còn 1, tức giảm 5. Khoản thực nhận không đổi nhưng chi phí cơ hội của việc giữ mặt bằng ở công dụng cũ đã tăng.",
      ),
    ],
  },
  "review-textbook-private-and-social-cost-v1": {
    theory: [
      [
        t(
          "An external cost falls outside the transaction",
          "Chi phí ngoại tác rơi vào người ngoài giao dịch",
        ),
        t(
          "A negative externality exists when a decision imposes a real cost on others that is not reflected in the decision-maker's incentives. Identify the activity, who bears the harm and why it is not priced into the transaction. A competitor's lost sales or a payment from one party to another is not automatically an external cost in this model. Look for an omitted real effect, such as resources used for cleanup or damage to people who were not party to the exchange.",
          "Ngoại tác tiêu cực xảy ra khi một quyết định gây chi phí thực cho người khác nhưng người ra quyết định không phải tính đủ chi phí đó. Hãy xác định hoạt động nào gây ra tác động, ai chịu thiệt và vì sao thiệt hại chưa phản ánh vào giá giao dịch. Đối thủ mất doanh số, hoặc bên này chuyển tiền cho bên kia, không tự động là chi phí ngoại tác trong mô hình này. Hãy tìm tác động thực bị bỏ sót, chẳng hạn nguồn lực phải dùng để dọn ô nhiễm hoặc thiệt hại của người không tham gia mua bán.",
        ),
      ],
      [
        t(
          "Compare marginal private and social cost",
          "So chi phí tư nhân và xã hội cận biên",
        ),
        t(
          "Marginal private cost (MPC) is the extra cost of the next unit borne by the producer in the standard diagram. Marginal damage (MD) is the additional harm that unit causes to others. Marginal social cost is MSC = MPC + MD. Total harm is not the vertical gap between the curves: the gap gives harm per extra unit at that quantity. Aggregate harm over a range is the accumulated gap; it is a rectangle only when the gap is constant over the range.",
          "Chi phí tư nhân cận biên (MPC) là chi phí doanh nghiệp chịu khi sản xuất thêm một đơn vị trong sơ đồ chuẩn. Thiệt hại cận biên (MD) là thiệt hại mà đơn vị đó gây thêm cho người khác. Chi phí xã hội cận biên bằng MSC = MPC + MD. Khoảng cách theo chiều đứng giữa hai đường không phải tổng thiệt hại. Nó chỉ cho biết thiệt hại do một đơn vị tăng thêm tại mức lượng đang xét. Muốn tính thiệt hại trên cả một khoảng sản lượng phải cộng dồn phần chênh; chỉ khi chênh lệch không đổi thì diện tích mới là hình chữ nhật.",
        ),
      ],
      [
        t(
          "Market equilibrium and efficiency answer different questions",
          "Cân bằng thị trường và hiệu quả trả lời hai câu hỏi khác nhau",
        ),
        t(
          "In a competitive market with no other distortions, private plans balance where marginal benefit equals MPC. If there is no benefit spillover, the efficient interior quantity is where marginal benefit equals MSC. When marginal damage is positive, benefit falls with output and social cost rises, private equilibrium produces too much relative to that benchmark. That is not a claim that efficient output must be zero. Nor does the surplus comparison determine who should bear the cost of a change; report efficiency and distribution separately.",
          "Trong thị trường cạnh tranh không có sai lệch nào khác, lượng giao dịch tư nhân cân bằng tại nơi lợi ích cận biên bằng MPC. Nếu không có lợi ích lan sang người ngoài giao dịch, mức sản lượng hiệu quả ở phía trong là nơi lợi ích cận biên bằng MSC. Khi thiệt hại cận biên dương, lợi ích cận biên giảm còn chi phí xã hội cận biên tăng theo sản lượng, cân bằng tư nhân cho lượng cao hơn mốc hiệu quả đó. Điều này không có nghĩa sản lượng hiệu quả phải bằng 0. So tổng thặng dư cũng không cho biết ai nên chịu chi phí của thay đổi; cần trình bày riêng hiệu quả và phân phối.",
        ),
      ],
    ],
    illustration: t(
      `This example has marginal benefit MB = 20 − Q, private cost MPC = 2 + Q, and constant damage MD = 4. Trace both intersections and read each quantity on the horizontal axis.\n\n${visual("external-cost-wedge")}`,
      `Ví dụ giả định có lợi ích cận biên MB = 20 − Q, chi phí tư nhân cận biên MPC = 2 + Q và thiệt hại cận biên không đổi MD = 4. Tìm cả hai giao điểm rồi đọc sản lượng trên trục ngang.\n\n${visual("external-cost-wedge")}`,
    ),
    practice: [
      t(
        "If marginal damage rises from 4 to 6 and all private schedules stay fixed, find private and efficient output again. Which one responds?",
        "Nếu thiệt hại cận biên tăng từ 4 lên 6 còn các đường tư nhân giữ nguyên, tìm lại sản lượng tư nhân và sản lượng hiệu quả. Mức nào đổi?",
      ),
      t(
        "Private output remains 9. Equate 20 − Q with 8 + Q to obtain efficient output of 6 instead of 7. Only the social calculation changes because the damage is still unpriced.",
        "Sản lượng tư nhân vẫn là 9. Cho 20 − Q bằng 8 + Q, được sản lượng hiệu quả là 6 thay vì 7. Chỉ phép tính xã hội đổi vì thiệt hại vẫn chưa tính vào giá.",
      ),
    ],
  },
  "review-textbook-externality-policy-instruments-v1": {
    theory: [
      [
        t(
          "Standards, fees, and permits control different variables",
          "Tiêu chuẩn, phí và giấy phép kiểm soát những đại lượng khác nhau",
        ),
        t(
          "A performance standard sets a limit or minimum requirement for each regulated source. An emissions fee sets the cost of emitting another unit; total emissions depend on how sources respond. A cap-and-trade system issues allowances up to a covered aggregate limit, requires a permit for each measured unit emitted, and permits trading; the market sets the permit price. A nonbinding cap need not determine actual emissions, and an intensity rule per unit of production is not a fixed cap on total emissions.",
          "Tiêu chuẩn kết quả đặt giới hạn hoặc yêu cầu tối thiểu cho từng nguồn được quản lý. Phí phát thải ấn định khoản phải trả cho một đơn vị phát thải thêm; tổng lượng còn tùy cách các nguồn phản ứng. Hệ thống hạn mức và mua bán giấy phép cấp giấy phép theo tổng giới hạn, đòi hỏi mỗi đơn vị phát thải đo được phải có giấy phép tương ứng, và cho phép các bên mua bán. Giá giấy phép do thị trường xác định. Hạn mức không thực sự ràng buộc chưa chắc quyết định lượng phát thải thực tế. Quy định phát thải tính theo từng đơn vị sản phẩm cũng không phải giới hạn cố định cho tổng phát thải.",
        ),
      ],
      [
        t(
          "Cost-effective abatement compares cost at the margin",
          "Muốn giảm phát thải ít tốn kém, hãy so chi phí cận biên",
        ),
        t(
          "Marginal abatement cost is the cost of the next unit of reduction. A firm facing a fee can save that fee by reducing a unit; with tradable permits it can avoid buying a permit or sell a permit it already has. At the same fee or competitive permit price, sources tend to make low-cost reductions first; costs at the margin tend to equalize for sources with interior choices. A uniform per-source reduction can instead impose an expensive reduction on one source while missing a cheap one elsewhere. A cost-effective allocation takes the total reduction as given; setting that total to balance harm and cost is a separate problem.",
          "Chi phí giảm phát thải cận biên là khoản tốn thêm để giảm thêm một đơn vị. Khi có phí, giảm một đơn vị giúp doanh nghiệp tránh nộp phí cho đơn vị đó. Khi giấy phép mua bán được, doanh nghiệp có thể khỏi mua một giấy phép hoặc bán giấy phép đang có. Với cùng mức phí hoặc giá giấy phép do cạnh tranh xác định, các bên có xu hướng giảm ở nơi ít tốn kém trước. Chi phí cận biên có xu hướng bằng nhau ở những nguồn còn có thể tăng hoặc giảm mức cắt giảm. Nếu bắt mọi nguồn cắt bằng nhau, có thể bắt một nguồn làm phần tốn kém trong khi bỏ qua phần giảm rẻ hơn ở nguồn khác. Phân bổ sao cho ít tốn kém nhất là bài toán với tổng lượng giảm đã cho; chọn tổng mức giảm để cân bằng chi phí với thiệt hại là bài toán khác.",
        ),
      ],
      [
        t(
          "Measurement, uncertainty and location change the comparison",
          "Cần xét đo lường, bất định và địa điểm",
        ),
        t(
          "When reduction costs are uncertain, a fee makes the price known but leaves total reduction uncertain; a binding, enforced cap fixes the maximum covered quantity but leaves the permit price uncertain. Either policy needs credible measurement and penalties. Where equal emissions do different damage by location or time, a single undifferentiated fee or freely traded allowance may not lead to the lowest social damage. Finally, the initial allocation of permits and the use of fee revenue affect who pays even when two instruments achieve the same total reduction.",
          "Khi chưa biết chi phí giảm phát thải, phí cho biết trước giá mỗi đơn vị nhưng không bảo đảm tổng mức giảm. Hạn mức có hiệu lực và được thực thi giới hạn tổng lượng trong phạm vi quản lý nhưng chưa cho biết giá giấy phép. Cả hai đều cần đo lường đáng tin cậy và chế tài. Nếu cùng lượng xả nhưng thiệt hại khác nhau theo nơi hoặc thời điểm, một mức phí chung hay giấy phép đổi tự do có thể không giảm thiệt hại xã hội tốt nhất. Cách cấp giấy phép ban đầu và cách dùng nguồn thu phí cũng ảnh hưởng đến ai chịu chi phí, kể cả khi hai công cụ cho cùng tổng mức giảm.",
        ),
      ],
    ],
    illustration: t(
      `Use the comparison table to distinguish a known price, a known aggregate limit, and a requirement placed on each individual source.\n\n${visual("policy-instruments")}`,
      `Dùng bảng để phân biệt ba điều: biết trước giá, biết trước tổng hạn mức, và đặt yêu cầu riêng lên từng nguồn phát thải.\n\n${visual("policy-instruments")}`,
    ),
    practice: [
      t(
        "One extra unit of reduction costs source A 3 and source B 9. With a fee of 5 per unit of emissions, does either source choose that reduction? Does this tell you the market-wide total?",
        "Giảm thêm một đơn vị tốn nguồn A 3 và nguồn B 9. Nếu phí phát thải là 5 mỗi đơn vị, nguồn nào chọn giảm? Có thể từ đó biết tổng lượng giảm của cả thị trường không?",
      ),
      t(
        "A reduces because it spends 3 to avoid paying 5. B pays because its reduction costs 9. These two marginal decisions do not identify total reduction; that requires the remaining cost schedules and coverage.",
        "A giảm vì chỉ tốn 3 để tránh nộp 5. B nộp phí vì giảm sẽ tốn 9. Hai quyết định cận biên chưa cho biết tổng mức giảm. Muốn tính tổng còn cần các mức chi phí còn lại và phạm vi áp dụng.",
      ),
    ],
  },
};
