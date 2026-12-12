import { note, source, term as t, core } from "./notes";

const ref = (unit: number) =>
  source(`CORE Econ, The Economy 2.0: Macroeconomics, Unit ${unit}`, core);
export const macroTwoOutcomeOpenings = {
  banking: note(
    t(
      "Credit, settlement, and bank leverage",
      "Tín dụng, quyết toán và đòn bẩy ngân hàng",
    ),
    t(
      "Follow a transaction across balance sheets and distinguish funding liquidity from solvency.",
      "Theo dõi giao dịch qua các bảng cân đối và phân biệt thanh khoản nguồn vốn với khả năng trả nợ.",
    ),
    [
      t("Follow both balance sheets", "Theo dõi cả hai bảng cân đối"),
      t(
        "A commercial bank's loans and reserves are assets, while deposits are liabilities. Central-bank reserves are commercial-bank assets and central-bank liabilities. A payment across banks can shift deposit liabilities and reserves between institutions without changing the system's total reserves. A new loan can expand a bank's balance sheet; regulatory capital, borrower quality and funding affect whether it is willing to do so.",
        "Khoản cho vay và dự trữ là tài sản của ngân hàng thương mại; tiền gửi là nghĩa vụ nợ. Dự trữ tại ngân hàng trung ương là tài sản của ngân hàng thương mại nhưng là khoản nợ của ngân hàng trung ương. Thanh toán khác ngân hàng có thể dịch chuyển tiền gửi và dự trữ giữa hai bên mà không làm tổng dự trữ toàn hệ thống đổi. Khoản vay mới có thể làm bảng cân đối lớn lên; vốn theo quy định, chất lượng người vay và nguồn tài trợ ảnh hưởng đến quyết định cho vay.",
      ),
    ],
    [
      t(
        "Leverage amplifies equity losses",
        "Đòn bẩy khuếch đại tổn thất vốn chủ sở hữu",
      ),
      t(
        "Equity absorbs losses after liabilities are held fixed. A thin equity layer makes a moderate percentage loss on assets a large percentage loss on equity. A bank can be solvent, with asset value above liabilities, yet unable to make an immediate payment without short-term funding. A liquidity loan addresses timing; it does not erase a loss that already exceeds equity.",
        "Vốn chủ sở hữu hấp thụ tổn thất khi nghĩa vụ nợ giữ nguyên. Vốn mỏng khiến tài sản giảm một tỷ lệ vừa phải nhưng vốn chủ sở hữu giảm theo tỷ lệ lớn. Ngân hàng có thể còn khả năng trả nợ xét theo giá trị tài sản lớn hơn nợ, nhưng thiếu tiền chi ngay nếu không có nguồn ngắn hạn. Khoản vay hỗ trợ thanh khoản xử lý lệch thời điểm, không xóa khoản lỗ đã vượt vốn.",
      ),
    ],
    [
      [
        t("Liquidity", "Thanh khoản"),
        t(
          "Can payment be made when due?",
          "Có đủ phương tiện thanh toán khi đến hạn không?",
        ),
      ],
      [
        t("Solvency", "Khả năng trả nợ xét theo giá trị"),
        t(
          "Do realizable asset values cover liabilities?",
          "Giá trị tài sản có thể thu hồi có đủ bù nợ không?",
        ),
      ],
    ],
    t(
      "A balance sheet with assets of 100 and liabilities of 92 has equity of 8. A loss of 5 reduces equity to 3; a loss of 9 reduces it to −1. A reserve loan before the loss might make settlement possible but does not change the loss calculation.",
      "Bảng cân đối có tài sản 100, nợ 92 nên vốn chủ sở hữu là 8. Lỗ 5 làm vốn còn 3; lỗ 9 làm vốn xuống −1. Vay dự trữ trước khi lỗ có thể giúp quyết toán nhưng không làm thay đổi phép tính tổn thất.",
    ),
    [
      t(
        "Can two banks with the same assets face different effects from the same asset loss?",
        "Hai ngân hàng có cùng tài sản có thể chịu ảnh hưởng khác nhau từ cùng một khoản lỗ tài sản không?",
      ),
      t(
        "Yes. A bank with less initial equity loses a larger share of equity and may become insolvent sooner.",
        "Có. Ngân hàng có vốn chủ sở hữu ban đầu ít hơn mất tỷ lệ vốn lớn hơn và có thể mất khả năng trả nợ sớm hơn.",
      ),
    ],
    t(
      "Trace a payment first, then compare leverage and funding before studying central-bank tools.",
      "Theo dõi một khoản thanh toán trước, rồi so đòn bẩy và nguồn tài trợ trước khi học công cụ ngân hàng trung ương.",
    ),
    ref(6),
  ),
  "open-economy": note(
    t(
      "Exchange-rate regimes and monetary autonomy",
      "Chế độ tỷ giá và quyền tự chủ tiền tệ",
    ),
    t(
      "State the quote and explain what adjustment a peg rules out under capital mobility.",
      "Nêu cách yết tỷ giá và giải thích cơ chế điều chỉnh nào bị giới hạn khi neo tỷ giá và vốn di chuyển tự do.",
    ),
    [
      t(
        "Translate the asset return into a common currency",
        "Quy đổi lợi tức tài sản về cùng đồng tiền",
      ),
      t(
        "A domestic investor compares return on domestic assets with foreign interest plus the expected currency gain or loss, allowing for risk. With a domestic-currency-per-foreign quote, a higher expected future rate makes foreign proceeds worth more domestically, other things equal. The spot exchange rate can react now to revised expectations. Export and import volumes typically adjust on a different timetable.",
        "Nhà đầu tư trong nước so lợi tức tài sản nội địa với lãi nước ngoài cộng lãi hay lỗ tỷ giá dự kiến, đồng thời xét rủi ro. Khi yết nội tệ trên một đơn vị ngoại tệ, tỷ giá tương lai kỳ vọng cao hơn làm khoản thu ngoại tệ quy đổi được nhiều nội tệ hơn nếu các yếu tố khác giữ nguyên. Tỷ giá giao ngay có thể phản ứng ngay khi kỳ vọng đổi, còn lượng xuất nhập khẩu thường điều chỉnh theo thời gian khác.",
      ),
    ],
    [
      t(
        "A peg narrows the set of policy choices",
        "Neo tỷ giá thu hẹp lựa chọn chính sách",
      ),
      t(
        "A credible peg limits exchange-rate adjustment. If capital moves freely, a persistently different domestic return can induce capital flows that put pressure on the peg. Reserve intervention or changes in rates may be needed to defend it. A float restores some rate autonomy but does not insulate the economy from currency movements, import prices or foreign-currency debt.",
        "Neo đáng tin cậy hạn chế biến động tỷ giá. Nếu vốn di chuyển tự do, chênh lệch lợi tức trong nước kéo dài có thể tạo dòng vốn gây sức ép lên mức neo. Cơ quan tiền tệ có thể phải dùng dự trữ hoặc điều chỉnh lãi suất. Thả nổi khôi phục phần nào quyền tự chủ lãi suất nhưng không cách ly nền kinh tế khỏi tỷ giá, giá nhập khẩu hay nợ ngoại tệ.",
      ),
    ],
    [
      [
        t("Credible peg", "Neo đáng tin cậy"),
        t(
          "Less spot-rate adjustment; reserve or interest pressure can absorb a shock.",
          "Tỷ giá giao ngay ít điều chỉnh; dự trữ hoặc lãi suất có thể phải chịu sức ép.",
        ),
      ],
      [
        t("Float", "Thả nổi"),
        t(
          "The spot quote can adjust; balance-sheet exposures still matter.",
          "Tỷ giá có thể đổi; mức độ nợ và tài sản theo từng đồng tiền vẫn quan trọng.",
        ),
      ],
    ],
    t(
      "If foreign rates rise while a credible peg and risk stay unchanged, foreign assets become relatively more attractive at the old domestic rate. Free movement of capital can put pressure on domestic reserves. A float can adjust through a different exchange-rate path.",
      "Nếu lãi suất nước ngoài tăng trong khi mức neo đáng tin và rủi ro không đổi, tài sản nước ngoài hấp dẫn hơn tại mức lãi trong nước cũ. Vốn tự do dịch chuyển có thể gây sức ép lên dự trữ. Với thả nổi, tỷ giá có thể điều chỉnh theo một quỹ đạo khác.",
    ),
    [
      t(
        "Does a peg guarantee an economy can maintain any domestic policy rate indefinitely?",
        "Neo tỷ giá có bảo đảm duy trì được bất kỳ lãi suất trong nước nào vô thời hạn không?",
      ),
      t(
        "No. With mobile capital and a credible fixed exchange rate, sustained return differences create flows and costly intervention pressure.",
        "Không. Khi vốn dễ dịch chuyển và tỷ giá cố định đáng tin, chênh lệch lợi tức kéo dài tạo dòng vốn và sức ép can thiệp tốn kém.",
      ),
    ],
    t(
      "Start with quotes, connect expected returns to exchange rates, then compare pegs and floats under the same shock.",
      "Bắt đầu từ cách yết, nối lợi tức kỳ vọng với tỷ giá, rồi so chế độ neo và thả nổi dưới cùng cú sốc.",
    ),
    ref(7),
  ),
  crisis: note(
    t(
      "Financial cycles, collateral, and crisis feedback",
      "Chu kỳ tài chính, tài sản bảo đảm và phản hồi khủng hoảng",
    ),
    t(
      "Identify a feedback loop and distinguish a fall in collateral value from a change in the haircut.",
      "Xác định vòng phản hồi và phân biệt giảm giá tài sản bảo đảm với tăng tỷ lệ khấu trừ.",
    ),
    [
      t(
        "Why a balance-sheet shock can feed on itself",
        "Vì sao cú sốc bảng cân đối có thể tự khuếch đại?",
      ),
      t(
        "Borrowers can be limited by wealth, income or collateral. Falling asset prices reduce collateral, tighten financing and can force sales, putting further downward pressure on prices. A stable system dampens a disturbance; a positive feedback amplifies it. A price decline alone does not distinguish a fundamental repricing from a funding-driven sale. Look for financing constraints and timing.",
        "Khả năng vay có thể bị giới hạn bởi tài sản, thu nhập hoặc tài sản bảo đảm. Giá tài sản giảm làm giá trị bảo đảm giảm, khó vay hơn và có thể buộc bán, khiến giá giảm tiếp. Hệ thống ổn định làm cú sốc yếu dần; vòng phản hồi khuếch đại làm cú sốc mạnh thêm. Chỉ thấy giá giảm chưa phân biệt được định giá lại theo nền tảng với bán do thiếu vốn. Hãy kiểm tra ràng buộc tài trợ và trình tự sự kiện.",
      ),
    ],
    [
      t(
        "Two different ways borrowing capacity can fall",
        "Hai cách khác nhau làm hạn mức vay giảm",
      ),
      t(
        "A haircut is the fraction of collateral value the lender does not finance. A higher haircut reduces the amount lent even at the same market price. A price decline has a similar direction of effect at a given haircut, but it reflects a different mechanism. Liquidity tools can reduce forced selling; resolving losses, weak capital and insolvency calls for separate measures.",
        "Tỷ lệ khấu trừ là phần giá trị tài sản bảo đảm bên cho vay không tài trợ. Tỷ lệ khấu trừ cao hơn làm mức cho vay giảm ngay cả khi giá thị trường giữ nguyên. Giá tài sản giảm cũng làm mức vay giảm nếu tỷ lệ giữ nguyên, nhưng cơ chế khác. Hỗ trợ thanh khoản có thể hạn chế bán cưỡng bức; xử lý thua lỗ, thiếu vốn hoặc mất khả năng trả nợ cần biện pháp khác.",
      ),
    ],
    [
      [
        t("Price effect", "Tác động giá"),
        t(
          "Same haircut applied to lower collateral value.",
          "Cùng tỷ lệ khấu trừ áp vào giá trị bảo đảm thấp hơn.",
        ),
      ],
      [
        t("Haircut effect", "Tác động tỷ lệ khấu trừ"),
        t(
          "Same collateral value supports a smaller loan share.",
          "Cùng giá trị bảo đảm nhưng chỉ vay được tỷ lệ nhỏ hơn.",
        ),
      ],
    ],
    t(
      "Collateral of 100 at a 20% haircut supports 80. If only the value falls to 90, borrowing capacity falls to 72. If instead only the haircut rises to 30%, capacity falls to 70. Both weaken funding, but the policy diagnosis differs.",
      "Tài sản bảo đảm 100 với mức khấu trừ 20% cho vay tối đa 80. Nếu chỉ giá trị giảm còn 90, hạn mức xuống 72. Nếu chỉ tỷ lệ khấu trừ lên 30%, hạn mức xuống 70. Cả hai làm nguồn tài trợ giảm, nhưng chẩn đoán chính sách khác nhau.",
    ),
    [
      t(
        "What evidence would support a forced-sale explanation rather than a revenue revision?",
        "Bằng chứng nào ủng hộ cách giải thích bán cưỡng bức thay vì thay đổi dự báo doanh thu?",
      ),
      t(
        "Look for tighter collateral terms, funding outflows or margin calls preceding sales even in otherwise similar assets.",
        "Tìm dấu hiệu siết điều kiện bảo đảm, nguồn vốn bị rút hoặc yêu cầu bổ sung ký quỹ xảy ra trước bán, kể cả ở các tài sản có nền tảng tương tự.",
      ),
    ],
    t(
      "Identify stability and feedback, distinguish asset pricing from financing, then compare crisis interventions.",
      "Xác định tính ổn định và vòng phản hồi, tách định giá tài sản khỏi tài trợ, rồi so biện pháp ứng phó khủng hoảng.",
    ),
    ref(8),
  ),
  growth: note(
    t(
      "Growth, productivity, and conditional convergence",
      "Tăng trưởng, năng suất và hội tụ có điều kiện",
    ),
    t(
      "Distinguish output levels, growth rates, and accounting contributions before explaining convergence.",
      "Phân biệt mức sản lượng, tốc độ tăng và đóng góp theo hạch toán trước khi giải thích hội tụ.",
    ),
    [
      t(
        "Separate the output level from its rate of change",
        "Tách mức sản lượng khỏi tốc độ tăng",
      ),
      t(
        "Output per worker can rise through more capital per worker or higher productivity. Diminishing returns to capital mean an extra unit of capital contributes less when capital is already abundant, holding technology constant. Growth accounting decomposes the change using assumed factor weights; its residual includes unmeasured inputs and measurement error as well as technology.",
        "Sản lượng trên lao động có thể tăng nhờ vốn trên mỗi người nhiều hơn hoặc năng suất cao hơn. Hiệu suất cận biên của vốn giảm nghĩa là khi vốn đã nhiều, một đơn vị vốn nữa tạo thêm ít sản lượng hơn nếu công nghệ giữ nguyên. Hạch toán tăng trưởng tách mức tăng theo trọng số đầu vào giả định; phần dư có thể gồm công nghệ, đầu vào chưa đo được và sai số đo lường.",
      ),
    ],
    [
      t("Why convergence is conditional", "Vì sao hội tụ có điều kiện?"),
      t(
        "When economies face similar savings, institutions, technology and population growth, a low starting stock of capital can permit faster catch-up. Economies with different long-run conditions need not converge toward the same output level. A faster percentage rate from a smaller base also does not mean the level gap immediately closes. Read long periods and compare similar units.",
        "Khi các nền kinh tế có điều kiện tương tự về tiết kiệm, thể chế, công nghệ và tăng dân số, vốn ban đầu thấp có thể tạo cơ hội bắt kịp nhanh hơn. Nếu điều kiện dài hạn khác nhau, chúng không nhất thiết hội tụ về cùng mức sản lượng. Tỷ lệ tăng cao hơn trên nền thấp cũng không có nghĩa khoảng cách về mức thu hẹp ngay. Cần quan sát đủ dài và so cùng đơn vị.",
      ),
    ],
    [
      [
        t("Level", "Mức"),
        t(
          "How much output per worker is produced at a date?",
          "Mỗi lao động tạo bao nhiêu sản lượng tại thời điểm đó?",
        ),
      ],
      [
        t("Growth rate", "Tốc độ tăng"),
        t(
          "What percentage change occurred over a period?",
          "Sản lượng thay đổi bao nhiêu phần trăm trong kỳ?",
        ),
      ],
      [
        t("Residual", "Phần dư"),
        t(
          "The change not explained by the measured weighted inputs.",
          "Phần thay đổi mà đầu vào đã đo và nhân trọng số chưa giải thích được.",
        ),
      ],
    ],
    t(
      "A country's output per worker rises from 50 to 55, another's from 100 to 106. The first grows 10% versus 6%, yet the absolute gap widens from 50 to 51. Its level relative to the second still rises from 50% to about 51.9%.",
      "Sản lượng mỗi lao động của một nước từ 50 lên 55, nước kia từ 100 lên 106. Nước thứ nhất tăng 10% so với 6%, nhưng chênh lệch tuyệt đối tăng từ 50 lên 51. Tỷ lệ mức của nước thứ nhất so với nước kia vẫn tăng từ 50% lên khoảng 51,9%.",
    ),
    [
      t(
        "If the productivity residual rises, can we attribute all of it to a new technology?",
        "Nếu phần dư năng suất tăng, có thể quy toàn bộ phần tăng cho công nghệ mới không?",
      ),
      t(
        "No. Check omitted input quality, utilization, measurement, and assumptions about input weights before assigning a cause.",
        "Không. Cần kiểm tra chất lượng đầu vào chưa đo, mức sử dụng công suất, đo lường và giả định trọng số đầu vào trước khi quy kết nguyên nhân.",
      ),
    ],
    t(
      "Compare growth rates and levels, then separate capital deepening and productivity before testing the conditions for catch-up.",
      "So tốc độ tăng và mức sản lượng, rồi tách tăng vốn trên lao động khỏi năng suất trước khi xét điều kiện bắt kịp.",
    ),
    ref(9),
  ),
};
