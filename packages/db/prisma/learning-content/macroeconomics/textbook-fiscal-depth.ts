import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { node } from "../lesson-figures/model";

export const macroFiscalReadings: Readonly<Record<string, ReadingDepth>> = {
  "fiscal-textbook-fiscal-instruments-and-demand-v1": {
    sections: [
      [
        p(
          "Distinguish budget categories from purchases of output",
          "Phân biệt khoản mục ngân sách với chi mua sản phẩm",
        ),
        p(
          "Government purchases pay for goods and services produced, including services delivered directly by public employees. Transfers move purchasing power without receiving current production in return. Taxes change disposable resources. All can change the budget balance, but only purchases of domestic output add directly to the domestic spending schedule in the first round. A purchase of an imported item is offset by imports when measuring demand for domestic production.",
          "Chi mua của chính phủ trả cho hàng hóa, dịch vụ được sản xuất, kể cả dịch vụ do nhân viên công trực tiếp cung cấp. Chuyển giao chuyển sức mua mà không nhận lại sản phẩm của kỳ hiện tại. Thuế làm đổi nguồn lực khả dụng. Cả ba cùng có thể làm cán cân ngân sách đổi, nhưng chỉ chi mua sản phẩm trong nước làm đường chi tiêu nội địa tăng trực tiếp ở vòng đầu. Nếu mua hàng nhập, phần nhập khẩu được trừ khi đo cầu đối với sản xuất trong nước.",
        ),
      ],
      [
        p(
          "Trace the first round before calculating the total effect",
          "Theo dõi vòng đầu trước khi tính tác động tổng",
        ),
        p(
          "In the fixed-price expenditure model, a transfer or tax cut first leaves recipients with more disposable income. Only their marginal spending on domestic output enters the first round; some may save, repay debt or buy imports. A tax increase can work in the opposite direction. For a clean comparison hold timing, recipient behavior, import content and the spending slope fixed. Changing any of them can alter the ranking of the instruments.",
          "Trong mô hình tổng chi tiêu giá cố định, chuyển giao hay giảm thuế trước hết làm thu nhập khả dụng của người nhận tăng. Chỉ phần chi tăng thêm vào sản phẩm trong nước mới vào vòng đầu; họ có thể tiết kiệm, trả nợ hoặc mua hàng nhập. Tăng thuế có thể tác động ngược chiều. Để so rõ, cần giữ thời điểm, hành vi người nhận, tỷ lệ nhập khẩu và độ dốc chi tiêu không đổi. Nếu các yếu tố đó đổi, thứ tự tác động có thể khác.",
        ),
      ],
      [
        p(
          "Evaluate the objective separately from the multiplier",
          "Đánh giá mục tiêu riêng với số nhân",
        ),
        p(
          "A program to cushion a vulnerable household may succeed even if little of its transfer becomes immediate spending. A purchase can directly provide a needed public service yet arrive late as a stabilization measure. Compare output effects with access, distribution, administration and timing. These are distinct criteria; a larger fixed-price multiplier does not alone make a policy preferable.",
          "Chương trình hỗ trợ hộ dễ tổn thương vẫn có thể đạt mục tiêu dù khoản chuyển giao ít biến thành chi ngay. Chi mua có thể trực tiếp cung cấp dịch vụ công cần thiết nhưng đến quá muộn để ổn định kinh tế. Hãy so tác động sản lượng cùng khả năng tiếp cận, phân phối, triển khai và thời điểm. Đây là các tiêu chí riêng; số nhân lớn hơn trong mô hình giá cố định chưa đủ để chọn chính sách.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Compare instruments at the first round",
        "So công cụ ở vòng tác động đầu",
      ),
      p("Instrument", "Công cụ"),
      [
        p("First account affected", "Khoản thay đổi trước"),
        p(
          "Direct domestic spending effect",
          "Tác động chi tiêu trong nước trực tiếp",
        ),
      ],
      [
        row(
          p("Buy services", "Mua dịch vụ"),
          p("Government purchases", "Chi mua chính phủ"),
          n("+20"),
        ),
        row(
          p("Make a transfer", "Chuyển giao"),
          p("Recipient disposable income", "Thu nhập khả dụng người nhận"),
          n("+12"),
        ),
        row(
          p("Reduce household taxes", "Giảm thuế của hộ"),
          p("After-tax income", "Thu nhập sau thuế"),
          n("+12"),
        ),
      ],
      p(
        "Each measure changes the budget by 20 in this example. The marginal domestic spending share of recipients is 0.6.",
        "Mỗi biện pháp làm ngân sách đổi 20 trong ví dụ. Người nhận chi 0,6 của mỗi đơn vị tăng thêm cho sản phẩm trong nước.",
      ),
    ),
    worked: p(
      "Compare a purchase of 20 in domestic services with a transfer of 20. The purchase adds 20 to demand immediately. If recipients spend 60% of the transfer on domestic production, the first round is 12. Later rounds require a separately specified multiplier.",
      "So chi 20 mua dịch vụ trong nước với chuyển giao 20. Chi mua thêm ngay 20 vào cầu. Nếu người nhận dùng 60% khoản chuyển giao để mua sản phẩm trong nước, vòng đầu là 12. Muốn xét các vòng sau phải nêu thêm số nhân.",
    ),
    practice: [
      p(
        "Of a planned purchase of 20, 10 directly buys imported output. What is its first-round addition to domestic demand?",
        "Trong khoản chi mua dự kiến 20, có 10 mua trực tiếp hàng sản xuất ở nước ngoài. Vòng đầu tăng cầu trong nước bao nhiêu?",
      ),
      p(
        "10. Domestic demand increases only by the part spent on domestic production; the imported part is offset by imports.",
        "10. Cầu sản phẩm trong nước chỉ tăng bằng phần dùng để mua trong nước; phần còn lại được trừ vào nhập khẩu.",
      ),
    ],
  },
  "fiscal-textbook-budget-balance-and-debt-v1": {
    sections: [
      [
        p(
          "Use one sign convention and one accounting period",
          "Dùng một quy ước dấu và một kỳ kế toán",
        ),
        p(
          "With the surplus-positive convention, overall balance is revenue minus expenditure including interest. A negative value is a deficit, and its magnitude is often reported as a positive deficit amount. The primary balance excludes interest to separate current policy and revenues from servicing past borrowing. Identify the government sector and period covered; balance for one authority cannot be compared directly with debt for all public entities without reconciliation.",
          "Theo quy ước thặng dư mang dấu dương, cán cân tổng thể bằng thu trừ chi có tính lãi. Giá trị âm là bội chi; khi báo quy mô bội chi người ta thường lấy trị tuyệt đối. Cán cân sơ cấp không tính lãi để tách thu và chi hiện tại khỏi việc trả chi phí vay cũ. Cần xác định khu vực chính phủ và kỳ được tính; cán cân của một cấp không thể đem so trực tiếp với nợ của cả khu vực công nếu chưa đối chiếu.",
        ),
      ],
      [
        p(
          "Debt is a stock, not the current year's deficit",
          "Nợ là số dư, không phải bội chi của năm hiện tại",
        ),
        p(
          "A deficit adds to financing needs, but the movement in gross debt can differ from the deficit because of changes in assets, revaluations or other transactions. In a simple model with no such adjustments, new net borrowing equals the deficit and closing debt equals opening debt plus the deficit. The debt ratio also depends on nominal GDP: it can fall even when nominal debt increases if the denominator grows enough.",
          "Bội chi làm tăng nhu cầu tài trợ, nhưng nợ gộp có thể đổi khác mức bội chi do thay đổi tài sản, định giá lại hoặc giao dịch khác. Trong mô hình đơn giản không có điều chỉnh đó, vay ròng mới bằng bội chi, nợ cuối kỳ bằng nợ đầu kỳ cộng bội chi. Tỷ lệ nợ còn phụ thuộc GDP danh nghĩa: nó có thể giảm dù số nợ danh nghĩa tăng, nếu mẫu số tăng đủ mạnh.",
        ),
      ],
      [
        p(
          "Distinguish policy changes from the economic cycle",
          "Phân biệt thay đổi chính sách với chu kỳ kinh tế",
        ),
        p(
          "When output and employment fall, receipts can decrease and benefit payments can increase under unchanged rules. An observed deficit therefore mixes automatic responses with discretionary decisions and one-off items. A cyclically adjusted balance attempts to strip out some cyclical effects using estimates of potential output and fiscal sensitivities; it is useful but depends on measurement assumptions, not directly observed policy effort.",
          "Khi sản lượng và việc làm giảm, thu ngân sách có thể giảm và chi trợ cấp có thể tăng dù quy định giữ nguyên. Do đó bội chi quan sát gộp phản ứng tự động, quyết định chủ động và khoản phát sinh một lần. Cán cân điều chỉnh theo chu kỳ cố tách phần chu kỳ bằng ước lượng sản lượng tiềm năng và độ nhạy ngân sách. Chỉ tiêu hữu ích nhưng phụ thuộc giả định đo lường, không trực tiếp quan sát mức nỗ lực chính sách.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Reconcile the primary balance, overall balance, and debt",
        "Đối chiếu cán cân sơ cấp, tổng thể và nợ",
      ),
      p("Item", "Khoản"),
      [p("Amount", "Giá trị"), p("Role", "Vai trò")],
      [
        row(p("Revenue", "Thu"), n("100"), p("During the year", "Trong năm")),
        row(
          p("Primary spending", "Chi không gồm lãi"),
          n("96"),
          p("During the year", "Trong năm"),
        ),
        row(
          p("Interest", "Lãi vay"),
          n("10"),
          p("During the year", "Trong năm"),
        ),
        row(
          p("Opening debt", "Nợ đầu năm"),
          n("120"),
          p("At the start", "Tại đầu kỳ"),
        ),
        row(
          p("Closing debt", "Nợ cuối năm"),
          n("126"),
          p(
            "No valuation or other adjustments",
            "Không có điều chỉnh định giá hay khoản khác",
          ),
        ),
      ],
      p(
        "The primary surplus is 4 while the overall deficit is 6; the two figures are not inconsistent.",
        "Thặng dư sơ cấp là 4 còn bội chi tổng thể là 6; hai kết quả không mâu thuẫn.",
      ),
    ),
    worked: p(
      "Revenue 100 minus primary spending 96 gives +4. Subtract interest of 10 to get an overall balance of −6. With no stock-flow adjustments, debt rises by 6. If nominal GDP rises from 200 to 225, the ratio falls from 60% to 56% even though nominal debt rises.",
      "Thu 100 trừ chi không lãi 96 được +4. Trừ lãi 10 cho cán cân tổng thể −6. Nếu không có điều chỉnh giữa số dư và các luồng, nợ tăng 6. Nếu GDP danh nghĩa tăng từ 200 lên 225, tỷ lệ giảm từ 60% xuống 56% dù số nợ danh nghĩa tăng.",
    ),
    practice: [
      p(
        "Revenue falls in a recession while tax rates and spending rules do not change. Does a larger deficit prove a new discretionary measure?",
        "Thu ngân sách giảm khi suy thoái còn thuế suất và quy định chi không đổi. Bội chi lớn hơn có chứng minh có biện pháp chủ động mới không?",
      ),
      p(
        "No. The tax base can shrink and eligibility for transfers can expand under existing rules. Look for a policy change separately.",
        "Không. Cơ sở tính thuế có thể co lại và nhiều người đủ điều kiện nhận trợ cấp theo quy định cũ. Phải tìm bằng chứng riêng về thay đổi chính sách.",
      ),
    ],
    excerpt: "macro-fiscal",
  },
  "fiscal-textbook-discretionary-fiscal-timing-v1": {
    sections: [
      [
        p(
          "Automatic and discretionary responses differ in how they start",
          "Ổn định tự động và biện pháp chủ động khởi đầu khác nhau",
        ),
        p(
          "An automatic stabilizer changes taxes or transfers without a new decision when economic conditions change. Lower earnings reduce liabilities under an existing income tax and more eligible workers may receive support. A discretionary fiscal action changes a program or rule through a new decision. Some discretionary measures can be fast, and some automatic payments still face processing delays; the classification concerns the trigger, not an absolute speed ranking.",
          "Cơ chế ổn định tự động làm thuế hay chuyển giao đổi khi điều kiện kinh tế thay đổi mà không cần quyết định mới. Thu nhập giảm làm nghĩa vụ thuế thấp hơn theo biểu thuế hiện có; người đủ điều kiện nhận hỗ trợ có thể tăng. Biện pháp tài khóa chủ động đổi chương trình hay quy định bằng quyết định mới. Một số biện pháp chủ động triển khai nhanh, còn khoản tự động vẫn có thể chậm xử lý; cách phân loại dựa vào điểm kích hoạt, không xếp tốc độ một cách tuyệt đối.",
        ),
      ],
      [
        p(
          "Separate recognition, decision, delivery, and response",
          "Tách nhận diện, quyết định, thực hiện và phản ứng",
        ),
        p(
          "Recognition is the time to identify the problem from incomplete or revised data. Decision includes choosing and authorizing the intervention. Implementation covers procurement or payment delivery. The response lag is the time from actual delivery to the change in spending, output or prices. A date of announcement is not the date that money reaches recipients. Some effects may anticipate implementation if the announcement changes expectations, so distinguish announcement channels from actual payments.",
          "Độ trễ nhận diện là thời gian phát hiện vấn đề từ dữ liệu chưa đủ hoặc còn chỉnh sửa. Độ trễ quyết định gồm chọn và phê duyệt biện pháp. Độ trễ thực hiện gồm mua sắm hay chuyển tiền. Độ trễ phản ứng là thời gian từ khi thực hiện đến lúc chi tiêu, sản lượng hay giá thay đổi. Ngày công bố không phải ngày tiền đến tay người nhận. Một số ảnh hưởng có thể đến sớm qua kỳ vọng, nên cần tách kênh công bố với thực chi.",
        ),
      ],
      [
        p(
          "Compare economic conditions at delivery",
          "So điều kiện kinh tế vào lúc tác động",
        ),
        p(
          "A demand measure may raise output more when output is below capacity than when capacity is already tight. If conditions change before a program arrives, use a new baseline. Evaluate forecast errors, implementation constraints and distribution along with the multiplier. A timing problem does not prove there is no value to the project; it can mean the measure no longer matches a short-run stabilization objective.",
          "Biện pháp tăng cầu có thể làm sản lượng tăng nhiều hơn khi còn công suất so với lúc công suất đã căng. Nếu điều kiện thay đổi trước khi chương trình tới nơi, phải cập nhật mốc so. Hãy đánh giá sai số dự báo, ràng buộc thực hiện và phân phối cùng số nhân. Triển khai sai lúc chưa chứng minh dự án vô ích; có thể chỉ không còn phù hợp mục tiêu ổn định ngắn hạn.",
        ),
      ],
    ],
    illustration: {
      kind: "flow",
      title: p(
        "Follow the policy from signal to outcome",
        "Từ tín hiệu đến kết quả chính sách",
      ),
      steps: [
        node(
          p("Recognition", "Nhận diện"),
          p(
            "Identify weakening demand using available data.",
            "Nhận diện cầu suy yếu bằng dữ liệu đang có.",
          ),
        ),
        node(
          p("Authorization", "Phê duyệt"),
          p(
            "Design the measure and approve funding.",
            "Thiết kế biện pháp và phê duyệt kinh phí.",
          ),
        ),
        node(
          p("Implementation", "Thực hiện"),
          p(
            "Deliver transfers or procure the purchases.",
            "Chuyển hỗ trợ hoặc thực hiện chi mua.",
          ),
        ),
        node(
          p("Response", "Phản ứng"),
          p(
            "Households and firms adjust after delivery.",
            "Hộ và doanh nghiệp điều chỉnh sau khi biện pháp đến nơi.",
          ),
        ),
      ],
      caption: p(
        "An approval date should never be the only timestamp in an evaluation.",
        "Không dùng ngày phê duyệt làm mốc duy nhất khi đánh giá.",
      ),
    },
    worked: p(
      "Suppose demand weakens in quarter 1, a project is authorized in quarter 2, and contractors are paid in quarter 4. Conditions are tight by quarter 4. Evaluate the project as a service investment separately from its likely smaller or more inflationary stabilization effect at delivery.",
      "Giả sử cầu yếu đi quý 1, dự án được phê duyệt quý 2 và nhà thầu được trả tiền quý 4. Đến quý 4 công suất đã căng. Hãy đánh giá dự án như khoản đầu tư dịch vụ riêng với tác động ổn định lúc thực chi, khi sản lượng có thể tăng ít hơn hoặc giá tăng nhiều hơn.",
    ),
    practice: [
      p(
        "A standing income tax collects less when incomes fall; there was no new vote. Which kind of response is this?",
        "Một sắc thuế có sẵn thu ít hơn khi thu nhập giảm, không có biểu quyết mới. Đây là phản ứng loại nào?",
      ),
      p(
        "Automatic stabilization, because the change comes from existing rules interacting with lower income, not a new discretionary change.",
        "Ổn định tự động, vì nguồn thu đổi do quy định sẵn có áp vào thu nhập thấp hơn, không phải do quyết định mới.",
      ),
    ],
  },
};
