import { afterIntro, chapter } from "./macro-two-foundations";
import { macroTwoOutcomes } from "./macro-two-outcomes";
import {
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
} from "./model";

const crises = macroTwoOutcomes[1]!;
const growth = macroTwoOutcomes[2]!;

const bubbles: Concept = {
  key: "asset-prices-and-expectations",
  after: "stability-and-feedback",
  title: p(
    "Asset prices and expectations of resale",
    "Giá tài sản và kỳ vọng về giá bán lại",
  ),
  passage: chapter(
    "§8.4",
    "08-financial-environmental-crises-04-assets-price-bubbles.html",
  ),
  focus: p(
    "Read the definition and Question 8.3. Ask what would distinguish a bubble mechanism from a change in fundamentals.",
    "Đọc định nghĩa và Câu hỏi 8.3. Tìm dấu hiệu giúp phân biệt cơ chế bong bóng với việc giá thay đổi vì các yếu tố cơ bản.",
  ),
  theory: [
    [
      p(
        "An asset yields services, cash, or resale value",
        "Tài sản đem lại công dụng, dòng tiền hoặc giá trị bán lại",
      ),
      p(
        "A house supplies housing services to its owner or rental income to a landlord. A bond pays according to its terms, subject to default risk. The expected benefits, the rate used to discount them, and their risks can all change what buyers are willing to pay. A capital gain increases the asset's value without adding cash. Selling realizes the gain; borrowing against the asset provides cash but adds debt rather than realizing the gain.",
        "Nhà ở đem lại chỗ ở cho chủ nhà hoặc tiền thuê cho người cho thuê. Trái phiếu trả tiền theo điều khoản, với rủi ro bên phát hành không trả được nợ. Lợi ích dự kiến, lãi suất dùng để quy về hiện tại và rủi ro đều ảnh hưởng đến mức giá người mua chấp nhận. Tài sản lên giá làm tăng giá trị tài sản nhưng không làm tăng tiền sẵn có. Bán tài sản mới hiện thực hóa khoản lãi; dùng tài sản để vay thì có tiền nhưng phát sinh nợ, không phải đã thu được khoản lãi.",
      ),
    ],
    [
      p(
        "When price itself feeds demand",
        "Khi giá tăng lại kéo thêm người mua",
      ),
      p(
        "A bubble mechanism can operate if higher prices lead buyers to expect further gains, those expectations raise demand, and the new purchases push prices higher again. This positive feedback is distinct from a price rise caused by higher expected rents or earnings. It can reverse when expectations change and prospective buyers withdraw. The mechanism is also distinct from a forced sale, where urgency or a funding constraint drives the seller to accept a discount.",
        "Cơ chế bong bóng có thể hình thành khi thấy giá tăng, người mua kỳ vọng còn tăng tiếp; kỳ vọng đó làm cầu tăng, và lượng mua thêm lại đẩy giá lên. Vòng phản hồi khuếch đại này khác với giá tăng do dự kiến tiền thuê hoặc lợi nhuận cao hơn. Khi kỳ vọng đổi và người mua rút lui, vòng phản hồi có thể đảo chiều. Cơ chế này cũng khác bán tháo: người bán phải chấp nhận giá thấp vì cần tiền gấp hoặc không huy động được vốn.",
      ),
    ],
    [
      p(
        "What a price series cannot tell us",
        "Chỉ nhìn chuỗi giá chưa thể kết luận gì?",
      ),
      p(
        "Fast appreciation or a high price-to-income ratio does not identify the cause. Check rents, discount rates, credit terms and evidence about buyers' expectations. A house-price graph can reveal timing and scale, but it cannot by itself tell us which changed first or which mechanism drove the full rise.",
        "Giá tăng nhanh hoặc tỷ lệ giá nhà trên thu nhập cao chưa cho biết nguyên nhân. Hãy xem thêm tiền thuê, lãi suất chiết khấu, điều kiện tín dụng và bằng chứng về kỳ vọng của người mua. Đồ thị giá nhà cho biết biến động xảy ra khi nào và lớn đến đâu, nhưng tự nó không xác định được yếu tố nào thay đổi trước hay cơ chế nào giải thích toàn bộ đợt tăng.",
      ),
    ],
  ],
};

const accelerator: Concept = {
  key: "household-credit-and-spending",
  after: "fire-sale-feedback",
  title: p(
    "Household collateral, credit, and spending",
    "Tài sản bảo đảm, tín dụng và chi tiêu của hộ gia đình",
  ),
  passage: chapter(
    "§8.7",
    "08-financial-environmental-crises-07-borrowing-lending-aggregate-consumption.html",
  ),
  focus: p(
    "Separate the change in household wealth from the change in borrowing capacity before trying Exercise 8.6.",
    "Tách thay đổi về tài sản ròng của hộ khỏi thay đổi về khả năng vay, rồi thử Bài tập 8.6.",
  ),
  companion: {
    passage: chapter(
      "Figure 8.22",
      "08-financial-environmental-crises-10-instability-of-financial-system.html#figure-8-22",
    ),
    focus: p(
      "Trace the route from asset prices to spending and then from income back to bank losses.",
      "Theo dõi đường tác động từ giá tài sản đến chi tiêu, rồi từ thu nhập quay lại tổn thất ngân hàng.",
    ),
  },
  theory: [
    [
      p(
        "Housing equity is not income",
        "Giá trị nhà thuộc về hộ không phải là thu nhập",
      ),
      p(
        "Housing equity is the current value of the home minus the mortgage still owed. A fall in price lowers that equity even if the nominal mortgage has not changed. Negative equity means the home is worth less than the mortgage balance. It is not itself a missed payment: current income, required monthly payments, and liquid savings determine whether the borrower can service the loan today.",
        "Phần giá trị nhà thuộc về hộ bằng giá trị căn nhà hiện tại trừ dư nợ thế chấp. Khi giá nhà giảm, phần giá trị này giảm dù số tiền nợ không đổi. Nếu giá trị nhà thấp hơn dư nợ thì phần giá trị thuộc về hộ tính ra âm. Điều đó không đồng nghĩa với chậm trả nợ: khả năng trả kỳ này còn phụ thuộc vào thu nhập, số tiền phải trả hằng tháng và khoản tiết kiệm có thể sử dụng ngay.",
      ),
    ],
    [
      p(
        "Separate the wealth and borrowing channels",
        "Tách kênh tài sản ròng và kênh vay",
      ),
      p(
        "A homeowner may spend less because lower net worth leads the household to save more, even if it never planned to borrow. Separately, if a lender caps borrowing at a fraction of appraised value, lower prices can make a borrowing limit bind. That affects households that wanted to borrow more than they can now obtain. The channels can both operate, but neither says all households cut spending by the same amount. Renters do not have the owner's mortgage exposure, though they can be affected by employment or credit conditions.",
        "Chủ nhà có thể giảm chi để tích lũy lại khi tài sản ròng giảm, kể cả khi hộ không định vay. Một kênh riêng xuất hiện nếu ngân hàng chỉ cho vay đến một tỷ lệ của giá trị thẩm định: giá giảm có thể khiến hạn mức trở thành ràng buộc. Kênh này tác động đến hộ muốn vay nhiều hơn mức nay được cấp. Hai kênh có thể cùng hoạt động, nhưng không có nghĩa hộ nào cũng giảm chi như nhau. Người thuê nhà không chịu rủi ro từ khoản thế chấp của chủ nhà, dù vẫn có thể bị ảnh hưởng qua việc làm hoặc điều kiện tín dụng.",
      ),
    ],
    [
      p(
        "How an initial shock can reach the whole economy",
        "Cú sốc ban đầu có thể lan ra cả nền kinh tế thế nào?",
      ),
      p(
        "The financial accelerator is a feedback, not just a larger first-round loss. If falling asset values reduce household spending or banks' ability to lend, output and income can fall. That may increase arrears and bank losses, tighten lending further, and amplify the initial decline. Its strength depends on loan terms, loss buffers, and who cuts spending. A similar fall in house prices need not produce the same outcome in economies with different credit arrangements.",
        "Cơ chế khuếch đại tài chính là một vòng phản hồi chứ không chỉ là khoản lỗ ban đầu lớn hơn. Nếu tài sản mất giá làm hộ giảm chi hoặc ngân hàng giảm cho vay, sản lượng và thu nhập có thể giảm. Khi đó nợ quá hạn và tổn thất ngân hàng có thể tăng, tín dụng lại bị siết, khiến đợt suy giảm ban đầu trầm trọng hơn. Mức độ khuếch đại phụ thuộc vào điều kiện vay, phần vốn chịu lỗ và nhóm nào giảm chi. Cùng một mức giảm giá nhà chưa chắc gây hậu quả giống nhau ở hai nền kinh tế có cơ chế tín dụng khác nhau.",
      ),
    ],
  ],
};

const scales: Concept = {
  key: "growth-levels-and-ratio-scales",
  after: afterIntro,
  title: p(
    "Growth rates, levels, and ratio scales",
    "Tốc độ tăng trưởng, mức sản lượng và thang tỷ lệ",
  ),
  passage: chapter(
    "§9.2",
    "09-uneven-development-02-measuring-economic-growth.html",
  ),
  focus: p(
    "Compare the two versions of Figure 9.3. Then use Question 9.1 to check what the slope and height of a line each mean.",
    "So sánh hai cách trình bày ở Hình 9.3. Sau đó dùng Câu hỏi 9.1 để kiểm tra độ dốc và độ cao của đường biểu thị điều gì.",
  ),
  theory: [
    [
      p(
        "First choose what is growing",
        "Trước hết, xác định đại lượng đang tăng",
      ),
      p(
        "Real GDP measures domestic production over time with price changes removed. Real GDP per person divides it by population; real GDP per worker divides it by employment. These measures answer different questions. Total output can rise while output per person falls if population grows faster. For a cross-country level comparison use a common purchasing-power basis, the same years, and the same denominator. A country's GDP per person is a mean of production per resident, not the income of its median household.",
        "GDP thực đo sản lượng trong nước theo thời gian sau khi loại ảnh hưởng của giá. GDP thực bình quân đầu người lấy GDP thực chia dân số; GDP thực trên một lao động chia cho số người có việc làm. Các chỉ tiêu này trả lời những câu hỏi khác nhau. Tổng sản lượng có thể tăng mà sản lượng bình quân đầu người giảm, nếu dân số tăng nhanh hơn. Khi so mức sản lượng giữa các nước, dùng cùng cơ sở sức mua, cùng năm và cùng mẫu số. GDP bình quân đầu người là sản lượng tính bình quân trên mỗi người dân, không phải thu nhập của hộ ở giữa phân bố.",
      ),
    ],
    [
      p(
        "Height and slope answer different questions",
        "Độ cao và độ dốc trả lời hai câu hỏi khác nhau",
      ),
      p(
        "On a linear vertical scale, equal steps mean equal changes in units. On a ratio or log scale, equal steps mean equal proportional changes: the distance from 100 to 200 equals the distance from 200 to 400. On a log graph, steady proportional growth appears as a straight line; the steeper upward line shows faster percentage growth, not a higher level. Use a linear chart for absolute changes and a ratio chart for proportional growth, and always name the axis.",
        "Trên trục dọc tuyến tính, các khoảng cách bằng nhau ứng với mức tăng bằng nhau tính theo đơn vị đo. Trên thang tỷ lệ hay thang log, các khoảng cách bằng nhau ứng với cùng tỷ lệ tăng: từ 100 đến 200 xa bằng từ 200 đến 400. Trên đồ thị log, tăng đều theo tỷ lệ hiện thành đường thẳng; đường đi lên dốc hơn có tốc độ tăng phần trăm nhanh hơn, chưa chắc mức sản lượng cao hơn. Dùng thang tuyến tính khi cần xem mức tăng tuyệt đối, dùng thang tỷ lệ khi xem tốc độ tăng, và luôn ghi rõ loại trục.",
      ),
    ],
    [
      p(
        "Compounding is not addition",
        "Tăng qua nhiều năm phải tính gộp, không cộng đơn giản",
      ),
      p(
        "If a positive level moves from y₀ to yₙ in n years, the equivalent constant annual growth rate is (yₙ/y₀)^(1/n) − 1. The same endpoints can come from very different year-by-year paths. A compound average summarizes the period but cannot tell when growth accelerated or whether it will continue.",
        "Nếu một đại lượng dương tăng từ y₀ đến yₙ sau n năm, tốc độ tăng hằng năm không đổi tương đương là (yₙ/y₀)^(1/n) − 1. Hai chuỗi có cùng điểm đầu và điểm cuối vẫn có thể đi theo các đường rất khác nhau. Tốc độ tăng kép tóm tắt cả giai đoạn, nhưng không cho biết tăng trưởng tăng tốc khi nào hoặc có tiếp tục không.",
      ),
    ],
  ],
};

const convergence: Concept = {
  key: "convergence-and-income-gaps",
  after: "steady-state-level-growth",
  title: p(
    "Catch-up growth and what income gaps measure",
    "Tăng trưởng đuổi kịp và cách đo chênh lệch thu nhập",
  ),
  passage: chapter("§9.11", "09-uneven-development-11-catch-up-growth.html"),
  focus: p(
    "Compare the chart of world income percentiles with the comparison built from country averages. Note which one uses information about the distribution within countries.",
    "Đối chiếu đồ thị các phân vị thu nhập toàn cầu với phép so sánh dựa trên thu nhập trung bình của từng nước. Xem cách nào dùng thông tin về phân bố bên trong từng nước.",
  ),
  theory: [
    [
      p(
        "Relative catch-up can coexist with a widening absolute gap",
        "Khoảng cách tương đối có thể hẹp lại dù chênh lệch tuyệt đối tăng",
      ),
      p(
        "When the lower level grows faster in percentage terms, its ratio to the higher level rises over that period. The difference in currency units can still widen if the higher level starts far ahead. For example, levels of 10 and 50 grow to 12 and 55. The lower-to-higher ratio rises from 20% to about 22%, but the gap rises from 40 to 43. Report the chosen measure explicitly. Neither result alone says what will happen next.",
        "Khi mức thấp hơn tăng nhanh hơn tính theo phần trăm, tỷ số giữa mức thấp và mức cao tăng trong giai đoạn đó. Tuy nhiên, chênh lệch theo đơn vị tiền vẫn có thể rộng ra nếu bên có mức cao bắt đầu ở rất xa. Chẳng hạn, hai mức 10 và 50 tăng thành 12 và 55. Tỷ số thấp trên cao tăng từ 20% lên khoảng 22%, nhưng chênh lệch tăng từ 40 lên 43. Hãy nêu rõ cách đo đang dùng. Không kết quả nào tự cho biết giai đoạn sau sẽ ra sao.",
      ),
    ],
    [
      p(
        "Distinguish a period of catch-up from conditional convergence",
        "Phân biệt một giai đoạn đuổi kịp với hội tụ có điều kiện",
      ),
      p(
        "One period of faster growth describes what happened. Conditional convergence in the course model compares paths under specified conditions such as common productivity, saving, and depreciation. Economies with different conditions may approach different long-run levels. Actual averages can show a narrowing gap without proving that the same steady state is shared or that one policy caused the change.",
        "Một giai đoạn tăng nhanh hơn mô tả điều đã xảy ra. Hội tụ có điều kiện trong mô hình của khóa học so sánh các đường tăng trưởng với điều kiện đã nêu, chẳng hạn cùng năng suất, tỷ lệ tiết kiệm và khấu hao. Nếu các điều kiện khác nhau, các nền kinh tế có thể tiến về những mức dài hạn khác nhau. Số trung bình thực tế có thể cho thấy khoảng cách thu hẹp, nhưng chưa chứng minh hai nước có cùng trạng thái dừng hay một chính sách đã gây ra thay đổi đó.",
      ),
    ],
    [
      p(
        "Country averages are not income distributions",
        "Thu nhập trung bình của một nước khác phân bố thu nhập",
      ),
      p(
        "Faster growth in a poorer country can reduce the gap between national averages while gains are concentrated among higher-income households there. Those two observations are compatible because they describe different units. Assess distribution using household or individual income data, stating the population weights and the statistic, such as a percentile ratio or median. Do not infer how the poorest households fared from a change in average GDP per worker.",
        "Một nước nghèo tăng trưởng nhanh hơn có thể làm khoảng cách giữa thu nhập trung bình của hai nước thu hẹp, trong khi phần tăng thu nhập ở nước đó tập trung vào nhóm thu nhập cao. Hai nhận xét không mâu thuẫn vì dùng các đơn vị phân tích khác nhau. Muốn đánh giá phân bố, hãy dùng số liệu thu nhập của hộ hoặc cá nhân, ghi rõ trọng số dân số và chỉ tiêu, chẳng hạn tỷ số giữa hai phân vị hoặc trung vị. Không suy ra đời sống của các hộ nghèo nhất chỉ từ GDP trung bình trên mỗi lao động.",
      ),
    ],
  ],
};

const crisisChecks: ReviewItem[] = [
  [
    p(
      "House prices rise rapidly and rents also rise. What additional evidence would distinguish a bubble from changing fundamentals?",
      "Giá nhà tăng nhanh và tiền thuê cũng tăng. Cần thêm bằng chứng nào để phân biệt bong bóng với biến động do yếu tố cơ bản?",
    ),
    p(
      "Check how much future rental flows, financing rates, and risks changed, and whether buyers' expectations of resale gains pulled in new demand. The growth rate of house prices alone cannot attribute the rise.",
      "Xem dòng tiền thuê dự kiến, lãi suất vay và rủi ro đã thay đổi bao nhiêu; đồng thời kiểm tra kỳ vọng bán lại có lãi có kéo thêm người mua không. Chỉ tốc độ tăng giá nhà chưa cho biết nguyên nhân.",
    ),
  ],
  [
    p(
      "A home's value falls below the mortgage balance, but the borrower pays every instalment. Is that inconsistent?",
      "Giá căn nhà giảm xuống thấp hơn dư nợ thế chấp, nhưng người vay vẫn trả đủ từng kỳ. Hai việc đó có mâu thuẫn không?",
    ),
    p(
      "No. Negative housing equity is a comparison of stocks. Paying an instalment depends on the cash available and the current amount due, not solely on the home's net value.",
      "Không. Phần giá trị nhà thuộc về hộ bị âm là kết quả so hai số dư. Trả nợ đúng kỳ hay không phụ thuộc vào tiền sẵn có và số tiền đến hạn, không chỉ vào giá trị ròng của căn nhà.",
    ),
  ],
  [
    p(
      "Two economies have an equal fall in house prices. Only the first permits borrowing against home equity. Which part of the spending response can differ, and what still needs evidence?",
      "Giá nhà giảm như nhau ở hai nền kinh tế. Chỉ nền kinh tế thứ nhất cho vay dựa trên phần giá trị nhà thuộc về hộ. Phần tác động nào lên chi tiêu có thể khác, và còn phải kiểm tra gì?",
    ),
    p(
      "The collateral channel can tighten borrowing for households that rely on it in the first economy. Both can have a wealth effect. To infer the size of aggregate spending changes, check how many households were constrained and how borrowers and other households adjust spending.",
      "Ở nền kinh tế thứ nhất, kênh tài sản bảo đảm có thể làm các hộ dựa vào hình thức vay này khó vay hơn. Cả hai nơi vẫn có thể chịu tác động do tài sản ròng giảm. Để biết chi tiêu toàn nền kinh tế giảm bao nhiêu, cần xem có bao nhiêu hộ bị giới hạn vay và từng nhóm hộ điều chỉnh chi tiêu thế nào.",
    ),
  ],
];

const growthChecks: ReviewItem[] = [
  [
    p(
      "On a log-scale graph, region A starts lower but has a steeper rising line than region B. What does the steeper line establish?",
      "Trên đồ thị thang log, vùng A bắt đầu thấp hơn nhưng đường đi lên dốc hơn vùng B. Độ dốc đó cho biết điều gì?",
    ),
    p(
      "A grows faster proportionally over the interval. It need not have a higher level, a bigger absolute increase, or the same long-run destination.",
      "Trong khoảng đang xét, A tăng nhanh hơn tính theo tỷ lệ. Chưa chắc A có mức cao hơn, tăng thêm nhiều hơn tính theo đơn vị đo, hoặc đi đến cùng mức dài hạn.",
    ),
  ],
  [
    p(
      "A lower-income country grows faster by percentage, but its income gap in common-price currency units grows. How can both be true?",
      "Một nước thu nhập thấp tăng nhanh hơn tính theo phần trăm, nhưng chênh lệch thu nhập tính theo đơn vị tiền ở cùng mặt bằng giá lại tăng. Vì sao có thể như vậy?",
    ),
    p(
      "The poorer country's ratio to the richer country rises, while the richer country can still add more units because it started with a larger base. Relative and absolute gaps measure different things.",
      "Tỷ số thu nhập của nước nghèo so với nước giàu tăng, nhưng nước giàu vẫn có thể tăng thêm nhiều đơn vị tiền hơn vì xuất phát từ mức cao. Khoảng cách tương đối và tuyệt đối đo hai điều khác nhau.",
    ),
  ],
  [
    p(
      "Two countries' average incomes move closer together. Does that show that inequality within each country went down?",
      "Thu nhập trung bình của hai nước tiến gần nhau hơn. Có thể kết luận bất bình đẳng bên trong mỗi nước đã giảm không?",
    ),
    p(
      "No. The change concerns country averages. Compare actual household or individual incomes and a specified distributional measure within each country.",
      "Không. Biến động đó chỉ nói về số trung bình của hai nước. Muốn xét bất bình đẳng trong từng nước phải đối chiếu thu nhập thực tế của hộ hoặc cá nhân theo một chỉ tiêu phân bố đã xác định.",
    ),
  ],
];

export const macroTwoOutcomeDepth: TextbookSection[] = [
  {
    ...crises,
    bookRange: p(
      "CORE Econ §§8.2, 8.4–8.5 and 8.7–8.10. Environmental feedback is outside this chapter.",
      "CORE Econ, mục 8.2, 8.4–8.5 và 8.7–8.10. Chương này không học phần phản hồi môi trường.",
    ),
    map: p(
      "Define stability and asset-price feedback before studying collateral, bank funding, and forced sales. Then follow how household credit and balance sheets affect spending before reconciling the crisis accounts. Use the banking chapter's distinction between liquidity and capital.",
      "Trước hết, học về tính ổn định và vòng phản hồi của giá tài sản. Sau đó xét tài sản bảo đảm, nguồn vốn của ngân hàng và bán tháo. Theo dõi tác động của tín dụng và bảng cân đối hộ gia đình lên chi tiêu trước khi đối chiếu các khoản mục trong bài khủng hoảng. Ôn lại sự khác nhau giữa thanh khoản và vốn ở chương ngân hàng.",
    ),
    concepts: [crises.concepts[0]!, bubbles, crises.concepts[1]!, accelerator],
    review: [...crises.review, ...crisisChecks],
    reviewLinks: [
      ...crises.reviewLinks,
      chapter(
        "Question 8.3: Asset-price bubbles",
        "08-financial-environmental-crises-04-assets-price-bubbles.html#question-83-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 8.6: The financial accelerator",
        "08-financial-environmental-crises-07-borrowing-lending-aggregate-consumption.html#exercise-86-the-financial-accelerator",
      ),
    ],
  },
  {
    ...growth,
    bookRange: p(
      "CORE Econ §§9.2–9.7, then §9.11. MIT 14.05 provides the Solow-model extension.",
      "CORE Econ, mục 9.2–9.7 rồi đến mục 9.11. Bài giảng MIT 14.05 bổ sung mô hình Solow.",
    ),
    map: p(
      "Read growth rates and chart scales first. Separate higher capital per worker from productivity, then study depreciation and long-run levels. Compare relative and absolute catch-up, and distinguish country averages from income distributions before interpreting the convergence exercise.",
      "Bắt đầu từ cách đọc tốc độ tăng trưởng và thang đo đồ thị. Phân biệt tăng vốn trên mỗi lao động với tăng năng suất, rồi học khấu hao và các mức dài hạn. Trước bài thực hành hội tụ, hãy so cách đo khoảng cách tương đối và tuyệt đối, đồng thời tách số trung bình giữa các nước khỏi phân bố thu nhập trong nước.",
    ),
    concepts: [scales, ...growth.concepts, convergence],
    review: [...growth.review, ...growthChecks],
    reviewLinks: [
      chapter(
        "Question 9.1: Reading a ratio scale",
        "09-uneven-development-02-measuring-economic-growth.html#question-91-choose-the-correct-answers",
      ),
      ...growth.reviewLinks,
      chapter(
        "Exercise 9.13: Between-country inequality",
        "09-uneven-development-11-catch-up-growth.html#exercise-913-between-country-inequality",
      ),
    ],
  },
];
