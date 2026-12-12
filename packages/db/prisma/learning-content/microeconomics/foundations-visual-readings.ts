import { independentPractice } from "../reading-structure";
import type { LocalText } from "./types";

type Insert = readonly [before: LocalText, addition: LocalText];
const p = (en: string, vi: string): LocalText => [en, vi];
const same = (text: string) => p(text, text);
const figure = (key: string) => `::reading-figure micro-foundation-${key}`;
const textbook = p("## Read in the textbook", "## Đọc trong giáo trình");
const worked = p("## Worked example", "## Ví dụ có lời giải");
const practice = p("## Try it yourself", "## Tự luyện tập");

const budgetPractice = [0, 1].map((i) =>
  independentPractice(
    [
      p(
        "Return the budget to 120,000 VND. In the price graph, lower the meal price from 30,000 to 20,000 VND. Predict the two intercepts and the opportunity cost of a meal in trips, then check the graph. Is this the same as raising the budget at unchanged prices?",
        "Đưa ngân sách về 120.000 đồng. Ở biểu đồ giá, giảm giá suất ăn từ 30.000 xuống 20.000 đồng. Dự đoán hai giao điểm và chi phí cơ hội của một suất ăn tính bằng lượt đi, rồi kiểm tra trên hình. Điều này có giống với tăng ngân sách khi giá không đổi không?",
      ),
      p(
        "The maximum number of meals rises from four to six. The maximum number of trips stays at twelve because their price and the budget did not change. A meal costs two trips instead of three. A larger budget at unchanged prices would instead raise both intercepts and leave the opportunity cost at three trips per meal.",
        "Số suất ăn tối đa tăng từ 4 lên 6. Số lượt đi tối đa vẫn là 12 vì ngân sách và giá mỗi lượt đều giữ nguyên. Mỗi suất ăn phải đánh đổi 2 lượt đi thay vì 3. Nếu tăng ngân sách mà giữ nguyên giá, cả hai giao điểm đều tăng và chi phí cơ hội vẫn là 3 lượt đi cho mỗi suất ăn.",
      ),
    ],
    i as 0 | 1,
  ),
);

const frontierPractice = [0, 1].map((i) =>
  independentPractice(
    [
      p(
        "Set the maximum number of education sessions to 20. Compare the maximum health visits at six sessions with the starting frontier. Is the change evidence that staff moved along the old frontier, or that the set of feasible outputs changed?",
        "Đặt số buổi học tối đa bằng 20. Với 6 buổi học, so số lượt khám tối đa mới với đường giới hạn ban đầu. Kết quả là do nhân lực được phân bổ lại dọc đường cũ, hay do tập hợp sản lượng khả thi thay đổi?",
      ),
      p(
        "At six sessions, the maximum rises from eight to fourteen visits. It still takes the same total staff time, but education uses less of it per session. The point (6; 14) lies outside the old frontier. This is a change in what is feasible, not movement along the original frontier. It does not show that the two services should be produced in those quantities.",
        "Với 6 buổi học, số lượt khám tối đa tăng từ 8 lên 14. Quỹ thời gian của nhân lực vẫn như cũ, nhưng mỗi buổi học cần ít thời gian hơn. Điểm (6; 14) nằm ngoài đường ban đầu. Phạm vi sản xuất khả thi đã đổi chứ không chỉ di chuyển dọc đường cũ. Điều này chưa cho biết xã hội có nên chọn đúng hai mức sản lượng đó hay không.",
      ),
    ],
    i as 0 | 1,
  ),
);

const inserts: Readonly<Record<string, readonly Insert[]>> = {
  "textbook-scope-and-models-v1": [
    [
      textbook,
      p(
        `## Follow one flow at a time\n\nRead each pair of arrows as an exchange. A household buys goods in the first market but sells labor in the second. Follow the solid arrows to identify what is delivered. Then follow the dashed arrows in the opposite direction to see who pays. Wages and consumer spending are different transactions; the diagram does not say that each household spends every unit of income.\n\n${figure("circular-flow")}`,
        `## Đọc từng dòng trao đổi\n\nMỗi cặp mũi tên biểu diễn một cuộc trao đổi. Hộ gia đình mua hàng ở thị trường thứ nhất nhưng cung ứng lao động ở thị trường thứ hai. Theo nét liền để xem bên nào giao hàng hoặc cung cấp dịch vụ. Theo nét đứt theo chiều ngược lại để biết bên nào trả tiền. Tiền lương và tiền mua hàng là hai giao dịch khác nhau; sơ đồ không có nghĩa hộ nào cũng tiêu hết thu nhập.\n\n${figure("circular-flow")}`,
      ),
    ],
  ],
  systems: [
    [
      p("## Micro versus macro:", "## Vi mô hay vĩ mô:"),
      p(
        `## Compare mechanisms using the same questions\n\nFor each mechanism, ask who sets the rule, what information the rule uses, and who may not get access. Do not infer from public ownership alone that allocation is planned, or from private ownership alone that every decision is made through prices.\n\n${figure("allocation")}`,
        `## Dùng cùng câu hỏi để so các cơ chế\n\nVới mỗi cơ chế, hãy hỏi ai đặt quy tắc, quy tắc dựa vào thông tin nào và ai có thể không được tiếp cận. Chỉ thấy sở hữu công chưa đủ để nói việc phân bổ theo kế hoạch. Tương tự, sở hữu tư nhân không có nghĩa mọi quyết định đều dựa vào giá.\n\n${figure("allocation")}`,
      ),
    ],
  ],
  scarcity: [
    [
      worked,
      p(
        `## Identify the alternative you actually lose\n\nA possible activity only belongs in the comparison if you can still choose it. The diagram starts with feasibility and ends with valuation; reversing that order can make an attractive but unavailable option look like a real cost.\n\n${figure("opportunity-cost")}`,
        `## Tìm phương án bạn thực sự phải từ bỏ\n\nChỉ đưa một việc vào phép so sánh nếu bạn vẫn còn chọn được việc đó. Sơ đồ bắt đầu bằng việc xét phương án nào khả thi, rồi mới so giá trị. Làm ngược lại dễ khiến một phương án hấp dẫn nhưng không còn thực hiện được bị tính nhầm thành chi phí.\n\n${figure("opportunity-cost")}`,
      ),
    ],
  ],
  "textbook-budget-set-v1": [
    [
      textbook,
      p(
        `## From an inequality to a table and graph\n\nMeasure money in thousand VND. With 30 per meal and 10 per trip, a household with 120 per week can afford any nonnegative bundle with 30x + 10y ≤ 120. For the boundary, divide the equation by 10 and solve for trips: y = 12 − 3x. The vertical intercept is 12 and the horizontal intercept is 4. First check these three bundles against the inequality. Then locate them relative to the starting budget line.\n\n${figure("budget-bundles")}\n\n### Change only the budget\n\nBoth prices stay fixed. Increase the budget from 120 to 180 and compare the solid line with the dotted starting line. Both intercepts rise, but adding one meal still costs three trips on the boundary.\n\n::economics-lab foundation-budget-income\n\n### Change only the price of meals\n\nThis graph starts again with a budget of 120 and a trip price of 10. Change the meal price only. Read the unchanged point on the vertical axis before comparing the slopes.\n\n::economics-lab foundation-budget-price\n\n${budgetPractice[0]}`,
        `## Từ bất đẳng thức đến bảng và đồ thị\n\nTính tiền bằng nghìn đồng. Với giá 30 mỗi suất ăn, 10 mỗi lượt đi và ngân sách 120 mỗi tuần, hộ mua được mọi giỏ không âm thỏa 30x + 10y ≤ 120. Trên đường biên, dùng dấu bằng, chia hai vế cho 10 rồi rút y: y = 12 − 3x. Đường cắt trục đứng ở 12 và trục ngang ở 4. Trước hết, dùng bất đẳng thức để kiểm tra ba giỏ trong bảng. Sau đó xác định chúng nằm ở đâu so với đường ngân sách ban đầu.\n\n${figure("budget-bundles")}\n\n### Chỉ thay đổi ngân sách\n\nGiữ nguyên cả hai giá. Tăng ngân sách từ 120 lên 180 rồi so đường nét liền với nét chấm ban đầu. Hai giao điểm đều tăng, nhưng thêm một suất ăn trên đường biên vẫn phải bớt ba lượt đi.\n\n::economics-lab foundation-budget-income\n\n### Chỉ thay đổi giá suất ăn\n\nBiểu đồ này bắt đầu lại với ngân sách 120 và giá mỗi lượt đi bằng 10. Chỉ đổi giá suất ăn. Tìm giao điểm không đổi trên trục đứng trước khi so độ dốc của hai đường.\n\n::economics-lab foundation-budget-price\n\n${budgetPractice[1]}`,
      ),
    ],
  ],
  margin: [
    [
      worked,
      p(
        `## Read an extra unit as the gap between benefit and cost\n\nEach bar shows what one additional hour adds, not what all hours combined are worth. Compare each bar to the cost line at that hour. A bar touching the line means that hour changes neither total net benefit nor the ranking between stopping just before or just after it.\n\n${figure("marginal-chart")}`,
        `## Đọc phần chênh lệch giữa lợi ích và chi phí\n\nMỗi cột cho biết một giờ học thêm đem lại bao nhiêu lợi ích, không phải tổng lợi ích của mọi giờ. So từng cột với đường chi phí. Nếu cột chạm đường, giờ đó không làm đổi tổng lợi ích ròng: dừng ngay trước hoặc ngay sau giờ đó đều cho kết quả như nhau.\n\n${figure("marginal-chart")}`,
      ),
    ],
  ],
  claims: [[practice, same(figure("claims"))]],
  "textbook-production-frontier-efficiency-v1": [
    [
      textbook,
      p(
        `## Compare the source of the change\n\n| What changes? | What happens on the graph? |\n| --- | --- |\n| Reassign already-employed staff between the two activities. | Move along the same frontier; one output rises and the other falls. |\n| Put previously idle staff to work. | Move from an interior point toward the frontier; it may be possible to raise both outputs. |\n| Improve the way one activity uses staff time. | Change the frontier itself; the maximum output of the other activity need not change. |\n\n## Follow a change in technology, not an output decision\n\nUse a simplified frontier with one pool of staff time and a constant trade-off along each line. All staff can provide at most 20 health visits per week. Initially they can also run at most ten education sessions if entirely assigned to education. Improved teaching methods raise only that second maximum. The plotted point holds education at six sessions, so you can compare the number of visits possible before and after the change. Neither the line nor the point tells us which mix is preferred.\n\n::economics-lab foundation-frontier-technology\n\n${frontierPractice[0]}`,
        `## So sánh nguyên nhân làm sản lượng thay đổi\n\n| Điều gì thay đổi? | Trên đồ thị có gì khác? |\n| --- | --- |\n| Chuyển nhân lực đang làm việc từ hoạt động này sang hoạt động kia. | Di chuyển dọc đường cũ: sản lượng một bên tăng, bên kia giảm. |\n| Đưa nhân lực đang nhàn rỗi vào làm việc. | Đi từ điểm bên trong ra gần đường giới hạn; có thể tăng cả hai sản lượng. |\n| Cải tiến cách sử dụng nhân lực ở một hoạt động. | Đường giới hạn thay đổi; sản lượng tối đa của hoạt động kia có thể giữ nguyên. |\n\n## Theo dõi thay đổi công nghệ, không phải quyết định chọn sản lượng\n\nMô hình đơn giản này có chung một quỹ thời gian của nhân lực và mức đánh đổi không đổi dọc mỗi đường thẳng. Nếu dùng hết nhân lực cho y tế, mỗi tuần có thể thực hiện tối đa 20 lượt khám. Ban đầu, nếu dùng hết cho giáo dục thì chỉ tổ chức được tối đa 10 buổi học. Phương pháp giảng dạy tốt hơn chỉ làm tăng giới hạn thứ hai. Điểm trên hình giữ nguyên 6 buổi học để bạn so số lượt khám có thể thực hiện trước và sau thay đổi. Đường và điểm trên hình không cho biết xã hội thích chọn cơ cấu nào.\n\n::economics-lab foundation-frontier-technology\n\n${frontierPractice[1]}`,
      ),
    ],
  ],
  ppf: [[worked, same(figure("frontier-positions"))]],
};

export function addMicroFoundationsVisuals(
  key: string,
  body: string,
  lang: 0 | 1,
) {
  const additions = inserts[key];
  if (!additions) return body;
  for (const [before, addition] of additions) {
    const start = body.indexOf(before[lang]);
    if (start < 0 || body.includes(addition[lang])) continue;
    body = body.slice(0, start) + addition[lang] + "\n\n" + body.slice(start);
  }
  return body;
}
