import { readingSection } from "../reading-structure";
import { overviewReadings } from "../macroeconomics/overview-readings";
import { macroMeasurement } from "./macro-measurement";
import { link, openStax, p, type Concept, type TextbookSection } from "./model";

const gdp = openStax(
  "macro",
  "6-1-measuring-the-size-of-the-economy-gross-domestic-product",
  "OpenStax §6.1",
);
const realGdp = openStax(
  "macro",
  "6-2-adjusting-nominal-values-to-real-values",
  "OpenStax §6.2",
);
const jobs = openStax(
  "macro",
  "8-1-how-economists-define-and-compute-unemployment-rate",
  "OpenStax §8.1",
);
const inflation = openStax("macro", "9-1-tracking-inflation", "OpenStax §9.1");
const basket = openStax(
  "macro",
  "9-2-how-to-measure-changes-in-the-cost-of-living",
  "OpenStax §9.2",
);

const productionPreview: Omit<Concept, "after"> = {
  key: "scope-of-domestic-production",
  title: p(
    "What domestic production includes",
    "Sản xuất trong nước gồm những gì?",
  ),
  passage: gdp,
  focus: p(
    "Check why the place of production, the period, and final use are three separate tests.",
    "Chú ý ba căn cứ riêng biệt: sản xuất ở đâu, diễn ra trong kỳ nào và sản phẩm được dùng vào việc gì.",
  ),
  theory: [
    [
      p("Domestic production in a period", "Sản xuất trong nước trong một kỳ"),
      p(
        "Gross domestic product (GDP) measures the value of current production within the economy. A factory operating inside the country contributes to domestic output regardless of who owns it. A transfer of an existing asset changes ownership but creates no new output by itself. A separately supplied service, such as a broker's work, can count as new production.",
        "Tổng sản phẩm trong nước (GDP) đo giá trị sản xuất trong phạm vi nền kinh tế trong kỳ đang xét. Sản lượng của một nhà máy trong nước được tính vào GDP dù chủ sở hữu là ai. Bản thân việc chuyển nhượng tài sản có sẵn chỉ làm đổi chủ, không tạo ra sản lượng mới. Dịch vụ mới phát sinh, chẳng hạn công việc của người môi giới, có thể được tính.",
      ),
    ],
    [
      p(
        "Final use and intermediate inputs",
        "Sử dụng cuối cùng và đầu vào trung gian",
      ),
      p(
        "A product is final if it goes to a final use rather than being used up to make another product in the same accounting period. Flour sold to a bakery enters the value of the bread. Flour bought by a household for its own use is final consumption. The distinction depends on how the flour is used, not on the kind of good.",
        "Sản phẩm cuối cùng được đưa vào sử dụng cuối cùng, thay vì làm đầu vào tiêu hao để sản xuất sản phẩm khác trong cùng kỳ hạch toán. Giá trị bột bán cho tiệm bánh đã nằm trong giá trị bánh mì. Bột hộ gia đình mua để dùng tại nhà thuộc tiêu dùng cuối cùng. Cùng là bột, cách phân loại phụ thuộc vào mục đích sử dụng.",
      ),
    ],
    [
      p("Why prices are used", "Vì sao cần dùng giá để đo?"),
      p(
        "Physical quantities of different goods and services cannot be added directly. Using prices expresses them in a common unit, but that also means the total at current prices can rise even when quantities are unchanged. The next reading separates those two sources of change.",
        "Không thể cộng trực tiếp số lượng của các hàng hóa và dịch vụ khác nhau. Dùng giá giúp quy chúng về cùng đơn vị tiền tệ, nhưng tổng giá trị theo giá hiện hành có thể tăng ngay cả khi sản lượng không đổi. Bài tiếp theo tách hai nguyên nhân làm tổng giá trị thay đổi.",
      ),
    ],
  ],
};

const realMeasure: Omit<Concept, "after"> = {
  key: "measuring-output-with-common-prices",
  title: p(
    "Nominal GDP, real GDP, and the GDP deflator",
    "GDP danh nghĩa, GDP thực và chỉ số giảm phát GDP",
  ),
  passage: realGdp,
  focus: p(
    "On the tables, identify which period supplies the prices and which supplies the quantities.",
    "Trong các bảng, xác định số lượng và mức giá được lấy từ kỳ nào.",
  ),
  theory: [
    [
      p(
        "Two valuations of the same output",
        "Hai cách định giá cùng một sản lượng",
      ),
      p(
        "Nominal GDP multiplies each quantity produced during the period by its price in that period and sums the results. In a fixed-base illustration, real GDP values each period's quantities at the same base-year prices. With a common set of prices, a change in the total reflects a change in production, including what is produced, rather than a change in the prices used to add it up.",
        "Để tính GDP danh nghĩa, lấy sản lượng từng mặt hàng trong kỳ nhân với giá của chính kỳ đó rồi cộng lại. Với cách minh họa dùng một năm gốc cố định, GDP thực định giá sản lượng của các kỳ theo cùng bộ giá năm gốc. Khi giữ bộ giá không đổi, tổng giá trị thay đổi do lượng và cơ cấu sản phẩm thay đổi, chứ không phải do ta dùng giá khác để cộng.",
      ),
    ],
    [
      p(
        "Price index for domestic output",
        "Chỉ số giá của sản lượng trong nước",
      ),
      p(
        "The GDP deflator is nominal GDP divided by real GDP, multiplied by 100. In this fixed-base illustration, the two measures coincide in the base year, so its deflator is 100. A deflator of 108 is an index level, not necessarily 8% inflation from the previous period. The change from the previous period uses that period's index as the denominator.",
        "Chỉ số giảm phát GDP bằng GDP danh nghĩa chia GDP thực rồi nhân 100. Trong cách tính theo một năm gốc này, hai chỉ tiêu bằng nhau ở năm gốc nên chỉ số bằng 100. Chỉ số bằng 108 không nhất thiết có nghĩa là giá tăng 8% so với kỳ trước. Muốn tính mức tăng từ kỳ trước, hãy lấy chỉ số kỳ trước làm mẫu số.",
      ),
    ],
    [
      p(
        "What real GDP does not control for",
        "GDP thực chưa điều chỉnh những gì?",
      ),
      p(
        "Removing price effects does not remove population changes or tell us how income is distributed. In actual statistical publications, agencies may use chain-linked measures rather than a single fixed price list. Compare observations from the same real series instead of treating its levels as current-price totals.",
        "Loại ảnh hưởng của giá không có nghĩa là đã điều chỉnh theo dân số, cũng không cho biết thu nhập được phân chia cho ai. Cơ quan thống kê có thể dùng chuỗi chỉ số liên hoàn thay vì giữ nguyên một bộ giá. Khi so sánh, hãy dùng số liệu trong cùng chuỗi GDP thực, không đọc các giá trị đó như tổng theo giá hiện hành.",
      ),
    ],
  ],
};

const realGdpPreview: Omit<Concept, "after"> = {
  key: realMeasure.key,
  title: p("Read a GDP growth headline", "Đọc số liệu tăng trưởng GDP"),
  passage: realGdp,
  focus: p(
    "In the textbook table, compare the same year's output at current prices and at base-year prices. Save the full calculation for the measurement section.",
    "Trong bảng của giáo trình, so cùng một sản lượng theo giá hiện hành và theo giá năm gốc. Cách tính đầy đủ được trình bày ở phần đo lường.",
  ),
  theory: [
    [
      p("Find out what grew", "Xác định đại lượng đang tăng"),
      p(
        "Nominal GDP measures domestic final production at current prices. Real GDP removes the effect of changing prices so we can compare how much was produced. An economy that makes the same ten items at a price that rises from 5 to 6 has higher nominal GDP, 60 rather than 50, but unchanged real output. Calling that a 20% increase in production would confuse a price change with a quantity change.",
        "GDP danh nghĩa đo giá trị sản phẩm cuối cùng làm ra trong nước theo giá hiện hành. GDP thực loại ảnh hưởng của giá thay đổi để so sánh lượng sản phẩm làm ra. Nếu nền kinh tế vẫn làm 10 sản phẩm nhưng giá tăng từ 5 lên 6, GDP danh nghĩa tăng từ 50 lên 60. Sản lượng thực không đổi. Nói sản xuất tăng 20% sẽ nhầm giá tăng với lượng tăng.",
      ),
    ],
    [
      p(
        "Check the period and the population",
        "Xem số liệu so với kỳ nào và tính cho ai",
      ),
      p(
        "A quarter can be compared with the previous quarter or with the same quarter a year earlier. Those are different comparisons. Also distinguish total real GDP from real GDP per person. If total real output is unchanged and population grows, real output per person falls. Even output per person does not describe how income is distributed.",
        "Có thể so một quý với quý liền trước hoặc với cùng quý năm trước. Hai cách đó trả lời hai câu hỏi khác nhau. Cũng cần phân biệt tổng GDP thực với GDP thực bình quân đầu người. Nếu tổng sản lượng thực giữ nguyên mà dân số tăng, sản lượng bình quân đầu người giảm. Ngay cả số bình quân cũng không cho biết thu nhập được chia ra sao.",
      ),
    ],
    [
      p(
        "Use the measurement lesson for calculations",
        "Đến bài đo lường để xem cách tính",
      ),
      p(
        "For the fixed-price calculation and how the GDP price index changes between two periods, see [Nominal GDP, real GDP, and the GDP deflator](/courses/macroeconomics-1/sessions/macroeconomics-1-measurement-textbook-measuring-output-with-common-prices-v1).",
        "Để xem cách tính theo giá cố định và cách so chỉ số giá GDP giữa hai kỳ, xem bài [GDP danh nghĩa, GDP thực và chỉ số giảm phát GDP](/courses/macroeconomics-1/sessions/macroeconomics-1-measurement-textbook-measuring-output-with-common-prices-v1).",
      ),
    ],
  ],
};

const laborPreview: Omit<Concept, "after"> = {
  key: "labor-market-indicator-scope",
  title: p("Who counts as unemployed?", "Ai được tính là thất nghiệp?"),
  passage: jobs,
  focus: p(
    "Check which groups are included in the labor force before comparing the rates.",
    "Xác định những nhóm thuộc lực lượng lao động trước khi so sánh các tỷ lệ.",
  ),
  theory: [
    [
      p("Three mutually exclusive groups", "Ba nhóm không trùng nhau"),
      p(
        "Under this course's simplified survey definition, a person is employed if they work, and unemployed if they do not work but are available and actively seek work. Other people are outside the labor force. Being outside the labor force is not a kind of unemployment in this measure. Statistical agencies use more detailed rules for exceptions such as temporary layoffs.",
        "Theo cách phân loại đơn giản trong bài, người đang làm việc thuộc nhóm có việc. Người không làm việc nhưng sẵn sàng làm việc và đang chủ động tìm việc thuộc nhóm thất nghiệp. Những người còn lại nằm ngoài lực lượng lao động. Trong chỉ tiêu này, ngoài lực lượng lao động không phải là một dạng thất nghiệp. Cơ quan thống kê có quy định chi tiết hơn cho các trường hợp như tạm nghỉ việc do doanh nghiệp cho nghỉ.",
      ),
    ],
    [
      p("A share of the labor force", "Tỷ lệ tính trên lực lượng lao động"),
      p(
        "The unemployment rate compares the number unemployed with the number employed plus unemployed. A survey that counts employed people does not count a person twice for having two jobs. Changes in the number employed and in the unemployment rate therefore answer different questions.",
        "Tỷ lệ thất nghiệp lấy số người thất nghiệp chia cho tổng số người có việc và số người thất nghiệp. Trong khảo sát đếm người có việc, một người làm hai công việc vẫn chỉ được tính một lần. Thay đổi về số người có việc và thay đổi về tỷ lệ thất nghiệp vì vậy trả lời hai câu hỏi khác nhau.",
      ),
    ],
    [
      p(
        "Why the two measures can move together",
        "Vì sao cả hai chỉ tiêu có thể cùng tăng?",
      ),
      p(
        "If more people enter the labor force than find work, employment can increase while unemployment also increases. For the unemployment rate to rise, the unemployed must also represent a larger share of the expanded labor force. Check both counts before interpreting a change in the rate.",
        "Nếu số người gia nhập lực lượng lao động nhiều hơn số người có thêm việc, cả số người có việc lẫn số người thất nghiệp đều có thể tăng. Tỷ lệ thất nghiệp chỉ tăng nếu người thất nghiệp chiếm tỷ trọng lớn hơn trong lực lượng lao động mới. Cần xem cả tử số và mẫu số trước khi giải thích biến động của tỷ lệ này.",
      ),
    ],
  ],
};

const priceMeasure: Omit<Concept, "after"> = {
  key: "price-level-and-inflation",
  title: p(
    "The price level, inflation, and disinflation",
    "Mặt bằng giá, lạm phát và giảm tốc lạm phát",
  ),
  passage: inflation,
  focus: p(
    "Distinguish a higher index value from a higher rate of change.",
    "Phân biệt chỉ số giá cao hơn với tốc độ tăng của chỉ số cao hơn.",
  ),
  theory: [
    [
      p("An index summarizes prices", "Chỉ số dùng để tổng hợp giá"),
      p(
        "A price index combines prices using a defined basket or coverage, weights, and a reference scale. It does not track the price of every item individually. A general rise in the index can coexist with a fall in the price of some items. Which purchases the index represents matters for interpreting it.",
        "Chỉ số giá tổng hợp nhiều mức giá dựa trên phạm vi hàng hóa và dịch vụ, quyền số và thang đo quy định trước. Chỉ số không cho biết giá của từng mặt hàng. Chỉ số chung có thể tăng dù một số mặt hàng giảm giá. Khi đọc chỉ số, cần biết nó đại diện cho những khoản mua nào.",
      ),
    ],
    [
      p("A rate compares two index levels", "Tính tỷ lệ từ hai mức chỉ số"),
      p(
        "Inflation over a period is the percentage change in the price index. Subtract the earlier level from the later one, divide by the earlier level, then multiply by 100. Use comparable observations and name the interval: an increase from one month to the next is not the same as an increase from the same month a year earlier.",
        "Lạm phát trong một khoảng thời gian là phần trăm thay đổi của chỉ số giá. Lấy chỉ số kỳ sau trừ chỉ số kỳ trước, chia cho chỉ số kỳ trước rồi nhân 100. Dùng số liệu có thể so sánh và nêu rõ mốc: tăng so với tháng trước khác với tăng so với cùng tháng năm trước.",
      ),
    ],
    [
      p("A slowing rise is not a fall", "Tăng chậm lại không phải là giảm"),
      p(
        "A decline in a still-positive inflation rate is disinflation: prices, on average, continue to rise at a slower rate. Negative inflation is deflation: the index falls. Zero inflation leaves the measured level unchanged from the comparison period; it does not undo earlier increases.",
        "Khi tỷ lệ lạm phát giảm nhưng vẫn dương, giá nhìn chung vẫn tăng, chỉ tăng chậm hơn. Đó là giảm tốc lạm phát. Lạm phát âm là giảm phát: chỉ số giá giảm. Lạm phát bằng 0 nghĩa là chỉ số không đổi so với kỳ đối chiếu, chứ không xóa các đợt tăng giá trước đó.",
      ),
    ],
  ],
};

const baskets: Omit<Concept, "after"> = {
  key: "consumer-basket-and-price-coverage",
  title: p(
    "What a consumer price index measures",
    "Chỉ số giá tiêu dùng đo những gì?",
  ),
  passage: basket,
  focus: p(
    "Compare the role of basket weights with the coverage of the GDP deflator.",
    "So sánh vai trò của quyền số trong rổ tiêu dùng với phạm vi của chỉ số giảm phát GDP.",
  ),
  theory: [
    [
      p(
        "The same basket at different prices",
        "Cùng một rổ hàng, định giá ở các kỳ khác nhau",
      ),
      p(
        "In a simple fixed-basket CPI, price the same set of household purchases at both periods' prices. Divide the current cost by the base-period cost and multiply by 100. Items with a larger share of base-period spending have a larger influence for the same percentage change in price. Actual statistical indexes use more detailed weighting and adjustment procedures.",
        "Trong cách tính CPI đơn giản với rổ cố định, định giá cùng một rổ tiêu dùng theo giá của hai kỳ. Lấy chi phí kỳ hiện tại chia chi phí kỳ gốc rồi nhân 100. Nếu giá tăng cùng một tỷ lệ, nhóm chiếm tỷ trọng chi tiêu lớn hơn ở kỳ gốc ảnh hưởng nhiều hơn đến chỉ số. Khi công bố CPI, cơ quan thống kê áp dụng cách lập quyền số và điều chỉnh chi tiết hơn.",
      ),
    ],
    [
      p(
        "Two indexes with different coverage",
        "Hai chỉ số có phạm vi đo khác nhau",
      ),
      p(
        "A CPI can include imported goods bought by households. The GDP deflator measures prices of domestic output, including domestically produced capital goods that are outside a household basket. The measures can move differently without either one being wrong. Select the index for the question: household purchase prices or domestic output prices.",
        "CPI có thể tính hàng nhập khẩu do hộ gia đình mua. Chỉ số giảm phát GDP phản ánh giá sản lượng trong nước, trong đó có máy móc sản xuất trong nước dù máy móc đó không nằm trong rổ tiêu dùng của hộ. Hai chỉ số có thể biến động khác nhau mà không chỉ số nào sai. Hãy chọn theo câu hỏi: giá hàng hóa, dịch vụ hộ mua hay giá sản lượng trong nước.",
      ),
    ],
    [
      p(
        "A reference household is not every household",
        "Rổ chung không đại diện chính xác cho mọi hộ",
      ),
      p(
        "Individual households spend in different proportions, so their costs need not change at the published rate. A strictly fixed basket also does not allow consumers to switch toward relatively cheaper purchases. These limitations matter when interpreting a CPI as the cost of maintaining a particular standard of living.",
        "Mỗi hộ phân bổ chi tiêu khác nhau, nên chi phí của một hộ cụ thể không nhất thiết tăng đúng bằng CPI. Rổ hoàn toàn cố định cũng không phản ánh việc người mua chuyển sang hàng tương đối rẻ hơn. Cần lưu ý các giới hạn này khi dùng CPI để nói về chi phí duy trì một mức sống nhất định.",
      ),
    ],
  ],
};

const [overview, measurement] = macroMeasurement;
const place = (concept: Omit<Concept, "after">, after: string): Concept => ({
  ...concept,
  after,
});

export const macroOverviewDepth: TextbookSection = {
  ...overview!,
  bookRange: p(
    "OpenStax, *Principles of Macroeconomics 3e*, §§6.1–6.2, §8.1, §9.1, then Ch. 11 for a first look at aggregate demand and supply.",
    "OpenStax, *Principles of Macroeconomics 3e*, mục 6.1–6.2, 8.1, 9.1, rồi chương 11 để làm quen với tổng cầu và tổng cung.",
  ),
  map: p(
    "Start with domestic production and why real GDP holds prices constant. Then define employment and unemployment, and distinguish inflation from the price index. Compare these measures only after reading what each one counts. Next learn potential output and the aggregate model; this first look at the model prepares you for the dedicated section later in the course.",
    "Bắt đầu với sản xuất trong nước và lý do GDP thực cần giữ giá không đổi. Tiếp theo, phân biệt có việc với thất nghiệp, rồi tách tỷ lệ lạm phát khỏi mức chỉ số giá. Chỉ đối chiếu các chỉ tiêu sau khi đã hiểu từng chỉ tiêu đo gì. Sau đó học sản lượng tiềm năng và làm quen với tổng cầu, tổng cung trước khi học mô hình này kỹ hơn ở chương riêng.",
  ),
  concepts: [
    place(productionPreview, overview!.introKey),
    place(realGdpPreview, overview!.introKey),
    place(laborPreview, overview!.introKey),
    place(priceMeasure, overview!.introKey),
    ...overview!.concepts,
  ],
  review: [
    [
      p(
        "Which belongs to GDP in the current period: the value of a previously built apartment sold again, or the broker service supplied now?",
        "Khoản nào được tính vào GDP kỳ này: giá trị căn hộ xây từ trước được bán lại hay dịch vụ môi giới thực hiện trong kỳ?",
      ),
      p(
        "Count the new brokerage service. The apartment itself was produced earlier; resale does not create it again.",
        "Tính dịch vụ môi giới mới phát sinh. Căn hộ đã được tạo ra ở kỳ trước; việc bán lại không phải là sản xuất căn hộ mới.",
      ),
    ],
    [
      p(
        "If nominal GDP rises and real GDP stays constant, what does that say about production measured at comparable prices?",
        "Nếu GDP danh nghĩa tăng còn GDP thực không đổi, điều đó nói gì về sản lượng đo theo cùng mặt bằng giá?",
      ),
      p(
        "Measured output at comparable prices did not grow. A higher nominal total alone cannot establish higher production.",
        "Sản lượng đo theo giá so sánh không tăng. Tổng giá trị danh nghĩa cao hơn chưa đủ để kết luận nền kinh tế sản xuất nhiều hơn.",
      ),
    ],
    ...overview!.review,
    overviewReadings.indicators.practice,
    [
      p(
        "Households plan to buy less domestic output at every price level. What moves in the AD–AS diagram, and why is this not a movement along the original AD curve?",
        "Hộ gia đình dự định mua ít sản phẩm trong nước hơn ở mọi mức giá. Đường nào trên đồ thị AD–AS thay đổi, và vì sao đây không phải là di chuyển dọc đường AD ban đầu?",
      ),
      p(
        "AD shifts left. At a fixed price level buyers now demand less output. A movement along the original AD curve would require a change in the price level with the other influences on demand held fixed.",
        "Đường AD dịch sang trái. Ngay cả khi mức giá giữ nguyên, lượng sản phẩm người mua muốn mua vẫn giảm. Di chuyển dọc đường AD ban đầu chỉ xảy ra khi mức giá thay đổi còn các yếu tố khác ảnh hưởng đến tổng cầu giữ nguyên.",
      ),
    ],
    [
      p(
        "A graph marks the AD–SRAS intersection before and after an increase in demand. Can the two points tell you how many quarters it takes to reach the new intersection?",
        "Đồ thị đánh dấu giao điểm AD–SRAS trước và sau khi tổng cầu tăng. Chỉ dựa vào hai điểm đó, có biết phải mất bao nhiêu quý mới đến giao điểm mới không?",
      ),
      p(
        "No. The points compare two equilibria under different demand schedules. The graph gives the direction of the change under its assumptions, not an adjustment path or a time estimate.",
        "Không. Hai điểm dùng để so sánh cân bằng ứng với hai đường tổng cầu khác nhau. Với các giả định của mô hình, đồ thị cho biết mức giá và sản lượng đổi theo chiều nào, chứ không cho biết chúng điều chỉnh ra sao qua từng quý hay mất bao lâu.",
      ),
    ],
  ],
  practiceSource: p(
    "Start with review questions 20–21 and 26–31 for the graph, potential GDP, and shifts. Then use Problem 59 to compare two equilibria. For the indicators introduced here, use the selections in the next section's chapter practice.",
    "Bắt đầu với câu ôn tập 20–21 và 26–31 về đồ thị, GDP tiềm năng và sự dịch chuyển của các đường. Sau đó làm bài 59 để so sánh hai điểm cân bằng. Muốn ôn thêm các chỉ tiêu đã giới thiệu, xem các câu được chọn ở bài luyện tập cuối chương của phần kế tiếp. Tài liệu bằng tiếng Anh.",
  ),
  reviewLinks: [
    openStax("macro", "11-review-questions", "Ch. 11: Review questions"),
    openStax("macro", "11-problems", "Ch. 11: Problems"),
  ],
};

export const macroDetailedMeasurement: TextbookSection = {
  ...measurement!,
  coreKeys: ["gdp", "accounts", "jobs", "prices"],
  bookRange: p(
    "OpenStax, *Principles of Macroeconomics 3e*, Ch. 6 (GDP and its limits), §8.1 (unemployment), then §§9.1–9.2 (inflation and consumer prices).",
    "OpenStax, *Principles of Macroeconomics 3e*, chương 6 (GDP và giới hạn), mục 8.1 (thất nghiệp), rồi mục 9.1–9.2 (lạm phát và giá tiêu dùng).",
  ),
  map: p(
    "First define production and distinguish the expenditure and income accounts. Then separate prices from quantities and examine GDP per person. Next classify employment, unemployment, and participation. Finally measure inflation and compare the scope of a consumer basket with domestic output.",
    "Trước hết, xác định phần sản xuất được tính vào GDP và phân biệt cách đo theo chi tiêu với cách đo theo thu nhập. Sau đó tách giá khỏi lượng và xem GDP bình quân đầu người đo được gì. Tiếp theo phân loại có việc, thất nghiệp và không tham gia lực lượng lao động. Cuối cùng, đo lạm phát và so sánh phạm vi của rổ tiêu dùng với sản lượng trong nước.",
  ),
  concepts: [
    place(realMeasure, "accounts"),
    { ...measurement!.concepts[0]!, after: "accounts" },
    { ...measurement!.concepts[1]!, after: "jobs" },
    place(baskets, "prices"),
  ],
  practiceSource: p(
    "For GDP coverage and comparable prices, try Chapter 6 self-checks 1–3 and 8. For labor-force classification and denominators, try Chapter 8 review questions 8–13 and Problem 45. For consumer prices, use Chapter 9 self-checks 1–5.",
    "Về phạm vi tính GDP và cách so sánh theo giá cố định, làm câu tự kiểm tra 1–3 và 8 ở chương 6. Về cách phân nhóm lao động và chọn mẫu số, làm câu ôn tập 8–13 và bài 45 ở chương 8. Về giá tiêu dùng, làm câu tự kiểm tra 1–5 ở chương 9. Tài liệu bằng tiếng Anh.",
  ),
  reviewLinks: [
    openStax("macro", "6-self-check-questions", "Ch. 6: Self-checks"),
    openStax("macro", "8-review-questions", "Ch. 8: Review questions"),
    openStax("macro", "8-problems", "Ch. 8: Problems"),
    openStax("macro", "9-self-check-questions", "Ch. 9: Self-checks"),
  ],
  review: [
    ...measurement!.review.slice(0, 2),
    measurement!.review[3]!,
    measurement!.review[2]!,
    [
      p(
        "A rise in the price of imported coffee affects a household basket. Does the imported coffee itself enter the GDP deflator in the same way?",
        "Giá cà phê nhập khẩu tăng có thể ảnh hưởng đến rổ tiêu dùng. Bản thân cà phê nhập khẩu có được tính vào chỉ số giảm phát GDP theo cách tương tự không?",
      ),
      p(
        "No. A household basket can include imports, but the GDP deflator covers domestic output. An indirect effect on the price of domestic output would be a separate claim and would need evidence.",
        "Không. Rổ tiêu dùng có thể gồm hàng nhập khẩu, còn chỉ số giảm phát GDP đo giá sản lượng trong nước. Nếu muốn kết luận giá cà phê nhập khẩu tác động gián tiếp đến giá sản lượng trong nước, cần thêm bằng chứng.",
      ),
    ],
    [
      p(
        "The consumer price index is 125 after rising from 120. How much did it rise in percentage terms, and why is 25% the wrong comparison for this question?",
        "Chỉ số giá tiêu dùng tăng từ 120 lên 125. Chỉ số tăng bao nhiêu phần trăm, và vì sao 25% không trả lời đúng câu hỏi?",
      ),
      p(
        "The increase is 5 ÷ 120 × 100 ≈ 4.17%. A value of 125 is 25% above the reference level of 100, not 25% above 120.",
        "Chỉ số tăng 5 ÷ 120 × 100 ≈ 4,17%. Mức 125 cao hơn mức tham chiếu 100 là 25%, chứ không cao hơn mức 120 là 25%.",
      ),
    ],
    [
      p(
        "Net primary income from abroad increases. Domestic GDP and consumption of fixed capital are unchanged. Which measure changes: GNI, net domestic product, or both? Explain why.",
        "Thu nhập sơ cấp ròng từ nước ngoài tăng, còn GDP và hao mòn tài sản cố định không đổi. Chỉ tiêu nào thay đổi: GNI, sản phẩm trong nước ròng, hay cả hai? Vì sao?",
      ),
      p(
        "Only GNI rises: GNI adds net primary income from abroad to GDP. Net domestic product is GDP less consumption of fixed capital. Neither part of that subtraction changed.",
        "Chỉ GNI tăng vì GNI bằng GDP cộng thu nhập sơ cấp ròng từ nước ngoài. Sản phẩm trong nước ròng bằng GDP trừ hao mòn tài sản cố định; cả hai số dùng để tính chỉ tiêu này đều không đổi.",
      ),
    ],
    [
      p(
        "During a slowdown, firms mainly cut employees’ hours. Would that automatically raise the unemployment rate? What does this tell you about using Okun’s law?",
        "Khi kinh tế chậm lại, doanh nghiệp chủ yếu giảm giờ làm của nhân viên. Điều đó có tự động làm tỷ lệ thất nghiệp tăng không? Qua đây, cần lưu ý gì khi dùng định luật Okun?",
      ),
      p(
        "No. People working fewer hours generally remain employed, so reduced hours are not themselves an increase in unemployment. Okun’s law describes a relationship estimated from data; it does not classify workers or guarantee the same response in every downturn.",
        "Không. Người bị giảm giờ làm thường vẫn thuộc nhóm có việc, nên việc giảm giờ không tự làm số người thất nghiệp tăng. Định luật Okun mô tả mối quan hệ ước tính từ dữ liệu, không dùng để phân loại người lao động và không đảm bảo tỷ lệ thất nghiệp phản ứng giống nhau trong mọi đợt suy giảm.",
      ),
    ],
  ],
};

export function macroIndicatorsTheory(lang: 0 | 1) {
  const copy = (heading: Parameters<typeof p>, text: ReturnType<typeof p>) =>
    readingSection(p(...heading), text[lang], lang);
  const indicators = overviewReadings.indicators;
  return [
    copy(
      [
        "Three questions about the same economy",
        "Ba câu hỏi về cùng một nền kinh tế",
      ],
      indicators.concept,
    ),
    copy(
      ["Compare like with like", "Đối chiếu các chỉ tiêu cùng phạm vi"],
      p(
        "Real GDP asks how much was produced, using comparable prices. The inflation rate asks how fast a price index changed. The unemployment rate asks what share of the labor force was unemployed. Before comparing them, check that the economy and time period match. Keep the units visible: output is a value at reference prices; inflation and unemployment are percentages with different denominators.",
        "GDP thực cho biết nền kinh tế sản xuất bao nhiêu khi đo theo giá so sánh. Tỷ lệ lạm phát cho biết chỉ số giá thay đổi nhanh đến đâu. Tỷ lệ thất nghiệp cho biết người thất nghiệp chiếm bao nhiêu trong lực lượng lao động. Trước khi đối chiếu, hãy kiểm tra các số liệu có thuộc cùng một nền kinh tế và cùng kỳ hay không. GDP thực là giá trị theo giá so sánh; lạm phát và thất nghiệp đều tính bằng phần trăm nhưng không dùng cùng mẫu số.",
      ),
    ),
    copy(
      [
        "What a comparison can establish",
        "Đối chiếu số liệu cho biết điều gì?",
      ],
      p(
        "A rise in real GDP alongside a higher unemployment rate is possible. Output measures production, not the share of people with jobs. First check employment and the labor force separately to explain how the unemployment rate changed. Neither the output change nor a simultaneous price increase establishes the cause of the employment change.",
        "GDP thực tăng và tỷ lệ thất nghiệp tăng không mâu thuẫn. GDP thực đo sản lượng, không đo tỷ lệ người có việc. Trước hết, hãy xem riêng số người có việc và quy mô lực lượng lao động để giải thích vì sao tỷ lệ thất nghiệp thay đổi. Sản lượng tăng hay chỉ số giá tăng cùng kỳ đều chưa đủ để xác định nguyên nhân khiến việc làm thay đổi.",
      ),
    ),
    copy(
      [
        "Where to review each measure",
        "Đọc lại từng chỉ tiêu trong giáo trình",
      ],
      p(
        `${link(realGdp)} (real output), ${link(jobs)} (labor market), and ${link(inflation)} (prices).`,
        `${link(realGdp)} (sản lượng thực), ${link(jobs)} (lao động) và ${link(inflation)} (giá cả). Các mục này bằng tiếng Anh.`,
      ),
    ),
  ].join("\n\n");
}
