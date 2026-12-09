import type { EconomicsModelKey } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { independentPractice } from "../reading-structure";
import type { LocalText } from "./types";

const p = (en: string, vi: string): LocalText => [en, vi];
type Scenario = readonly [setting: number, figures: readonly number[]];
type Walkthrough = {
  model: EconomicsModelKey;
  setup: LocalText;
  compare: LocalText;
  columns: readonly LocalText[];
  cases: readonly [Scenario, Scenario, Scenario];
  read: LocalText;
  task: LocalText;
  answer: LocalText;
};

export const graphWalkthroughs = {
  "foundations-lab-frontier": {
    model: "frontier",
    setup: p(
      "A workshop makes bicycles and helmets in one shift. With workers and equipment fixed, its maximum helmet output is H = 120 − 2B, where B is bicycles. The horizontal axis counts bicycles per shift; the vertical axis counts helmets per shift. A point on the frontier uses the available resources fully in this model.",
      "Xưởng làm xe đạp và mũ bảo hiểm trong một ca. Khi giữ nguyên lao động và thiết bị, số mũ tối đa là H = 120 − 2B, với B là số xe đạp. Trục ngang là số xe mỗi ca, trục dọc là số mũ mỗi ca. Theo mô hình này, điểm nằm trên đường giới hạn sử dụng hết nguồn lực sẵn có.",
    ),
    compare: p(
      "Set the slider to 20 bicycles, then 35. Predict which coordinate rises and which falls. Read the point in axis order: first bicycles, then helmets.",
      "Đặt thanh trượt ở 20 xe rồi tăng lên 35 xe. Dự đoán tọa độ nào tăng, tọa độ nào giảm. Đọc điểm theo thứ tự hai trục: số xe trước, số mũ sau.",
    ),
    columns: [
      p("Bicycles per shift", "Xe mỗi ca"),
      p("Maximum helmets per shift", "Số mũ tối đa mỗi ca"),
    ],
    cases: [
      [20, [80]],
      [35, [50]],
      [45, [30]],
    ],
    read: p(
      "At 20 bicycles, 120 − 40 leaves 80 helmets. At 35 bicycles, 120 − 70 leaves 50. The extra 15 bicycles cost 30 helmets, or 2 helmets per bicycle. The slope is −2, but the foregone output is a positive cost. This is movement along the same line, not better technology or more labor.",
      "Làm 20 xe thì còn sản xuất được 120 − 40 = 80 mũ. Làm 35 xe thì còn 120 − 70 = 50 mũ. Thêm 15 xe phải bớt 30 mũ, tức 2 mũ cho mỗi xe. Độ dốc là −2, nhưng số mũ phải bớt là một chi phí dương. Hai điểm nằm trên cùng một đường, không phải xưởng có thêm lao động hay công nghệ tốt hơn.",
    ),
    task: p(
      "Before moving the slider to 45 bicycles, compute the maximum helmets. Classify three plans at 45 bicycles: 25, 30, and 35 helmets. Which could improve helmet output without reducing bicycles, and by how many?",
      "Trước khi chuyển thanh trượt đến 45 xe, tính số mũ tối đa. Phân loại ba kế hoạch cùng làm 45 xe nhưng lần lượt làm 25, 30 và 35 mũ. Kế hoạch nào còn có thể tăng số mũ mà không bớt xe? Tăng được bao nhiêu?",
    ),
    answer: p(
      "120 − 2 × 45 = 30 helmets. At 25 the plan is feasible but inside the frontier: five more helmets are possible. At 30 the plan is on the frontier. At 35 the plan is outside it under the stated resources. The model describes what is feasible, not which mix people value most.",
      "120 − 2 × 45 = 30 mũ. Làm 25 mũ là khả thi nhưng nằm trong đường giới hạn: còn có thể làm thêm 5 mũ. Làm 30 mũ thì nằm đúng trên đường. Làm 35 mũ thì vượt khả năng với nguồn lực hiện tại. Mô hình cho biết có thể làm gì, không cho biết người tiêu dùng thích phương án nào nhất.",
    ),
  },
  "markets-lab-market": {
    model: "market",
    setup: p(
      "In this illustration Q is meals per lunch period and P is thousand VND per meal. Read quantity on the horizontal axis and price on the vertical axis. The inverse demand is P = A − 0.5Q; inverse supply is P = 20 + 0.5Q. The slider controls A, the demand price intercept. Supply and both slopes stay fixed.",
      "Trong ví dụ, Q là số suất ăn trong một buổi trưa, P là nghìn đồng mỗi suất. Giá nằm trên trục dọc, lượng nằm trên trục ngang. Cầu viết theo giá là P = A − 0,5Q; cung là P = 20 + 0,5Q. Thanh trượt đổi A, tức tung độ gốc của đường cầu. Đường cung và độ dốc của cả hai đường không đổi.",
    ),
    compare: p(
      "Compare A = 80 and A = 100. At each setting locate the crossing, then trace down to Q and left to P. The old demand curve remains visible as a reference; do not read its crossing as the new equilibrium.",
      "So A = 80 với A = 100. Mỗi lần, tìm giao điểm rồi dóng xuống trục ngang để đọc Q, dóng sang trái để đọc P. Đường cầu cũ vẫn hiện để đối chiếu; không dùng giao điểm cũ làm cân bằng mới.",
    ),
    columns: [
      p("Demand intercept A", "Tung độ gốc A"),
      p("Meals per lunch period", "Suất mỗi buổi trưa"),
      p("Price (thousand VND per meal)", "Giá (nghìn đồng mỗi suất)"),
    ],
    cases: [
      [80, [60, 50]],
      [100, [80, 60]],
      [70, [50, 45]],
    ],
    read: p(
      "Set the two prices equal: A − 0.5Q = 20 + 0.5Q, so Q = A − 20. Substitute into supply to get P. The rise in A from 80 to 100 raises Q from 60 to 80 and P from 50 to 60. Demand shifts; suppliers move up along their unchanged supply curve. The upward movement of price is not itself a supply shift.",
      "Cho hai biểu thức giá bằng nhau: A − 0,5Q = 20 + 0,5Q, suy ra Q = A − 20. Thế vào phương trình cung để tìm P. Khi A tăng từ 80 lên 100, Q tăng từ 60 lên 80 và P từ 50 lên 60. Cầu dịch chuyển; phía bán di chuyển lên dọc đường cung không đổi. Giá tăng không có nghĩa là đường cung dịch chuyển.",
    ),
    task: p(
      "Set A = 70 after predicting the new equilibrium. At the old price of 50, calculate how many meals buyers now want and how many sellers would offer. Does that price produce a shortage or a surplus, and by how much?",
      "Dự đoán cân bằng mới rồi đặt A = 70. Ở giá cũ 50, tính số suất khách muốn mua và số suất người bán muốn bán. Tại mức giá đó, thị trường thiếu hay dư bao nhiêu suất?",
    ),
    answer: p(
      "The new equilibrium is Q = 50 and P = 45. At P = 50, demand is 40 meals and supply is 60, giving a surplus of 20 meals. Do not subtract the new equilibrium quantity from the old one to measure the surplus: compare the two quantities at the same price.",
      "Cân bằng mới có Q = 50 và P = 45. Tại giá 50, lượng cầu là 40 suất còn lượng cung là 60, nên dư 20 suất. Không lấy lượng cân bằng cũ trừ lượng cân bằng mới để tính mức dư; phải so lượng cung và cầu tại cùng một giá.",
    ),
  },
  "consumer-lab-budget": {
    model: "budget",
    setup: p(
      "A student spends a weekly budget I on meals M (horizontal axis) and trips T (vertical axis). Use a common money unit: a meal costs 4 and a trip costs 2. The line satisfies 4M + 2T = I; affordable baskets satisfy 4M + 2T ≤ I. Preferences are not part of the graph.",
      "Một sinh viên dùng ngân sách tuần I cho số bữa ăn M (trục ngang) và số chuyến đi T (trục dọc). Dùng cùng một đơn vị tiền: mỗi bữa giá 4, mỗi chuyến giá 2. Trên đường ngân sách, 4M + 2T = I; giỏ mua được thỏa 4M + 2T ≤ I. Đồ thị chưa cho biết sở thích.",
    ),
    compare: p(
      "Compare budgets of 60 and 40 without moving the prices. Read the two intercepts for each and notice that both lines have the same slope. Each intercept assumes all the money goes to one good.",
      "So ngân sách 60 và 40 khi giá không đổi. Đọc hai giao điểm với các trục ở mỗi mức rồi so độ dốc. Mỗi giao điểm giả sử dành hết tiền cho một loại hàng.",
    ),
    columns: [
      p("Weekly budget", "Ngân sách tuần"),
      p("Maximum meals", "Số bữa tối đa"),
      p("Maximum trips", "Số chuyến tối đa"),
    ],
    cases: [
      [60, [15, 30]],
      [40, [10, 20]],
      [80, [20, 40]],
    ],
    read: p(
      "The intercepts are I/4 meals and I/2 trips. Rewriting gives T = I/2 − 2M: one extra meal costs two trips on either line. With less money, the line moves inward in parallel. If only the meal price rises, the maximum trips stays fixed and the line instead pivots around that intercept.",
      "Hai giao điểm là I/4 bữa và I/2 chuyến. Viết lại thành T = I/2 − 2M: trên cả hai đường, mua thêm một bữa phải bớt hai chuyến. Ngân sách giảm làm đường dời song song vào trong. Nếu chỉ giá bữa ăn tăng, số chuyến tối đa không đổi, nên đường xoay quanh giao điểm trên trục số chuyến.",
    ),
    task: p(
      "Set I = 80. Plot (M, T) = (14, 12), (15, 12), and (12, 10) on a sketch. Label each as exactly on the line, outside, or inside. Calculate how much money the last basket leaves unused.",
      "Đặt I = 80. Vẽ ba điểm (M, T) = (14, 12), (15, 12) và (12, 10). Ghi điểm nào nằm trên đường, ngoài đường hoặc trong vùng mua được. Tính số tiền còn dư nếu chọn giỏ cuối.",
    ),
    answer: p(
      "Costs are 80, 84, and 68. The first uses the budget exactly, the second is unaffordable, and the third is affordable with 12 unspent. This establishes feasibility, not whether the student prefers one basket to another.",
      "Ba giỏ tốn lần lượt 80, 84 và 68. Giỏ đầu dùng hết tiền; giỏ hai vượt ngân sách; giỏ ba mua được và còn dư 12. Kết quả cho biết giỏ nào mua được, chưa cho biết sinh viên thích giỏ nào hơn.",
    ),
  },
  "competition-lab-firm-cost": {
    model: "firm-cost",
    setup: p(
      "A price-taking firm sells any quantity in the range shown at the market price. The horizontal axis measures units per shift and the vertical axis measures price or marginal cost in thousand VND per unit. The marginal cost schedule is MC = 10 + 0.75Q. The crossing of the price line and rising MC gives a candidate output, not the firm's total profit.",
      "Doanh nghiệp chấp nhận giá thị trường và bán được mọi mức sản lượng trong khoảng đang xét. Trục ngang là sản lượng mỗi ca; trục dọc là giá hoặc chi phí cận biên, tính bằng nghìn đồng mỗi đơn vị. Đường chi phí cận biên là MC = 10 + 0,75Q. Giao điểm của đường giá và MC đang tăng cho sản lượng cần xét, không phải lợi nhuận của doanh nghiệp.",
    ),
    compare: p(
      "Move the price from 40 to 55. The horizontal price line shifts; the marginal cost line stays fixed. Trace down from each crossing to read the candidate output.",
      "Tăng giá từ 40 lên 55. Đường giá nằm ngang dời lên; đường chi phí cận biên giữ nguyên. Từ mỗi giao điểm, dóng xuống trục ngang để đọc sản lượng.",
    ),
    columns: [
      p("Market price", "Giá thị trường"),
      p("Candidate output per shift", "Sản lượng cần xét mỗi ca"),
    ],
    cases: [
      [40, [40]],
      [55, [60]],
      [25, [20]],
    ],
    read: p(
      "Solve P = 10 + 0.75Q: Q = (P − 10)/0.75. At 40 the candidate is 40 units; at 55 it is 60. Up to that crossing the extra unit earns more than it costs; beyond the crossing it costs more than it earns. A price-taking firm adjusts its quantity, not the price buyers face.",
      "Giải P = 10 + 0,75Q: Q = (P − 10)/0,75. Giá 40 cho 40 đơn vị; giá 55 cho 60. Trước giao điểm, làm thêm một đơn vị đem lại doanh thu lớn hơn chi phí tăng thêm; sau đó thì ngược lại. Doanh nghiệp điều chỉnh sản lượng chứ không tự đặt giá thị trường.",
    ),
    task: p(
      "Set P = 25. Suppose the cost sheet gives variable cost of 350 at the candidate output and unavoidable fixed cost of 250, both in thousand VND per shift. Compute profit there and at zero production. Then suppose opening the line also incurs a separate avoidable setup fee of 200 per shift, regardless of positive output. Does the crossing move? Does the decision change?",
      "Đặt P = 25. Giả sử bảng chi phí ghi tổng biến phí là 350 tại sản lượng đang xét và định phí không tránh được là 250, cùng tính bằng nghìn đồng mỗi ca. Tính lợi nhuận nếu sản xuất và nếu dừng. Sau đó giả sử mở dây chuyền phải tốn thêm 200 nghìn mỗi ca, bất kể làm bao nhiêu miễn là có sản xuất. Giao điểm có đổi không? Quyết định có đổi không?",
    ),
    answer: p(
      "At Q = 20, revenue is 25 × 20 = 500. Without the setup fee, profit is 500 − 350 − 250 = −100, versus −250 if shut down. Producing loses 150 less. With the fee, operating profit is −300, so shutting down loses less. The positive-output crossing does not move: the fee is the same for every positive quantity, but it changes the comparison with zero production.",
      "Với Q = 20, doanh thu là 25 × 20 = 500. Chưa tính phí mở dây chuyền, lợi nhuận là 500 − 350 − 250 = −100, còn dừng thì lỗ 250. Sản xuất lỗ ít hơn 150. Có thêm phí mở dây chuyền thì sản xuất lỗ 300, nên dừng lỗ ít hơn. Giao điểm ở sản lượng dương không đổi vì khoản phí như nhau ở mọi mức sản xuất dương; nó chỉ làm đổi kết quả khi so với dừng hẳn.",
    ),
  },
  "monopoly-lab-monopoly": {
    model: "monopoly",
    setup: p(
      "A seller charges a single price. Q is units per period; price and marginal cost are in thousand VND per unit. Demand is P = 90 − Q and marginal revenue is MR = 90 − 2Q. The slider sets constant marginal cost. The marked point is on demand; the crossing used to choose its quantity is lower down, at MR = MC.",
      "Doanh nghiệp bán với một mức giá chung. Q là số đơn vị mỗi kỳ; giá và chi phí cận biên tính bằng nghìn đồng mỗi đơn vị. Đường cầu là P = 90 − Q, doanh thu cận biên là MR = 90 − 2Q. Thanh trượt đặt chi phí cận biên không đổi. Điểm đánh dấu nằm trên đường cầu; giao điểm dùng để chọn sản lượng nằm thấp hơn, tại MR = MC.",
    ),
    compare: p(
      "Compare MC of 20 and 30. At each setting, find the MR–MC crossing first. Move vertically up to demand at that quantity to read the selling price. The competitive benchmark instead uses the demand–MC crossing.",
      "So MC bằng 20 và 30. Mỗi lần, tìm giao điểm MR và MC trước. Từ sản lượng đó, dóng thẳng lên đường cầu để đọc giá bán. Mốc so sánh cạnh tranh dùng giao điểm của đường cầu và MC.",
    ),
    columns: [
      p("Marginal cost", "Chi phí cận biên"),
      p("Monopoly output", "Sản lượng độc quyền"),
      p("Monopoly price", "Giá độc quyền"),
      p("Competitive output", "Sản lượng cạnh tranh"),
    ],
    cases: [
      [20, [35, 55, 70]],
      [30, [30, 60, 60]],
      [40, [25, 65, 50]],
    ],
    read: p(
      "At MC = 30, solve 90 − 2Q = 30 to get Q = 30. Demand then gives price 60, not 30. The competitive benchmark solves 90 − Q = 30 and gives Q = 60. Between 30 and 60, willingness to pay exceeds the resource cost for extra sales, but the single-price seller does not make them.",
      "Khi MC = 30, giải 90 − 2Q = 30 được Q = 30. Thế vào đường cầu cho giá bán 60, không phải 30. Mốc cạnh tranh giải 90 − Q = 30 nên Q = 60. Từ trên 30 đến dưới 60 đơn vị, mức sẵn lòng trả cao hơn chi phí nguồn lực, nhưng doanh nghiệp bán một giá không thực hiện các giao dịch đó.",
    ),
    task: p(
      "At MC = 40, find both quantities and the monopoly price. Sketch the triangle of mutually beneficial trades that are not made. Measure its horizontal base in units and its vertical height in thousand VND per unit. What is the lost surplus under these assumptions?",
      "Khi MC = 40, tìm hai mức sản lượng và giá độc quyền. Vẽ tam giác biểu diễn phần thặng dư mất đi vì các giao dịch có lợi không diễn ra. Đọc đáy theo số đơn vị và chiều cao theo nghìn đồng mỗi đơn vị. Thặng dư giảm bao nhiêu theo các giả định này?",
    ),
    answer: p(
      "Monopoly sells 25 at price 65; the competitive benchmark is 50. The base is 50 − 25 = 25, and the height is 65 − 40 = 25. Lost surplus is (25 × 25)/2 = 312.5 thousand VND per period. Do not include the transfer on the first 25 units in this triangle.",
      "Độc quyền bán 25 đơn vị với giá 65; mốc cạnh tranh là 50 đơn vị. Đáy bằng 50 − 25 = 25, chiều cao bằng 65 − 40 = 25. Thặng dư giảm (25 × 25)/2 = 312,5 nghìn đồng mỗi kỳ. Không cộng phần chuyển giao giữa khách và doanh nghiệp trên 25 đơn vị vẫn bán được vào tam giác này.",
    ),
  },
  "factors-lab-factor-market": {
    model: "factor-market",
    setup: p(
      "The horizontal axis is employment L; the vertical axis is the real wage W in the model's wage units. Labor demand is W = A − 0.5L, and supply is W = 20 + 0.5L. The slider raises or lowers the demand intercept A. A productivity gain is one possible reason for A to rise, if output prices and other conditions stay the same.",
      "Trục ngang là số lao động L, trục dọc là lương thực W theo đơn vị lương của mô hình. Cầu lao động là W = A − 0,5L; cung là W = 20 + 0,5L. Thanh trượt đổi tung độ gốc A của đường cầu. Năng suất tăng có thể làm A tăng nếu giá bán sản phẩm và các điều kiện khác giữ nguyên.",
    ),
    compare: p(
      "Compare demand intercepts of 80 and 95. Read employment and real wage at both crossings. Decide which part of the change is a movement along the labor supply curve.",
      "So hai tung độ gốc của đường cầu là 80 và 95. Đọc số lao động và lương thực ở cả hai giao điểm. Chỉ ra phần thay đổi nào là di chuyển dọc đường cung lao động.",
    ),
    columns: [
      p("Labor demand intercept", "Tung độ gốc đường cầu"),
      p("Employment", "Số lao động"),
      p("Real wage", "Lương thực"),
    ],
    cases: [
      [80, [60, 50]],
      [95, [75, 57.5]],
      [70, [50, 45]],
    ],
    read: p(
      "Equating the two wages gives L = A − 20. Substitute into supply for W. Raising A from 80 to 95 increases employment by 15 and raises the wage by 7.5. Workers move up along the same supply schedule. If supply were nearly vertical, employment would change less and more of the adjustment would come through wages.",
      "Cho hai biểu thức lương bằng nhau được L = A − 20. Thế vào cung để tìm W. Khi A tăng từ 80 lên 95, việc làm tăng 15 và lương tăng 7,5. Phía cung di chuyển lên dọc đường cung cũ. Nếu đường cung gần thẳng đứng, việc làm sẽ đổi ít hơn và điều chỉnh chủ yếu qua lương.",
    ),
    task: p(
      "Set A = 70. Compute the new equilibrium. Then hold the old wage at 50 instead of allowing it to fall. Use each curve to find labor demanded and labor supplied. Identify which side exceeds the other.",
      "Đặt A = 70 rồi tính cân bằng mới. Sau đó giữ mức lương cũ 50 thay vì để lương giảm. Dùng hai đường để tìm lượng lao động cần thuê và lượng người muốn làm. Xác định bên nào nhiều hơn và chênh bao nhiêu.",
    ),
    answer: p(
      "The new equilibrium is L = 50 and W = 45. At wage 50 the firms demand 40 workers and 60 are willing to work, leaving excess supply of 20 at that wage. This is a comparison within the model, not a forecast of the measured unemployment rate.",
      "Cân bằng mới là L = 50 và W = 45. Ở lương 50, doanh nghiệp muốn thuê 40 người, còn 60 người muốn làm, nên cung vượt cầu 20 người. Đây là kết quả trong mô hình, không phải dự báo tỷ lệ thất nghiệp thực tế.",
    ),
  },
} as const satisfies Record<string, Walkthrough>;

export type GraphKey = keyof typeof graphWalkthroughs;
export const graphKeys = Object.keys(graphWalkthroughs) as GraphKey[];

export function graphWalkthrough(key: GraphKey, lang: 0 | 1) {
  const plan: Walkthrough = graphWalkthroughs[key];
  const format = new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
    maximumFractionDigits: 2,
    useGrouping: false,
  });
  const row = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  const table = [
    row(plan.columns.map((column) => column[lang])),
    row(plan.columns.map(() => "---:")),
    ...plan.cases
      .slice(0, 2)
      .map(([setting, figures]) =>
        row([setting, ...figures].map((value) => format.format(value))),
      ),
  ].join("\n");
  return [
    lang ? "## Đọc hai trục" : "## Read the axes",
    plan.setup[lang],
    lang ? "## Đổi một yếu tố" : "## Change one input",
    plan.compare[lang],
    `::economics-lab ${plan.model}`,
    lang ? "## Từ phương trình đến đồ thị" : "## From equations to the graph",
    table,
    plan.read[lang],
    independentPractice([plan.task, plan.answer], lang),
  ].join("\n\n");
}
