import { studio as lesson } from "./studio-depth";
import { n, p as t } from "./textbook-reading-depth-model";

export const macroDomesticDepth = {
  "measurement-jobs": lesson(
    t(
      "Read labor survey rates before interpreting an output gap",
      "Đọc tỷ lệ khảo sát lao động trước khi diễn giải khoảng cách sản lượng",
    ),
    t(
      "Unemployment and participation are calculated from people classified in a common survey period. Unemployment measures searchers without jobs as a share of the labor force. Participation compares that labor force with the eligible population. A decrease in the former may reflect exits from search, not job creation. Before interpreting the output relationship, reconcile the employment and participation counts.",
      "Thất nghiệp và tham gia được tính từ số người phân loại trong cùng kỳ khảo sát. Tỷ lệ thất nghiệp lấy người không có việc đang tìm chia cho lực lượng lao động. Tỷ lệ tham gia lấy lực lượng lao động chia dân số đủ điều kiện. Thất nghiệp giảm có thể do người ta ngừng tìm việc, không phải tạo thêm việc. Trước khi diễn giải quan hệ với sản lượng, hãy đối chiếu số có việc và lực lượng lao động.",
    ),
    t(
      "An Okun coefficient relates estimated gaps under an empirical model; it is not an identity. Differences in hours, productivity or participation can weaken the relationship. Keep an output gap in percent and an unemployment gap in percentage points.",
      "Hệ số Okun nối hai khoảng cách ước tính theo mô hình thực nghiệm, không phải đồng nhất thức. Khác biệt về giờ làm, năng suất hay tham gia có thể làm quan hệ yếu đi. Giữ khoảng cách sản lượng theo phần trăm và khoảng cách thất nghiệp theo điểm phần trăm.",
    ),
    [
      [
        t("Survey rate", "Tỷ lệ khảo sát"),
        t("Observed people and denominator", "Số người quan sát và mẫu số"),
        t(
          "Measure search and employment status",
          "Đo trạng thái tìm và có việc",
        ),
      ],
      [
        t("Okun comparison", "Phép so Okun"),
        t(
          "Estimated potential and unemployment benchmarks",
          "Tiềm năng và mốc thất nghiệp ước tính",
        ),
        t(
          "Conditional relationship, not classification",
          "Quan hệ có điều kiện, không dùng phân loại",
        ),
      ],
    ],
    t(
      "Do not replace survey measurement with a model coefficient.",
      "Không dùng hệ số mô hình thay số liệu khảo sát.",
    ),
    [
      t(
        "Can hours fall even when employment counts remain unchanged?",
        "Số giờ có thể giảm dù số người có việc không đổi không?",
      ),
      t(
        "Yes. Firms may reduce hours instead of staffing. Output can respond before employment headcounts do.",
        "Có. Doanh nghiệp có thể giảm giờ thay vì giảm người. Sản lượng có thể phản ứng trước số người có việc.",
      ),
    ],
  ),
  "expenditure-consumption": lesson(
    t(
      "Household spending depends on the next unit, not the average",
      "Tiêu dùng phản ứng với thu nhập tăng thêm, không dựa vào mức bình quân",
    ),
    t(
      "A consumption function connects disposable income with planned consumption under stated conditions. Its intercept represents planned spending at zero income, financed for example by savings or credit. Its slope measures the increase in spending out of one additional unit of disposable income. A family can spend more than its current income without having a marginal propensity above one.",
      "Hàm tiêu dùng nối thu nhập khả dụng với chi tiêu dự kiến dưới điều kiện nhất định. Tung độ gốc là mức chi dự kiến khi thu nhập bằng 0, có thể được tài trợ bằng tiết kiệm hay đi vay. Độ dốc đo phần chi tăng từ một đơn vị thu nhập khả dụng thêm. Hộ có thể chi nhiều hơn thu nhập hiện tại dù khuynh hướng cận biên không vượt 1.",
    ),
    t(
      "Saving is the difference between disposable income and consumption. In a two-use model the marginal propensity to consume and save sum to one. This does not tell us the country's aggregate spending slope when taxes and imports vary.",
      "Tiết kiệm là thu nhập khả dụng trừ tiêu dùng. Trong mô hình chỉ hai công dụng, tỷ lệ cận biên tiêu dùng và tiết kiệm cộng bằng 1. Điều đó chưa xác định độ dốc chi tiêu toàn nền kinh tế khi thuế và nhập khẩu biến động.",
    ),
    [
      [
        t("Average share", "Tỷ lệ bình quân"),
        n("C / Yd"),
        t(
          "How much of current income is spent?",
          "Bao nhiêu phần thu nhập hiện tại được chi?",
        ),
      ],
      [
        t("Marginal share", "Tỷ lệ cận biên"),
        n("ΔC / ΔYd"),
        t(
          "How much of the next unit is spent?",
          "Mỗi đơn vị tăng thêm được chi bao nhiêu?",
        ),
      ],
    ],
    t(
      "The denominators answer different questions.",
      "Hai mẫu số trả lời hai câu hỏi khác nhau.",
    ),
    [
      t(
        "Consumption is 80 at income 100 and 86 at 110. Find both shares at the new income.",
        "Tiêu dùng là 80 khi thu nhập 100, rồi là 86 khi thu nhập 110. Tìm hai tỷ lệ tại mức mới.",
      ),
      t(
        "The new average is 86/110 ≈ 78.2%; the marginal share over the change is 6/10 = 60%.",
        "Bình quân mới bằng 86/110 ≈ 78,2%; tỷ lệ cận biên trong phép so là 6/10 = 60%.",
      ),
    ],
  ),
  "expenditure-multiplier": lesson(
    t(
      "Derive the multiplier from equilibrium and read its assumptions",
      "Suy số nhân từ cân bằng và đọc đúng giả định",
    ),
    t(
      "Let planned expenditure on domestic output be E = A + bY. Equilibrium means Y = E, so Y = A/(1 − b) if b is below one. This formula measures a change in equilibrium output for a change in autonomous domestic expenditure at fixed b, not a ratio of all government spending to all output. If b is positive and below one, successive spending rounds shrink.",
      "Gọi chi dự kiến cho sản phẩm trong nước là E = A + bY. Cân bằng đòi hỏi Y = E nên Y = A/(1 − b) nếu b dưới 1. Công thức đo sản lượng cân bằng đổi khi chi tự định trong nước đổi và b giữ nguyên, không phải tỷ số giữa mọi khoản chi chính phủ và toàn bộ sản lượng. Nếu b dương và dưới 1, các vòng chi tiếp theo nhỏ dần.",
    ),
    t(
      "A parallel shift changes A. A slope change alters how much each additional unit of output feeds back to demand. Near capacity or when the policy rate responds, the fixed-price multiplier may overstate the output effect.",
      "Dịch song song là đổi A. Đổi độ dốc làm mức phản hồi chi tiêu từ mỗi đơn vị sản lượng thay đổi. Khi công suất đã căng hoặc lãi suất chính sách phản ứng, số nhân giá cố định có thể đánh giá quá cao tác động lên sản lượng.",
    ),
    [
      [
        t("Higher A", "A tăng"),
        t("b fixed", "b giữ nguyên"),
        t("Parallel upward shift", "Dịch song song lên"),
      ],
      [
        t("Higher b", "b tăng"),
        t("A fixed", "A giữ nguyên"),
        t("Steeper line; different multiplier", "Đường dốc hơn; số nhân đổi"),
      ],
    ],
    t(
      "The existing graph distinguishes these comparisons.",
      "Đồ thị của bài tách hai phép so này.",
    ),
    [
      t(
        "If b = 0.8, does an autonomous spending increase of 10 imply 50 under any conditions?",
        "Nếu b = 0,8 và chi tự định tăng 10, có luôn suy ra sản lượng tăng 50 không?",
      ),
      t(
        "Only in this fixed-price model with unchanged b and capacity to respond. The calculation is 10/(1 − 0.8) = 50.",
        "Chỉ trong mô hình giá cố định, b không đổi và đủ công suất. Phép tính là 10/(1 − 0,8) = 50.",
      ),
    ],
  ),
  "expenditure-thrift": lesson(
    t(
      "Separate an individual's intended saving from realized aggregate saving",
      "Tách ý định tiết kiệm của hộ khỏi tiết kiệm thực hiện của cả nền kinh tế",
    ),
    t(
      "At a fixed income, one household that reduces consumption increases its saving. If all households reduce consumption, income need not remain fixed: firms may cut production and employment. Compare the saving plan at the original income with actual saving after output changes. In the closed, fixed-price model with no government and unchanged planned investment, the new equilibrium requires actual saving equal to that same investment.",
      "Tại thu nhập không đổi, một hộ giảm tiêu dùng sẽ tiết kiệm nhiều hơn. Nếu mọi hộ cùng giảm tiêu dùng, thu nhập có thể đổi vì doanh nghiệp giảm sản xuất và việc làm. Hãy phân biệt dự định tiết kiệm tại thu nhập ban đầu với tiết kiệm thực hiện sau khi sản lượng điều chỉnh. Trong mô hình đóng, giá cố định, không chính phủ và đầu tư dự kiến giữ nguyên, cân bằng mới vẫn đòi hỏi tiết kiệm thực hiện bằng mức đầu tư đó.",
    ),
    t(
      "This is a short-run comparison. If lower rates encourage investment, another sector raises demand, or saving funds new capital over time, the conclusion can change.",
      "Đây là phép so ngắn hạn. Nếu lãi thấp khuyến khích đầu tư, khu vực khác tăng cầu hoặc tiền tiết kiệm tài trợ vốn mới về lâu dài, kết quả có thể khác.",
    ),
    [
      [
        t("One budget", "Một ngân sách"),
        t("Income held fixed", "Giữ nguyên thu nhập"),
        t(
          "Lower consumption means more saving",
          "Tiêu dùng giảm làm tiết kiệm tăng",
        ),
      ],
      [
        t("All households", "Mọi hộ"),
        t("Income adjusts", "Thu nhập điều chỉnh"),
        t(
          "Saving can stay at unchanged investment",
          "Tiết kiệm có thể giữ bằng đầu tư không đổi",
        ),
      ],
    ],
    t(
      "Comparisons hold different variables fixed.",
      "Hai phép so giữ các đại lượng khác nhau.",
    ),
    [
      t(
        "Is the paradox a claim that saving never finances capital formation?",
        "Nghịch lý này có nói tiết kiệm không bao giờ tài trợ được đầu tư vốn không?",
      ),
      t(
        "No. It describes a particular fixed-price adjustment with planned investment held fixed.",
        "Không. Nó mô tả điều chỉnh giá cố định với đầu tư dự kiến giữ nguyên.",
      ),
    ],
  ),
  "fiscal-instruments": lesson(
    t(
      "From a budget entry to the first round of demand",
      "Từ một khoản ngân sách đến vòng cầu đầu tiên",
    ),
    t(
      "An expenditure budget can include both direct purchases and benefits paid to households. A direct purchase of domestic goods or services generates demand when delivered. A benefit or tax cut first changes private disposable income; its demand effect depends on the part spent on domestic output. Even two transfers of the same size can generate different spending if recipients face different liquidity constraints.",
      "Ngân sách chi có thể gồm chi mua trực tiếp và trợ cấp cho hộ. Chi mua hàng hay dịch vụ trong nước tạo cầu khi được thực hiện. Trợ cấp hay giảm thuế trước hết đổi thu nhập khả dụng của tư nhân; phần tác động lên cầu tùy số tiền chi vào sản xuất trong nước. Hai khoản chuyển giao bằng nhau vẫn có thể cho chi tiêu khác nhau nếu người nhận gặp ràng buộc thanh khoản khác.",
    ),
    t(
      "Compare timing and leakage before applying a multiplier. A program can be appropriate for income support even if it produces a smaller immediate increase in aggregate demand.",
      "So thời điểm và rò rỉ trước khi dùng số nhân. Một chương trình vẫn có thể phù hợp mục tiêu hỗ trợ thu nhập dù làm tổng cầu tăng ít hơn ngay lập tức.",
    ),
    [
      [
        t("Domestic public purchase", "Chi mua công trong nước"),
        n("20"),
        t("First-round domestic demand +20", "Cầu trong nước vòng đầu +20"),
      ],
      [
        t(
          "Transfer at domestic spending share 0.6",
          "Chuyển giao với tỷ lệ chi trong nước 0,6",
        ),
        n("20"),
        t("First-round domestic demand +12", "Cầu trong nước vòng đầu +12"),
      ],
    ],
    t(
      "Equal budget cost does not imply equal initial demand.",
      "Chi phí ngân sách bằng nhau không có nghĩa cầu ban đầu tăng bằng nhau.",
    ),
    [
      t(
        "What must be known to compare total output effects?",
        "Muốn so tác động tổng lên sản lượng cần biết gì?",
      ),
      t(
        "Start with first-round domestic spending, then state the multiplier assumptions, timing and capacity.",
        "Xác định chi trong nước vòng đầu, rồi nêu giả định số nhân, thời điểm và công suất.",
      ),
    ],
  ),
  "fiscal-stabilizers": lesson(
    t(
      "Separate automatic income cushioning from a new fiscal decision",
      "Tách phần đệm thu nhập tự động khỏi quyết định tài khóa mới",
    ),
    t(
      "A stabilizer works when taxes or transfers respond under existing rules. In a downturn, taxes linked to earnings fall and some households may qualify for payments, reducing the decline in disposable income. In an expansion, the same rules can moderate demand. Stabilizers are not guaranteed to offset the whole shock and may work differently across households because of coverage, timing and marginal tax rates.",
      "Cơ chế ổn định tự động làm thuế hoặc chuyển giao phản ứng theo quy định sẵn có. Khi suy giảm, thuế gắn với thu nhập giảm và một số hộ đủ điều kiện nhận hỗ trợ, giúp thu nhập khả dụng giảm ít hơn. Khi kinh tế mở rộng, cùng quy định đó có thể hãm bớt cầu. Các cơ chế này không bảo đảm bù hết cú sốc và tác động có thể khác giữa hộ do phạm vi, thời điểm và thuế suất cận biên.",
    ),
    t(
      "A larger deficit during a downturn can occur with no legislation. To infer a discretionary action, identify a changed rule or newly authorized spending instead of using the deficit alone.",
      "Bội chi tăng trong suy giảm có thể xảy ra mà không có luật mới. Muốn kết luận có hành động chủ động, hãy xác định quy định đổi hay khoản chi mới được phê duyệt, không chỉ nhìn bội chi.",
    ),
    [
      [
        t("Income falls", "Thu nhập giảm"),
        t("Existing tax formula", "Công thức thuế có sẵn"),
        t("Taxes fall automatically", "Thuế tự động giảm"),
      ],
      [
        t(
          "Legislature changes benefit amount",
          "Cơ quan lập pháp đổi mức trợ cấp",
        ),
        t("New decision", "Quyết định mới"),
        t("Discretionary action", "Biện pháp chủ động"),
      ],
    ],
    t(
      "The difference is how the change is triggered.",
      "Khác biệt nằm ở điều kiện kích hoạt thay đổi.",
    ),
    [
      t(
        "Can a delayed payment still be an automatic stabilizer?",
        "Khoản trả chậm vẫn có thể thuộc ổn định tự động không?",
      ),
      t(
        "Yes. Eligibility under existing rules defines the mechanism; administrative timing affects its practical strength.",
        "Có. Điều kiện hưởng theo quy định sẵn có xác định cơ chế; thời gian xử lý ảnh hưởng độ mạnh thực tế.",
      ),
    ],
  ),
  "measurement-gdp": lesson(
    t(
      "Follow a good through final expenditure and value added",
      "Theo dõi một sản phẩm qua chi cuối cùng và giá trị tăng thêm",
    ),
    t(
      "Final output is classified by use, not by whether the product is edible, durable or tangible. Services and newly produced investment goods can be final. Intermediate items used up in production contribute through the value added at each stage. Unsold goods still belong to current production via inventory investment. A resale of an asset does not create that asset again, but newly provided transactions services can be current output.",
      "Sản phẩm cuối cùng được xếp theo công dụng, không theo việc hàng có thể ăn, bền hay hữu hình. Dịch vụ và hàng đầu tư mới đều có thể là sản phẩm cuối cùng. Đầu vào trung gian dùng hết trong sản xuất đóng góp thông qua giá trị tăng thêm ở từng khâu. Hàng chưa bán vẫn thuộc sản xuất kỳ này qua đầu tư tồn kho. Bán lại tài sản không tạo lại tài sản đó, nhưng dịch vụ giao dịch mới có thể là sản lượng hiện tại.",
    ),
    t(
      "The production and expenditure calculations should agree when imported inputs are removed and domestic margins are counted. Keep the consumption-side label distinct from the origin of the item.",
      "Cách tính theo sản xuất và chi tiêu phải khớp khi đã loại đầu vào nhập và tính phần giá trị do khâu trong nước tạo thêm. Phân biệt mục chi tiêu với xuất xứ của mặt hàng.",
    ),
    [
      [
        t(
          "Equipment made locally and sold to a firm",
          "Thiết bị làm trong nước bán cho doanh nghiệp",
        ),
        t("Used over several periods", "Dùng qua nhiều kỳ"),
        t(
          "Final domestic investment output",
          "Sản phẩm đầu tư cuối cùng trong nước",
        ),
      ],
      [
        t(
          "sugar used in current bakery production",
          "Đường dùng để làm bánh trong kỳ",
        ),
        t("Used up this period", "Dùng hết trong kỳ"),
        t("Intermediate input", "Đầu vào trung gian"),
      ],
      [
        t("Pure resale of old equipment", "Chỉ bán lại thiết bị cũ"),
        t("Produced in an earlier period", "Sản xuất ở kỳ trước"),
        t("Not new production", "Không phải sản phẩm mới"),
      ],
    ],
    t(
      "Classify the transaction, not just the name of the good.",
      "Phân loại theo giao dịch, không chỉ theo tên hàng.",
    ),
    [
      t(
        "A new machine is purchased with a loan. Does the loan count as separate GDP?",
        "Máy mới được mua bằng tiền vay. Khoản vay có được tính thêm vào GDP không?",
      ),
      t(
        "No. The machine is investment expenditure; the loan is how it was financed.",
        "Không. Máy là chi đầu tư; khoản vay là nguồn tài trợ.",
      ),
    ],
  ),
  "money-definitions": lesson(
    t(
      "Money's functions do not make all assets money",
      "Chức năng của tiền không làm mọi tài sản trở thành tiền",
    ),
    t(
      "A medium of exchange is accepted to settle purchases; a unit of account is used to quote prices and debts; a store of value transfers purchasing power over time. An asset may perform one function well and another poorly. A long-term bond may preserve wealth but not be accepted as payment at a shop. Money can lose real purchasing power during inflation while still serving as the unit in which prices are quoted.",
      "Phương tiện trao đổi được chấp nhận để thanh toán; đơn vị tính dùng báo giá và ghi nợ; phương tiện giữ giá trị đem sức mua sang thời điểm khác. Một tài sản có thể làm tốt một chức năng nhưng kém chức năng khác. Trái phiếu dài hạn có thể giữ tài sản nhưng cửa hàng không nhận để trả tiền. Tiền có thể mất sức mua khi lạm phát mà vẫn là đơn vị niêm yết giá.",
    ),
    t(
      "Separate a deposit balance and the tool used to instruct payment. Also separate the monetary base held as currency or bank reserves from the broader money measures that include deposits.",
      "Tách số dư tiền gửi khỏi công cụ phát lệnh thanh toán. Cũng cần tách tiền cơ sở dưới dạng tiền mặt hoặc dự trữ ngân hàng khỏi khối tiền rộng có tiền gửi.",
    ),
    [
      [
        t("Transaction deposit", "Tiền gửi giao dịch"),
        t(
          "Asset of customer, liability of bank",
          "Tài sản của khách, nợ của ngân hàng",
        ),
        t(
          "Money balance under the relevant definition",
          "Số dư tiền theo định nghĩa áp dụng",
        ),
      ],
      [
        t("Debit card", "Thẻ ghi nợ"),
        t("Instruction to use a deposit", "Lệnh sử dụng tiền gửi"),
        t("Not an additional money balance", "Không phải số dư tiền bổ sung"),
      ],
    ],
    t(
      "Do not count both an account and a card as separate balances.",
      "Không cộng tài khoản và thẻ như hai số dư khác nhau.",
    ),
    [
      t(
        "Does a larger unused card limit mean measured deposits have increased?",
        "Hạn mức thẻ chưa dùng tăng có nghĩa tiền gửi đo được tăng không?",
      ),
      t(
        "No. The limit describes capacity to borrow, not a deposit held now.",
        "Không. Hạn mức là khả năng vay, không phải khoản tiền gửi hiện có.",
      ),
    ],
  ),
  "money-banks": lesson(
    t(
      "Read lending, settlement, and repayment as separate entries",
      "Đọc cho vay, quyết toán và trả nợ như ba nghiệp vụ riêng",
    ),
    t(
      "Loan origination normally creates a loan asset and a deposit liability at the originating bank. An interbank payment reduces the sender's deposit and transfers settlement funds to the receiving bank without changing the outstanding loan. A repayment of principal from a deposit at the same bank reduces both the loan asset and that deposit. Interest is not a reduction of principal: the entry has a different income effect.",
      "Giải ngân thường tạo tài sản cho vay và nghĩa vụ tiền gửi ở ngân hàng cho vay. Thanh toán khác ngân hàng giảm tiền gửi bên gửi và chuyển phương tiện quyết toán sang ngân hàng nhận mà không làm khoản vay giảm. Trả gốc từ tiền gửi cùng ngân hàng làm giảm cả tài sản cho vay và tiền gửi đó. Tiền lãi không phải phần giảm gốc mà có ảnh hưởng khác lên thu nhập.",
    ),
    t(
      "Track whose balance sheet you are reading. The same settlement reserve is an asset for a commercial bank and a liability for the central bank.",
      "Theo dõi đang đọc bảng cân đối của bên nào. Cùng khoản dự trữ là tài sản của ngân hàng thương mại và nợ của ngân hàng trung ương.",
    ),
    [
      [
        t("Origination", "Giải ngân"),
        t("Loans +40; deposits +40", "Cho vay +40; tiền gửi +40"),
        t("Balance sheet expands", "Bảng cân đối lớn lên"),
      ],
      [
        t(
          "Principal repayment from same-bank deposit",
          "Trả gốc bằng tiền gửi cùng ngân hàng",
        ),
        t("Loans −10; deposits −10", "Cho vay −10; tiền gửi −10"),
        t("Balance sheet contracts", "Bảng cân đối thu hẹp"),
      ],
    ],
    t(
      "These separate examples omit interest, fees, and other entries.",
      "Hai ví dụ bỏ qua lãi, phí và bút toán khác.",
    ),
    [
      t(
        "Does a customer's payment to a supplier count as repayment of the customer's bank loan?",
        "Khách chuyển tiền cho nhà cung cấp có phải trả nợ khoản vay ngân hàng không?",
      ),
      t(
        "No. It transfers a payment balance; the outstanding loan changes only if an amount is paid against it.",
        "Không. Giao dịch chuyển số dư thanh toán; dư nợ chỉ đổi nếu có khoản thanh toán vào khoản vay.",
      ),
    ],
  ),
  "money-transmission": lesson(
    t(
      "Check the real borrowing cost and the binding constraint",
      "Kiểm tra chi phí vay thực và ràng buộc đang chi phối",
    ),
    t(
      "A policy action can affect short rates, expected future rates, exchange rates and bank funding. Borrowers face their own lending rate, loan term, fees and credit requirements. The approximate real rate subtracts expected inflation at the matching horizon, not last year's inflation. Expected sales, collateral and lender risk appetite can weaken the borrowing response even when a benchmark rate falls.",
      "Chính sách có thể tác động tới lãi ngắn hạn, lãi tương lai kỳ vọng, tỷ giá và chi phí huy động. Người vay đối mặt với lãi vay, kỳ hạn, phí và điều kiện tín dụng riêng. Lãi thực xấp xỉ trừ lạm phát kỳ vọng đúng thời hạn, không trừ lạm phát năm trước. Doanh số kỳ vọng, tài sản bảo đảm và khẩu vị rủi ro của ngân hàng có thể làm phản ứng vay yếu dù lãi tham chiếu giảm.",
    ),
    t(
      "A fixed-output money-demand graph isolates one link in the sequence. It does not solve the spending, employment or price response on its own.",
      "Đồ thị cầu tiền giữ sản lượng chỉ tách một mắt xích. Nó không tự giải phản ứng chi tiêu, việc làm hay giá.",
    ),
    [
      [
        t(
          "Rate fell, credit did not rise",
          "Lãi giảm nhưng tín dụng không tăng",
        ),
        t(
          "Check spreads, credit terms and demand",
          "Kiểm tra biên lãi, điều kiện vay và nhu cầu",
        ),
        t(
          "Possible transmission break before spending",
          "Có thể đứt kênh trước bước chi tiêu",
        ),
      ],
      [
        t(
          "Spending rose, prices rose faster than output",
          "Chi tăng, giá tăng mạnh hơn lượng",
        ),
        t(
          "Check capacity and supply shocks",
          "Kiểm tra công suất và cú sốc cung",
        ),
        t("Possibly a tight supply response", "Có thể cung khó tăng"),
      ],
    ],
    t(
      "Locate the change before assigning a cause.",
      "Xác định bước thay đổi trước khi gán nguyên nhân.",
    ),
    [
      t(
        "Nominal borrowing cost and expected inflation both fall by two points. What is the approximate real-rate change?",
        "Lãi vay danh nghĩa và lạm phát kỳ vọng cùng giảm hai điểm. Lãi thực xấp xỉ đổi bao nhiêu?",
      ),
      t(
        "Approximately zero. The fall in the nominal rate is offset by the fall in expected inflation.",
        "Xấp xỉ bằng 0. Lãi danh nghĩa giảm được bù bởi lạm phát kỳ vọng giảm.",
      ),
    ],
  ),
};
