import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection } from "../reading-structure";
import { auditedMacroBody } from "./resource-plan";

type Block = readonly [heading: Bilingual, text: Bilingual];
type Reading = {
  title: Bilingual;
  sections: readonly Block[];
  figure?: string;
  lab?: string;
};

const readings = {
  "overview-potential": {
    title: [
      "Potential GDP, growth, and the output gap",
      "GDP tiềm năng, tăng trưởng và khoảng cách sản lượng",
    ],
    sections: [
      [
        ["What makes output sustainable?", "Mức sản lượng nào có thể duy trì?"],
        [
          "Potential GDP is the real output an economy can sustain when labor and capital are used at normal rates. It is not a physical maximum or the output at zero unemployment. Overtime can temporarily raise actual GDP above potential. A lasting increase in labor supply, productive capital, or productivity can raise potential itself. Economists estimate potential GDP rather than observe it directly, so estimates of the gap can change when the estimates of capacity change.",
          "GDP tiềm năng là mức sản lượng thực mà nền kinh tế có thể duy trì khi lao động và máy móc được sử dụng ở mức bình thường. Đó không phải là mức tối đa về mặt kỹ thuật, cũng không phải mức sản lượng khi thất nghiệp bằng không. Làm thêm giờ có thể đẩy GDP thực tế lên trên mức tiềm năng trong một thời gian. Về lâu dài, lao động, vốn sản xuất hoặc năng suất tăng có thể làm GDP tiềm năng tăng. Vì GDP tiềm năng phải được ước tính, kết luận về khoảng cách sản lượng có thể thay đổi khi có ước tính mới.",
        ],
      ],
      [
        [
          "Growth and the gap answer different questions",
          "Tăng trưởng và khoảng cách sản lượng trả lời hai câu hỏi khác nhau",
        ],
        [
          "Real GDP growth compares actual output now with actual output in the previous period. The signed output gap compares actual and potential GDP **in the same period**: (actual − potential) ÷ potential × 100%. A negative gap means output is below the estimated sustainable level. A positive gap means output exceeds it. Neither sign, by itself, tells us whether actual GDP is growing.",
          "Tăng trưởng GDP thực cho biết sản lượng thực tế thay đổi thế nào so với kỳ trước. Khoảng cách sản lượng có dấu so sánh GDP thực tế với GDP tiềm năng **trong cùng một kỳ**: (thực tế − tiềm năng) ÷ tiềm năng × 100%. Khoảng cách âm nghĩa là sản lượng thấp hơn mức ước tính có thể duy trì; khoảng cách dương nghĩa là sản lượng vượt mức đó. Chỉ nhìn dấu âm hay dương thì chưa biết GDP thực tế đang tăng hay giảm.",
        ],
      ],
      [
        [
          "Why growth can coexist with a wider gap",
          "Vì sao GDP vẫn tăng dù hụt xa hơn mức tiềm năng?",
        ],
        [
          "In one quarter, actual GDP is 950 and potential GDP is 1,000, so the gap is −5%. In the next, actual GDP is 970 and estimated potential is 1,030, all measured at the same prices. Production grew by about 2.11%, but the gap became about −5.83%. The sustainable benchmark rose faster than actual GDP, so the shortfall widened by about 0.83 percentage points.\n\nRead [OpenStax §11.2](https://openstax.org/books/principles-macroeconomics-3e/pages/11-2-building-a-model-of-aggregate-demand-and-aggregate-supply) for the distinction between a temporary increase in utilization and a shift in potential GDP.",
          "Trong quý đầu, GDP thực tế là 950 và GDP tiềm năng là 1.000, nên khoảng cách là −5%. Quý sau, GDP thực tế đạt 970, còn GDP tiềm năng ước tính là 1.030. Mọi số liệu đều tính theo cùng một mặt bằng giá. Sản lượng tăng khoảng 2,11%, nhưng khoảng cách xuống còn khoảng −5,83%. Mức tiềm năng tăng nhanh hơn GDP thực tế, nên mức hụt tăng thêm khoảng 0,83 điểm phần trăm.\n\nXem [OpenStax, mục 11.2](https://openstax.org/books/principles-macroeconomics-3e/pages/11-2-building-a-model-of-aggregate-demand-and-aggregate-supply) (tiếng Anh) để phân biệt việc sử dụng công suất nhiều hơn trong ngắn hạn với thay đổi về sản lượng tiềm năng.",
        ],
      ],
    ],
  },
  "overview-aggregate-curves": {
    title: [
      "Reading the AD–AS equilibrium",
      "Cách đọc điểm cân bằng trên đồ thị AD–AS",
    ],
    sections: [
      [
        [
          "What each curve holds fixed",
          "Mỗi đường giữ những yếu tố nào không đổi?",
        ],
        [
          "The horizontal axis is real GDP (Y); the vertical axis is the overall price level (P), not the inflation rate or the price of a single good. Aggregate demand (AD) shows how much real output buyers demand at each price level, holding other influences on spending fixed. For example, a higher price level reduces the purchasing power of a given amount of money. If buyers instead plan more spending **at the same price level**, the whole AD curve shifts right.",
          "Trục ngang là GDP thực (Y); trục dọc là mức giá chung (P), không phải tỷ lệ lạm phát hay giá của một mặt hàng. Đường tổng cầu (AD) cho biết người mua muốn mua bao nhiêu sản lượng thực ở mỗi mức giá, khi các yếu tố khác ảnh hưởng đến chi tiêu không đổi. Chẳng hạn, mức giá chung cao hơn làm cùng một số tiền mua được ít hàng hơn. Nếu người mua dự định chi tiêu nhiều hơn **ngay cả khi mức giá không đổi**, cả đường AD dịch sang phải.",
        ],
      ],
      [
        [
          "Why short-run and long-run supply differ",
          "Vì sao tổng cung ngắn hạn khác tổng cung dài hạn?",
        ],
        [
          "Short-run aggregate supply (SRAS) can slope upward because wages and some other input costs adjust more slowly than selling prices. A higher price level then makes more production worthwhile at unchanged costs. An increase in input costs at each price level instead shifts the SRAS curve left. Long-run aggregate supply (LRAS) is vertical at potential GDP in this model: once wages and prices adjust, sustained output depends on productive capacity, not on the overall price level.",
          "Đường tổng cung ngắn hạn (SRAS) có thể dốc lên vì tiền lương và một số chi phí đầu vào điều chỉnh chậm hơn giá bán. Khi chi phí chưa đổi, mức giá cao hơn khuyến khích doanh nghiệp sản xuất thêm. Trái lại, nếu chi phí tăng ở mọi mức giá, cả đường SRAS dịch sang trái. Trong mô hình này, đường tổng cung dài hạn (LRAS) thẳng đứng tại GDP tiềm năng: khi giá và tiền lương đã điều chỉnh, sản lượng có thể duy trì phụ thuộc vào năng lực sản xuất, không phụ thuộc vào mức giá chung.",
        ],
      ],
      [
        ["Comparing two equilibria", "So sánh hai điểm cân bằng"],
        [
          "At the short-run crossing, buyers demand the same real output that producers supply. In the graph below, equating AD (P = 150 − 0.5Y) and SRAS (P = 50 + 0.5Y) gives (Y, P) = (100, 100). In the comparison, AD becomes P = 170 − 0.5Y and SRAS is unchanged; their crossing is (120, 110). Read across to the price axis and down to the real-output axis. This is a shift of AD and a movement along SRAS. The graph compares two model equilibria; it does not show how fast the economy gets from one to the other.",
          "Tại giao điểm ngắn hạn, lượng sản phẩm người mua muốn mua bằng lượng doanh nghiệp muốn cung ứng. Trong đồ thị dưới đây, cho AD (P = 150 − 0,5Y) bằng SRAS (P = 50 + 0,5Y) thì được (Y, P) = (100, 100). Khi AD đổi thành P = 170 − 0,5Y còn SRAS giữ nguyên, giao điểm mới là (120, 110). Từ giao điểm, dóng ngang để đọc mức giá và dóng xuống để đọc sản lượng thực. AD dịch chuyển, còn điểm cân bằng di chuyển dọc theo SRAS. Đồ thị so sánh hai điểm cân bằng của mô hình chứ không cho biết nền kinh tế điều chỉnh nhanh hay chậm.",
        ],
      ],
    ],
    figure: "macro-demand-shift-crossing",
    lab: "overview-lab-ad-as",
  },
  "measurement-gdp": {
    title: [
      "GDP: Final output and value added",
      "GDP: Sản phẩm cuối cùng và giá trị gia tăng",
    ],
    sections: [
      [
        ["What GDP counts", "GDP tính những gì?"],
        [
          "Gross domestic product (GDP) values final production within an economy during a specified period. **Domestic** is about where production takes place, not who owns the firm. **During a period** is why a newly made oven counts this year, but the resale of an old oven does not. A service produced this year to broker that resale does count. Output produced but not yet sold counts as an addition to inventories.",
          "Tổng sản phẩm trong nước (GDP) đo giá trị sản phẩm cuối cùng được tạo ra trong phạm vi một nền kinh tế trong một kỳ nhất định. **Trong nước** nói đến nơi sản xuất, không phải quốc tịch của chủ doanh nghiệp. **Trong kỳ** nghĩa là lò nướng mới sản xuất năm nay được tính vào GDP năm nay, còn bán lại lò cũ thì không. Tuy nhiên, dịch vụ môi giới cho giao dịch đó, nếu được thực hiện trong năm nay, vẫn được tính. Hàng đã sản xuất nhưng chưa bán được tính vào phần tăng hàng tồn kho.",
        ],
      ],
      [
        [
          "Final use versus intermediate use",
          "Sử dụng cuối cùng và sử dụng làm đầu vào",
        ],
        [
          "The same good can be final or intermediate depending on who uses it and for what purpose. Flour sold to a household for its own use is final. Flour sold to a bakery and used to make bread is an intermediate input to bread. If you add the value of the flour to the full value of the bread, you count the flour twice.",
          "Cùng một mặt hàng có thể là sản phẩm cuối cùng hoặc đầu vào trung gian, tùy vào mục đích sử dụng. Bột mì gia đình mua về dùng là sản phẩm cuối cùng. Bột mì tiệm bánh mua để làm bánh là đầu vào trung gian. Nếu cộng giá trị số bột đó với toàn bộ giá trị bánh thành phẩm, bạn đã tính phần bột hai lần.",
        ],
      ],
      [
        ["Two ways to avoid double counting", "Hai cách tránh tính trùng"],
        [
          "Either count the final output, or add the **value added** at each stage: output value minus intermediate inputs used. If a mill sells flour to a bakery for 30 and the bakery sells final bread for 90, with no other intermediate inputs or product taxes, the mill adds 30 and the bakery adds 60. Both methods count 90, not 120. In published accounts, when industry value added is measured at basic prices, add taxes less subsidies on products to obtain GDP at market prices.",
          "Có thể tính giá trị sản phẩm cuối cùng, hoặc cộng **giá trị gia tăng** ở từng công đoạn: lấy giá trị sản phẩm làm ra trừ giá trị đầu vào trung gian đã sử dụng. Giả sử cơ sở xay bột bán bột cho tiệm bánh với giá 30, tiệm bán bánh thành phẩm với giá 90, không có đầu vào trung gian nào khác và không có thuế sản phẩm. Cơ sở xay bột tạo thêm 30, tiệm bánh tạo thêm 60. Cả hai cách đều cho kết quả 90, không phải 120. Trong tài khoản quốc gia, nếu giá trị gia tăng theo ngành được tính theo giá cơ bản, cần cộng thuế sản phẩm trừ trợ cấp sản phẩm để có GDP theo giá thị trường.",
        ],
      ],
    ],
  },
  "measurement-accounts": {
    title: [
      "GDP, GNI, and net domestic product",
      "GDP, GNI và sản phẩm trong nước ròng",
    ],
    sections: [
      [
        [
          "Classifying expenditure on final output",
          "Phân loại chi tiêu cho sản phẩm cuối cùng",
        ],
        [
          "The expenditure identity is GDP = C + I + G + X − M. C is household consumption; I includes new fixed assets and changes in inventories; G is government purchases of goods and services in this notation; X is exports and M is imports. Buying shares changes who owns a financial asset, and paying a pension transfers income: neither is a purchase of newly produced output. Imports are subtracted because imported items can already appear in C, I, or G. If a household buys an imported appliance for 20 with no domestic services included, its addition to C and M cancels in GDP.\n\nThe income approach counts the incomes arising from the same production, such as employee compensation, operating surplus and mixed income, together with relevant taxes less subsidies. It does not add household transfers or add depreciation again to gross income measures.",
          "Theo phương pháp chi tiêu, GDP = C + I + G + X − M. C là tiêu dùng hộ gia đình; I gồm tài sản cố định mới và phần thay đổi tồn kho; G là chi mua hàng hóa và dịch vụ của chính phủ theo cách ký hiệu này; X là xuất khẩu, M là nhập khẩu. Mua cổ phiếu là đổi chủ sở hữu tài sản tài chính; trả lương hưu là chuyển giao thu nhập. Cả hai đều không phải là mua sản phẩm mới. Phải trừ nhập khẩu vì hàng nhập có thể đã nằm trong C, I hoặc G. Nếu hộ mua một thiết bị nhập khẩu giá 20, không kèm dịch vụ trong nước, C và M đều tăng 20 nên giao dịch này không làm GDP tăng.\n\nPhương pháp thu nhập tính các khoản thu nhập phát sinh từ chính hoạt động sản xuất đó, như tiền công, thặng dư hoạt động, thu nhập hỗn hợp, cùng các khoản thuế liên quan sau khi trừ trợ cấp. Phương pháp này không cộng các khoản chuyển giao cho hộ, cũng không cộng hao mòn lần nữa vào các khoản thu nhập đã tính theo số gộp.",
        ],
      ],
      [
        [
          "Domestic versus national: where income accrues",
          "Trong nước và quốc gia: thu nhập thuộc về ai?",
        ],
        [
          "GDP locates production. Gross national income (GNI) counts primary income accruing to residents, using economic residence rather than citizenship. Start with GDP, add primary income residents receive from abroad, and subtract primary income nonresidents receive from the domestic economy. Income for work and returns on assets are examples of primary income. Do not use imports, exports, or household transfers for this adjustment.",
          "GDP căn cứ vào nơi sản xuất. Tổng thu nhập quốc gia (GNI) tính thu nhập sơ cấp thuộc về các đơn vị cư trú. Việc xác định đơn vị cư trú dựa trên quan hệ kinh tế với nền kinh tế đó, không dựa vào quốc tịch. Lấy GDP, cộng thu nhập sơ cấp của đơn vị cư trú nhận từ nước ngoài và trừ phần đơn vị không cư trú nhận từ nền kinh tế trong nước. Tiền công và thu nhập từ tài sản là hai ví dụ về thu nhập sơ cấp. Không lấy xuất khẩu, nhập khẩu hoặc các khoản chuyển giao giữa hộ gia đình để điều chỉnh.",
        ],
      ],
      [
        [
          "Gross versus net: allowing for capital used up",
          "Gộp và ròng: có trừ hao mòn vốn hay không?",
        ],
        [
          "Net domestic product (NDP) subtracts consumption of fixed capital from GDP. This adjustment still uses the domestic production boundary. For example, with GDP of 620, net primary income from abroad of 15, and consumption of fixed capital of 40, GNI is 635 but NDP is 580. The two adjustments answer unrelated accounting questions: who receives the income, and how much fixed capital was used up?\n\nRead [OpenStax §6.1](https://openstax.org/books/principles-macroeconomics-3e/pages/6-1-measuring-the-size-of-the-economy-gross-domestic-product) for the spending categories and the [World Bank note on GNI](https://datahelpdesk.worldbank.org/knowledgebase/articles/378831-why-use-gni-per-capita-to-classify-economies-into) for the resident-income distinction.",
          "Sản phẩm trong nước ròng (NDP) bằng GDP trừ phần hao mòn tài sản cố định trong kỳ. Phạm vi vẫn là sản xuất trong nước. Ví dụ, GDP là 620, thu nhập sơ cấp ròng từ nước ngoài là 15 và hao mòn tài sản cố định là 40. Khi đó GNI bằng 635, còn NDP bằng 580. Hai phép điều chỉnh trả lời hai câu hỏi khác nhau: thu nhập thuộc về ai, và bao nhiêu vốn cố định đã hao mòn trong kỳ?\n\nĐọc [OpenStax, mục 6.1](https://openstax.org/books/principles-macroeconomics-3e/pages/6-1-measuring-the-size-of-the-economy-gross-domestic-product) để xem cách phân loại chi tiêu và [giải thích của Ngân hàng Thế giới về GNI](https://datahelpdesk.worldbank.org/knowledgebase/articles/378831-why-use-gni-per-capita-to-classify-economies-into) để hiểu tiêu chí cư trú (cả hai bằng tiếng Anh).",
        ],
      ],
    ],
  },
  "measurement-jobs": {
    title: [
      "What unemployment and participation measure",
      "Tỷ lệ thất nghiệp và tỷ lệ tham gia đo điều gì?",
    ],
    sections: [
      [
        ["Three labor-market statuses", "Ba nhóm trong thống kê lao động"],
        [
          "A labor-force survey separates the population it covers into employed, unemployed, and outside the labor force. The unemployed generally have no job, are available to work, and are actively looking, with exceptions defined by the survey. The labor force consists of employed plus unemployed people. Someone without a job is not automatically in the unemployed group.",
          "Khảo sát lực lượng lao động chia dân số thuộc phạm vi khảo sát thành ba nhóm: có việc làm, thất nghiệp, và ngoài lực lượng lao động. Người thất nghiệp thường là người chưa có việc, sẵn sàng làm việc và đang tìm việc; từng khảo sát có quy định riêng cho các trường hợp ngoại lệ. Lực lượng lao động gồm người có việc làm và người thất nghiệp. Không phải ai không có việc làm cũng được xếp vào nhóm thất nghiệp.",
        ],
      ],
      [
        ["Why the denominators matter", "Vì sao cần nhìn vào mẫu số?"],
        [
          "The unemployment rate divides unemployed people by the labor force. The participation rate divides the labor force by the covered working-age population. The employment-to-population ratio divides employed people by that same population. Suppose 90 people are employed, 10 are unemployed, and 25 are outside the labor force. If five unemployed people stop looking and leave the labor force, unemployment falls from 10/100 to 5/95, about 5.26%. Participation falls from 100/125 to 95/125, but employment remains 90. Lower measured unemployment does not establish that jobs were created.",
          "Tỷ lệ thất nghiệp lấy số người thất nghiệp chia cho lực lượng lao động. Tỷ lệ tham gia lấy lực lượng lao động chia cho dân số trong độ tuổi lao động thuộc phạm vi khảo sát. Tỷ lệ có việc làm lấy số người có việc chia cho chính nhóm dân số đó. Giả sử có 90 người có việc, 10 người thất nghiệp và 25 người ngoài lực lượng lao động. Nếu 5 người thất nghiệp ngừng tìm việc và rời lực lượng lao động, tỷ lệ thất nghiệp giảm từ 10/100 xuống 5/95, tức khoảng 5,26%. Tỷ lệ tham gia giảm từ 100/125 xuống 95/125, còn số người có việc vẫn là 90. Chỉ thấy tỷ lệ thất nghiệp giảm thì chưa thể kết luận có thêm việc làm.",
        ],
      ],
      [
        [
          "What Okun’s law adds",
          "Định luật Okun giúp giải thích thêm điều gì?",
        ],
        [
          "Okun’s law summarizes an empirical relationship: when output is below potential, unemployment often exceeds a benchmark consistent with normal labor-market conditions. It is not a formula for classifying workers. Firms can respond to weak demand by cutting hours rather than jobs, and changes in participation also affect measured unemployment. Consequently, the size of the relationship varies across economies and periods. Use the survey rates to describe what happened, and use an estimated Okun relationship only to interpret the link with output.",
          "Định luật Okun tóm tắt một mối quan hệ quan sát được từ dữ liệu: khi sản lượng thấp hơn mức tiềm năng, tỷ lệ thất nghiệp thường cao hơn mức tương ứng với điều kiện bình thường của thị trường lao động. Đây không phải là công thức phân loại người lao động. Khi cầu yếu, doanh nghiệp có thể giảm giờ làm thay vì cắt việc, và thay đổi về tỷ lệ tham gia cũng ảnh hưởng đến tỷ lệ thất nghiệp đo được. Vì vậy, độ lớn của mối quan hệ thay đổi giữa các nền kinh tế và qua thời gian. Hãy dùng số liệu khảo sát để mô tả điều đã xảy ra, rồi mới dùng một ước tính theo Okun để diễn giải mối liên hệ với sản lượng.",
        ],
      ],
      [
        [
          "When a numerical Okun relationship is given",
          "Khi đề bài cho một hệ số Okun cụ thể",
        ],
        [
          "If an exercise specifies that the output gap (in percent) equals −2 times the unemployment gap (in percentage points), solve for the unemployment gap first. An output gap of −4% implies an unemployment gap of +2 percentage points in that exercise. If the benchmark unemployment rate is 4%, the estimate for actual unemployment is 6%. The factor of −2 is a model input, not a universal constant.",
          "Nếu đề bài cho khoảng cách sản lượng (tính theo phần trăm) bằng −2 lần chênh lệch tỷ lệ thất nghiệp (tính theo điểm phần trăm), trước hết hãy tìm chênh lệch tỷ lệ thất nghiệp. Trong bài đó, khoảng cách sản lượng −4% tương ứng với tỷ lệ thất nghiệp cao hơn mức tham chiếu 2 điểm phần trăm. Nếu mức tham chiếu là 4%, tỷ lệ thất nghiệp ước tính là 6%. Hệ số −2 là giả định của bài, không phải hằng số áp dụng cho mọi nền kinh tế.",
        ],
      ],
    ],
    figure: "macro-labor-denominators",
  },
  "measurement-prices": {
    title: [
      "Comparing consumer prices and the GDP deflator",
      "So sánh CPI và chỉ số giảm phát GDP",
    ],
    sections: [
      [
        [
          "A consumer basket versus domestic production",
          "Giỏ hàng tiêu dùng và phạm vi sản xuất trong nước",
        ],
        [
          "The consumer price index (CPI) tracks changes in the cost of a representative basket of household purchases. It can directly include imported consumer goods. The GDP deflator reflects prices of domestically produced final output, including exports and domestically produced investment goods. An imported consumer good is not itself domestic output, though changes in import costs can indirectly affect domestic prices. The two indices need not move together because the goods and weights differ.",
          "Chỉ số giá tiêu dùng (CPI) theo dõi chi phí mua một giỏ hàng đại diện cho chi tiêu của hộ gia đình. Giỏ này có thể gồm hàng tiêu dùng nhập khẩu. Chỉ số giảm phát GDP phản ánh giá của sản phẩm cuối cùng làm ra trong nước, kể cả hàng xuất khẩu và tư liệu sản xuất trong nước. Hàng nhập không phải là sản lượng trong nước, nhưng chi phí nhập khẩu thay đổi vẫn có thể gián tiếp ảnh hưởng đến giá trong nước. Hai chỉ số không nhất thiết biến động giống nhau vì danh mục hàng hóa và tỷ trọng của chúng khác nhau.",
        ],
      ],
      [
        [
          "How the indices separate prices from quantities",
          "Hai chỉ số tách thay đổi giá khỏi thay đổi lượng như thế nào?",
        ],
        [
          "For a fixed-basket CPI exercise, price the **same basket** at current and base-period prices, divide the current cost by the base cost, and multiply by 100. For a fixed-base GDP exercise, price the **current quantities of domestic output** at current prices for nominal GDP and at base prices for real GDP. The GDP deflator is nominal GDP ÷ real GDP × 100. Each ratio changes the prices applied to the quantities being compared, but the CPI exercise holds a household basket fixed across periods, while the GDP exercise follows what is actually produced in each period.",
          "Trong bài tính CPI với giỏ hàng cố định, tính chi phí mua **cùng một giỏ hàng** theo giá kỳ hiện tại và theo giá kỳ gốc. Lấy chi phí hiện tại chia cho chi phí kỳ gốc rồi nhân 100. Trong bài tính GDP theo kỳ gốc cố định, lấy **lượng sản phẩm làm ra trong nước ở kỳ hiện tại** nhân với giá hiện tại để có GDP danh nghĩa, hoặc nhân với giá kỳ gốc để có GDP thực. Chỉ số giảm phát GDP bằng GDP danh nghĩa ÷ GDP thực × 100. Cả hai phép tính đều so sánh hai cách định giá cùng một lượng hàng. Khác biệt là bài tính CPI giữ nguyên giỏ hàng qua các kỳ, còn bài tính GDP dùng lượng sản xuất thực tế của từng kỳ.",
        ],
      ],
      [
        [
          "An index level is not an inflation rate",
          "Mức chỉ số không phải là tỷ lệ lạm phát",
        ],
        [
          "To find inflation in one period, divide the change in the chosen index by its previous level and multiply by 100. A rise from 125 to 130 adds five index points but represents 4% inflation, since 5 ÷ 125 = 0.04. Always state which index and which period you used. A smaller positive rate is disinflation: prices still rise, but more slowly. Deflation requires the measured index to fall.",
          "Để tính lạm phát trong một kỳ, lấy mức thay đổi của chỉ số giá chia cho chỉ số kỳ trước, rồi nhân 100. Chỉ số từ 125 lên 130 là tăng 5 điểm chỉ số, nhưng tỷ lệ lạm phát là 4% vì 5 ÷ 125 = 0,04. Cần nói rõ dùng chỉ số nào và so sánh những kỳ nào. Nếu tỷ lệ lạm phát vẫn dương nhưng thấp hơn trước, đó là giảm tốc lạm phát: giá vẫn tăng, chỉ tăng chậm hơn. Giảm phát là khi chỉ số giá giảm.",
        ],
      ],
    ],
    lab: "measurement-lab-deflator",
  },
} satisfies Record<string, Reading>;

export type MacroMeasurementKey = keyof typeof readings;

export function macroMeasurementReading(key: MacroMeasurementKey) {
  const [section, ...rest] = key.split("-");
  const reading: Reading = readings[key];
  const body = (lang: 0 | 1) =>
    auditedMacroBody(
      [
        ...reading.sections.map(([heading, copy]) =>
          readingSection(heading, copy[lang], lang),
        ),
        reading.figure && `::reading-figure ${reading.figure}`,
        reading.lab &&
          `[${lang ? "Thử thay đổi số liệu trong bài thực hành" : "Change the inputs in the interactive lab"}](/courses/macroeconomics-1/sessions/macroeconomics-1-${reading.lab})`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      section!,
      rest.join("-"),
      lang,
    );
  return {
    title: reading.title[0],
    titleVi: reading.title[1],
    content: body(0),
    contentVi: body(1),
  };
}
