import type { MacroChapter } from "./types";

export const macroFoundations = [
  {
    key: "overview",
    title: ["The macroeconomic questions", "Các vấn đề của kinh tế vĩ mô"],
    chapters: [
      [
        "indicators",
        ["What does the economy produce?", "Nền kinh tế sản xuất được gì?"],
        [
          "Macroeconomics looks at the economy as a whole. Real output is the volume of production valued at fixed prices; it is different from the total number of đồng spent. Growth is the percentage change in that volume. Inflation describes change in the overall price level, and unemployment describes people without work who are in the labor force. These indicators can tell different stories about the same year.",
          "Kinh tế vĩ mô xem xét toàn bộ nền kinh tế. Sản lượng thực là khối lượng sản xuất định giá theo mức giá cố định; nó khác tổng số đồng đã chi. Tăng trưởng là phần trăm thay đổi của khối lượng đó. Lạm phát mô tả thay đổi mức giá chung, còn thất nghiệp xét người không có việc nhưng thuộc lực lượng lao động. Các chỉ tiêu có thể cho những tín hiệu khác nhau trong cùng một năm.",
        ],
        [
          "If real output rises 3% while the price level rises 7%, the economy produced more and most prices measured by the index were higher on average. Neither statistic tells us whether a particular graduate found a job. Compare levels, growth rates, and distributions before deciding that everyone is better off.",
          "Nếu sản lượng thực tăng 3% và mức giá tăng 7%, nền kinh tế sản xuất nhiều hơn và mức giá bình quân theo chỉ số cao hơn. Cả hai số liệu đều không cho biết một sinh viên cụ thể đã tìm được việc hay chưa. Cần phân biệt mức, tốc độ thay đổi và phân phối trước khi kết luận mọi người đều khá hơn.",
        ],
        [
          "Which indicator adjusts output for the effect of prices?",
          "Chỉ tiêu nào loại ảnh hưởng của giá khi đo sản lượng?",
        ],
        ["Real GDP", "GDP thực"],
        ["Nominal GDP", "GDP danh nghĩa"],
        ["The unemployment rate", "Tỷ lệ thất nghiệp"],
      ],
      [
        "potential",
        [
          "Potential output and the business cycle",
          "Sản lượng tiềm năng và chu kỳ kinh tế",
        ],
        [
          "Potential output is production sustainable with normal use of labor and capital, not a hard physical maximum. Firms can work overtime for a while. A recessionary gap means actual output is below potential; a positive gap can signal that utilization is temporarily high. Potential output is estimated, not directly observed.",
          "Sản lượng tiềm năng là mức sản xuất duy trì được khi sử dụng lao động và vốn ở mức bình thường, không phải giới hạn vật lý cứng. Doanh nghiệp có thể tăng ca trong một thời gian. Chênh lệch suy thoái xảy ra khi sản lượng thực tế thấp hơn tiềm năng; chênh lệch dương có thể báo hiệu công suất tạm thời cao. Tiềm năng là số ước tính chứ không quan sát trực tiếp.",
        ],
        [
          "If actual output is 950 and potential is 1,000, the signed gap is (950 − 1,000) ÷ 1,000 × 100 = −5%. If both are rising but potential is rising faster, the gap can still widen. A lasting improvement in productivity can raise potential; an increase in demand need not do so.",
          "Nếu thực tế bằng 950 và tiềm năng bằng 1.000, chênh lệch có dấu là (950 − 1.000) ÷ 1.000 × 100 = −5%. Dù cả hai cùng tăng, chênh lệch vẫn có thể nới rộng nếu tiềm năng tăng nhanh hơn. Cải thiện năng suất lâu dài có thể nâng tiềm năng; tăng tổng cầu không nhất thiết làm vậy.",
        ],
        [
          "At output 950 with potential 1,000, what is the signed output gap?",
          "Sản lượng 950, tiềm năng 1.000: chênh lệch có dấu là bao nhiêu?",
        ],
        ["−5%", "−5%"],
        ["+5%", "+5%"],
        ["−50%", "−50%"],
      ],
      [
        "aggregate-curves",
        ["Why AD and SRAS cross", "Vì sao AD và SRAS giao nhau"],
        [
          "Aggregate demand shows the real output demanded at each overall price level. Higher prices can reduce purchasing power, raise interest rates for a given nominal money supply, or make domestic output relatively expensive. SRAS slopes up in the simple short-run model because some costs and contracts adjust more slowly than selling prices. LRAS is drawn at potential output when prices and wages have adjusted.",
          "Tổng cầu cho biết lượng sản lượng thực được cầu tại mỗi mức giá chung. Giá cao hơn có thể làm giảm sức mua, làm tăng lãi suất với cung tiền danh nghĩa cho trước, hoặc làm hàng trong nước đắt tương đối. Trong mô hình ngắn hạn đơn giản, SRAS dốc lên vì một số chi phí và hợp đồng điều chỉnh chậm hơn giá bán. LRAS nằm tại sản lượng tiềm năng khi giá và lương đã điều chỉnh.",
        ],
        [
          "With P = 150 − 0.5Y and P = 50 + 0.5Y, set the right sides equal. This gives Y = 100 and P = 100. If the AD intercept rises to 170, the intersection becomes Y = 120 and P = 110. The model predicts both an output and a price response, not a move along AD.",
          "Với P = 150 − 0,5Y và P = 50 + 0,5Y, đặt hai vế phải bằng nhau được Y = 100 và P = 100. Nếu tung độ gốc AD tăng lên 170, giao điểm mới là Y = 120 và P = 110. Mô hình dự báo cả sản lượng lẫn giá thay đổi do AD dịch chuyển, không phải di chuyển dọc AD.",
        ],
        [
          "What shifts AD rather than moving the economy along an unchanged AD curve?",
          "Điều gì làm AD dịch chuyển thay vì di chuyển dọc AD không đổi?",
        ],
        [
          "Higher autonomous spending at the same price level",
          "Chi tiêu tự định cao hơn tại cùng mức giá",
        ],
        ["A change in the price level alone", "Chỉ thay đổi mức giá"],
        [
          "No change in any spending plan",
          "Không có thay đổi nào trong kế hoạch chi tiêu",
        ],
      ],
      [
        "shocks",
        [
          "Recognize shocks and policy trade-offs",
          "Nhận diện cú sốc và đánh đổi chính sách",
        ],
        [
          "A negative demand shock tends to lower the price level and output in the short-run AD–AS model. An adverse supply shock tends to raise prices while lowering output. Demand support can offset part of a supply-driven output loss but risks adding inflation pressure. Fiscal policy changes public purchases, taxes, or transfers; monetary policy changes financial conditions through a central bank.",
          "Trong mô hình AD–AS ngắn hạn, cú sốc cầu âm thường làm giảm mức giá và sản lượng. Cú sốc cung bất lợi thường làm giá tăng và sản lượng giảm. Kích cầu có thể bù một phần suy giảm sản lượng do cung, nhưng có nguy cơ tăng áp lực lạm phát. Tài khóa thay đổi chi mua, thuế hoặc chuyển giao; tiền tệ thay đổi điều kiện tài chính thông qua ngân hàng trung ương.",
        ],
        [
          "Consider a flood that cuts farm output. Food prices rise while production falls, but transport costs and exchange rates may have changed too. The sign pattern suggests rather than proves a supply shock. Use timing and independent evidence before attributing every movement to one cause.",
          "Xét một đợt lũ làm giảm sản lượng nông nghiệp. Giá thực phẩm tăng khi sản xuất giảm, nhưng chi phí vận tải và tỷ giá cũng có thể đã thay đổi. Dấu biến động gợi ý chứ không chứng minh cú sốc cung. Hãy xét thời điểm và bằng chứng độc lập trước khi quy mọi thay đổi cho một nguyên nhân.",
        ],
        [
          "Which textbook shock raises prices and lowers output at first?",
          "Cú sốc điển hình nào ban đầu làm giá tăng và sản lượng giảm?",
        ],
        ["An adverse supply shock", "Cú sốc cung bất lợi"],
        ["A contraction of aggregate demand", "Tổng cầu thu hẹp"],
        ["A productivity improvement", "Năng suất cải thiện"],
      ],
    ],
  },
  {
    key: "measurement",
    title: ["GDP, inflation, and jobs", "GDP, lạm phát và việc làm"],
    chapters: [
      [
        "gdp",
        [
          "Count production without counting it twice",
          "Tính sản xuất mà không đếm trùng",
        ],
        [
          "GDP is the market value of final output produced inside the country during a period. 'Final' depends on use: flour sold to a family is final; flour sold to a bakery is intermediate. Value added is a producer’s sales less purchased intermediate inputs. Summing value added counts each stage exactly once. Newly produced inventory is investment even before a sale.",
          "GDP là giá trị thị trường của sản lượng cuối cùng sản xuất trong lãnh thổ trong một kỳ. 'Cuối cùng' tùy mục đích sử dụng: bột bán cho hộ gia đình là hàng cuối cùng; bán cho tiệm bánh là đầu vào trung gian. Giá trị tăng thêm bằng doanh thu trừ đầu vào trung gian mua ngoài. Cộng giá trị tăng thêm để tính mỗi công đoạn một lần. Hàng mới sản xuất còn tồn kho vẫn là đầu tư.",
        ],
        [
          "A mill sells flour for 30 and a bakery sells bread for 90. With no other inputs, the mill adds 30 and the bakery adds 60. GDP is 90, not 120. A secondhand sale of the oven is not new production, but a broker's current commission is a newly supplied service.",
          "Xưởng xay bán bột giá 30 và tiệm bán bánh giá 90. Nếu không có đầu vào khác, xưởng tăng thêm 30, tiệm tăng thêm 60. GDP là 90, không phải 120. Bán lại lò cũ không tạo sản lượng mới, nhưng hoa hồng môi giới trong kỳ là dịch vụ mới.",
        ],
        [
          "Flour sells for 30 to a bakery whose final bread sells for 90. What value is counted?",
          "Tiệm mua bột 30 rồi bán bánh cuối cùng 90. Tính giá trị bao nhiêu?",
        ],
        ["90", "90"],
        ["120", "120"],
        ["60", "60"],
      ],
      [
        "accounts",
        [
          "Expenditure, income, and national ownership",
          "Chi tiêu, thu nhập và quyền sở hữu quốc gia",
        ],
        [
          "Expenditure GDP is C + I + G + X − M. Investment means new capital and inventories, not buying shares. G is government purchases of output, not transfers. Imports are subtracted because they can already be in C, I, or G. Income accounts measure the same production by adding compensation, operating surplus (including mixed income where appropriate), and taxes less subsidies on production and imports. Do not add depreciation again to a gross income item.",
          "GDP theo chi tiêu bằng C + I + G + X − M. Đầu tư là vốn mới và tồn kho, không phải mua cổ phiếu. G là chi mua sản lượng của chính phủ, không gồm chuyển giao. Trừ nhập khẩu vì hàng đó có thể đã nằm trong C, I hoặc G. Phương pháp thu nhập cộng tiền công, thặng dư hoạt động (kèm thu nhập hỗn hợp nếu phù hợp), và thuế trừ trợ cấp sản xuất và nhập khẩu. Không cộng lại khấu hao vào khoản đã tính gộp.",
        ],
        [
          "Suppose GDP is 620 and resident primary income from abroad exceeds nonresident income earned here by 15. GNI (the modern income counterpart to GNP) is 635. With depreciation of 40, net domestic product is 580. If investment was 80, net investment is 40. Keep 'domestic versus national' separate from 'gross versus net.'",
          "Giả sử GDP 620 và thu nhập sơ cấp cư dân nhận từ nước ngoài vượt phần người không cư trú nhận trong nước 15. GNI (chỉ tiêu thu nhập hiện đại tương ứng GNP) là 635. Khấu hao 40 thì sản phẩm trong nước ròng là 580. Đầu tư gộp 80 thì đầu tư ròng 40. Tách 'trong nước hay quốc gia' khỏi 'gộp hay ròng'.",
        ],
        [
          "Which adjustment converts GDP to GNI?",
          "Điều chỉnh nào chuyển GDP thành GNI?",
        ],
        [
          "Add net primary income from abroad",
          "Cộng thu nhập sơ cấp ròng từ nước ngoài",
        ],
        ["Add gross imports", "Cộng tổng nhập khẩu"],
        ["Subtract all household spending", "Trừ toàn bộ tiêu dùng hộ"],
      ],
      [
        "prices",
        ["Real GDP, deflators, and CPI", "GDP thực, chỉ số giảm phát và CPI"],
        [
          "Nominal GDP multiplies current quantities by current prices. A simple base-year real GDP uses current quantities but base-year prices. The deflator is nominal GDP divided by real GDP times 100. CPI measures the cost of a household basket relative to a base; the basket can include imports, while the GDP deflator covers domestic output. The inflation rate is percentage change in an index, not the index value.",
          "GDP danh nghĩa nhân lượng hiện tại với giá hiện tại. GDP thực theo năm gốc đơn giản dùng lượng hiện tại với giá năm gốc. Chỉ số giảm phát bằng GDP danh nghĩa chia GDP thực rồi nhân 100. CPI đo giá rổ tiêu dùng hộ so với kỳ gốc; rổ có thể có hàng nhập khẩu, còn giảm phát GDP bao phủ sản lượng trong nước. Lạm phát là phần trăm thay đổi chỉ số, không phải giá trị của chỉ số.",
        ],
        [
          "If the CPI moves from 120 to 126, inflation is 6 ÷ 120 = 5%, not 6%. If nominal GDP is 525 and the deflator is 105, real GDP is 500. A falling inflation rate with positive inflation still means prices on average rose; that is disinflation, not deflation.",
          "CPI từ 120 lên 126 thì lạm phát bằng 6 ÷ 120 = 5%, không phải 6%. GDP danh nghĩa 525, giảm phát 105 thì GDP thực bằng 500. Lạm phát giảm nhưng còn dương nghĩa là giá bình quân vẫn tăng; đó là giảm tốc lạm phát, không phải giảm phát.",
        ],
        [
          "An index rises from 125 to 130. What is inflation?",
          "Chỉ số tăng từ 125 lên 130. Lạm phát là bao nhiêu?",
        ],
        ["4%", "4%"],
        ["5%", "5%"],
        ["30%", "30%"],
      ],
      [
        "jobs",
        [
          "Labor force, participation, and Okun’s law",
          "Lực lượng lao động, tham gia và định luật Okun",
        ],
        [
          "The labor force is employed plus unemployed. In a standard survey an unemployed person lacks a job, is available, and is actively seeking work, with survey-specific exceptions. The unemployment denominator is the labor force; participation divides the labor force by the relevant working-age population. Do not infer job creation solely from falling unemployment.",
          "Lực lượng lao động gồm người có việc và thất nghiệp. Trong khảo sát chuẩn, người thất nghiệp không có việc, sẵn sàng làm và chủ động tìm việc, với ngoại lệ tùy khảo sát. Mẫu số thất nghiệp là lực lượng lao động; tỷ lệ tham gia lấy lực lượng lao động chia dân số trong độ tuổi xét. Không suy ra có thêm việc chỉ vì thất nghiệp giảm.",
        ],
        [
          "With 90 employed, 10 searching, and 25 others, unemployment is 10/100 = 10%. If five stop searching, employment is unchanged yet unemployment becomes 5/95 ≈ 5.26%. Okun's law is an empirical approximation: if your exercise assumes a −2% output gap per extra point of unemployment and the natural rate is 4%, a −4% gap implies actual unemployment of about 6%. The coefficient is not universal.",
          "Có 90 người có việc, 10 đang tìm và 25 người khác thì thất nghiệp là 10/100 = 10%. Khi năm người ngừng tìm, số việc không đổi nhưng thất nghiệp thành 5/95 ≈ 5,26%. Định luật Okun là xấp xỉ thực nghiệm: nếu đề giả định chênh lệch sản lượng −2% cho mỗi điểm phần trăm thất nghiệp cao hơn tự nhiên, với tự nhiên 4% và chênh lệch −4% thì thất nghiệp thực tế khoảng 6%. Hệ số không phổ quát.",
        ],
        [
          "Can measured unemployment fall with no new jobs?",
          "Thất nghiệp đo được có thể giảm mà không thêm việc không?",
        ],
        [
          "Yes, if some job seekers leave the labor force",
          "Có, nếu một số người ngừng tìm việc và rời lực lượng lao động",
        ],
        [
          "No, the denominator never changes",
          "Không, mẫu số không bao giờ đổi",
        ],
        ["Only if the population has fallen", "Chỉ khi dân số giảm"],
      ],
    ],
  },
  {
    key: "expenditure",
    title: [
      "Planned expenditure and equilibrium",
      "Chi tiêu dự kiến và sản lượng cân bằng",
    ],
    chapters: [
      [
        "consumption",
        [
          "Consumption, saving, and disposable income",
          "Tiêu dùng, tiết kiệm và thu nhập khả dụng",
        ],
        [
          "Disposable income is income after net taxes. A consumption function C = a + cYd separates autonomous spending a from the additional spending c out of an extra unit of disposable income. MPC c is a slope, not the fraction of all income consumed. In a simple two-use budget, saving S = Yd − C, so MPS = 1 − c.",
          "Thu nhập khả dụng là thu nhập sau thuế ròng. Hàm C = a + cYd tách chi tiêu tự định a khỏi chi tiêu tăng thêm c từ một đơn vị thu nhập khả dụng tăng. MPC c là độ dốc, không phải tỷ phần toàn bộ thu nhập dành cho tiêu dùng. Trong ngân sách hai mục đích, S = Yd − C nên MPS = 1 − c.",
        ],
        [
          "With C = 40 + 0.75Yd, at income 200 consumption is 190 and saving 10. At 240 consumption is 220 and saving 20. The change in consumption is 30 out of 40 even though the initial average share was 95%. Autonomous consumption may be financed by borrowing or drawing down assets.",
          "Với C = 40 + 0,75Yd, thu nhập 200 cho tiêu dùng 190 và tiết kiệm 10. Khi thu nhập 240, tiêu dùng 220, tiết kiệm 20. Tiêu dùng tăng 30 trên 40 dù tỷ lệ tiêu dùng bình quân ban đầu 95%. Tiêu dùng tự định có thể được tài trợ bằng vay nợ hoặc giảm tài sản.",
        ],
        [
          "If MPC is 0.75, what is MPS in this model?",
          "Nếu MPC bằng 0,75 thì MPS trong mô hình bằng bao nhiêu?",
        ],
        ["0.25", "0,25"],
        ["0.75", "0,75"],
        ["1.75", "1,75"],
      ],
      [
        "inventories",
        [
          "Inventories tell firms whether to expand",
          "Tồn kho báo hiệu có nên tăng sản xuất",
        ],
        [
          "In the fixed-price Keynesian cross, equilibrium means planned expenditure E equals output Y. Firms make production decisions before all sales occur. Unsold goods appear as unplanned inventory accumulation when Y > E; unexpectedly low inventories when E > Y encourage higher production. The model assumes that quantities can adjust and prices are broadly fixed over the relevant interval.",
          "Trong giao điểm Keynes giá cố định, cân bằng nghĩa là chi tiêu dự kiến E bằng sản lượng Y. Doanh nghiệp chọn mức sản xuất trước khi biết mọi giao dịch. Khi Y > E, hàng chưa bán làm tồn kho tăng ngoài dự kiến; khi E > Y, tồn kho thấp bất ngờ khuyến khích tăng sản xuất. Mô hình giả định lượng có thể điều chỉnh còn giá nhìn chung cố định trong khoảng thời gian xét.",
        ],
        [
          "With E = 100 + 0.75Y, at Y = 500 planned spending is 475. Inventory rises unexpectedly by 25, so production tends to fall. At Y = 400 there is no surprise because E = 400. Do not confuse this E–Y diagram with the AD–AS model, which puts the price level on the vertical axis.",
          "Với E = 100 + 0,75Y, tại Y = 500 chi tiêu dự kiến bằng 475. Tồn kho tăng ngoài dự kiến 25 nên sản xuất có xu hướng giảm. Tại Y = 400 không có bất ngờ vì E = 400. Không nhầm sơ đồ E–Y với AD–AS, nơi trục đứng là mức giá.",
        ],
        [
          "If planned spending is 475 and output is 500, what happens first?",
          "Nếu chi tiêu dự kiến 475 và sản lượng 500, điều gì xảy ra trước?",
        ],
        ["Unplanned inventories rise", "Tồn kho ngoài dự kiến tăng"],
        ["Unplanned inventories fall", "Tồn kho ngoài dự kiến giảm"],
        ["The price level must rise immediately", "Mức giá phải tăng ngay"],
      ],
      [
        "multiplier",
        [
          "Why spending can have a multiplier",
          "Vì sao chi tiêu có thể có tác động số nhân",
        ],
        [
          "An autonomous purchase becomes someone's income. That person spends a fraction c, creating income for somebody else. The first increase plus all smaller rounds is ΔA × (1 + c + c² + …) = ΔA/(1 − c) if 0 ≤ c < 1. This multiplier assumes prices, the consumption slope, and other autonomous components stay fixed.",
          "Một khoản mua tự định trở thành thu nhập của người khác. Người đó chi tỷ phần c, tạo thu nhập cho người tiếp theo. Cộng vòng đầu và các vòng nhỏ dần được ΔA × (1 + c + c² + …) = ΔA/(1 − c) nếu 0 ≤ c < 1. Số nhân này giả định giá, độ dốc tiêu dùng và các thành phần tự định khác không đổi.",
        ],
        [
          "If investment rises by 20 and c = 0.75, the first rounds are 20, 15, and 11.25. Total new equilibrium output is 20/0.25 = 80 above the original level. If c were 0.5, the same investment would raise output by 40. Do not multiply the already-computed change in total spending again.",
          "Nếu đầu tư tăng 20 và c = 0,75, ba vòng đầu là 20, 15 và 11,25. Sản lượng cân bằng tăng tổng cộng 20/0,25 = 80 so với ban đầu. Nếu c chỉ 0,5, cùng mức đầu tư làm sản lượng tăng 40. Không nhân lại phần thay đổi tổng chi tiêu đã tính xong.",
        ],
        [
          "With MPC 0.75, what is the simple spending multiplier?",
          "Với MPC 0,75, số nhân chi tiêu đơn giản bằng bao nhiêu?",
        ],
        ["4", "4"],
        ["0.25", "0,25"],
        ["1.75", "1,75"],
      ],
      [
        "thrift",
        [
          "When individual thrift lowers income",
          "Khi tiết kiệm cá nhân làm giảm thu nhập",
        ],
        [
          "An individual can save more by spending less with their income held fixed. In a closed economy at fixed prices with fixed investment, an economy-wide reduction in planned consumption shrinks someone else's income. The new equilibrium has lower output; aggregate saving still equals fixed investment. This is a short-run mechanism, not a claim that long-run saving is harmful.",
          "Một cá nhân có thể tăng tiết kiệm bằng cách giảm chi khi thu nhập của họ không đổi. Nhưng trong nền kinh tế đóng, giá và đầu tư cố định, giảm tiêu dùng dự kiến đồng loạt làm giảm thu nhập của người khác. Cân bằng mới có sản lượng thấp hơn; tiết kiệm toàn nền vẫn bằng đầu tư cố định. Đây là cơ chế ngắn hạn, không tuyên bố tiết kiệm dài hạn có hại.",
        ],
        [
          "Let I = 40 and C = 60 + 0.8Y. Equilibrium Y = 500 and saving = 40. If autonomous consumption falls to 50, equilibrium drops to 450 and saving remains 40. If investment were instead responsive to a lower interest rate, the conclusion need not be the same.",
          "Cho I = 40 và C = 60 + 0,8Y. Cân bằng Y = 500, tiết kiệm bằng 40. Nếu tiêu dùng tự định giảm còn 50, cân bằng giảm còn 450 và tiết kiệm vẫn bằng 40. Nếu đầu tư phản ứng với lãi suất thấp hơn, kết luận có thể khác.",
        ],
        [
          "What assumption keeps total saving unchanged in this example?",
          "Giả định nào khiến tổng tiết kiệm không đổi trong ví dụ?",
        ],
        ["Planned investment is fixed", "Đầu tư dự kiến cố định"],
        ["Disposable income is fixed", "Thu nhập khả dụng cố định"],
        [
          "Firms always sell at higher prices",
          "Doanh nghiệp luôn bán giá cao hơn",
        ],
      ],
    ],
  },
] satisfies MacroChapter[];
