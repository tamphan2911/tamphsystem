import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { node, panel } from "../lesson-figures/model";

const quantityDate = p("Year", "Năm");
export const macroOverviewReadings: Readonly<Record<string, ReadingDepth>> = {
  "overview-textbook-scope-of-domestic-production-v1": {
    sections: [
      [
        p("What GDP is meant to count", "GDP được dùng để đếm gì?"),
        p(
          "Gross domestic product (GDP) is the market value of final goods and services produced within an economy during a specified period. Domestic refers to the location of production, not ownership. Production by a foreign-owned factory inside the territory contributes to domestic output. Income earned by residents or domestic companies from production abroad is a separate question studied with national income. The period matters too: a completed asset produced last year does not become new output this year just because it is resold.",
          "Tổng sản phẩm trong nước (GDP) là giá trị thị trường của hàng hóa và dịch vụ cuối cùng được sản xuất trong lãnh thổ trong một kỳ nhất định. “Trong nước” chỉ nơi sản xuất, không chỉ chủ sở hữu. Nhà máy vốn nước ngoài sản xuất trong lãnh thổ vẫn đóng góp vào GDP. Thu nhập người cư trú hoặc doanh nghiệp trong nước nhận từ hoạt động ở nước ngoài là câu hỏi khác, xét khi học thu nhập quốc gia. Kỳ tính cũng quan trọng: tài sản hoàn thành năm trước không trở thành sản phẩm mới của năm nay chỉ vì được bán lại.",
        ),
      ],
      [
        p(
          "Final use is a classification, not a property of the product",
          "Hàng cuối cùng được phân theo công dụng, không theo tên hàng",
        ),
        p(
          "A good used up in current production is intermediate for that transaction. The same good bought by a household for consumption is final. A machine that enables production over several years is a final investment good when newly purchased for that use; it is not an input used up in the current production cycle. Goods newly made but not yet sold count as inventory investment. This keeps the timing of measured production separate from the timing of sales.",
          "Hàng được dùng hết để sản xuất trong kỳ là hàng trung gian trong giao dịch đó. Cùng mặt hàng nếu hộ mua để tiêu dùng thì là hàng cuối cùng. Máy dùng để sản xuất nhiều năm là hàng đầu tư cuối cùng khi được mua mới cho mục đích đó; nó không phải đầu vào bị dùng hết trong chu kỳ sản xuất hiện tại. Hàng mới làm ra nhưng chưa bán được ghi vào đầu tư tồn kho. Nhờ vậy, thời điểm sản xuất không bị đánh đồng với thời điểm bán.",
        ),
      ],
      [
        p("Why use value added?", "Tại sao tính giá trị tăng thêm?"),
        p(
          "GDP adds goods measured in different physical units using prices as weights. Simply adding each business's sales would count the same purchased input each time it changes hands. Value added subtracts the cost of intermediate goods and services from the value of output. Across a complete domestic chain with no imported input, the sum of value added equals the final sale. When an imported input is present, only the value added domestically belongs in domestic GDP.",
          "GDP cộng những sản phẩm có đơn vị vật chất khác nhau bằng cách lấy giá làm trọng số. Nếu cộng doanh số của mọi doanh nghiệp, cùng một đầu vào mua ngoài sẽ bị tính lại mỗi lần chuyển tay. Giá trị tăng thêm lấy giá trị sản lượng trừ chi phí hàng hóa và dịch vụ trung gian. Nếu theo dõi cả chuỗi trong nước và không có đầu vào nhập khẩu, tổng giá trị tăng thêm bằng giá bán cuối cùng. Khi có đầu vào nhập khẩu, GDP trong nước chỉ tính phần giá trị tạo thêm ở trong nước.",
        ),
      ],
    ],
    illustration: comparison(
      p("A domestic production chain", "Một chuỗi sản xuất trong nước"),
      p("Stage", "Công đoạn"),
      [
        p("Output value", "Giá trị đầu ra"),
        p("Intermediate inputs", "Đầu vào trung gian"),
        p("Value added", "Giá trị tăng thêm"),
      ],
      [
        row(p("Grower", "Người trồng"), n("24"), n("0"), n("24")),
        row(p("Miller", "Xưởng xay"), n("42"), n("24"), n("18")),
        row(p("Baker", "Tiệm bánh"), n("70"), n("42"), n("28")),
      ],
      p(
        "Values are in the same monetary units. The final value is 70; 24 + 42 + 70 counts inputs twice.",
        "Các khoản cùng đơn vị tiền. Giá trị cuối cùng là 70; tổng 24 + 42 + 70 đếm trùng đầu vào.",
      ),
    ),
    worked: p(
      "Suppose a grower sells grain for 24, a mill sells flour for 42, and a bakery sells the finished bread to households for 70. Assume all three producers are domestic and there are no other purchased inputs. Count the final bread once or sum the three rows' value added.",
      "Giả sử người trồng bán ngũ cốc giá 24, xưởng xay bán bột giá 42 và tiệm bán bánh thành phẩm cho hộ gia đình giá 70. Cả ba cơ sở ở trong nước và không có đầu vào mua ngoài khác. Tính bánh thành phẩm một lần, hoặc cộng giá trị tăng thêm của ba dòng.",
    ),
    practice: [
      p(
        "A household buys a used domestic bicycle for 90 and pays a domestic repair shop 10 for a newly completed service. What contributes to current GDP?",
        "Một hộ mua xe đạp cũ giá 90 và trả tiệm trong nước 10 cho dịch vụ sửa vừa hoàn thành. Khoản nào đóng góp vào GDP kỳ này?",
      ),
      p(
        "The 10 in new repair services contributes. The existing bicycle changes owners but was not produced this period. If there were a separate current brokerage service, that fee could also count.",
        "10 tiền dịch vụ sửa mới được tính. Chiếc xe chỉ đổi chủ, không được sản xuất trong kỳ này. Nếu có phí môi giới riêng cho dịch vụ thực hiện trong kỳ thì phí đó cũng có thể được tính.",
      ),
    ],
    excerpt: "macro-output",
  },
  "overview-textbook-measuring-output-with-common-prices-v1": {
    sections: [
      [
        p(
          "Start with what the headline measures",
          "Bắt đầu từ đại lượng trong tiêu đề",
        ),
        p(
          "Nominal GDP changes when prices or quantities change. Real GDP weights production at comparable prices so the growth rate more closely reflects changing quantities. Real output can increase even if some industries shrink; the total combines their movements with weights. A rise in total real GDP is not a claim that living standards rose for everyone or that every household's income increased.",
          "GDP danh nghĩa đổi khi giá hoặc lượng đổi. GDP thực tính sản lượng theo mức giá có thể so sánh, nên tốc độ tăng phản ánh thay đổi về lượng rõ hơn. GDP thực có thể tăng dù một số ngành thu hẹp; chỉ tiêu tổng hợp gộp các biến động theo trọng số. GDP thực toàn nền kinh tế tăng không có nghĩa mức sống của mọi người hay thu nhập của mỗi hộ đều tăng.",
        ),
      ],
      [
        p(
          "Check the denominator and comparison dates",
          "Kiểm tra mẫu số và hai kỳ so sánh",
        ),
        p(
          "A growth rate divides the change by the earlier level. A quarter-on-quarter rate compares adjacent quarters; a year-on-year rate compares with the same quarter a year earlier. A quarterly annualized rate instead asks what a year would look like if one quarter's rate repeated four times; it is not observed annual growth. Use seasonally adjusted data for adjacent-quarter comparisons where appropriate, since recurring holidays or harvests can obscure the change of interest.",
          "Tốc độ tăng lấy phần thay đổi chia cho mức ban đầu. Tăng so với quý trước dùng hai quý liền nhau; tăng so với cùng kỳ dùng cùng quý của năm trước. Tốc độ quý quy đổi theo năm lại hỏi nếu nhịp tăng của quý đó lặp bốn lần thì cả năm tăng bao nhiêu; đó không phải tăng trưởng năm đã quan sát. Khi so hai quý liền kề, nên dùng số liệu đã điều chỉnh mùa vụ nếu phù hợp, vì lễ tết hoặc mùa vụ lặp lại có thể che khuất thay đổi cần tìm.",
        ),
      ],
      [
        p(
          "A level and a rate can move in different ways",
          "Mức và tốc độ có thể biến động khác nhau",
        ),
        p(
          "Positive but slower growth still means the level rises. After a sharp fall, high percentage growth can reflect a small comparison base, with output still below the earlier peak. To assess recovery, report both the growth rate and the level relative to a clear baseline. When interpreting a release, verify the price basis, comparison dates, seasonality, and whether the figures are revised before attaching a cause.",
          "Tăng trưởng dương nhưng chậm hơn nghĩa là mức sản lượng vẫn tăng. Sau một đợt giảm sâu, tỷ lệ tăng cao có thể do mốc so thấp trong khi sản lượng vẫn dưới đỉnh cũ. Muốn đánh giá phục hồi, hãy nêu cả tốc độ tăng lẫn mức sản lượng so với mốc rõ ràng. Khi đọc công bố, kiểm tra cơ sở giá, hai kỳ so sánh, mùa vụ và số liệu đã điều chỉnh hay chưa trước khi gán nguyên nhân.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "One GDP series, three different comparisons",
        "Một chuỗi GDP, ba phép so sánh khác nhau",
      ),
      p("Period", "Kỳ"),
      [
        p("Real GDP index", "Chỉ số GDP thực"),
        p("Time comparison used", "Mốc thời gian dùng để so"),
      ],
      [
        row(
          p("Previous peak", "Đỉnh trước"),
          n("110"),
          p("Reference for recovery", "Mốc đánh giá phục hồi"),
        ),
        row(
          p("Same quarter last year", "Cùng quý năm trước"),
          n("100"),
          p("Year-on-year base", "Mẫu số so cùng kỳ"),
        ),
        row(
          p("Previous quarter", "Quý liền trước"),
          n("104"),
          p("Quarter-on-quarter base", "Mẫu số so quý trước"),
        ),
        row(
          p("Current quarter", "Quý hiện tại"),
          n("106"),
          p("Current observation", "Quan sát hiện tại"),
        ),
      ],
      p(
        "These are compatible parts of one illustrative series; they are not three estimates of the same growth rate.",
        "Đây là các mốc có thể cùng xuất hiện trong một chuỗi giả định, không phải ba cách ước lượng cùng một tốc độ tăng.",
      ),
    ),
    worked: p(
      "Using the index below, current real GDP is 6% above the same quarter last year and about 1.9% up from the previous quarter. It is still below the peak of 110. A reader can truthfully say the economy expanded this quarter and has not regained its previous peak.",
      "Dùng chỉ số bên dưới, GDP thực hiện cao hơn cùng quý năm trước 6% và tăng khoảng 1,9% so với quý liền trước. Mức hiện tại vẫn dưới đỉnh 110. Có thể đồng thời nói kinh tế tăng trong quý này và chưa trở lại đỉnh cũ.",
    ),
    practice: [
      p(
        "A headline reports 'annualized growth of 4%' based only on one quarter. Did the economy necessarily produce 4% more over the past year?",
        "Tiêu đề ghi 'tăng trưởng quy đổi theo năm 4%' chỉ dựa vào một quý. Có chắc cả năm qua sản lượng đã tăng 4% không?",
      ),
      p(
        "No. Annualization compounds the recorded quarter as if its pace continued. Actual year-on-year growth compares output with the corresponding quarter last year.",
        "Không. Quy đổi năm giả định nhịp của quý vừa đo tiếp tục lặp lại. Tăng trưởng cùng kỳ thực tế phải so sản lượng với quý tương ứng năm trước.",
      ),
    ],
    excerpt: "macro-output",
  },
  "overview-textbook-labor-market-indicator-scope-v1": {
    sections: [
      [
        p(
          "Classify people before calculating rates",
          "Phân loại người trước khi tính tỷ lệ",
        ),
        p(
          "A labor-force survey partitions its eligible population into employed, unemployed and outside the labor force. Employed includes people working under the survey definition and can include a person temporarily absent from a job. A person without work generally counts as unemployed only if they meet search and availability rules. Someone who would like a job but stopped searching may be outside the labor force. Check the survey's working-age boundary and reference week before making comparisons across places.",
          "Khảo sát lao động chia dân số đủ điều kiện thành ba nhóm: có việc, thất nghiệp và ngoài lực lượng lao động. Có việc gồm người làm việc theo định nghĩa khảo sát và có thể gồm người tạm vắng nhưng vẫn còn việc. Người không có việc thường chỉ được tính là thất nghiệp nếu thỏa điều kiện tìm việc và sẵn sàng làm. Người muốn làm nhưng đã ngừng tìm có thể nằm ngoài lực lượng lao động. Trước khi so giữa các nơi, hãy kiểm tra giới hạn độ tuổi và tuần tham chiếu của từng khảo sát.",
        ),
      ],
      [
        p("Why the denominator matters", "Vì sao mẫu số quan trọng?"),
        p(
          "The labor force is employed plus unemployed. The unemployment rate asks what share of that labor force is unemployed. Participation instead asks what share of the eligible population is in the labor force. The employment-to-population ratio divides employment by that population. The ratios can change in different directions because the numerators and denominators respond differently as people find work, lose work, enter or stop searching.",
          "Lực lượng lao động bằng số người có việc cộng số người thất nghiệp. Tỷ lệ thất nghiệp hỏi trong lực lượng lao động có bao nhiêu phần không có việc nhưng đủ điều kiện thất nghiệp. Tỷ lệ tham gia hỏi bao nhiêu phần dân số đủ điều kiện thuộc lực lượng lao động. Tỷ lệ có việc trên dân số lấy số người có việc chia cho dân số đó. Các tỷ lệ có thể đổi khác chiều vì tử số và mẫu số phản ứng khác nhau khi người ta tìm được việc, mất việc, bắt đầu hoặc ngừng tìm việc.",
        ),
      ],
      [
        p(
          "A headline rate cannot identify the transitions",
          "Một tỷ lệ tổng hợp không chỉ ra ai đã chuyển nhóm",
        ),
        p(
          "If searchers find jobs, employment rises and unemployment falls. If searchers stop looking, unemployment can also fall, but employment does not rise. More people beginning to search can raise unemployment even while job creation is positive. To understand the mechanism, read employment levels and participation alongside unemployment; use unemployment duration, hours and flows if available. A lower rate alone does not prove it became easier to find work.",
          "Nếu người đang tìm việc tìm được việc, số có việc tăng và số thất nghiệp giảm. Nếu họ ngừng tìm, thất nghiệp cũng có thể giảm nhưng số có việc không tăng. Nếu nhiều người bắt đầu tìm, thất nghiệp có thể tăng dù vẫn tạo thêm việc. Muốn hiểu cơ chế, cần đọc số có việc và tỷ lệ tham gia cùng tỷ lệ thất nghiệp; nếu có, xem thêm thời gian thất nghiệp, giờ làm và số người chuyển nhóm. Tỷ lệ giảm chưa chứng minh tìm việc dễ hơn.",
        ),
      ],
    ],
    illustration: {
      kind: "branches",
      title: p(
        "Three groups in the survey population",
        "Ba nhóm trong dân số khảo sát",
      ),
      source: node(
        p("Eligible population", "Dân số đủ điều kiện"),
        p(
          "Classify each person once for the same reference period.",
          "Mỗi người thuộc đúng một nhóm trong cùng kỳ tham chiếu.",
        ),
      ),
      branches: [
        node(
          p("Employed", "Có việc"),
          p("In the labor force", "Thuộc lực lượng lao động"),
        ),
        node(
          p("Unemployed", "Thất nghiệp"),
          p("In the labor force", "Thuộc lực lượng lao động"),
        ),
        node(
          p("Outside the labor force", "Ngoài lực lượng lao động"),
          p(
            "Included in the population denominator, not in the labor force.",
            "Có trong mẫu số dân số, không thuộc lực lượng lao động.",
          ),
        ),
      ],
      caption: p(
        "Only the first two groups belong in the unemployment-rate denominator.",
        "Chỉ hai nhóm đầu thuộc mẫu số của tỷ lệ thất nghiệp.",
      ),
    },
    worked: p(
      "In a survey of 200 eligible adults, 120 are employed and 12 unemployed. The labor force is 132, unemployment is about 9.1%, and participation is 66%. If four unemployed people stop looking, employment stays at 120 while unemployment falls to 8/128, or 6.25%.",
      "Trong khảo sát 200 người đủ điều kiện, 120 người có việc và 12 người thất nghiệp. Lực lượng lao động là 132, tỷ lệ thất nghiệp khoảng 9,1%, tỷ lệ tham gia 66%. Nếu bốn người thất nghiệp ngừng tìm, số có việc vẫn 120 còn tỷ lệ thất nghiệp giảm còn 8/128, tức 6,25%.",
    ),
    practice: [
      p(
        "Two people who were outside the labor force start looking and are available but do not find jobs yet. Which quantities change?",
        "Hai người ngoài lực lượng lao động bắt đầu tìm và sẵn sàng làm nhưng chưa tìm được việc. Những đại lượng nào đổi?",
      ),
      p(
        "Unemployment and the labor force each increase by two; employment and the eligible population stay fixed. Participation increases, and so does the unemployment rate in this example.",
        "Số thất nghiệp và lực lượng lao động cùng tăng hai; số có việc và dân số đủ điều kiện giữ nguyên. Tỷ lệ tham gia tăng và tỷ lệ thất nghiệp cũng tăng trong ví dụ này.",
      ),
    ],
    excerpt: "macro-jobs",
  },
  "overview-textbook-price-level-and-inflation-v1": {
    sections: [
      [
        p("What a price index summarizes", "Chỉ số giá tổng hợp điều gì?"),
        p(
          "A broad price index summarizes a collection of prices, weighting goods according to the index's purpose. The base value is a reference, often set to 100. An index of 120 means the measured collection is 20% more expensive than the base on that index's basis, not that the current inflation rate is 20%. A single item's price can rise or fall while the index moves in the opposite direction.",
          "Chỉ số giá chung tổng hợp nhiều giá, với trọng số tùy mục đích của chỉ số. Mức gốc là mốc chuẩn, thường đặt bằng 100. Chỉ số 120 nghĩa là nhóm hàng được đo đắt hơn 20% so với kỳ gốc theo cách tính của chỉ số, không phải lạm phát hiện tại bằng 20%. Giá riêng một mặt hàng có thể tăng hoặc giảm ngược chiều chỉ số.",
        ),
      ],
      [
        p(
          "Compute the rate from two comparable values",
          "Tính tỷ lệ từ hai mức có thể so sánh",
        ),
        p(
          "Inflation is the percentage change in the index from one reference period to another: subtract the earlier index and divide by that earlier value. A two-point change in an index is not automatically a 2% price rise. Compare the same interval and series when reading claims about inflation, such as monthly versus annual and headline versus an index excluding selected items. If nominal pay grows less than the relevant price index, purchasing power falls.",
          "Lạm phát là phần trăm thay đổi của chỉ số giữa hai kỳ: lấy chỉ số sau trừ chỉ số trước rồi chia cho chỉ số trước. Chỉ số tăng hai điểm không tự động nghĩa là giá tăng 2%. Khi so các phát biểu, cần cùng khoảng thời gian và cùng chuỗi, chẳng hạn tháng hay năm, chỉ số chung hay chỉ số loại một số nhóm hàng. Nếu lương danh nghĩa tăng chậm hơn chỉ số giá phù hợp, sức mua giảm.",
        ),
      ],
      [
        p(
          "Disinflation is not deflation",
          "Giảm tốc lạm phát không phải giảm phát",
        ),
        p(
          "Disinflation is a decline in the inflation rate. When the new rate stays positive, the price level still rises, only more slowly. Deflation is a fall in the broad price level. One shock to an important price can lift the price level and raise measured inflation in the comparison window; continued inflation requires further rises. The index does not tell us by itself which mechanism is sustaining the change.",
          "Giảm tốc lạm phát là tỷ lệ lạm phát giảm. Nếu tỷ lệ mới vẫn dương, mức giá vẫn tăng nhưng chậm hơn. Giảm phát là mức giá chung giảm. Một cú tăng giá ở mặt hàng quan trọng có thể đẩy mức giá lên và làm lạm phát đo được tăng trong khoảng so sánh; lạm phát tiếp diễn cần những đợt tăng tiếp theo. Chỉ số tự nó không cho biết cơ chế nào duy trì thay đổi đó.",
        ),
      ],
    ],
    illustration: {
      kind: "plots",
      title: p(
        "The price level rises as inflation slows",
        "Mức giá vẫn tăng khi lạm phát chậm lại",
      ),
      panels: [
        panel(
          [quantityDate, p("Price index", "Chỉ số giá")],
          {
            lines: [
              {
                tone: 0,
                points: [
                  [0, 100],
                  [1, 106],
                  [2, 109.18],
                ],
              },
            ],
            points: [
              { tone: 0, at: [0, 100] },
              { tone: 0, at: [1, 106] },
              { tone: 0, at: [2, 109.18] },
            ],
          },
          { xDomain: [0, 2], yDomain: [98, 112] },
          p("Price level", "Mức giá"),
        ),
        panel(
          [quantityDate, p("Annual inflation (%)", "Lạm phát năm (%)")],
          {
            lines: [
              {
                tone: 1,
                points: [
                  [1, 6],
                  [2, 3],
                ],
              },
            ],
            points: [
              { tone: 1, at: [1, 6] },
              { tone: 1, at: [2, 3] },
            ],
          },
          { xDomain: [0, 2], yDomain: [0, 8] },
          p("Inflation rate", "Tỷ lệ lạm phát"),
        ),
      ],
      caption: p(
        "Year 0 is the index base. Inflation is plotted from year 1 because no preceding index was supplied for year 0.",
        "Năm 0 là kỳ gốc. Hình vẽ lạm phát từ năm 1 vì không có chỉ số năm trước năm 0.",
      ),
    },
    worked: p(
      "The price index rises from 100 to 106 and then to 109.18. Inflation is 6% in the first interval and 3% in the second. Read the upward slope in the price-level panel and the downward slope in the inflation panel as two statements about the same series.",
      "Chỉ số giá từ 100 lên 106 rồi lên 109,18. Lạm phát là 6% ở khoảng thứ nhất và 3% ở khoảng thứ hai. Đường đi lên ở hình mức giá và đường đi xuống ở hình lạm phát là hai nhận xét về cùng một chuỗi.",
    ),
    practice: [
      p(
        "An index moves from 125 to 127.5. Is this inflation of 2.5%?",
        "Chỉ số từ 125 lên 127,5. Có phải lạm phát 2,5% không?",
      ),
      p(
        "No. The index rises by 2.5 points. Dividing by the starting level gives 2.5/125 = 2%.",
        "Không. Chỉ số tăng 2,5 điểm. Chia cho mức đầu kỳ được 2,5/125 = 2%.",
      ),
    ],
    excerpt: "macro-prices",
  },
  "overview-textbook-stocks-and-flows-v1": {
    sections: [
      [
        p(
          "The unit tells you when to measure",
          "Đơn vị cho biết đo tại lúc nào",
        ),
        p(
          "A stock is a balance at a point in time, such as a deposit at month-end or public debt on December 31. A flow is an amount measured over a period, such as monthly wages, annual production or new borrowing this year. Even when the time unit is omitted in speech, it matters: 'GDP at the end of the year' usually refers to production throughout the year or a reporting quarter, not an asset held on one day.",
          "Đại lượng tồn là số dư tại một thời điểm, chẳng hạn tiền gửi cuối tháng hoặc nợ công ngày 31/12. Đại lượng luồng là số tính trong một kỳ, như lương tháng, sản lượng năm hoặc khoản vay mới trong năm. Dù khi nói thường bỏ đơn vị thời gian, đơn vị vẫn quan trọng: 'GDP cuối năm' thường chỉ sản lượng trong cả năm hoặc một quý báo cáo, không phải tài sản giữ vào một ngày.",
        ),
      ],
      [
        p(
          "Connect the stock with inflows and outflows",
          "Nối số dư với dòng vào và dòng ra",
        ),
        p(
          "For a consistent period, closing stock equals opening stock plus inflows minus outflows, with adjustments if valuation or coverage changes. A deficit is a flow, while debt is a stock. Debt changes need not equal the reported deficit if borrowing funds assets, exchange rates move the domestic value of foreign debt, or statistical coverage changes. For real production, a change between two annual flow totals is a difference of flows, not itself the economy's stock of goods.",
          "Trong cùng kỳ, số dư cuối kỳ bằng số đầu kỳ cộng dòng vào trừ dòng ra, có điều chỉnh nếu định giá hoặc phạm vi thay đổi. Bội chi là luồng, còn nợ là số dư. Mức tăng nợ không nhất thiết bằng bội chi đã công bố nếu vay để mua tài sản, tỷ giá làm đổi giá trị nội tệ của nợ ngoại tệ, hoặc phạm vi thống kê thay đổi. Với sản lượng thực, chênh lệch giữa hai tổng sản lượng năm là hiệu của hai luồng, không phải lượng hàng còn tồn trong nền kinh tế.",
        ),
      ],
      [
        p(
          "Compare levels and changes with explicit units",
          "So mức và biến động với đơn vị rõ ràng",
        ),
        p(
          "A difference keeps the original units; a growth rate divides by the initial level and expresses relative change. A debt-to-GDP ratio deliberately relates a dated stock to a period's production flow, so comparisons must use GDP for equally long periods or convert the flow consistently. Report dates and units when interpreting a change. Without a complete reconciliation, a change in a stock does not tell us which flow caused it.",
          "Chênh lệch giữ đơn vị gốc; tốc độ tăng chia cho mức ban đầu để đo biến động tương đối. Tỷ lệ nợ trên GDP cố ý đem số dư tại một ngày so với sản lượng trong một kỳ, nên khi đối chiếu phải dùng GDP cho các kỳ dài như nhau hoặc quy đổi nhất quán. Khi diễn giải thay đổi, ghi rõ ngày và đơn vị. Nếu chưa đối chiếu đủ, biến động số dư không cho biết dòng nào gây ra nó.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Reconcile a balance between two dates",
        "Đối chiếu số dư giữa hai thời điểm",
      ),
      p("Item", "Khoản mục"),
      [p("Amount", "Giá trị"), p("Timing", "Thời điểm hay kỳ")],
      [
        row(
          p("Opening stock", "Số dư đầu kỳ"),
          n("90"),
          p("Start of year", "Đầu năm"),
        ),
        row(
          p("Net cash borrowing", "Vay ròng bằng tiền"),
          n("+6"),
          p("During the year", "Trong năm"),
        ),
        row(
          p("Valuation change", "Điều chỉnh định giá"),
          n("+4"),
          p("Between reporting dates", "Giữa hai ngày báo cáo"),
        ),
        row(
          p("Closing stock", "Số dư cuối kỳ"),
          n("100"),
          p("End of year", "Cuối năm"),
        ),
      ],
      p(
        "The 10-unit change is not all borrowing: 4 represents revaluation of an existing balance.",
        "Số dư tăng 10 nhưng không phải vay thêm 10: có 4 do định giá lại số dư đã có.",
      ),
    ),
    worked: p(
      "Opening debt is 90. The government borrows 6 net during the year, and exchange-rate changes add 4 to the domestic value of existing foreign debt. Closing debt is 100. Avoid interpreting the 10-unit increase as new cash borrowing.",
      "Nợ đầu năm là 90. Chính phủ vay ròng 6 trong năm, còn tỷ giá làm giá trị nội tệ của nợ ngoại tệ hiện có tăng 4. Nợ cuối năm là 100. Không diễn giải toàn bộ mức tăng 10 thành vay mới bằng tiền.",
    ),
    practice: [
      p(
        "A tank holds 40 liters at noon. During the next hour, 15 liters enter and 10 leave. Identify the stock, the flows and the closing balance.",
        "Bồn có 40 lít lúc giữa trưa. Trong một giờ sau đó, 15 lít chảy vào và 10 lít chảy ra. Chỉ ra đại lượng tồn, hai luồng và số dư cuối kỳ.",
      ),
      p(
        "The stock is 40 at noon and 45 at 1 p.m. Inflow 15 and outflow 10 are quantities measured over the hour; the net flow is +5.",
        "Số dư là 40 lúc 12 giờ và 45 lúc 13 giờ. Dòng vào 15 và dòng ra 10 được đo trong một giờ; luồng ròng là +5.",
      ),
    ],
  },
};
