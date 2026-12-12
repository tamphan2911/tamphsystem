import { bi as b } from "./fields";
import { proposal, type Topic } from "./model";
import { references as p } from "./papers";
import { source, wdi } from "./sources";

const trade = b("Trade & development", "Thương mại & Phát triển");
const replication = "https://doi.org/10.3886/E112999V1";
const number = (value: string) => b(value, value.replace(".", ","));

export const economicsTopics = [
  {
    slug: "vietnam-exchange-rate-inflation-baseline",
    subfield: b("Macroeconomics", "Kinh tế vĩ mô"),
    title: b(
      "Do consumer prices rise faster when the Vietnamese dong weakens?",
      "Giá tiêu dùng có tăng nhanh hơn khi đồng Việt Nam mất giá?",
    ),
    idea: b(
      "Reproduce a simple annual Vietnam baseline before building a regional or higher-frequency model.",
      "Tính lại kết quả mô tả theo năm cho Việt Nam trước khi lập mô hình khu vực hoặc dùng dữ liệu tần suất cao hơn.",
    ),
    question: b(
      "How closely did annual changes in the official VND/USD exchange rate move with consumer inflation in 2015–2024?",
      "Biến động tỷ giá chính thức VND/USD theo năm đi cùng lạm phát tiêu dùng đến mức nào trong 2015–2024?",
    ),
    objective: b(
      "Calculate the sign and size of a descriptive correlation, and explain why it is not a pass-through coefficient.",
      "Tính chiều và độ lớn của tương quan mô tả, giải thích vì sao đó không phải hệ số truyền dẫn.",
    ),
    scope: b(
      "Vietnam WDI data retrieved 13 December 2026. Ten matched year pairs, 2015–2024; exchange-rate averages also use 2014 as the base for the first change. Both displayed series are percentages.",
      "Dữ liệu WDI của Việt Nam truy xuất ngày 13/12/2026. Có mười cặp năm khớp, 2015–2024; dùng thêm tỷ giá bình quân 2014 để tính biến động năm đầu. Hai chuỗi trình bày theo phần trăm.",
    ),
    sources: [
      source(
        "WDI: consumer inflation (FP.CPI.TOTL.ZG)",
        "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=VN",
        "public",
        "Use annual CPI inflation as published.",
        "Dùng lạm phát CPI theo năm đã công bố.",
      ),
      source(
        "WDI: official exchange rate (PA.NUS.FCRF)",
        "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=VN",
        "public",
        "Download years 2014–2024 in VND per US dollar. A higher rate corresponds to a weaker dong.",
        "Tải các năm 2014–2024 theo VND trên một USD. Tỷ giá tăng tương ứng đồng Việt Nam yếu đi.",
      ),
    ],
    model: b(
      "Calculate annual exchange-rate change as 100 × (current rate / previous rate − 1). Match the same years with CPI inflation and compute Pearson correlation on unrounded values.",
      "Tính biến động tỷ giá năm bằng 100 × (tỷ giá năm này / năm trước − 1). Ghép cùng năm với lạm phát CPI và tính tương quan Pearson từ số chưa làm tròn.",
    ),
    steps: [
      b(
        "In a new worksheet put years 2014–2024 in A2:A12, raw official exchange rates in B2:B12 and CPI inflation in C2:C12.",
        "Trong trang tính mới, đặt năm 2014–2024 ở A2:A12, tỷ giá chính thức gốc ở B2:B12 và lạm phát CPI ở C2:C12.",
      ),
      b(
        "In D3 enter =100*(B3/B2-1) and fill through D12. Check that 2021 has a negative exchange-rate change.",
        "Tại D3 nhập =100*(B3/B2-1) rồi kéo đến D12. Kiểm tra biến động tỷ giá năm 2021 mang dấu âm.",
      ),
      b(
        "Use =CORREL(C3:C12,D3:D12) on the full-precision results, not the rounded table below.",
        "Dùng =CORREL(C3:C12,D3:D12) với số đầy đủ, không nhập số đã làm tròn trong bảng dưới.",
      ),
    ],
    output: {
      status: "worked",
      result: b(
        "Pearson correlation was −0.128 across ten years. In 2015, the official rate rose 2.60% while inflation was 0.63%; in 2024, the corresponding values were 1.59% and 3.62%.",
        "Tương quan Pearson trong mười năm là −0,128. Năm 2015 tỷ giá chính thức tăng 2,60% còn lạm phát là 0,63%; năm 2024 hai giá trị tương ứng là 1,59% và 3,62%.",
      ),
      table: {
        columns: [
          b("Year", "Năm"),
          b("Exchange-rate change (%)", "Biến động tỷ giá (%)"),
          b("CPI inflation (%)", "Lạm phát CPI (%)"),
        ],
        rows: [
          ["2015", "2.60", "0.63"],
          ["2016", "1.09", "2.67"],
          ["2017", "1.98", "3.52"],
          ["2018", "1.04", "3.54"],
          ["2019", "1.98", "2.80"],
          ["2020", "0.69", "3.22"],
          ["2021", "−0.21", "1.83"],
          ["2022", "0.48", "3.16"],
          ["2023", "2.22", "3.25"],
          ["2024", "1.59", "3.62"],
        ].map((values) => values.map(number)),
      },
    },
    conclusion: b(
      "This ten-year comparison shows a weak negative contemporaneous correlation, not evidence that depreciation lowers inflation. Test lags and alternative samples before proposing an explanation.",
      "Phép so mười năm cho thấy tương quan cùng kỳ âm yếu, không chứng minh nội tệ mất giá làm lạm phát giảm. Kiểm tra độ trễ và các mẫu khác trước khi đưa ra lời giải thích.",
    ),
    limit: b(
      "Ten annual observations cannot separate commodity shocks, policy responses or timing. The reference paper studies import prices, not Vietnamese consumer inflation.",
      "Mười quan sát năm không tách được cú sốc hàng hóa, phản ứng chính sách hay thời điểm. Bài tham khảo nghiên cứu giá nhập khẩu, không phải lạm phát tiêu dùng của Việt Nam.",
    ),
    papers: [p.exchange],
  },
  {
    slug: "export-access-and-formal-jobs",
    subfield: trade,
    title: b(
      "Did export access move Vietnamese workers into formal firms?",
      "Mở rộng xuất khẩu có đưa lao động Việt Nam vào khu vực chính thức không?",
    ),
    idea: b(
      "Revisit the US–Vietnam trade agreement using the published replication package and ask which sectors drove the reallocation.",
      "Xem lại hiệp định thương mại Việt–Mỹ qua gói tái lập đã công bố và tìm ngành nào đóng góp nhiều nhất vào dịch chuyển lao động.",
    ),
    question: b(
      "Does the formal-employment result depend on manufacturing subsectors with the largest original tariff reductions?",
      "Kết quả về việc làm chính thức có phụ thuộc các phân ngành chế biến, chế tạo được giảm thuế nhiều nhất không?",
    ),
    objective: b(
      "Reproduce one published specification first, then vary exposure or sample selection as a documented extension.",
      "Tái lập một đặc tả đã công bố trước, sau đó đổi cách đo mức tiếp xúc hoặc cách chọn mẫu như một bài mở rộng có ghi chép.",
    ),
    scope: b(
      "Historical Vietnam study around the 2001 agreement. Follow the original worker, industry and time definitions before changing the sample.",
      "Nghiên cứu lịch sử tại Việt Nam quanh hiệp định năm 2001. Làm theo định nghĩa ban đầu về người lao động, ngành và thời gian trước khi đổi mẫu.",
    ),
    sources: [
      source(
        "AEA replication deposit (openICPSR)",
        replication,
        "public",
        "Read file-level access conditions and the README first; report any inputs not available for the chosen specification.",
        "Đọc điều kiện truy cập từng tệp và README trước; báo đầu vào không có cho đặc tả đã chọn.",
      ),
    ],
    model: b(
      "Estimate the paper's exposure-based design using pre-agreement industry tariff variation and its documented controls. Do not use later employment shares to construct exposure.",
      "Ước lượng theo thiết kế mức tiếp xúc của bài báo, dùng chênh lệch thuế theo ngành trước hiệp định và các biến kiểm soát đã nêu. Không dùng cơ cấu lao động về sau để tính mức tiếp xúc.",
    ),
    steps: [
      b(
        "Run the authors' code for the selected result, preserving data versions and the original sample.",
        "Chạy mã của tác giả cho kết quả đã chọn, giữ phiên bản dữ liệu và mẫu gốc.",
      ),
      b(
        "Record the estimate and sample size; repeat after excluding the most exposed industries using a predeclared rule.",
        "Ghi hệ số và cỡ mẫu; tính lại sau khi bỏ các ngành chịu tác động cao nhất theo quy tắc nêu trước.",
      ),
    ],
    output: proposal(
      b(
        "Replication versus sensitivity table, with coefficients in percentage points and a sample comparison.",
        "Bảng kết quả tái lập và độ nhạy, hệ số tính theo điểm phần trăm cùng đối chiếu mẫu.",
      ),
    ),
    conclusion: b(
      "Report whether the result reproduces and what changes when heavily exposed industries are removed. A mismatch should be documented, not adjusted away.",
      "Báo có lặp lại được kết quả không và điều gì thay đổi khi bỏ các ngành chịu tác động mạnh. Nếu không khớp, ghi rõ thay vì điều chỉnh cho khớp.",
    ),
    limit: b(
      "The published estimate is historical and depends on the assumptions of its exposure design. It is not a forecast for a new tariff change.",
      "Ước lượng đã công bố thuộc về giai đoạn lịch sử và phụ thuộc giả định của thiết kế mức tiếp xúc. Không dùng làm dự báo cho lần đổi thuế mới.",
    ),
    papers: [p.labor, p.poverty],
    replication: [
      { title: "AEA / openICPSR replication package", href: replication },
    ],
  },
  {
    slug: "trade-exposure-and-poverty",
    subfield: trade,
    title: b(
      "Why did poverty fall faster in some Vietnamese provinces?",
      "Vì sao nghèo giảm nhanh hơn ở một số tỉnh của Việt Nam?",
    ),
    idea: b(
      "Investigate whether pre-existing employment in export industries explains differences in subsequent poverty reduction.",
      "Tìm hiểu cơ cấu lao động có sẵn ở ngành xuất khẩu có giải thích chênh lệch giảm nghèo về sau không.",
    ),
    question: b(
      "Did provinces with higher initial exposure to US tariff cuts experience larger changes in comparable poverty measures?",
      "Các tỉnh có mức tiếp xúc ban đầu với giảm thuế Mỹ cao hơn có giảm nghèo nhiều hơn khi dùng thước đo so được không?",
    ),
    objective: b(
      "Show how the exposure measure is constructed and test whether apparent post-agreement changes reflect earlier trends.",
      "Trình bày cách xây dựng thước đo tiếp xúc và kiểm tra thay đổi sau hiệp định có phản ánh xu hướng từ trước không.",
    ),
    scope: b(
      "Proposed historical province-by-survey panel around 2001, with a common poverty definition and harmonized boundaries. Needs compatible household survey data, base employment shares and industry tariffs.",
      "Dự kiến dữ liệu tỉnh theo vòng khảo sát quanh 2001, dùng cùng định nghĩa nghèo và địa giới đã chuẩn hóa. Cần dữ liệu hộ tương thích, tỷ trọng lao động kỳ gốc và thuế theo ngành.",
    ),
    sources: [
      source(
        "World Bank Microdata Library",
        "https://microdata.worldbank.org/",
        "request",
        "Verify access to all required Vietnamese survey rounds; this is not a promise of a downloadable province panel.",
        "Kiểm tra quyền lấy đủ các vòng khảo sát Việt Nam cần thiết; không giả định có sẵn bảng dữ liệu tỉnh để tải.",
      ),
      source(
        "Original study: definitions and tariff sources",
        "https://doi.org/10.1016/j.jinteco.2011.05.007",
        "public",
        "Consult the journal record and the paper's data references for the exposure design and historical tariff requirements.",
        "Xem hồ sơ bài báo và các nguồn dữ liệu của tác giả để xác định thiết kế mức tiếp xúc và yêu cầu về thuế lịch sử.",
      ),
    ],
    model: b(
      "Weight the tariff reduction by pre-agreement industry employment shares; compare province-level poverty changes and probe pre-existing trends.",
      "Lấy mức giảm thuế nhân với tỷ trọng lao động ngành trước hiệp định; so thay đổi về nghèo giữa các tỉnh và kiểm tra xu hướng trước can thiệp.",
    ),
    steps: [
      b(
        "Match the industry and geographic definitions; record unmatched areas and weights.",
        "Đối chiếu định nghĩa ngành và địa bàn; ghi nơi không ghép được và trọng số.",
      ),
      b(
        "Compute a pre-period placebo comparison and show how large provinces influence estimates.",
        "Thử phép so giả trước hiệp định và cho thấy tỉnh lớn ảnh hưởng ước lượng ra sao.",
      ),
    ],
    output: proposal(
      b(
        "Exposure dictionary, a pre-trend comparison and a weighted effect or association estimate.",
        "Từ điển cách tính mức tiếp xúc, đối chiếu xu hướng trước và ước lượng tác động hoặc liên hệ có trọng số.",
      ),
    ),
    conclusion: b(
      "State whether findings depend on prior trends or geographic assumptions, and report lack of access rather than substituting incompatible series.",
      "Nêu kết quả có phụ thuộc xu hướng trước hay giả định địa giới không; báo thiếu quyền truy cập thay vì dùng chuỗi không tương thích.",
    ),
    limit: b(
      "Migration, concurrent reforms and different province definitions can change the comparison. Causal interpretation requires a defensible exposure assumption.",
      "Di cư, cải cách đồng thời và định nghĩa tỉnh khác nhau có thể làm đổi phép so. Cần giả định mức tiếp xúc có căn cứ để diễn giải nhân quả.",
    ),
    papers: [p.poverty, p.labor],
  },
  {
    slug: "rice-export-price-transmission",
    subfield: b("Agricultural economics", "Kinh tế nông nghiệp"),
    title: b(
      "How closely do Vietnam and Thailand rice export prices move?",
      "Giá gạo xuất khẩu Việt Nam và Thái Lan biến động cùng nhau đến mức nào?",
    ),
    idea: b(
      "Compare like-grade rice export benchmarks during stable periods and international disruptions.",
      "So giá tham chiếu xuất khẩu cùng phẩm cấp trong thời kỳ ổn định và khi thị trường quốc tế gián đoạn.",
    ),
    question: b(
      "Does the short-run comovement of monthly export prices change across market stress windows?",
      "Mức đồng biến ngắn hạn của giá xuất khẩu tháng có đổi trong giai đoạn thị trường căng thẳng không?",
    ),
    objective: b(
      "Measure the stability of the export-price relationship without conflating export quotes with domestic retail prices.",
      "Đo độ ổn định của mối liên hệ giá xuất khẩu mà không nhầm giá chào xuất khẩu với giá bán lẻ trong nước.",
    ),
    scope: b(
      "Proposed monthly data 2015–2025; use comparable 5%-broken rice export benchmarks in USD per metric ton and report matched months by window.",
      "Dự kiến dữ liệu tháng 2015–2025; dùng giá xuất khẩu tham chiếu gạo 5% tấm có thể đối chiếu, tính USD/tấn, và báo số tháng khớp từng giai đoạn.",
    ),
    sources: [
      source(
        "World Bank commodity prices: Pink Sheet",
        "https://www.worldbank.org/en/research/commodity-markets",
        "public",
        "Use the monthly workbook and verify the exact grade, missing observations and any changes in definitions.",
        "Dùng bảng tính tháng và kiểm tra phẩm cấp, quan sát thiếu và mọi thay đổi trong định nghĩa.",
      ),
    ],
    model: b(
      "Plot the price spread and compare correlations of same-month log changes. Consider a distributed-lag model only after checking enough matched observations.",
      "Vẽ chênh lệch giá và so tương quan của thay đổi log cùng tháng. Chỉ xét mô hình trễ phân phối sau khi kiểm tra có đủ tháng khớp.",
    ),
    steps: [
      b(
        "Join on calendar month and require consecutive prices before computing monthly returns.",
        "Ghép theo tháng lịch và yêu cầu giá hai tháng liên tiếp trước khi tính mức thay đổi tháng.",
      ),
      b(
        "Choose stress windows before modeling, then check how gaps and high-volatility observations affect results.",
        "Chọn giai đoạn căng thẳng trước khi chạy mô hình, rồi xem dữ liệu thiếu và biến động lớn ảnh hưởng ra sao.",
      ),
    ],
    output: proposal(
      b(
        "A matched-coverage table, two price panels and a comparison of correlations by window.",
        "Bảng số tháng khớp, hai đồ thị giá và so tương quan theo giai đoạn.",
      ),
    ),
    conclusion: b(
      "Separate evidence of comovement from evidence of which market leads, and do not infer retail affordability.",
      "Tách bằng chứng đồng biến khỏi bằng chứng thị trường nào đi trước, không suy ra khả năng chi trả ở thị trường bán lẻ.",
    ),
    limit: b(
      "Both series can respond to the same global supply shocks. Similar export grades do not eliminate changes in benchmark quality or market composition.",
      "Hai chuỗi có thể cùng phản ứng với cú sốc cung toàn cầu. Cùng phẩm cấp không loại trừ thay đổi chất lượng giá tham chiếu hay cơ cấu thị trường.",
    ),
    papers: [p.rice],
  },
  {
    slug: "exchange-rate-and-inflation",
    subfield: b("Macroeconomics", "Kinh tế vĩ mô"),
    title: b(
      "How does VND depreciation relate to inflation?",
      "Đồng Việt Nam mất giá liên hệ thế nào với lạm phát?",
    ),
    idea: b(
      "Build a Vietnam and regional comparison of exchange-rate changes and consumer prices.",
      "Lập bảng so sánh biến động tỷ giá và giá tiêu dùng giữa Việt Nam với các nước trong khu vực.",
    ),
    question: b(
      "How does the association of a weaker local currency with consumer inflation differ across economies or periods?",
      "Mối liên hệ giữa nội tệ yếu đi và lạm phát tiêu dùng khác nhau thế nào giữa các nền kinh tế hoặc giai đoạn?",
    ),
    objective: b(
      "Develop a descriptive baseline before collecting higher-frequency data for a pass-through model.",
      "Lập kết quả mô tả ban đầu trước khi thu dữ liệu tần suất cao hơn cho mô hình truyền dẫn.",
    ),
    scope: b(
      "Proposed annual WDI panel, 2000–2024, for Vietnam, Indonesia, Malaysia, the Philippines and Thailand. Use CPI inflation and local currency per US dollar; keep changes within country.",
      "Dự kiến bảng WDI theo năm 2000–2024 cho Việt Nam, Indonesia, Malaysia, Philippines và Thái Lan. Dùng lạm phát CPI và nội tệ trên USD; chỉ tính biến động trong từng nước.",
    ),
    sources: [
      wdi(
        "Use FP.CPI.TOTL.ZG for consumer inflation and record the vintage and missing years.",
        "Dùng FP.CPI.TOTL.ZG cho lạm phát tiêu dùng, ghi phiên bản và năm thiếu.",
      ),
      source(
        "WDI official exchange rate: PA.NUS.FCRF",
        "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=VN",
        "public",
        "Use period averages; verify quote direction and never overwrite missing years with zero.",
        "Dùng tỷ giá bình quân kỳ; kiểm tra chiều yết giá và không điền 0 cho năm thiếu.",
      ),
    ],
    model: b(
      "Start with paired plots and a country/year fixed-effects panel of annual changes. Treat five-country inference cautiously; a later monthly study can model lagged responses and global commodity shocks.",
      "Bắt đầu bằng đồ thị đối chiếu và mô hình bảng hiệu ứng cố định nước, năm cho biến động năm. Thận trọng khi suy luận với năm nước; nghiên cứu tháng về sau có thể xét độ trễ và cú sốc hàng hóa toàn cầu.",
    ),
    steps: [
      b(
        "Use the same quote convention in every country: a rise means local currency depreciation against the dollar.",
        "Dùng cùng chiều yết giá ở mọi nước: tỷ giá tăng nghĩa là nội tệ mất giá so với USD.",
      ),
      b(
        "Compare results with and without crisis years and show the coverage of each country.",
        "So kết quả có và không có năm khủng hoảng, trình bày độ phủ từng nước.",
      ),
    ],
    output: proposal(
      b(
        "Country plots, coverage table and sensitivity of the descriptive coefficient.",
        "Đồ thị từng nước, bảng độ phủ và độ nhạy của hệ số mô tả.",
      ),
    ),
    conclusion: b(
      "Report the sign and robustness without claiming an identified policy effect. Use monthly import prices for a closer extension of the reference study.",
      "Báo chiều và độ vững, không khẳng định đã xác định tác động chính sách. Dùng giá nhập khẩu tháng nếu muốn mở rộng gần bài tham khảo hơn.",
    ),
    limit: b(
      "Annual averages obscure timing. Inflation can also move the exchange rate, and the benchmark studies import rather than consumer prices.",
      "Bình quân năm che thời điểm thay đổi. Lạm phát cũng có thể làm tỷ giá đổi, và bài tham khảo nghiên cứu giá nhập khẩu, không phải giá tiêu dùng.",
    ),
    papers: [p.exchange],
  },
] satisfies readonly Topic[];
