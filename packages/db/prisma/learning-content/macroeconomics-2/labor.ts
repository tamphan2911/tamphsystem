import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoLabor = {
  key: "labor",
  title: t(
    "Wage setting, price setting, and employment",
    "Xác lập lương, định giá và việc làm",
  ),
  lessons: [
    lesson({
      key: "wage-setting",
      title: t(
        "What firms need to pay to recruit and retain workers",
        "Doanh nghiệp cần trả bao nhiêu để tuyển và giữ người?",
      ),
      minutes: 22,
      concept: t(
        "The reservation wage is the lowest wage a worker would accept for a given job. It depends on what the worker could do instead, as well as the hours and conditions the job offers. The wage a firm sets can be higher: the firm may need to attract suitable applicants, reduce turnover, or encourage effort it cannot fully observe. When staying in the job is more valuable than the next-best alternative, losing it is more costly to the worker.\n\nThe wage-setting curve shows the real wage firms need to offer at each economy-wide employment level under the model's assumptions. When employment is already high, workers generally have better chances of finding another job. Firms therefore need a higher wage to retain workers or make job loss costly enough to sustain effort. This explains an upward slope; a change in outside options at the same employment level instead shifts the curve.",
        "Mức lương chấp nhận tối thiểu là mức thấp nhất người lao động đồng ý nhận cho một công việc cụ thể. Mức này phụ thuộc vào lựa chọn thay thế, giờ làm và điều kiện làm việc. Doanh nghiệp có thể trả cao hơn để thu hút người phù hợp, hạn chế nghỉ việc hoặc khuyến khích nỗ lực khi không thể giám sát đầy đủ. Nếu giữ việc có lợi hơn phương án thay thế tốt nhất, người lao động sẽ mất nhiều hơn khi mất việc.\n\nĐường xác lập tiền lương cho biết mức lương thực mà doanh nghiệp cần trả ứng với từng mức việc làm của cả nền kinh tế, theo các giả định của mô hình. Khi nhiều người đã có việc, cơ hội tìm công việc khác thường tốt hơn. Doanh nghiệp vì thế cần trả cao hơn để giữ người hoặc để người lao động có động lực duy trì nỗ lực. Đó là lý do đường này dốc lên. Nếu lựa chọn thay thế thay đổi ngay cả khi số người có việc không đổi thì cả đường sẽ dịch chuyển.",
      ),
      method: t(
        "Let N be the number employed in a labor force of 100. Use the illustrative real wage schedule w = 3 + 0.06N. The slope captures tighter hiring conditions as employment rises. It is not an estimate from a country. A higher wage at every N shifts the schedule; higher N with the same rule moves along it. Wages are in the same units of purchasing power in every case.",
        "Gọi N là số người có việc trong lực lượng lao động 100 người. Dùng đường lương thực minh họa w = 3 + 0,06N. Độ dốc dương phản ánh tuyển và giữ người khó hơn khi nhiều người đã có việc. Đây không phải ước tính của một quốc gia. Nếu tại mọi N đều phải trả cao hơn thì cả đường dịch chuyển; nếu chỉ N tăng mà quy tắc giữ nguyên thì điểm di chuyển dọc đường. Các mức lương đều dùng cùng đơn vị sức mua.",
      ),
      worked: t(
        "At N = 60 the schedule gives 3 + 0.06 × 60 = 6.6. At N = 70 it gives 7.2. Draw two points on the same wage-setting curve. If employers report more counteroffers from other firms, that helps explain higher wages when employment is high; the two points by themselves do not show why employment changed.",
        "Tại N = 60, lương là 3 + 0,06 × 60 = 6,6. Tại N = 70, lương là 7,2. Đặt hai điểm lên cùng đường định lương. Nếu doanh nghiệp cho biết người lao động thường nhận được lời mời tốt hơn từ nơi khác, đó là một cách giải thích vì sao phải trả cao hơn khi việc làm nhiều. Hai điểm trên hình chưa cho biết nguyên nhân khiến số việc thay đổi.",
      ),
      variationTitle: t(
        "When outside options improve",
        "Khi lựa chọn việc làm khác tốt hơn",
      ),
      variation: t(
        "Suppose a job-search service improves outside options enough to add 0.3 to the required wage at each N, without changing the slope. At N = 60 the wage now required is 6.9. This is a shift, not evidence that more people are already employed. The direction of any change in total employment still requires the price-setting side of the model.",
        "Giả sử dịch vụ giới thiệu việc làm giúp người lao động có lựa chọn tốt hơn, khiến mức lương cần trả tại mỗi N tăng 0,3, còn độ dốc giữ nguyên. Với N = 60, mức lương cần trả nay là 6,9. Đây là dịch chuyển đường định lương, chưa phải bằng chứng số người có việc đã tăng. Muốn biết việc làm sau cùng đổi theo hướng nào, cần xét thêm phía định giá.",
      ),
      practice: [
        t(
          "Compare the original wage at N = 65 with the new wage at N = 60. If they match, does that imply the schedules are identical?",
          "So mức lương ban đầu tại N = 65 với mức lương mới tại N = 60. Nếu bằng nhau, có thể kết luận hai đường giống nhau không?",
        ),
        t(
          "Both are 6.9: 3 + 0.06 × 65 and 3.3 + 0.06 × 60. The same wage at two different employment levels does not make the curves identical. For a shift, compare wages at the same N.",
          "Cả hai bằng 6,9: 3 + 0,06 × 65 và 3,3 + 0,06 × 60. Cùng mức lương tại hai mức việc làm khác nhau không có nghĩa hai đường trùng nhau. Muốn xét dịch chuyển, hãy so lương tại cùng N.",
        ),
      ],
      check: [
        t(
          "At every fixed N, the wage needed to retain workers is 0.3 higher. What changed?",
          "Tại mọi mức N cho trước, lương để giữ người đều tăng 0,3. Điều gì thay đổi?",
        ),
        1,
        t(
          "A movement along the old wage-setting curve",
          "Điểm di chuyển dọc đường định lương cũ",
        ),
        t("The wage-setting curve shifts up", "Đường định lương dịch lên"),
        t(
          "The labor force necessarily grows by 0.3",
          "Lực lượng lao động chắc chắn tăng 0,3",
        ),
      ],
      reading: {
        path: "01-supply-side-macroeconomy-06-wage-setting.html",
        label: "§1.6, wage setting",
        task: t(
          "Compare the wage a worker accepts with the wage a firm sets to elicit effort.",
          "Phân biệt mức lương người lao động chấp nhận với mức doanh nghiệp trả để khuyến khích làm việc tốt.",
        ),
      },
    }),
    lesson({
      key: "price-setting",
      title: t(
        "Read a markup as a wedge between productivity and real wages",
        "Phần cộng giá tạo khoảng cách giữa năng suất và lương thực",
      ),
      minutes: 22,
      concept: t(
        "A firm's price covers unit labor cost and a markup in this model. If one worker produces more, unit labor cost falls at the same nominal wage. If competition changes the markup, prices can move even with identical productivity. Both changes affect what a nominal wage can buy, but they are not the same economic event.",
        "Trong mô hình này, giá bán gồm chi phí lao động cho một đơn vị hàng và phần cộng thêm. Nếu mỗi người làm được nhiều hơn, chi phí lao động cho mỗi đơn vị giảm khi lương danh nghĩa giữ nguyên. Nếu cạnh tranh làm doanh nghiệp đổi tỷ lệ cộng giá, giá có thể đổi dù năng suất đứng yên. Cả hai ảnh hưởng tới sức mua của lương danh nghĩa, nhưng là hai cơ chế khác nhau.",
      ),
      method: t(
        "Let A be output per worker, W the nominal wage, and m the markup **on labor cost** expressed as a decimal. Then unit labor cost is W/A, P = (1 + m)W/A, and the price-setting real wage is W/P = A/(1 + m). A 25% markup on cost is a 20% margin on the selling price. Do not plug the margin into the markup formula.",
        "Gọi A là sản lượng mỗi lao động, W là lương danh nghĩa và m là tỷ lệ cộng thêm **trên chi phí lao động**, viết dưới dạng số thập phân. Chi phí lao động đơn vị là W/A; giá P = (1 + m)W/A; lương thực theo phía định giá là W/P = A/(1 + m). Cộng 25% trên chi phí tương đương biên lợi nhuận 20% trên giá bán trong mô hình này. Không thế 20% vào công thức dành cho tỷ lệ cộng giá.",
      ),
      worked: t(
        "Take A = 9 units per worker, W = 90 currency units, and m = 0.25. Labor costs 10 per unit of output, price is 12.5, and real wage is 90/12.5 = 7.2 units of output per worker. This is the wage consistent with the chosen markup, not a claim that every worker's observed wage adjusts immediately.",
        "Cho A = 9 sản phẩm trên mỗi lao động, W = 90 đơn vị tiền và m = 0,25. Chi phí lao động là 10 mỗi sản phẩm; giá bán 12,5; lương thực bằng 90/12,5 = 7,2 sản phẩm trên mỗi lao động. Đây là mức lương phù hợp với tỷ lệ cộng giá đã cho, không có nghĩa lương quan sát được của mọi người điều chỉnh ngay.",
      ),
      variationTitle: t(
        "Lower markup versus higher productivity",
        "Cộng giá ít hơn hay nâng năng suất?",
      ),
      variation: t(
        "With A unchanged at 9 and m down to 0.20, the real wage becomes 7.5. It would also be 7.5 at m = 0.25 if productivity rose to 9.375. The same real wage can come from stronger competition or higher productivity. To distinguish them, compare output per worker and pricing relative to unit labor cost, not only the final real wage.",
        "Nếu A vẫn là 9 và m giảm xuống 0,20, lương thực là 7,5. Nếu m vẫn là 0,25 nhưng năng suất lên 9,375 thì lương thực cũng là 7,5. Lương thực giống nhau có thể đến từ cạnh tranh mạnh hơn hoặc năng suất cao hơn. Muốn phân biệt, cần số liệu sản lượng mỗi lao động và tỷ lệ giá bán so với chi phí lao động đơn vị.",
      ),
      practice: [
        t(
          "If A rises to 9.6 but the price-setting real wage remains 7.2, what cost markup fits? Does keeping the real wage constant imply keeping prices constant?",
          "Nếu A tăng lên 9,6 nhưng lương thực theo định giá vẫn là 7,2, tỷ lệ cộng trên chi phí là bao nhiêu? Lương thực không đổi có đồng nghĩa giá không đổi không?",
        ),
        t(
          "Solve m = 9.6/7.2 − 1 ≈ 33.33%. The ratio W/P stays at 7.2, but W and P can both change proportionally. We cannot infer either nominal level without another input.",
          "Giải m = 9,6/7,2 − 1 ≈ 33,33%. Tỷ số W/P vẫn là 7,2, nhưng W và P có thể cùng đổi theo tỷ lệ. Chưa biết riêng mức lương danh nghĩa hay mức giá nếu thiếu dữ kiện khác.",
        ),
      ],
      check: [
        t(
          "At cost 80 and price 100, what markup belongs in the cost-markup formula?",
          "Chi phí là 80, giá bán là 100. Phải dùng tỷ lệ cộng giá nào trong công thức tính trên chi phí?",
        ),
        2,
        t("20% of cost", "20% của chi phí"),
        t("80% of cost", "80% của chi phí"),
        t("25% of cost", "25% của chi phí"),
      ],
      reading: {
        path: "01-supply-side-macroeconomy-07-price-setting.html",
        label: "§1.7, price setting",
        task: t(
          "Identify whether each markup in the reading is expressed as a share of cost or of price; use the cost convention in this exercise.",
          "Kiểm tra mỗi tỷ lệ trong bài đọc tính trên chi phí hay giá bán; bài tập này dùng quy ước tính trên chi phí.",
        ),
      },
    }),
    lesson({
      key: "wage-price-lab",
      title: t(
        "Compare two labor-market equilibria",
        "So sánh hai điểm cân bằng lao động",
      ),
      minutes: 24,
      lab: "macro-two-wage-price",
      concept: t(
        "Combine the wage that firms need to pay at each employment level with the real wage compatible with their prices. The model's intersection is not a promise of full employment. The horizontal axis counts workers employed from a labor force of 100; 100 minus employment is the number unemployed, and in this example is also the percentage unemployed.",
        "Kết hợp mức lương doanh nghiệp cần trả tại mỗi mức việc làm với mức lương thực phù hợp với giá bán. Giao điểm của mô hình không có nghĩa là toàn dụng lao động. Trục ngang đo số người có việc trong lực lượng lao động 100 người. Lấy 100 trừ số có việc được số thất nghiệp; trong ví dụ này, con số đó cũng chính là tỷ lệ phần trăm thất nghiệp.",
      ),
      method: t(
        "Use WS = 3 + 0.06N and PS = 9/(1 + m), where m is the cost markup. Below the graph the slider gives the markup in percent, while the equation uses its decimal equivalent. Predict what happens if the rate changes from 25% to 50%, leaving the wage curve and labor force fixed.",
        "Dùng WS = 3 + 0,06N và PS = 9/(1 + m), trong đó m là tỷ lệ cộng trên chi phí. Thanh trượt ghi phần trăm, còn phương trình dùng số thập phân. Hãy dự đoán điều xảy ra nếu tỷ lệ này từ 25% lên 50%, giữ nguyên đường định lương và lực lượng lao động.",
      ),
      worked: t(
        "At 25%, PS is 7.2. Equating the schedules gives N = (7.2 − 3)/0.06 = 70, so unemployment is 30%. At 50%, PS is 6 and N = (6 − 3)/0.06 = 50, so unemployment is 50%. The price-setting line moves down, and the intersection moves along the unchanged wage-setting curve. These rates are exaggerated for the exercise, not predictions for a particular economy.",
        "Tại 25%, PS bằng 7,2. Cho hai đường bằng nhau được N = (7,2 − 3)/0,06 = 70, tức thất nghiệp 30%. Tại 50%, PS bằng 6, N = (6 − 3)/0,06 = 50, tức thất nghiệp 50%. Đường định giá dịch xuống; giao điểm di chuyển dọc đường định lương cũ. Các tỷ lệ được chọn để dễ thấy cơ chế, không phải dự báo của một nền kinh tế cụ thể.",
      ),
      variationTitle: t(
        "Same wage, another productivity level",
        "Cùng mức lương, năng suất khác",
      ),
      variation: t(
        "The slider changes only markups. Off the graph, suppose productivity reaches 10.8 while the markup is still 50%. The new price-setting wage is 10.8/1.50 = 7.2, so N returns to 70 with WS unchanged. A recovered wage does not identify which input moved; check productivity and the markup separately.",
        "Thanh trượt chỉ đổi tỷ lệ cộng giá. Xét ngoài đồ thị: năng suất lên 10,8 trong khi tỷ lệ cộng giá vẫn là 50%. Lương theo định giá là 10,8/1,50 = 7,2; nếu WS không đổi, N trở về 70. Lương phục hồi chưa cho biết biến nào đã đổi. Hãy kiểm tra riêng năng suất và tỷ lệ cộng giá.",
      ),
      practice: [
        t(
          "At the original 25% markup, a change in wage-setting institutions lifts WS to 3.6 + 0.06N. Find the new N and the change in unemployment. Does this compare two points on the same WS curve?",
          "Giữ tỷ lệ cộng giá 25%, nhưng thể chế định lương thay đổi làm WS thành 3,6 + 0,06N. Tính N mới và mức thay đổi thất nghiệp. Có phải đang so hai điểm trên cùng đường WS không?",
        ),
        t(
          "N = (7.2 − 3.6)/0.06 = 60. Unemployment rises from 30% to 40%, an increase of 10 percentage points. WS shifted upward; PS fixed the real wage here. That is conditional on PS, productivity, and the labor force staying fixed.",
          "N = (7,2 − 3,6)/0,06 = 60. Thất nghiệp từ 30% lên 40%, tức tăng 10 điểm phần trăm. WS dịch lên, còn PS giữ lương thực ở mức cũ. Kết quả phụ thuộc vào giả định PS, năng suất và lực lượng lao động không đổi.",
        ),
      ],
      check: [
        t(
          "With the original WS and a 50% markup, how many are employed?",
          "Giữ WS ban đầu và tỷ lệ cộng giá 50%. Có bao nhiêu người có việc?",
        ),
        0,
        t("50", "50"),
        t("70", "70"),
        t("60", "60"),
      ],
      reading: {
        path: "01-supply-side-macroeconomy-08-ws-ps-equilibrium.html",
        label: "§1.8, equilibrium",
        task: t(
          "Draw the price-setting shift in the textbook figure and label the original and new intersections.",
          "Vẽ phần dịch chuyển của đường định giá theo hình trong sách, rồi ghi rõ giao điểm cũ và mới.",
        ),
      },
    }),
    lesson({
      key: "wage-bill-case",
      title: t(
        "Labor brief: higher wages do not guarantee a higher wage bill",
        "Bản phân tích lao động: lương cao hơn chưa chắc quỹ lương lớn hơn",
      ),
      minutes: 30,
      workshop: true,
      concept: t(
        "An aggregate wage distribution depends on how many people receive a wage as well as the purchasing power of that wage. The previous lab holds the labor force fixed and treats employed workers alike. Use that simple framework to interpret an original data table, then state where it would mislead a real analyst.",
        "Phân phối thu nhập từ lao động phụ thuộc cả vào số người nhận lương lẫn sức mua của lương. Bài trước giữ lực lượng lao động cố định và coi người có việc như nhau. Hãy dùng khung đơn giản đó để đọc bảng số liệu giả định dưới đây, rồi nêu giới hạn khi áp dụng cho dữ liệu thật.",
      ),
      method: t(
        `[Download the labor scenario CSV](${macroTwoPractice}/labor-scenarios.csv). The column labor_force is the labor force N₀, A is output per employed worker, and m is the cost markup (decimal). For each row calculate real wage w = A/(1 + m), employed N = (w − WS intercept)/WS slope, unemployment rate 100 × (N₀ − N)/N₀, and the real wage bill N × w. For the exercise the schedules intersect within 0 ≤ N ≤ N₀; do not round N until computing the final indicators.`,
        `[Tải bảng dữ liệu tình huống lao động](${macroTwoPractice}/labor-scenarios.csv). Cột labor_force là lực lượng lao động N₀; A là sản lượng mỗi lao động; m là tỷ lệ cộng trên chi phí, viết dưới dạng thập phân. Mỗi dòng tính w = A/(1 + m), số có việc N = (w − tung độ gốc WS)/độ dốc WS, tỷ lệ thất nghiệp 100 × (N₀ − N)/N₀ và tổng quỹ lương thực N × w. Trong bài, giao điểm đều nằm trong 0 ≤ N ≤ N₀. Chỉ làm tròn sau khi tính các chỉ tiêu cuối.`,
      ),
      worked: t(
        "The `baseline` row reports labor force 100, productivity 9, markup 0.25, wage intercept 3 and slope 0.06. From the previous lab, w = 7.2 and N = 70. The real wage bill is 504. The `two-shocks` row lifts productivity to 9.6 and the wage intercept to 4.2. The price-setting wage rises to 7.68, yet N = (7.68 − 4.2)/0.06 = 58 and the bill falls to 445.44.",
        "Dòng `baseline` có lực lượng lao động 100, năng suất 9, tỷ lệ cộng giá 0,25, tung độ gốc WS bằng 3 và độ dốc 0,06. Theo bài trước, w = 7,2 và N = 70. Quỹ lương thực là 504. Ở dòng `two-shocks`, năng suất lên 9,6 và tung độ gốc WS lên 4,2. Lương theo định giá lên 7,68, nhưng N = (7,68 − 4,2)/0,06 = 58, kéo quỹ lương xuống 445,44.",
      ),
      variationTitle: t(
        "Test each change on its own",
        "Tách riêng từng thay đổi",
      ),
      variation: t(
        "The `productivity-only` row keeps WS fixed and isolates the increase in A to 9.6. Employment rises to 78 and the bill to 599.04. Comparing the combined row with the baseline therefore does not measure the effect of productivity by itself. In a real distribution brief, the wage bill would miss differences in hours, wages, transfers, and income outside employment.",
        "Dòng `productivity-only` giữ WS và chỉ cho A tăng lên 9,6. Số có việc lên 78 và quỹ lương lên 599,04. Do đó, so dòng cả hai thay đổi với dòng gốc không đo được riêng tác động của năng suất. Với dữ liệu thật, quỹ lương không phản ánh hết khác biệt về giờ làm, mức lương, trợ cấp và các khoản thu ngoài việc làm.",
      ),
      practice: [
        t(
          "Calculate the `higher-markup` and `outside-option` rows. Both lower employment. Which changes the wage for those still employed, and what happens to the wage bill in each? Write two sentences explaining why unemployment alone is not enough to infer distributional effects.",
          "Tính cho hai dòng `higher-markup` và `outside-option`. Cả hai đều làm số có việc giảm. Dòng nào làm đổi lương của người còn việc, và quỹ lương thay đổi thế nào ở mỗi dòng? Viết hai câu giải thích vì sao chỉ xem thất nghiệp không đủ để suy ra tác động phân phối.",
        ),
        t(
          "Higher markup sets w = 6 and N = 50, so unemployment is 50% and the bill 300. A higher outside option here shifts WS to intercept 3.6, leaving w = 7.2 but reducing N to 60; unemployment is 40% and the bill 432. Both lose jobs in this model, but only the markup change lowers the wage of workers who remain. We would still need household-level data to assess inequality or welfare.",
          "Khi cộng giá cao hơn, w = 6, N = 50, thất nghiệp 50% và quỹ lương 300. Lựa chọn bên ngoài tốt hơn làm tung độ gốc WS lên 3,6: w vẫn là 7,2 nhưng N giảm còn 60, thất nghiệp 40% và quỹ lương 432. Mô hình cho việc làm giảm ở cả hai, nhưng chỉ tăng tỷ lệ cộng giá làm lương người còn việc giảm. Muốn đánh giá bất bình đẳng hay phúc lợi vẫn cần số liệu theo hộ.",
        ),
      ],
      check: [
        t(
          "Why can the wage bill fall when real wage per employed worker rises?",
          "Vì sao quỹ lương có thể giảm dù lương thực mỗi người có việc tăng?",
        ),
        1,
        t(
          "The wage bill is based only on the markup",
          "Quỹ lương chỉ tính theo tỷ lệ cộng giá",
        ),
        t(
          "The number of people employed can fall enough to outweigh the higher wage",
          "Số người có việc có thể giảm đủ lớn để lấn át phần lương mỗi người tăng",
        ),
        t(
          "Higher real wages always reduce real purchasing power",
          "Lương thực cao hơn luôn làm sức mua giảm",
        ),
      ],
      reading: {
        path: "02-unemployment-wages-inequality-03-structural-unemployment.html",
        label: "§2.3, employment and inequality",
        task: t(
          "Explain why a wage bill is not a substitute for a Lorenz curve or a household income distribution.",
          "Giải thích vì sao tổng quỹ lương không thay được đường Lorenz hay phân phối thu nhập theo hộ.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
