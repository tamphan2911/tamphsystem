import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { p } from "../textbook-path/model";

const text = p;
type Text = ReturnType<typeof text>;

function lesson(
  title: Text,
  blocks: readonly (readonly [Text, Text])[],
  practice: ReadingPractice,
  reading: Text,
) {
  const render = (lang: 0 | 1) =>
    [
      ...blocks.map(([heading, body]) =>
        readingSection(heading, body[lang], lang),
      ),
      independentPractice(practice, lang),
      readingSection(
        text("Read in the textbook", "Đọc trong giáo trình"),
        reading[lang],
        lang,
      ),
    ].join("\n\n");
  return { title, body: text(render(0), render(1)) };
}

export const book = (section: string, slug: string, lookFor: Text) => {
  const url = `https://openstax.org/books/principles-microeconomics-3e/pages/${slug}`;
  return text(
    `[OpenStax Principles of Microeconomics 3e, ${section}](${url}). ${lookFor[0]}`,
    `[Giáo trình OpenStax Principles of Microeconomics, ấn bản 3, ${section}](${url}) (tiếng Anh). ${lookFor[1]}`,
  );
};

export function conceptCheck(
  title: Text,
  blocks: Parameters<typeof lesson>[1],
  question: Text,
  solution: Text,
  source: Text,
) {
  return lesson(title, blocks, [question, solution], source);
}

export const microInheritedLessons = {
  "foundations-claims": lesson(
    text(
      "Separate positive and normative claims",
      "Phân biệt nhận định thực chứng và chuẩn tắc",
    ),
    [
      [
        text(
          "A distinction about evidence, not truth",
          "Phân biệt theo cách kiểm tra, không theo đúng sai",
        ),
        text(
          "A positive claim describes, predicts, or explains something about the world. Evidence can count for or against it. A prediction that turns out to be wrong is still a positive claim. A normative claim judges what ought to happen. It needs a value or criterion, such as affordability, efficiency, or fairness. Those criteria can reasonably disagree even when everyone accepts the same data.",
          "Nhận định thực chứng mô tả, dự đoán hoặc giải thích một điều xảy ra trong thực tế. Có thể dùng bằng chứng để ủng hộ hoặc bác bỏ nó. Một dự đoán sai vẫn là nhận định thực chứng. Nhận định chuẩn tắc đánh giá điều gì nên làm hoặc nên xảy ra. Nó dựa vào tiêu chí như khả năng chi trả, hiệu quả hoặc công bằng. Ngay cả khi thống nhất về số liệu, người ta vẫn có thể chọn ưu tiên khác nhau.",
        ),
      ],
      [
        text(
          "Split a recommendation into three parts",
          "Tách một kiến nghị thành ba phần",
        ),
        text(
          "Separate the measured outcome, the causal prediction, and the decision criterion. For a fare change, a count of trips last month is a description. A statement that a lower fare would increase trips next month is a causal prediction: specify comparable riders or routes, an observation window, and what else changed. A recommendation to cut fares depends on whether the gain in access is worth the budget cost. Measuring more trips would not settle that judgment on its own.",
          "Tách số liệu đã đo, dự đoán nhân quả và tiêu chí ra quyết định. Với giá vé, số lượt đi tháng trước là mô tả. Nói giảm giá vé sẽ làm tăng lượt đi tháng sau là dự đoán nhân quả: cần nêu nhóm khách hoặc tuyến có thể so sánh, thời gian theo dõi và những thay đổi khác. Còn kiến nghị giảm giá phụ thuộc vào việc lợi ích tiếp cận có đáng với chi phí ngân sách không. Chỉ đo được nhiều lượt đi hơn chưa đủ để quyết định.",
        ),
      ],
    ],
    [
      text(
        "A report says, “Bus trips rose 6% after fares fell, so the city should extend the lower fare.” Identify what was measured, the unstated causal claim, and one decision criterion. What would help test the causal claim?",
        "Báo cáo viết: “Lượt đi xe buýt tăng 6% sau khi giảm giá vé, nên thành phố cần duy trì mức giá thấp hơn.” Chỉ ra điều đã đo, suy luận nhân quả đang ngầm dùng và một tiêu chí ra quyết định. Cần thêm bằng chứng nào để kiểm tra suy luận nhân quả?",
      ),
      text(
        "The observed 6% rise is descriptive; it does not show the fare cut caused the increase. A useful check would compare the change on similar routes in the same weeks that did not cut fares, while checking changes such as route frequency or a school schedule. The recommendation is normative: for example, decide whether improved access for lower-income riders justifies forgone fare revenue. A different budget or equity priority could support a different decision using the same estimate.",
        "Mức tăng quan sát 6% là mô tả; chưa chứng minh giảm giá vé gây ra mức tăng. Có thể so mức thay đổi trong cùng các tuần với tuyến tương tự không giảm giá, đồng thời kiểm tra lịch chạy hoặc lịch học có thay đổi không. Kiến nghị là chuẩn tắc: chẳng hạn cân nhắc khả năng đi lại tốt hơn của người thu nhập thấp so với phần doanh thu vé giảm. Với ưu tiên ngân sách hoặc công bằng khác, cùng một ước lượng vẫn có thể dẫn tới quyết định khác.",
      ),
    ],
    book(
      "§2.3",
      "2-3-confronting-objections-to-the-economic-approach",
      text(
        "Compare the definitions of positive and normative statements.",
        "Đối chiếu định nghĩa nhận định thực chứng và chuẩn tắc.",
      ),
    ),
  ),
  "foundations-systems": lesson(
    text(
      "Economic systems and the scale of the question",
      "Hệ thống kinh tế và phạm vi phân tích",
    ),
    [
      [
        text(
          "Who decides, and how is information used?",
          "Ai quyết định và dùng thông tin gì?",
        ),
        text(
          "An economic system has rules for who makes production and allocation decisions. A market mechanism coordinates decentralized choices through prices and exchange. Administrative allocation uses a rule or plan set by an authority rather than bidding. Custom can also assign access. Actual economies mix these arrangements: public ownership does not imply that every decision is centrally planned, and private exchange can coexist with public rules and services.",
          "Hệ thống kinh tế có những quy tắc xác định ai quyết định sản xuất và phân bổ nguồn lực. Cơ chế thị trường phối hợp các quyết định riêng lẻ qua giá và trao đổi. Phân bổ hành chính dựa vào quy tắc hoặc kế hoạch do cơ quan có thẩm quyền đặt ra, không dựa vào trả giá. Tập quán cũng có thể quy định ai được tiếp cận nguồn lực. Trên thực tế, các cơ chế thường đan xen: sở hữu công không có nghĩa mọi quyết định đều do trung ương lập kế hoạch, và trao đổi tư nhân vẫn có thể song hành với luật lệ, dịch vụ công.",
        ),
      ],
      [
        text(
          "Choose the unit before choosing a level of analysis",
          "Xác định đơn vị trước khi chọn cấp phân tích",
        ),
        text(
          "Microeconomics asks how households, firms, or participants in a particular market respond to constraints and rules. Macroeconomics asks about aggregates across the economy, such as the overall price level or total employment. Size does not settle the distinction: one large firm choosing a price is a micro question. To connect a market change to a national index, you need its weight in the index and changes in other prices, not just the direction of the local change.",
          "Kinh tế vi mô hỏi hộ gia đình, doanh nghiệp hay người tham gia một thị trường cụ thể phản ứng thế nào trước ràng buộc và quy tắc. Kinh tế vĩ mô xét các đại lượng của cả nền kinh tế, như mức giá chung hoặc tổng việc làm. Không thể phân biệt chỉ bằng quy mô: một doanh nghiệp lớn chọn giá bán vẫn là câu hỏi vi mô. Muốn nối biến động giá của một thị trường với chỉ số giá cả nước, cần biết trọng số của mặt hàng trong chỉ số và biến động của các giá khác, chứ không chỉ biết giá địa phương tăng hay giảm.",
        ),
      ],
    ],
    [
      text(
        "A city has 100 stalls for more than 100 eligible vendors. Compare an auction with an equal-chance lottery. Is the question micro or macro? Name one condition needed before calling either rule fairer.",
        "Một thành phố có 100 quầy cho hơn 100 người bán đủ điều kiện. So cách đấu giá với bốc thăm có cơ hội như nhau. Đây là câu hỏi vi mô hay vĩ mô? Nêu một tiêu chí cần xác định trước khi nói cách nào công bằng hơn.",
      ),
      text(
        "It is micro: the unit is a vendor or a stall in a specific market. An auction allocates stalls through bids, which reflect ability as well as willingness to pay. An equal-chance lottery gives eligible vendors the same chance but does not prioritize vendors who expect the greatest gain. A fairness claim needs a criterion, such as equal opportunity among eligible vendors or priority for those with fewer resources.",
        "Đây là câu hỏi vi mô: đơn vị là người bán hoặc quầy trong một thị trường cụ thể. Đấu giá phân quầy theo giá trả, phản ánh cả khả năng chi trả lẫn mức sẵn lòng chi trả. Bốc thăm cho mọi người đủ điều kiện cơ hội như nhau nhưng không ưu tiên người dự kiến hưởng lợi nhiều nhất. Muốn kết luận cách nào công bằng hơn, phải nêu tiêu chí, chẳng hạn cơ hội như nhau hay ưu tiên người có ít nguồn lực.",
      ),
    ],
    text(
      "[OpenStax §1.2: Microeconomics and Macroeconomics](https://openstax.org/books/principles-microeconomics-3e/pages/1-2-microeconomics-and-macroeconomics) and [§1.4: Economic Systems](https://openstax.org/books/principles-microeconomics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems). Read them for the level of analysis and the mechanism of allocation, respectively.",
      "Đọc [OpenStax mục 1.2 về vi mô và vĩ mô](https://openstax.org/books/principles-microeconomics-3e/pages/1-2-microeconomics-and-macroeconomics) và [mục 1.4 về hệ thống kinh tế](https://openstax.org/books/principles-microeconomics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems) (tiếng Anh). Dùng mục thứ nhất để phân biệt cấp phân tích và mục thứ hai để so các cơ chế phân bổ.",
    ),
  ),
  "review-market-tax-workshop": lesson(
    text(
      "When does a per-unit charge improve welfare?",
      "Khi nào khoản thu theo đơn vị cải thiện phúc lợi?",
    ),
    [
      [
        text(
          "The benchmark determines the welfare result",
          "Kết quả phúc lợi phụ thuộc vào mốc so sánh",
        ),
        text(
          "A per-unit charge separates the price buyers pay from the amount sellers keep. Without external costs, a competitive market already equates marginal benefit and marginal social cost, so a charge can block trades that were socially worthwhile. When production imposes an uncompensated cost on others, the unregulated market equates marginal benefit with private marginal cost instead. A charge equal to the marginal external cost at the efficient quantity can align private incentives with social cost. The transfer of money to the budget is not itself a resource gain or loss.",
          "Khoản thu trên mỗi đơn vị tạo chênh lệch giữa giá người mua trả và giá người bán nhận. Nếu không có chi phí ngoại tác, thị trường cạnh tranh đã cân bằng lợi ích cận biên với chi phí xã hội cận biên, nên khoản thu có thể làm mất những giao dịch có lợi cho xã hội. Nếu sản xuất gây thiệt hại cho người ngoài giao dịch mà không bồi hoàn, thị trường không điều tiết chỉ cân bằng lợi ích cận biên với chi phí tư nhân cận biên. Khoản thu bằng chi phí ngoại tác cận biên tại sản lượng hiệu quả có thể làm động cơ tư nhân phù hợp với chi phí xã hội. Số tiền chuyển vào ngân sách tự nó không phải là mức tăng hay giảm nguồn lực.",
        ),
      ],
    ],
    [
      text(
        "A competitive market has marginal benefit 90 − Q and private marginal cost 12 + Q. Each extra unit creates an external cost of 18. Prices and unit costs are monetary units per item, Q is items per week, and there are no collection costs. Find the private and efficient quantities. Explain what changes if the authority charges 18, then 30, per item. Distinguish weekly revenue from the welfare gain or loss.",
        "Một thị trường cạnh tranh có lợi ích cận biên 90 − Q và chi phí tư nhân cận biên 12 + Q. Mỗi đơn vị tăng thêm gây chi phí ngoại tác 18. Giá và chi phí cận biên tính bằng đơn vị tiền trên mỗi sản phẩm; Q là số sản phẩm mỗi tuần, không có chi phí thu. Tìm lượng theo thị trường và lượng hiệu quả. Giải thích điều gì thay đổi nếu cơ quan thu 18 rồi 30 trên mỗi sản phẩm. Phân biệt số thu mỗi tuần với phần phúc lợi tăng hoặc giảm.",
      ),
      text(
        "Private balance gives Q = 39. Social marginal cost is 30 + Q, so the efficient Q is 30. An 18 charge reproduces Q = 30; buyers pay 60 and sellers retain 42 per item. Weekly revenue is 540. The welfare gain relative to no charge is the avoided triangle of excessive output, ½ × 9 × 18 = 81 per week. A 30 charge instead yields Q = 24 and revenue of 720. It blocks six socially worthwhile trades: at Q = 24 the marginal benefit exceeds social marginal cost by 12, so the loss relative to the efficient result is ½ × 6 × 12 = 36. Higher receipts are not evidence of a better policy.",
        "Cân bằng tư nhân cho Q = 39. Chi phí xã hội cận biên bằng 30 + Q, nên lượng hiệu quả là 30. Thu 18 đưa Q về 30; người mua trả 60 còn người bán nhận 42 trên mỗi sản phẩm. Số thu mỗi tuần bằng 540. Phúc lợi tăng 81 mỗi tuần so với không thu, bằng diện tích tam giác tổn thất do sản xuất quá mức đã tránh được: ½ × 9 × 18. Nếu thu 30, Q chỉ còn 24 và số thu là 720. Sáu giao dịch có lợi cho xã hội bị mất: tại Q = 24, lợi ích cận biên cao hơn chi phí xã hội cận biên 12, nên mất ½ × 6 × 12 = 36 so với phương án hiệu quả. Thu nhiều hơn không chứng minh chính sách tốt hơn.",
      ),
    ],
    book(
      "§12.1",
      "12-1-the-economics-of-pollution",
      text(
        "Trace the difference between the private and social cost curves.",
        "Xem hai đường chi phí tư nhân và chi phí xã hội khác nhau ở đâu.",
      ),
    ),
  ),
  "review-duopoly-workshop": lesson(
    text(
      "Test a strategic prediction when payoffs change",
      "Kiểm tra dự đoán chiến lược khi lợi nhuận thay đổi",
    ),
    [
      [
        text(
          "Read a best response one rival action at a time",
          "Đọc phản ứng tốt nhất theo từng lựa chọn của đối thủ",
        ),
        text(
          "A payoff table shows the outcome for each combination of actions. A best response maximizes one firm's payoff holding its rival's action fixed. If the same action is better for all rival choices it is a dominant strategy. A Nash equilibrium is a pair of mutual best responses. It need not maximize the firms' combined profit, and a high-profit pair is not an equilibrium merely because both prefer it to another outcome.",
          "Bảng lợi nhuận cho kết quả ứng với từng cặp lựa chọn. Phản ứng tốt nhất tối đa hóa lợi nhuận của một hãng khi giữ nguyên lựa chọn của hãng kia. Nếu một lựa chọn tốt hơn trong mọi trường hợp thì đó là chiến lược trội. Cân bằng Nash là cặp phản ứng tốt nhất của cả hai bên. Cặp đó không nhất thiết cho tổng lợi nhuận lớn nhất. Một cặp có lợi nhuận cao cũng chưa phải cân bằng chỉ vì cả hai thích nó hơn một kết quả khác.",
        ),
      ],
    ],
    [
      text(
        "Two firms independently choose to maintain output (M) or expand output (E). Profits in a single period are shown as (firm 1, firm 2). Find the Nash equilibrium. Then change only the mixed-action payoffs so the expanding firm's profit is 7 rather than 11. Does the model still predict a unique equilibrium?\n\n| Firm 1 / Firm 2 | M | E |\n| --- | --- | --- |\n| M | (8, 8) | (2, 11) |\n| E | (11, 2) | (4, 4) |",
        "Hai hãng quyết định độc lập: giữ sản lượng (M) hay tăng sản lượng (E). Lợi nhuận trong một kỳ ghi theo thứ tự (hãng 1, hãng 2). Tìm cân bằng Nash. Sau đó chỉ đổi các ô có hai lựa chọn khác nhau: lợi nhuận của hãng tăng sản lượng còn 7 thay vì 11. Mô hình còn dự đoán một cân bằng duy nhất không?\n\n| Hãng 1 / Hãng 2 | M | E |\n| --- | --- | --- |\n| M | (8, 8) | (2, 11) |\n| E | (11, 2) | (4, 4) |",
      ),
      text(
        "Initially E beats M against either rival action: 11 > 8 if the rival maintains output and 4 > 2 if it expands. The sole equilibrium is (E, E), even though both earn more at (M, M). After the change, M is best against M (8 > 7), while E is still best against E (4 > 2). There are two pure-strategy equilibria, (M, M) and (E, E), so the table no longer selects just one. The result depends on each firm's own payoff when it changes action alone; neither the highest total profit nor the claim that firms are identical selects the outcome. The table models one period, not repeated interaction or actual market conduct.",
        "Ban đầu E tốt hơn M bất kể hãng kia chọn gì: nếu đối thủ giữ sản lượng thì 11 > 8; nếu đối thủ tăng thì 4 > 2. Cân bằng duy nhất là (E, E), dù cả hai có lợi nhuận cao hơn tại (M, M). Sau khi đổi, phản ứng tốt nhất trước M là M (8 > 7), còn trước E vẫn là E (4 > 2). Có hai cân bằng chiến lược thuần, (M, M) và (E, E), nên bảng không còn chọn ra một kết quả duy nhất. Kết luận dựa vào lợi nhuận của từng hãng khi họ đổi lựa chọn một mình; tổng lợi nhuận cao nhất hay việc hai hãng giống nhau đều không đủ để chọn kết quả. Bảng mô tả một kỳ, không mô tả tương tác lặp lại hay hành vi thực tế trên thị trường.",
      ),
    ],
    book(
      "§10.2",
      "10-2-oligopoly",
      text(
        "Compare the payoff-table reasoning in the prisoner's dilemma with the changed incentives here.",
        "So cách đọc bảng lợi ích trong thế lưỡng nan của người tù với động cơ sau khi thay đổi ở bài này.",
      ),
    ),
  ),
} as const;
