import { chapterExercises, openStax, p, type TextbookSection } from "./model";

export const macroMeasurement: readonly TextbookSection[] = [
  {
    moduleId: "macroeconomics-1-overview",
    introKey: "policy-introduction-v1",
    coreKeys: ["indicators", "potential", "aggregate-curves", "shocks"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 6 for the measurement preview and Ch. 11 for the aggregate model.",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 6 để làm quen với các chỉ tiêu, chương 11 để học mô hình tổng cầu – tổng cung.",
    ),
    map: p(
      "1. Distinguish output, prices and employment.\n2. Define potential output and the output gap.\n3. Distinguish a level, a flow and a change over time.\n4. Explain aggregate demand and supply before analyzing shocks.",
      "1. Phân biệt chỉ tiêu sản lượng, giá cả và việc làm.\n2. Tìm hiểu sản lượng tiềm năng và chênh lệch sản lượng.\n3. Phân biệt đại lượng tại một thời điểm, đại lượng đo trong một kỳ và mức thay đổi.\n4. Giải thích tổng cầu, tổng cung trước khi phân tích cú sốc.",
    ),
    concepts: [
      {
        key: "stocks-and-flows",
        after: "potential",
        title: p(
          "Stocks, flows, and changes over time",
          "Đại lượng tại một thời điểm và đại lượng đo trong một kỳ",
        ),
        passage: openStax(
          "macro",
          "6-3-tracking-real-gdp-over-time",
          "OpenStax §6.3",
        ),
        focus: p(
          "Check what the date on a real GDP observation represents and how growth compares two periods.",
          "Xem mỗi mốc thời gian của GDP thực chỉ kỳ nào và tốc độ tăng trưởng được tính từ hai kỳ ra sao.",
        ),
        theory: [
          [
            p("Definitions and units", "Định nghĩa và đơn vị"),
            p(
              "A stock measures a quantity at a date. A flow measures activity over a stated period. Outstanding public debt at the end of December is a stock; spending, tax receipts, and newly produced output during the year are flows. The fact that all can be expressed in currency does not make the time units interchangeable.",
              "Đại lượng tại một thời điểm (stock) cho biết số lượng hoặc giá trị vào một ngày cụ thể. Đại lượng theo kỳ (flow) đo hoạt động diễn ra trong một khoảng thời gian xác định. Dư nợ công cuối tháng 12 thuộc loại thứ nhất; chi tiêu, thu thuế và sản lượng mới tạo ra trong năm thuộc loại thứ hai. Cùng tính bằng tiền không có nghĩa là các đại lượng này có thể dùng thay cho nhau.",
            ),
          ],
          [
            p(
              "Levels, differences, and rates",
              "Mức, chênh lệch và tốc độ thay đổi",
            ),
            p(
              "Subtract two comparable stock observations to get a change. Do not add end-of-month balances to find an end-of-year balance. Flows from nonoverlapping periods can be added when their units and definitions match. Real GDP growth is instead a ratio: the difference between two comparable flows divided by the earlier flow. A change in a rate is usually reported in percentage points.",
              "Hiệu của hai số dư đo theo cùng cách cho biết số dư đã thay đổi bao nhiêu. Không cộng các số dư cuối tháng để tính số dư cuối năm. Có thể cộng số liệu của các kỳ không trùng nhau nếu chúng dùng cùng đơn vị và cách đo. Riêng tốc độ tăng GDP thực là một tỷ lệ: lấy chênh lệch GDP thực giữa hai kỳ chia cho GDP thực kỳ trước. Chênh lệch giữa hai tỷ lệ phần trăm thường được tính bằng điểm phần trăm.",
            ),
          ],
          [
            p(
              "What can explain the change?",
              "Cần biết gì để giải thích biến động?",
            ),
            p(
              "A deficit may contribute to rising debt, but the change in the debt stock can also reflect valuation, asset transactions, or differences in accounting periods. In any comparison, first identify the dates, the period, the unit, and how the series is defined.",
              "Bội chi có thể góp phần làm tăng dư nợ, nhưng dư nợ còn có thể thay đổi do đánh giá lại giá trị, giao dịch tài sản hoặc khác biệt về kỳ kế toán. Trước khi so sánh, hãy xác định ngày đo, khoảng thời gian, đơn vị và cách lập từng chỉ tiêu.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Distinguish annual government purchases from outstanding debt on December 31.",
          "Phân biệt chi mua của chính phủ trong năm với dư nợ ngày 31/12.",
        ),
        p(
          "Purchases are a flow measured during the year. Outstanding debt is a stock measured on December 31.",
          "Chi mua là đại lượng phát sinh trong năm. Dư nợ là số còn nợ tại ngày 31/12.",
        ),
      ],
      [
        p(
          "Can output rise while the economy moves further below potential?",
          "Sản lượng có thể tăng trong khi nền kinh tế lại ở xa mức tiềm năng hơn không?",
        ),
        p(
          "Yes. If potential grows faster than actual output starting below potential, the ratio of actual to potential falls, making the percentage output gap more negative.",
          "Có. Nếu sản lượng thực tế đang thấp hơn tiềm năng và tăng chậm hơn, tỷ số thực tế trên tiềm năng giảm. Chênh lệch tính theo phần trăm vì thế âm hơn.",
        ),
      ],
      [
        p(
          "Given falling output and a higher price level, is an adverse supply shock proven?",
          "Sản lượng giảm và mặt bằng giá tăng có chứng minh đã xảy ra cú sốc cung bất lợi không?",
        ),
        p(
          "No. Those movements match a leftward SRAS shift with demand held fixed. Actual demand and supply can both shift; check input costs, capacity and spending before attributing a cause.",
          "Không. Hướng biến động này phù hợp với việc SRAS dịch trái khi tổng cầu không đổi. Trong thực tế, cả hai đường có thể dịch chuyển. Cần kiểm tra chi phí đầu vào, công suất và chi tiêu trước khi kết luận nguyên nhân.",
        ),
      ],
    ],
    reviewLinks: chapterExercises("macro", 11),
  },
  {
    moduleId: "macroeconomics-1-measurement",
    introKey: "policy-introduction-v1",
    coreKeys: ["gdp", "accounts", "prices", "jobs"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 6 (GDP), Ch. 8.1 (labor measures), and Ch. 9.1–9.2 (prices).",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 6 (GDP), mục 8.1 (thị trường lao động) và mục 9.1–9.2 (giá cả).",
    ),
    map: p(
      "1. Define production, GDP, final use and value added.\n2. Reconcile the expenditure and income measures.\n3. Separate current prices from production volumes; compare price indexes.\n4. Compare GDP per person and explain its limits.\n5. Classify employment and compute the relevant labor-market rates.",
      "1. Định nghĩa GDP, sản phẩm cuối cùng và giá trị tăng thêm.\n2. Đối chiếu cách đo theo chi tiêu và theo thu nhập.\n3. Tách tác động của giá khỏi sản lượng; phân biệt các chỉ số giá.\n4. So sánh GDP bình quân đầu người và giải thích giới hạn.\n5. Phân loại tình trạng việc làm và chọn đúng mẫu số khi tính tỷ lệ.",
    ),
    concepts: [
      {
        key: "gdp-per-person",
        after: "prices",
        title: p(
          "GDP per person and what GDP cannot tell us",
          "GDP bình quân đầu người và những điều GDP không đo được",
        ),
        passage: openStax(
          "macro",
          "6-5-how-well-gdp-measures-the-well-being-of-society",
          "OpenStax §6.5",
        ),
        focus: p(
          "Identify which aspects of well-being are outside the production measure, and why.",
          "Xác định những mặt của chất lượng sống không nằm trong chỉ tiêu sản lượng và lý do.",
        ),
        theory: [
          [
            p(
              "Aggregate and per-person output",
              "Tổng sản lượng và sản lượng bình quân",
            ),
            p(
              "Total GDP measures the domestic production of the entire economy. GDP per person divides that total by population. Comparing real GDP per person over time removes domestic price changes under the chosen real-GDP measure and accounts for shifts in population size. Total real GDP can rise while real GDP per person falls if population grows faster.",
              "GDP đo giá trị sản xuất trong phạm vi cả nền kinh tế. GDP bình quân đầu người lấy GDP chia cho dân số. Khi so sánh GDP thực bình quân đầu người qua thời gian, ta vừa loại ảnh hưởng biến động giá theo cách tính GDP thực, vừa tính đến thay đổi dân số. Nếu dân số tăng nhanh hơn GDP thực, GDP thực có thể tăng trong khi GDP thực bình quân đầu người lại giảm.",
            ),
          ],
          [
            p("Cross-country comparisons", "So sánh giữa các quốc gia"),
            p(
              "Convert both countries to a common unit before comparing levels. Market exchange rates value currencies for exchange and can move quickly. Purchasing-power parity uses relative prices for comparable goods and services to compare what output can buy. Do not treat a market-rate conversion as if it directly measured local living costs.",
              "Muốn so sánh mức GDP giữa hai nước, cần quy về cùng đơn vị. Tỷ giá thị trường phản ánh giá trao đổi giữa hai đồng tiền và có thể biến động nhanh. Ngang giá sức mua dựa trên giá tương đối của hàng hóa và dịch vụ có thể so sánh để đối chiếu sức mua. Đổi tiền theo tỷ giá thị trường không đồng nghĩa với đo trực tiếp chi phí sinh hoạt trong nước.",
            ),
          ],
          [
            p(
              "Production is not well-being",
              "Sản lượng không đồng nghĩa với chất lượng sống",
            ),
            p(
              "An average does not describe who receives income. Production statistics are also not designed to measure leisure, health, environmental damage, or much unpaid household work. Use the measure for production, and add distribution, health or environmental indicators when the question concerns those outcomes.",
              "Số bình quân không cho biết thu nhập được phân chia cho ai. Số liệu sản lượng cũng không nhằm đo thời gian nghỉ ngơi, sức khỏe, thiệt hại môi trường hay phần lớn công việc gia đình không được trả công. Dùng GDP để đo sản xuất, và bổ sung chỉ tiêu phù hợp nếu câu hỏi liên quan đến phân phối, sức khỏe hoặc môi trường.",
            ),
          ],
        ],
      },
      {
        key: "labor-denominators",
        after: "prices",
        title: p(
          "Employment, participation, and unemployment",
          "Việc làm, tham gia lực lượng lao động và thất nghiệp",
        ),
        passage: openStax(
          "macro",
          "8-1-how-economists-define-and-compute-unemployment-rate",
          "OpenStax §8.1",
        ),
        focus: p(
          "Trace which people belong in the denominator of each rate.",
          "Đối chiếu những ai được tính vào mẫu số của từng tỷ lệ.",
        ),
        theory: [
          [
            p("Who counts?", "Những ai được tính?"),
            p(
              "In the simplified classification here, people who work are employed. Among people who do not work, those who are available and actively looking for work are unemployed. Others are outside the labor force. The labor force is employed plus unemployed; it is not the entire population eligible for the survey.",
              "Theo cách phân loại đơn giản trong bài này, người đang làm việc thuộc nhóm có việc. Trong số người không làm việc, ai sẵn sàng và đang chủ động tìm việc thì được tính là thất nghiệp. Những người còn lại nằm ngoài lực lượng lao động. Lực lượng lao động bằng số người có việc cộng số người thất nghiệp, không phải toàn bộ dân số thuộc diện khảo sát.",
            ),
          ],
          [
            p("Two measures, two denominators", "Hai chỉ tiêu, hai mẫu số"),
            p(
              "The unemployment rate divides unemployed people by the labor force. The participation rate divides the labor force by the relevant working-age population. If someone without a job stops looking, both the measured unemployed count and the labor force fall, while employment is unchanged. A lower unemployment rate alone is therefore not evidence of new jobs.",
              "Tỷ lệ thất nghiệp lấy số người thất nghiệp chia cho lực lượng lao động. Tỷ lệ tham gia lấy lực lượng lao động chia cho dân số trong độ tuổi được khảo sát. Khi một người chưa có việc ngừng tìm việc, cả số người thất nghiệp và quy mô lực lượng lao động đều giảm, còn số người có việc không đổi. Vì thế, tỷ lệ thất nghiệp giảm chưa đủ để kết luận có thêm việc làm.",
            ),
          ],
          [
            p("Limits of the headline rate", "Giới hạn của tỷ lệ thất nghiệp"),
            p(
              "Someone working fewer hours than desired may still be employed under the survey rules. When assessing labor-market conditions, examine participation and employment alongside unemployment. Compare periods using the same survey definition and population.",
              "Người làm ít giờ hơn mong muốn vẫn có thể được xếp vào nhóm có việc theo quy định khảo sát. Khi đánh giá thị trường lao động, hãy xem tỷ lệ thất nghiệp cùng với tỷ lệ tham gia và số người có việc. Chỉ so sánh các kỳ dùng cùng cách phân loại và phạm vi dân số.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "A family buys new bread and sells a used oven directly to a neighbor. What counts as current production?",
          "Một gia đình mua bánh mì mới và bán trực tiếp chiếc lò đã qua sử dụng cho hàng xóm. Khoản nào là sản xuất trong kỳ?",
        ),
        p(
          "The newly produced bread counts. The used oven changes owners but is not newly produced; no separate intermediary service is stated.",
          "Bánh mì mới sản xuất được tính. Chiếc lò chỉ đổi chủ, không được sản xuất lại. Đề bài không có dịch vụ trung gian phát sinh.",
        ),
      ],
      [
        p(
          "If quantities stay fixed and all prices rise by 10%, what happens to nominal and fixed-base real GDP?",
          "Nếu sản lượng không đổi còn mọi mức giá tăng 10%, GDP danh nghĩa và GDP thực theo giá năm gốc thay đổi ra sao?",
        ),
        p(
          "Nominal GDP rises 10%; real GDP is unchanged because both periods use the same base prices.",
          "GDP danh nghĩa tăng 10%; GDP thực không đổi vì sản lượng hai kỳ đều được định giá theo cùng bộ giá năm gốc.",
        ),
      ],
      [
        p(
          "In a survey of 200 adults, 120 work and 20 unemployed people actively seek work. Find participation and unemployment.",
          "Trong mẫu gồm 200 người trưởng thành, 120 người có việc và 20 người thất nghiệp đang tìm việc. Tính tỷ lệ tham gia và tỷ lệ thất nghiệp.",
        ),
        p(
          "The labor force is 140. Participation is 140/200 = 70%; unemployment is 20/140 ≈ 14.3%.",
          "Lực lượng lao động có 140 người. Tỷ lệ tham gia là 140/200 = 70%; tỷ lệ thất nghiệp là 20/140 ≈ 14,3%.",
        ),
      ],
      [
        p(
          "If real GDP grows 2% and population grows 3%, what happens to output per person?",
          "GDP thực tăng 2% còn dân số tăng 3%. Sản lượng thực bình quân đầu người thay đổi thế nào?",
        ),
        p(
          "It falls: the new ratio is 1.02/1.03 of its previous value. This does not say how any particular household's income changed.",
          "Sản lượng thực bình quân giảm: tỷ số mới bằng 1,02/1,03 lần tỷ số cũ. Kết quả này không cho biết thu nhập của từng hộ đã thay đổi ra sao.",
        ),
      ],
    ],
    reviewLinks: chapterExercises("macro", 6, 8, 9),
  },
];
