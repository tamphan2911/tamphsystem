import { p, type Opening } from "./model";

export const macroOneOpenings: Record<string, Opening> = {
  overview: {
    title: p(
      "Macroeconomics: output, prices, and employment",
      "Kinh tế vĩ mô: sản lượng, giá cả và việc làm",
    ),
    objective: p(
      "Read the three main indicators separately and distinguish a measurement from a diagnosis.",
      "Đọc riêng ba chỉ tiêu chính và phân biệt kết quả đo với nhận định về nguyên nhân.",
    ),
    theory: [
      [
        p("Three questions, three measures", "Ba câu hỏi, ba thước đo"),
        p(
          "Real GDP measures domestic final production over a period at comparable prices. Inflation measures how quickly a broad price index changes. The unemployment rate divides the number of unemployed people by the labor force, not by all adults. A level and its growth rate answer different questions. A quarterly GDP growth number must say whether it compares with the prior quarter or the same quarter a year ago; those rates can move differently.",
          "GDP thực đo sản lượng cuối cùng trong nước trong một kỳ theo mức giá có thể so sánh. Lạm phát đo tốc độ thay đổi của một chỉ số giá chung. Tỷ lệ thất nghiệp lấy số người thất nghiệp chia cho lực lượng lao động, không chia cho toàn bộ người trưởng thành. Mức và tốc độ tăng trả lời hai câu hỏi khác nhau. Khi công bố GDP quý, cần nói rõ so với quý trước hay cùng quý năm trước; hai tốc độ này có thể biến động khác nhau.",
        ),
      ],
      [
        p("From observations to a model", "Từ quan sát đến mô hình"),
        p(
          "Indicators describe outcomes, not the shock that caused them. An aggregate demand and supply diagram gives candidate mechanisms: weaker demand tends to lower output and the price level relative to the baseline; an adverse short-run supply shift can lower output while raising the price level. A model comparison of price levels is not a claim about persistent inflation. Check what else was changing and how the indicators were measured before proposing a policy.",
          "Chỉ tiêu mô tả kết quả, không tự xác định cú sốc gây ra kết quả. Sơ đồ tổng cầu và tổng cung gợi ý cơ chế: tổng cầu yếu đi thường kéo sản lượng và mức giá xuống so với mốc ban đầu; cú sốc làm tổng cung ngắn hạn giảm có thể khiến sản lượng giảm nhưng mức giá tăng. So hai mức giá theo mô hình chưa phải kết luận rằng lạm phát sẽ kéo dài. Trước khi đề xuất chính sách, hãy xem còn yếu tố nào thay đổi và các chỉ tiêu được đo ra sao.",
        ),
      ],
    ],
    comparison: [
      [
        p("Output", "Sản lượng"),
        p(
          "Real GDP: production, not the price of that production.",
          "GDP thực: đo sản lượng, không đo giá của sản lượng đó.",
        ),
      ],
      [
        p("Prices", "Giá cả"),
        p(
          "Inflation is the rate of price change, not the price level.",
          "Lạm phát là tốc độ thay đổi giá, không phải mức giá.",
        ),
      ],
      [
        p("Jobs", "Việc làm"),
        p(
          "Use the labor force as the unemployment denominator.",
          "Dùng lực lượng lao động làm mẫu số khi tính tỷ lệ thất nghiệp.",
        ),
      ],
    ],
    example: p(
      "Real GDP grows 1% this quarter and the consumer price index rises from 120 to 123. Production grew; consumer prices rose 2.5%. Neither number says how unemployment moved. If a worker survey also shows unemployment fell, that is a third observation, not proof the GDP change caused it.",
      "GDP thực quý này tăng 1%, còn chỉ số giá tiêu dùng tăng từ 120 lên 123. Sản lượng tăng và giá tiêu dùng tăng 2,5%. Hai số liệu chưa cho biết thất nghiệp thay đổi ra sao. Nếu khảo sát lao động cho thấy thất nghiệp giảm thì đó là quan sát thứ ba, không phải bằng chứng GDP tăng đã làm thất nghiệp giảm.",
    ),
    practice: [
      p(
        "Real GDP falls while the price level rises. Which textbook shock could generate both signs? Is it proven?",
        "GDP thực giảm trong khi mức giá tăng. Cú sốc nào trong mô hình có thể tạo ra cả hai dấu hiệu? Đã xác định được nguyên nhân chưa?",
      ),
      p(
        "An adverse short-run aggregate supply shift can do so. Multiple events can produce the same signs; check costs, demand and timing before attributing cause.",
        "Tổng cung ngắn hạn giảm có thể tạo hai dấu hiệu này. Nhiều sự kiện kết hợp cũng có thể cho cùng kết quả; cần kiểm tra chi phí, cầu và thời điểm trước khi quy kết nguyên nhân.",
      ),
    ],
    readings: ["macro-output", "macro-jobs", "macro-prices", "macro-ad-as"],
    readingFocus: p(
      "Read the three measurement excerpts first. In §§11.2–11.4, compare the price and output predictions of demand and supply shifts.",
      "Đọc ba trích đoạn đo lường trước. Trong các mục 11.2–11.4, so dự báo về giá và sản lượng khi tổng cầu hoặc tổng cung dịch.",
    ),
    next: p(
      "Read domestic production, GDP growth and unemployment first. Then use the aggregate model to compare shocks; the measurement section develops the definitions in full.",
      "Học sản lượng trong nước, tăng trưởng GDP và thất nghiệp trước. Sau đó dùng mô hình tổng thể để so các cú sốc; phần đo lường sẽ trình bày đầy đủ các định nghĩa.",
    ),
  },
  measurement: {
    title: p(
      "Measuring GDP, inflation, and unemployment",
      "Đo GDP, lạm phát và thất nghiệp",
    ),
    objective: p(
      "Choose the right numerator, denominator, and reference period for each indicator.",
      "Chọn đúng tử số, mẫu số và kỳ so sánh cho từng chỉ tiêu.",
    ),
    theory: [
      [
        p(
          "Count final production without counting inputs twice",
          "Đếm sản phẩm cuối cùng, không đếm trùng đầu vào",
        ),
        p(
          "GDP counts final goods and services produced within a territory in a period. Summing value added across producers gives the same result as counting final output: each producer's value added excludes purchased intermediate inputs. Nominal GDP uses the prices of the period. Real GDP removes price change; the GDP deflator is nominal GDP divided by real GDP times 100 when the two are on a consistent basis. GNI tracks income of residents rather than location of production.",
          "GDP tính hàng hóa và dịch vụ cuối cùng được sản xuất trong lãnh thổ trong một kỳ. Cộng giá trị tăng thêm của các đơn vị cho cùng kết quả với tính sản phẩm cuối cùng, vì mỗi đơn vị đã trừ đầu vào trung gian mua từ bên khác. GDP danh nghĩa dùng giá của kỳ đang xét; GDP thực loại ảnh hưởng của biến động giá. Khi hai số liệu cùng một cơ sở tính, chỉ số giảm phát GDP bằng GDP danh nghĩa chia GDP thực rồi nhân 100. GNI xét thu nhập của đơn vị cư trú thay vì nơi diễn ra sản xuất.",
        ),
      ],
      [
        p(
          "Read consumer prices and labor data on their own terms",
          "Đọc giá tiêu dùng và số liệu lao động theo đúng phạm vi",
        ),
        p(
          "A consumer price index tracks the cost of a consumer basket; the deflator covers domestic production, so the two need not move together. Inflation is the percentage change in an index across comparable dates. The unemployment rate uses employed plus unemployed as its denominator. Someone without a job who is not looking is ordinarily outside the labor force, so unemployment can fall when people stop searching even if no new jobs are created.",
          "Chỉ số giá tiêu dùng theo dõi chi phí của một giỏ hàng tiêu dùng; chỉ số giảm phát GDP bao quát sản phẩm trong nước nên hai chỉ số không nhất thiết biến động giống nhau. Lạm phát là phần trăm thay đổi của chỉ số qua hai thời điểm có thể so sánh. Mẫu số của tỷ lệ thất nghiệp là số người có việc cộng số người thất nghiệp. Người không có việc và không tìm việc thường nằm ngoài lực lượng lao động, nên tỷ lệ thất nghiệp có thể giảm vì người ta ngừng tìm việc, dù không có thêm việc làm.",
        ),
      ],
    ],
    comparison: [
      [
        p("Nominal or real GDP", "GDP danh nghĩa hay thực"),
        p(
          "Separate current-price value from the quantity produced.",
          "Tách giá trị theo giá hiện hành khỏi thay đổi về lượng sản xuất.",
        ),
      ],
      [
        p("CPI or deflator", "CPI hay chỉ số giảm phát"),
        p(
          "Check which goods enter the index and whose prices it tracks.",
          "Xem chỉ số bao gồm mặt hàng nào và theo dõi giá ở đâu.",
        ),
      ],
      [
        p("Unemployment or participation", "Thất nghiệp hay tham gia lao động"),
        p(
          "Identify who is in the labor force before interpreting the rate.",
          "Xác định ai thuộc lực lượng lao động trước khi diễn giải tỷ lệ.",
        ),
      ],
    ],
    example: p(
      "A mill sells flour for 40 to a bakery, which sells final bread for 100. With no other purchased inputs, value added is 40 at the mill and 60 at the bakery; GDP is 100, not 140. If all quantities stay fixed and bread prices rise, nominal GDP rises, but real output does not.",
      "Xưởng bán bột giá 40 cho tiệm bánh, tiệm bán bánh thành phẩm giá 100. Nếu không có đầu vào mua ngoài nào khác, xưởng tạo giá trị tăng thêm 40 và tiệm tạo thêm 60; GDP bằng 100 chứ không phải 140. Nếu lượng không đổi và giá bánh tăng, GDP danh nghĩa tăng nhưng sản lượng thực không tăng.",
    ),
    practice: [
      p(
        "Of 100 employed and 10 unemployed people, 2 unemployed people stop looking. By itself, does the decline in the unemployment rate show that employment improved?",
        "Trong nhóm có 100 người có việc và 10 người thất nghiệp, 2 người thất nghiệp ngừng tìm việc. Chỉ vì tỷ lệ thất nghiệp giảm, có thể nói việc làm đã cải thiện không?",
      ),
      p(
        "No. Employment stays 100. Unemployment falls from 10/110 to 8/108 as people leave the labor force.",
        "Không. Số người có việc vẫn là 100. Tỷ lệ thất nghiệp từ 10/110 xuống 8/108 vì có người rời lực lượng lao động.",
      ),
    ],
    readings: ["macro-output", "macro-jobs", "macro-prices"],
    readingFocus: p(
      "Find the definition and denominator for each indicator. Note what the GDP price adjustment covers that the CPI does not.",
      "Tìm định nghĩa và mẫu số của từng chỉ tiêu. Ghi lại phạm vi điều chỉnh giá của GDP khác CPI ở đâu.",
    ),
    next: p(
      "Begin with value added and national aggregates, compare nominal and real output, then study how employment and consumer prices are measured.",
      "Bắt đầu với giá trị tăng thêm và các chỉ tiêu quốc gia, so GDP danh nghĩa với GDP thực, rồi học cách đo việc làm và giá tiêu dùng.",
    ),
  },
  expenditure: {
    title: p(
      "Planned spending and short-run output equilibrium",
      "Chi tiêu dự kiến và cân bằng sản lượng ngắn hạn",
    ),
    objective: p(
      "Use unplanned inventory changes to predict how firms adjust output in a fixed-price model.",
      "Dùng tồn kho ngoài dự kiến để dự đoán doanh nghiệp điều chỉnh sản lượng ra sao khi giá cố định.",
    ),
    theory: [
      [
        p(
          "Planned expenditure is not an accounting identity",
          "Chi tiêu dự kiến không phải đồng nhất thức kế toán",
        ),
        p(
          "Actual expenditure equals recorded output in the accounts because unsold goods are recorded as inventory investment. Planned expenditure instead sums what households, firms, government and foreign buyers intend to spend on domestic output. When planned expenditure falls short of output, unsold inventory rises beyond plans. Firms can respond by cutting production. At equilibrium, planned spending equals output and no unintended inventory adjustment remains.",
          "Chi tiêu thực tế bằng sản lượng ghi nhận vì hàng chưa bán được tính vào đầu tư tồn kho. Chi tiêu dự kiến lại cộng phần hộ gia đình, doanh nghiệp, chính phủ và người mua nước ngoài định chi cho sản phẩm trong nước. Khi chi tiêu dự kiến thấp hơn sản lượng, tồn kho tăng ngoài kế hoạch. Doanh nghiệp có thể giảm sản xuất. Ở cân bằng, chi tiêu dự kiến bằng sản lượng và tồn kho không còn thay đổi ngoài ý muốn.",
        ),
      ],
      [
        p(
          "Why a first round can generate later rounds",
          "Vì sao chi tiêu ban đầu tạo thêm các vòng chi sau?",
        ),
        p(
          "Autonomous spending does not vary with current income in the model. Induced spending responds to income. At fixed prices and with spare capacity, an autonomous increase becomes income for others, who spend part of it; the process repeats. Taxes, saving and imports can weaken the rounds directed at domestic output. The multiplier is conditional on the model and is not a universal estimate.",
          "Trong mô hình, chi tiêu tự định không đổi theo thu nhập hiện tại, còn chi tiêu cảm ứng phản ứng với thu nhập. Khi giá cố định và còn công suất, khoản chi tự định tăng trở thành thu nhập của người khác. Họ lại chi một phần thu nhập đó và quá trình tiếp diễn. Thuế, tiết kiệm và nhập khẩu có thể làm những vòng chi vào sản phẩm trong nước nhỏ đi. Số nhân chỉ đúng theo giả định của mô hình, không phải một ước lượng dùng được mọi nơi.",
        ),
      ],
    ],
    comparison: [
      [
        p("Planned spending below output", "Chi dự kiến thấp hơn sản lượng"),
        p(
          "Inventories rise unexpectedly; production tends to fall.",
          "Tồn kho tăng ngoài dự kiến; sản xuất có xu hướng giảm.",
        ),
      ],
      [
        p("Planned spending equals output", "Chi dự kiến bằng sản lượng"),
        p(
          "No unplanned inventory change.",
          "Tồn kho không đổi ngoài kế hoạch.",
        ),
      ],
      [
        p("Planned spending above output", "Chi dự kiến cao hơn sản lượng"),
        p(
          "Inventories fall unexpectedly; production tends to rise.",
          "Tồn kho giảm ngoài dự kiến; sản xuất có xu hướng tăng.",
        ),
      ],
    ],
    example: p(
      "Firms make 100 and buyers plan to purchase 90. The remaining 10 enter recorded inventory investment, so the accounting identity still holds. In a separate fixed-price example with planned spending equal to 20 + 0.6Y, equilibrium is 50 because 50 = 20 + 0.6 × 50.",
      "Doanh nghiệp sản xuất 100 nhưng người mua chỉ định mua 90. Phần 10 còn lại được ghi vào đầu tư tồn kho nên đồng nhất thức kế toán vẫn đúng. Trong ví dụ khác với giá cố định và chi tiêu dự kiến bằng 20 + 0,6Y, sản lượng cân bằng là 50 vì 50 = 20 + 0,6 × 50.",
    ),
    practice: [
      p(
        "In the second example, autonomous spending rises from 20 to 24. By how much does equilibrium output change?",
        "Trong ví dụ thứ hai, chi tiêu tự định tăng từ 20 lên 24. Sản lượng cân bằng đổi bao nhiêu?",
      ),
      p(
        "Equilibrium rises to 60. The change of 10 is 4 divided by 1 − 0.6. This assumes fixed prices, an unchanged spending slope and output able to adjust.",
        "Cân bằng tăng lên 60. Mức tăng 10 bằng 4 chia cho 1 − 0,6. Kết quả giả định giá cố định, độ dốc chi tiêu giữ nguyên và sản lượng có thể điều chỉnh.",
      ),
    ],
    readings: ["macro-expenditure"],
    readingFocus: p(
      "In Appendix B, locate the spending line and 45-degree line. Explain why they intersect at the equilibrium output.",
      "Trong phụ lục B, tìm đường chi tiêu và đường 45 độ. Giải thích vì sao giao điểm cho sản lượng cân bằng.",
    ),
    next: p(
      "Distinguish autonomous and induced spending, solve for equilibrium, then trace spending rounds and the paradox of thrift before the practice.",
      "Tách chi tiêu tự định và cảm ứng, tìm cân bằng, rồi lần theo các vòng chi và xem nghịch lý tiết kiệm trước khi luyện tập.",
    ),
  },
  fiscal: {
    title: p(
      "Fiscal policy: instruments, deficits, and adjustment",
      "Chính sách tài khóa: công cụ, bội chi và điều chỉnh",
    ),
    objective: p(
      "Trace each fiscal instrument through its first spending effect and separate the deficit from the debt stock.",
      "Theo dõi mỗi công cụ tài khóa từ tác động chi tiêu ban đầu và phân biệt bội chi với dư nợ.",
    ),
    theory: [
      [
        p(
          "Instruments start through different channels",
          "Mỗi công cụ bắt đầu qua một kênh khác nhau",
        ),
        p(
          "Government purchases enter planned spending on goods and services directly. Taxes and transfers change disposable income first; the change in consumption depends on how much recipients spend. Automatic stabilizers operate under existing rules, for example when tax receipts fall in a downturn. A discretionary measure requires a new decision. Both can change the budget balance even though only one changes the rules.",
          "Chi mua hàng hóa và dịch vụ của chính phủ đi thẳng vào chi tiêu dự kiến. Thuế và chuyển giao làm thu nhập khả dụng đổi trước; tiêu dùng đổi bao nhiêu còn tùy người nhận chi bao nhiêu. Cơ chế ổn định tự động hoạt động theo quy định sẵn có, chẳng hạn thu thuế giảm khi kinh tế suy yếu. Biện pháp chủ động cần một quyết định mới. Cả hai có thể làm cán cân ngân sách thay đổi dù chỉ một loại làm thay đổi quy định.",
        ),
      ],
      [
        p(
          "A deficit is measured over a period",
          "Bội chi được đo trong một kỳ",
        ),
        p(
          "A budget deficit is a flow: spending exceeds revenue during a period. Public debt is a stock measured at a date. Deficits generally add to borrowing needs, but debt changes can also reflect other transactions or valuation effects. A larger observed deficit does not by itself establish new stimulus. Separate the cycle, newly enacted decisions, and one-off items. The short-run spending effect depends on capacity, leakages and how monetary policy responds.",
          "Bội chi là đại lượng theo kỳ: chi vượt thu trong khoảng thời gian đang xét. Nợ công là số dư tại một thời điểm. Bội chi thường làm nhu cầu vay tăng, nhưng dư nợ còn có thể đổi vì giao dịch khác hoặc thay đổi định giá. Bội chi tăng chưa đủ để kết luận có kích thích mới. Cần tách tác động chu kỳ, quyết định vừa ban hành và các khoản một lần. Tác động chi tiêu ngắn hạn phụ thuộc công suất, phần chi bị rò rỉ và phản ứng của chính sách tiền tệ.",
        ),
      ],
    ],
    comparison: [
      [
        p("Purchases", "Chi mua của chính phủ"),
        p(
          "Directly raise demand for the output purchased.",
          "Tăng trực tiếp cầu đối với sản phẩm được mua.",
        ),
      ],
      [
        p("Transfers or tax cuts", "Chuyển giao hoặc giảm thuế"),
        p(
          "First raise disposable income; some may be saved.",
          "Trước hết làm thu nhập khả dụng tăng; một phần có thể được tiết kiệm.",
        ),
      ],
      [
        p("Deficit and debt", "Bội chi và nợ"),
        p(
          "Report the flow over a period and the stock at a date separately.",
          "Báo riêng chênh lệch trong kỳ và số dư tại một thời điểm.",
        ),
      ],
    ],
    example: p(
      "In a fixed-price model, the government can buy 10 units of domestic services or transfer 10 monetary units to households. If households spend 60% of extra income and the first-round purchase is domestic, the transfer adds 6 to first-round demand versus 10 from purchases. These are initial effects, not final estimates.",
      "Trong mô hình giá cố định, chính phủ có thể chi 10 đơn vị tiền mua dịch vụ trong nước hoặc chuyển 10 đơn vị tiền cho hộ gia đình. Nếu hộ chi 60% thu nhập tăng thêm, và phần chi vòng đầu mua hàng trong nước, chuyển giao làm cầu vòng đầu tăng 6 còn chi mua trực tiếp làm tăng 10. Đây là tác động ban đầu, chưa phải ước lượng cuối cùng.",
    ),
    practice: [
      p(
        "Tax revenue falls in a recession while tax rates and spending laws stay unchanged. Is a larger deficit proof of discretionary expansion?",
        "Thu thuế giảm trong suy thoái dù thuế suất và quy định chi tiêu không đổi. Bội chi lớn hơn có chứng minh đã mở rộng tài khóa chủ động không?",
      ),
      p(
        "No. The tax base can shrink under unchanged rules. This is an automatic channel; a new policy would need separate evidence.",
        "Không. Cơ sở tính thuế có thể thu hẹp dù quy định chưa đổi. Đó là kênh tự động; muốn nói có chính sách mới phải có bằng chứng riêng.",
      ),
    ],
    readings: ["macro-fiscal", "macro-expenditure"],
    readingFocus: p(
      "Read §§17.3–17.5 to separate discretionary changes from automatic stabilization. Use Appendix B to trace the first and later rounds of spending.",
      "Đọc các mục 17.3–17.5 để tách thay đổi chủ động khỏi ổn định tự động. Dùng phụ lục B để theo dõi vòng chi đầu tiên và các vòng kế tiếp.",
    ),
    next: p(
      "Compare purchases, taxes and transfers, then read the budget and debt measures. Use the fixed-price model only after stating its assumptions.",
      "So chi mua, thuế và chuyển giao, rồi đọc các chỉ tiêu ngân sách và nợ. Chỉ dùng mô hình giá cố định sau khi nêu rõ giả định.",
    ),
  },
};
