import { node, p, value } from "../lesson-figures/model";
import { section, type Clinic } from "./model";

const book = {
  label: p(
    "Advances in Crowdfunding: open-access textbook",
    "Advances in Crowdfunding: Giáo trình truy cập mở",
  ),
  url: "https://link.springer.com/book/10.1007/978-3-030-46309-0",
};

export const crowdClinics = [
  {
    key: "campaign-payout",
    module: "crowdfunding-and-crowd-markets-crowd-financing-models",
    lesson: "textbook-threshold-release-and-delivery-v1",
    title: p(
      "A campaign meets its target. Can it deliver?",
      "Chiến dịch đạt mục tiêu. Có đủ tiền để giao phần thưởng không?",
    ),
    opening: p(
      "Distinguish the campaign target, actual collections, net payout and delivery budget. Use Kickstarter terms as a platform comparison, not as rules for Vietnamese campaigns.",
      "Phân biệt mục tiêu gọi vốn, tiền thực thu, tiền thực nhận và ngân sách giao phần thưởng. Dùng điều khoản Kickstarter để đối chiếu cách một nền tảng vận hành, không coi đó là quy định cho chiến dịch tại Việt Nam.",
    ),
    theory: [
      section(
        p("Two separate tests", "Hai phép kiểm tra khác nhau"),
        p(
          "A funding rule controls whether a platform collects or releases contributions. In a reward-based all-or-nothing campaign, the goal and deadline define whether collection proceeds; a flexible arrangement may release less than the target if its exact terms say so. The delivery test asks whether cash after unsuccessful payments and fees covers the promised work. The platform's threshold does not substitute for a cost and timing estimate.",
          "Quy tắc gọi vốn quyết định khi nào nền tảng thu hoặc giải ngân tiền đóng góp. Với chiến dịch đổi phần thưởng theo cơ chế chỉ thu tiền nếu đạt mục tiêu, số tiền mục tiêu và hạn chót quyết định việc thu tiền. Gọi vốn linh hoạt có thể giải ngân dưới mục tiêu nếu điều khoản cho phép. Kiểm tra khả năng giao hàng lại là câu hỏi khác: tiền còn lại sau các khoản thanh toán không thành công và các loại phí có đủ thực hiện cam kết không? Không thể lấy việc đạt mục tiêu thay cho dự toán chi phí và lịch chi tiền.",
        ),
      ),
      section(
        p(
          "Budget against cash actually collected",
          "Lập ngân sách theo tiền thực thu",
        ),
        p(
          "Model pledges, collection failures, fees charged on their proper base, expected refunds, and delivery cost separately. If suppliers require deposits before funds arrive, a campaign that is profitable on paper can still have a timing shortfall. Kickstarter’s US fee page illustrates why platform fees and per-pledge processing charges should not be conflated. Check the current terms for the actual platform and country; the VND rates below are hypothetical.",
          "Lập riêng từng dòng: số tiền cam kết, phần không thu được, phí tính đúng căn cứ, khoản hoàn tiền dự kiến và chi phí giao phần thưởng. Nếu nhà cung cấp đòi đặt cọc trước lúc nhận tiền, chiến dịch vẫn có thể thiếu tiền theo thời điểm dù dự toán cuối kỳ có lãi. Trang phí Kickstarter tại Hoa Kỳ minh họa vì sao phải tách phí nền tảng khỏi phí xử lý thanh toán theo từng khoản. Khi áp dụng, đọc đúng điều khoản hiện hành của nền tảng và quốc gia; các mức phí trong bài tập bằng đồng Việt Nam chỉ là giả định.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p(
        "From the pledge counter to the delivery budget",
        "Từ số tiền cam kết đến ngân sách giao phần thưởng",
      ),
      caption: p(
        "Illustrative campaign in million VND; the stages are cash collection and use, not guaranteed outcomes.",
        "Tình huống giả định, đơn vị triệu đồng; sơ đồ mô tả thứ tự thu và sử dụng tiền, không bảo đảm kết quả.",
      ),
      steps: [
        node(
          p("100 pledged", "Cam kết 100"),
          p(
            "Campaign meets the stated 95 target.",
            "Chiến dịch đạt mục tiêu 95.",
          ),
        ),
        node(
          p("96 collected", "Thực thu 96"),
          p("4 in payments fail.", "Có 4 không thu được."),
        ),
        node(
          p("88.32 paid out", "Thực nhận 88,32"),
          p(
            "Fees total 8% of 96 under these assumptions.",
            "Phí giả định bằng 8% của 96.",
          ),
        ),
        node(
          p("5.68 funding gap", "Còn thiếu 5,68"),
          p(
            "Delivery commitments cost 94.",
            "Chi phí thực hiện cam kết là 94.",
          ),
        ),
      ],
    },
    worked: p(
      "A hypothetical board-game campaign reaches its VND 95 million target with VND 100 million pledged. Assume it proceeds to collection, collects VND 96 million and pays combined fees of 8% of collections. Net payout = 96 × 0.92 = 88.32 million. Printing, packaging, shipping and reserves cost 94 million, leaving a 5.68 million gap despite success on the campaign dashboard.",
      "Chiến dịch giả định làm trò chơi bàn đặt mục tiêu 95 triệu đồng và nhận cam kết 100 triệu. Giả sử chiến dịch được thu tiền, thu được 96 triệu và đóng tổng phí bằng 8% tiền thực thu. Tiền thực nhận = 96 × 0,92 = 88,32 triệu. Chi phí in, đóng gói, giao hàng và dự phòng là 94 triệu, nên vẫn thiếu 5,68 triệu dù trang chiến dịch báo đạt mục tiêu.",
    ),
    task: p(
      "Keep cost at 94 million and assume 96% of pledges are collected with fees still at 8% of collected funds. Compute the minimum pledge amount before considering timing gaps.",
      "Giữ chi phí 94 triệu, tỷ lệ thu tiền bằng 96% số cam kết và tổng phí bằng 8% tiền thực thu. Hỏi cần bao nhiêu tiền cam kết để vừa đủ chi phí, chưa xét lệch thời điểm thu chi?",
    ),
    solution: p(
      "Solve P × 0.96 × 0.92 ≥ 94. P must be at least about VND 106.43 million (round a real target up). This break-even figure assumes no other costs, no further refunds and adequate liquidity on the actual due dates.",
      "Giải P × 0,96 × 0,92 ≥ 94, ra ít nhất khoảng 106,43 triệu đồng. Nếu đặt mục tiêu thật thì nên làm tròn lên. Mức hòa vốn này giả định không có chi phí hay hoàn tiền khác, và tiền đến kịp các ngày phải thanh toán.",
    ),
    sources: [
      book,
      {
        label: p(
          "Kickstarter Help Center: the all-or-nothing model",
          "Trung tâm trợ giúp Kickstarter: Cơ chế chỉ thu tiền khi đạt mục tiêu",
        ),
        url: "https://help.kickstarter.com/en-us/articles/16236582-why-is-funding-all-or-nothing",
      },
      {
        label: p(
          "Kickstarter: US platform and processing fees",
          "Kickstarter: Phí nền tảng và phí thanh toán tại Hoa Kỳ",
        ),
        url: "https://www.kickstarter.com/help/fees",
      },
    ],
    check: {
      prompt: p(
        "A campaign passes its target, collects 81 million VND and pays 10% of collections in fees. Delivery costs 75 million. How much is missing?",
        "Chiến dịch đạt mục tiêu, thực thu 81 triệu đồng, mất phí bằng 10% tiền thực thu và cần 75 triệu để giao phần thưởng. Còn thiếu bao nhiêu?",
      ),
      options: [
        p("2.1 million VND", "2,1 triệu đồng"),
        p(
          "No gap because the target was passed",
          "Không thiếu vì đã đạt mục tiêu",
        ),
        p("8.1 million VND", "8,1 triệu đồng"),
      ],
      correct: 0,
    },
  },
  {
    key: "dilution-rights",
    module: "crowdfunding-and-crowd-markets-lending-and-investment",
    lesson: "textbook-equity-rights-and-exit-v1",
    title: p(
      "Dilution and cash exit are different outcomes",
      "Pha loãng tỷ lệ sở hữu khác với thu tiền khi thoái vốn",
    ),
    opening: p(
      "Read the share count and rights before projecting an equity investor’s payoff. Trace ownership through a new share issue and list the missing facts needed to estimate cash proceeds.",
      "Đọc số lượng cổ phần và quyền đi kèm trước khi dự tính khoản nhà đầu tư vốn góp có thể nhận. Theo dõi tỷ lệ sở hữu sau phát hành thêm và nêu các dữ kiện còn thiếu để tính số tiền thu về.",
    ),
    theory: [
      section(
        p("What exactly does the investor own?", "Nhà đầu tư sở hữu quyền gì?"),
        p(
          "In this simplified cap table, ownership equals the investor's shares divided by total shares outstanding. Issuing new shares to another investor lowers that fraction even though the original holder has not sold anything. The fraction is not necessarily the voting proportion or the share of exit proceeds if classes have different voting, distribution or liquidation rights. Read the offer terms; this is arithmetic, not a statement about local offering law.",
          "Trong bảng cơ cấu sở hữu đơn giản này, tỷ lệ sở hữu bằng số cổ phần của nhà đầu tư chia tổng số cổ phần đang lưu hành. Khi phát hành thêm cho người khác, tỷ lệ này giảm dù nhà đầu tư cũ không bán cổ phần nào. Nếu các loại cổ phần có quyền biểu quyết, phân phối hoặc ưu tiên thanh lý khác nhau, tỷ lệ sở hữu chưa chắc bằng tỷ lệ phiếu biểu quyết hay tỷ lệ nhận tiền khi thoái vốn. Cần đọc điều khoản chào bán; ví dụ chỉ minh họa phép tính, không diễn giải pháp luật chào bán ở Việt Nam.",
        ),
      ),
      section(
        p(
          "Marked value is not a sale",
          "Giá trị ước tính chưa phải tiền bán cổ phần",
        ),
        p(
          "Multiplying ownership by aggregate equity value gives a proportional estimate only for identical rights and the relevant equity base. An investor may be unable to sell at that estimate or on the desired date. Warrants, options, new issuance and exit preferences can change the projected amount. A cap table should show which securities the denominator includes.",
          "Lấy tỷ lệ sở hữu nhân tổng giá trị vốn chủ chỉ cho một ước tính theo tỷ lệ, với điều kiện các cổ phần có quyền như nhau và giá trị vốn chủ được xác định phù hợp. Nhà đầu tư chưa chắc bán được đúng mức giá hoặc đúng thời điểm mong muốn. Quyền mua, quyền chọn, phát hành thêm và ưu tiên thanh toán có thể làm thay đổi số tiền dự tính. Bảng cơ cấu sở hữu phải nêu rõ mẫu số gồm những chứng khoán nào.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Cap table before and after a new issue",
        "Cơ cấu sở hữu trước và sau khi phát hành thêm",
      ),
      caption: p(
        "Hypothetical common shares with identical rights. The crowdfunding investor holds all 100 shares throughout.",
        "Tình huống giả định: mọi cổ phần phổ thông có quyền như nhau. Nhà đầu tư qua chiến dịch vẫn giữ đủ 100 cổ phần.",
      ),
      corner: p("Holder", "Bên nắm giữ"),
      columns: [
        p("Before: shares", "Trước: số cổ phần"),
        p("After: shares", "Sau: số cổ phần"),
        p("After: ownership", "Sau: tỷ lệ sở hữu"),
      ],
      rows: [
        {
          label: p("Founders", "Nhà sáng lập"),
          cells: [value("900"), value("900"), value("72%")],
        },
        {
          label: p("Crowd investor", "Nhà đầu tư qua chiến dịch"),
          cells: [value("100"), value("100"), value("8%")],
        },
        {
          label: p("New investor", "Nhà đầu tư vòng sau"),
          cells: [value("0"), value("250"), value("20%")],
        },
        {
          label: p("Total", "Tổng"),
          cells: [value("1 000"), value("1 250"), value("100%")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The crowd investor falls from 100/1,000 = 10% to 100/1,250 = 8%. If equity available to these same common shareholders at a later sale is VND 20 billion, with no preferences or costs, the investor’s cash share would be VND 1.6 billion. A financing-round valuation of VND 20 billion alone would not trigger that payment.",
      "Tỷ lệ của nhà đầu tư qua chiến dịch giảm từ 100/1.000 = 10% xuống 100/1.250 = 8%. Nếu đến lúc bán doanh nghiệp, phần vốn chủ có thể phân phối cho đúng nhóm cổ đông này là 20 tỷ đồng và không có khoản ưu tiên hay chi phí, nhà đầu tư sẽ nhận 1,6 tỷ đồng. Nếu 20 tỷ chỉ là mức định giá ở vòng gọi vốn, nhà đầu tư chưa nhận khoản tiền đó.",
    ),
    task: p(
      "What is the original investor's percentage if the firm instead issues 400 new shares and that investor buys none? List two facts, apart from the share count, you would need to forecast cash at exit.",
      "Nếu công ty phát hành 400 cổ phần mới và nhà đầu tư cũ không mua thêm, tỷ lệ sở hữu còn bao nhiêu? Ngoài số cổ phần, nêu hai dữ kiện cần có để dự tính tiền thu về khi thoái vốn.",
    ),
    solution: p(
      "100/1,400 ≈ 7.14%. For a cash estimate, you need, for example, residual equity proceeds after debt and transaction costs and any priority or participation rights attached to different share classes.",
      "100/1.400 ≈ 7,14%. Để dự tính tiền nhận, chẳng hạn cần biết số tiền còn lại cho vốn chủ sau khi trả nợ và chi phí giao dịch, cùng quyền nhận tiền ưu tiên hoặc quyền chia phần còn lại của từng loại cổ phần.",
    ),
    sources: [book],
    check: {
      prompt: p(
        "An investor owns 120 of 1,200 outstanding common shares. Another investor buys 300 newly issued shares. With no other changes, what percentage does the original investor own?",
        "Nhà đầu tư giữ 120 trong số 1.200 cổ phần phổ thông đang lưu hành. Nhà đầu tư khác mua 300 cổ phần mới phát hành. Không có thay đổi nào khác, người đầu tiên còn sở hữu bao nhiêu phần trăm?",
      ),
      options: [value("10%"), value("8%"), value("12%")],
      correct: 1,
    },
  },
  {
    key: "campaign-evidence",
    module: "crowdfunding-and-crowd-markets-outcomes-and-network-evidence",
    lesson: "textbook-common-follow-up-and-comparison-v1",
    title: p(
      "Do not confuse exposure, conversion and causality",
      "Không đánh đồng lượt tiếp cận, tỷ lệ đóng góp và tác động nhân quả",
    ),
    opening: p(
      "Measure funding conversion with the same unit and follow-up window. Explain what the comparison shows before making any claim about the platform’s recommendation effect.",
      "Đo tỷ lệ chuyển đổi sang đóng góp bằng cùng đơn vị và thời hạn theo dõi. Nêu rõ số liệu cho thấy gì trước khi kết luận hệ thống đề xuất có tác động hay không.",
    ),
    theory: [
      section(
        p(
          "Define who is at risk of conversion",
          "Xác định ai thuộc mẫu dùng để tính tỷ lệ",
        ),
        p(
          "If the question is which visitors become backers, use eligible unique visitors as the denominator and unique first-time backers as the numerator within a declared window. If the question is about pledges per impression, the unit changes. A customer who sees a campaign five times is five impressions but only one visitor. Mixing those denominators can reverse a ranking.",
          "Nếu câu hỏi là bao nhiêu người xem trở thành người đóng góp, mẫu số là số khách truy cập không trùng lặp đủ điều kiện, còn tử số là số người đóng góp lần đầu trong thời hạn đã nêu. Nếu hỏi số lượt cam kết trên mỗi lượt hiển thị thì đơn vị đo đã khác. Một người thấy chiến dịch năm lần tạo ra năm lượt hiển thị nhưng chỉ là một người xem. Dùng lẫn mẫu số có thể làm đổi thứ hạng.",
        ),
      ),
      section(
        p(
          "Traffic composition and observation windows",
          "Thành phần người xem và thời hạn quan sát",
        ),
        p(
          "A featured campaign may already have stronger teams, a more appealing product or a loyal audience. A raw conversion comparison combines those differences with possible recommendation effects. Compare equal follow-up windows and report how people entered each group. If the causal question is important, a randomized placement among eligible campaigns, or a justified quasi-experimental design with an explicit assumption, is a stronger basis than a larger raw sample.",
          "Chiến dịch được đề xuất có thể vốn đã có đội ngũ mạnh hơn, sản phẩm hấp dẫn hơn hoặc người theo dõi trung thành. Chênh lệch tỷ lệ thô gộp các khác biệt đó với tác động có thể có của việc đề xuất. Cần so trên cùng thời hạn theo dõi và nêu rõ cách mỗi nhóm được hình thành. Nếu muốn trả lời câu hỏi nhân quả, thử phân bổ vị trí hiển thị ngẫu nhiên trong nhóm chiến dịch đủ điều kiện hoặc dùng thiết kế bán thực nghiệm có giả định rõ ràng, thay vì chỉ thu thập mẫu thô lớn hơn.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Same time window, different denominator",
        "Cùng thời hạn theo dõi, khác mẫu số",
      ),
      caption: p(
        "Simulated seven-day paths. Unique visitors and first-time contributors are counted once in each comparison group.",
        "Số liệu giả lập trong bảy ngày. Mỗi người xem và người đóng góp lần đầu chỉ được tính một lần trong từng nhóm.",
      ),
      corner: p("Measure", "Chỉ tiêu"),
      columns: [
        p("Featured", "Được đề xuất"),
        p("Not featured", "Không được đề xuất"),
      ],
      rows: [
        {
          label: p("Impressions", "Lượt hiển thị"),
          cells: [value("4 000"), value("900")],
        },
        {
          label: p(
            "Eligible unique visitors",
            "Người xem đủ điều kiện, không trùng",
          ),
          cells: [value("800"), value("300")],
        },
        {
          label: p("First-time contributors", "Người đóng góp lần đầu"),
          cells: [value("64"), value("18")],
        },
        {
          label: p(
            "Visitor conversion",
            "Tỷ lệ người xem chuyển sang đóng góp",
          ),
          cells: [value("8%"), value("6%")],
          tone: "result",
        },
      ],
    },
    worked: p(
      "Featured traffic converts at 64/800 = 8%, versus 18/300 = 6%; the difference is 2 percentage points. Dividing by impressions gives 1.6% versus 2.0% instead. That is a different metric and it ranks the two groups in the opposite order. Neither comparison identifies the effect of placement by itself.",
      "Tỷ lệ chuyển đổi theo người xem là 64/800 = 8% ở nhóm được đề xuất và 18/300 = 6% ở nhóm còn lại, chênh 2 điểm phần trăm. Chia theo lượt hiển thị lại ra 1,6% và 2,0%. Đây là chỉ tiêu khác và xếp hạng theo chiều ngược lại. Chỉ với một trong hai phép so sánh, chưa thể kết luận vị trí hiển thị tạo ra tác động.",
    ),
    task: p(
      "A teammate reports 80 backers after 14 days for the featured group and 18 after seven days for the comparison group. Can these counts answer the seven-day visitor conversion question? Specify the data you would retain.",
      "Một bạn báo nhóm được đề xuất có 80 người đóng góp sau 14 ngày, còn nhóm so sánh có 18 người sau bảy ngày. Có dùng hai số này để đo tỷ lệ chuyển đổi sau bảy ngày không? Hãy nêu những dữ liệu cần giữ.",
    ),
    solution: p(
      "No. Use the same seven-day window and keep group or campaign identifier, eligible visitor identifier, timestamp of first exposure or entry, and timestamp of first contribution. Apply the same deduplication and follow-up rules to both groups. The resulting difference is descriptive unless the design justifies a causal comparison.",
      "Không. Dùng cùng thời hạn bảy ngày, lưu mã nhóm hoặc chiến dịch, mã người xem đủ điều kiện, mốc tiếp cận lần đầu và mốc đóng góp lần đầu. Áp dụng cùng quy tắc loại trùng và theo dõi cho cả hai nhóm. Kết quả chỉ mang tính mô tả nếu thiết kế không cho phép suy luận nhân quả.",
    ),
    sources: [book],
    check: {
      prompt: p(
        "A campaign has 2,000 impressions, 500 eligible unique visitors and 35 first-time contributors in the same period. What is its visitor-to-contributor conversion?",
        "Trong cùng thời hạn, một chiến dịch có 2.000 lượt hiển thị, 500 người xem đủ điều kiện không trùng và 35 người đóng góp lần đầu. Tỷ lệ người xem chuyển sang đóng góp là bao nhiêu?",
      ),
      options: [p("1.75%", "1,75%"), value("25%"), value("7%")],
      correct: 2,
    },
  },
] satisfies readonly Clinic[];
