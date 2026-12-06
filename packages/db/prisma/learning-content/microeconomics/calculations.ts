import type { LocalText } from "./types";

type Step = {
  ask: LocalText;
  answer: number;
  work: LocalText;
  explanation?: LocalText;
};
export type Case = { given: LocalText; steps: readonly [Step, Step, Step] };
export type Calculation = {
  key: string;
  title: LocalText;
  caseAt: (seed: number) => Case;
};
const s = (
  ask: LocalText,
  answer: number,
  work: LocalText,
  explanation?: LocalText,
): Step => ({
  ask,
  answer,
  work,
  explanation,
});
const model = (
  key: string,
  title: LocalText,
  caseAt: Calculation["caseAt"],
): Calculation => ({ key, title, caseAt });

export const opportunity = model(
  "opportunity",
  [
    "Compare opportunities and net benefits",
    "So sánh phương án và lợi ích ròng",
  ],
  (n) => {
    const tutor = 60 + 3 * n,
      shift = tutor + 35 + (n % 13),
      fee = 8 + (n % 9),
      future = tutor + 65,
      train = tutor + 20;
    return {
      given: [
        `In the same two-hour block, An can tutor for ${tutor}, do a shift for ${shift}, or attend training. Monetary amounts are thousand VND. Training has a stated future benefit worth ${future} today and a nonrefundable fee of ${fee} that is still to be paid. If the shift is cancelled, tutoring is the best alternative. For the last question compare the paid shift with a different workshop worth ${train} and costing zero.`,
        `Trong cùng hai giờ, An có thể dạy kèm được ${tutor}, làm ca được ${shift} hoặc tham gia đào tạo. Đơn vị tiền là nghìn đồng. Lợi ích tương lai của đào tạo quy về hôm nay là ${future}, còn phí chưa trả là ${fee} và không hoàn lại khi đã trả. Nếu ca làm bị hủy, dạy kèm là phương án tốt nhất. Ở câu cuối, so ca làm với một hội thảo khác có lợi ích ${train} và không mất phí.`,
      ],
      steps: [
        s(
          [
            "What income is forgone if An attends training?",
            "Nếu đi đào tạo, An bỏ qua thu nhập bao nhiêu?",
          ],
          shift,
          [
            `Use the better of the two paid alternatives: ${shift}.`,
            `Lấy lựa chọn có thu nhập cao hơn: ${shift}.`,
          ],
          [
            "All three activities take the same two hours. Attending training means giving up the higher-paid shift, the best available alternative. Do not add the income from tutoring because An cannot do both paid activities.",
            "Cả ba hoạt động diễn ra trong cùng hai giờ. Chọn đào tạo nghĩa là bỏ ca làm có thu nhập cao hơn, tức phương án tốt nhất còn lại. Không cộng thêm tiền dạy kèm vì An không thể làm cả hai việc cùng lúc.",
          ],
        ),
        s(
          [
            "If the shift is cancelled, what is training's full opportunity cost including the fee?",
            "Nếu ca làm bị hủy, tổng chi phí cơ hội của đào tạo, gồm cả phí, là bao nhiêu?",
          ],
          tutor + fee,
          [
            `Add the remaining best alternative and the new fee: ${tutor} + ${fee}.`,
            `Cộng thu nhập của phương án tốt nhất còn lại và phí mới: ${tutor} + ${fee}.`,
          ],
        ),
        s(
          [
            "How much higher is the shift's net benefit than the zero-fee workshop's benefit?",
            "Lợi ích ròng của ca làm cao hơn hội thảo miễn phí bao nhiêu?",
          ],
          shift - train,
          [
            `Compare the alternatives on the same basis: ${shift} − ${train}.`,
            `So sánh trên cùng cơ sở: ${shift} − ${train}.`,
          ],
        ),
      ],
    };
  },
);
export const frontier = model(
  "frontier",
  [
    "Read trade-offs from a production schedule",
    "Đọc đánh đổi từ một biểu sản xuất",
  ],
  (n) => {
    const gap = (n % 9) + 3,
      top = 70 + 2 * n,
      interval = 5 + (n % 7),
      last = gap * 3,
      mid = gap * 2;
    return {
      given: [
        `A frontier contains (0, ${top}), (${interval}, ${top - gap}), (${2 * interval}, ${top - gap - mid}), and (${3 * interval}, ${top - gap - mid - last}). The first coordinate is bags of rice; the second is baskets of vegetables. Connect adjacent points with straight segments. Round any rate to two decimals.`,
        `PPF đi qua (0, ${top}), (${interval}, ${top - gap}), (${2 * interval}, ${top - gap - mid}) và (${3 * interval}, ${top - gap - mid - last}). Tọa độ đầu là số bao gạo; tọa độ sau là số giỏ rau. Nối các điểm liền kề bằng đoạn thẳng. Làm tròn tỷ lệ nếu có đến hai chữ số thập phân.`,
      ],
      steps: [
        s(
          [
            "What is the maximum number of baskets at zero rice?",
            "Khi gạo bằng 0, tối đa bao nhiêu giỏ rau?",
          ],
          top,
          [
            `Read the vertical intercept: ${top}.`,
            `Đọc giao điểm trục đứng: ${top}.`,
          ],
          [
            "Rice is on the horizontal axis. Setting rice production to zero puts us at the vertical intercept of the frontier. Read the second coordinate, which measures vegetable output.",
            "Sản lượng gạo nằm trên trục ngang. Khi không sản xuất gạo, ta đọc giao điểm của đường giới hạn khả năng sản xuất với trục đứng. Tọa độ thứ hai cho biết sản lượng rau tối đa.",
          ],
        ),
        s(
          [
            `How many baskets are given up when rice rises from ${interval} to ${2 * interval} bags?`,
            `Mất bao nhiêu giỏ rau khi tăng từ ${interval} lên ${2 * interval} bao gạo?`,
          ],
          mid,
          [
            `Subtract the two vegetable coordinates: ${top - gap} − ${top - gap - mid}.`,
            `Lấy chênh lệch hai tọa độ rau: ${top - gap} − ${top - gap - mid}.`,
          ],
          [
            `At ${interval} bags of rice the frontier allows ${top - gap} baskets of vegetables. At ${2 * interval} bags it allows ${top - gap - mid}. Subtract the later vegetable output from the earlier one: ${top - gap} − ${top - gap - mid}.`,
            `Khi sản xuất ${interval} bao gạo, có thể sản xuất tối đa ${top - gap} giỏ rau. Khi tăng lên ${2 * interval} bao gạo, chỉ còn ${top - gap - mid} giỏ rau. Lấy sản lượng rau ban đầu trừ sản lượng rau sau khi tăng gạo: ${top - gap} − ${top - gap - mid}.`,
          ],
        ),
        s(
          [
            `What is the average cost in baskets per extra bag for a move from ${interval} to ${3 * interval} bags?`,
            `Chi phí bình quân theo giỏ rau trên mỗi bao gạo tăng thêm khi đi từ ${interval} đến ${3 * interval} bao là bao nhiêu?`,
          ],
          (mid + last) / (2 * interval),
          [
            `Divide the total loss across two segments by additional rice: (${mid} + ${last}) / ${2 * interval}.`,
            `Chia tổng rau mất trên hai đoạn cho lượng gạo tăng: (${mid} + ${last}) / ${2 * interval}.`,
          ],
          [
            `Rice rises from ${interval} to ${3 * interval} bags, an increase of ${2 * interval}. Vegetables fall by ${mid} baskets on the first segment and ${last} on the second. Divide the total loss by the total increase: (${mid} + ${last}) ÷ ${2 * interval}. This rate is the average over both segments, not the cost of any particular bag.`,
            `Gạo tăng từ ${interval} lên ${3 * interval} bao, tức thêm ${2 * interval} bao. Sản lượng rau giảm ${mid} giỏ trên đoạn thứ nhất và ${last} giỏ trên đoạn thứ hai. Chia tổng số giỏ rau mất đi cho số bao gạo tăng thêm: (${mid} + ${last}) ÷ ${2 * interval}. Đây là mức bình quân trên hai đoạn, không phải chi phí của một bao gạo cụ thể.`,
          ],
        ),
      ],
    };
  },
);

export const marketTax = model(
  "market-tax",
  [
    "Equilibrium, tax incidence, and welfare",
    "Cân bằng, gánh nặng thuế và phúc lợi",
  ],
  (n) => {
    const e = 9 + 2 * n,
      p = 13 + n,
      cut = 2 + (n % 7),
      d = p + 2 * e,
      a = p - e,
      t = 3 * cut,
      q = e - cut;
    return {
      given: [
        `A competitive market has inverse demand P = ${d} − 2Q and inverse supply P = ${a} + Q. The supply intercept can be negative in this classroom model; use the positive interior equilibria here. A tax of ${t} per unit is then imposed. No externalities or collection costs.`,
        `Một thị trường cạnh tranh có cầu ngược P = ${d} − 2Q và cung ngược P = ${a} + Q. Giao điểm cung có thể âm trong mô hình minh họa; xét các cân bằng nội biên dương ở đây. Sau đó đánh thuế ${t} mỗi đơn vị. Không có ngoại tác hay chi phí thu thuế.`,
      ],
      steps: [
        s(
          [
            "What is the pre-tax equilibrium quantity?",
            "Lượng cân bằng trước thuế là bao nhiêu?",
          ],
          e,
          [
            `Set demand equal to supply: 3Q = ${d - a}.`,
            `Cho cầu bằng cung: 3Q = ${d - a}.`,
          ],
        ),
        s(
          [
            "What price does the buyer pay after the tax?",
            "Người mua trả giá bao nhiêu sau thuế?",
          ],
          p + 2 * cut,
          [
            `The tax wedge reduces Q by ${t}/3 = ${cut} to ${q}. Use demand: Pb = ${d} − 2 × ${q}.`,
            `Chênh lệch thuế làm Q giảm ${t}/3 = ${cut} còn ${q}. Dùng cầu: Pb = ${d} − 2 × ${q}.`,
          ],
        ),
        s(
          [
            "What deadweight loss does the tax create?",
            "Thuế tạo tổn thất vô ích bao nhiêu?",
          ],
          (t * cut) / 2,
          [
            `The missing-trades triangle uses the tax wedge and the reduction in Q: ½ × ${t} × ${cut}. Tax revenue, by contrast, is ${t} × ${q}.`,
            `Tam giác giao dịch mất có chiều cao là thuế và đáy là lượng giảm: ½ × ${t} × ${cut}. Thu ngân sách, ngược lại, là ${t} × ${q}.`,
          ],
        ),
      ],
    };
  },
);
export const elastic = model(
  "elasticity",
  ["Midpoint elasticity and revenue", "Co giãn trung điểm và doanh thu"],
  (n) => {
    const p0 = 5 + (n % 9),
      dp = 2 + (n % 4),
      p1 = p0 + dp,
      q0 = 42 + 3 * n,
      dq = 6 + (n % 13),
      q1 = q0 - dq;
    const e = -(dq / (q0 + q1)) / (dp / (p0 + p1));
    return {
      given: [
        `After only its own price changes, demand for a product moves from (P, Q) = (${p0}, ${q0}) to (${p1}, ${q1}). Use the midpoint method; keep the sign. Round noninteger answers to two decimals.`,
        `Khi chỉ giá của chính hàng hóa thay đổi, lượng cầu đi từ (P, Q) = (${p0}, ${q0}) đến (${p1}, ${q1}). Dùng phương pháp trung điểm và giữ dấu. Làm tròn kết quả không nguyên đến hai chữ số thập phân.`,
      ],
      steps: [
        s(
          ["What is initial total revenue?", "Doanh thu ban đầu là bao nhiêu?"],
          p0 * q0,
          [
            `Multiply initial price and quantity: ${p0} × ${q0}.`,
            `Nhân giá và lượng ban đầu: ${p0} × ${q0}.`,
          ],
        ),
        s(
          [
            "What is the change in total revenue, new minus old?",
            "Doanh thu thay đổi bao nhiêu, lấy mới trừ cũ?",
          ],
          p1 * q1 - p0 * q0,
          [
            `Compare ${p1} × ${q1} with ${p0} × ${q0}; compare products, not percentages of unlike units.`,
            `So ${p1} × ${q1} với ${p0} × ${q0}; so hai tích, không cộng phần trăm khác đơn vị.`,
          ],
        ),
        s(
          [
            "What is signed midpoint price elasticity of demand?",
            "Độ co giãn cầu theo giá trung điểm có dấu là bao nhiêu?",
          ],
          e,
          [
            `Divide −${dq} / ((${q0} + ${q1})/2) by ${dp} / ((${p0} + ${p1})/2); round only the final ratio.`,
            `Chia −${dq} / ((${q0} + ${q1})/2) cho ${dp} / ((${p0} + ${p1})/2); chỉ làm tròn tỷ số cuối.`,
          ],
        ),
      ],
    };
  },
);
export const controls = model(
  "price-controls",
  [
    "Shortages, surpluses, and traded quantities",
    "Thiếu hụt, dư thừa và lượng giao dịch",
  ],
  (n) => {
    const p = 11 + (n % 19),
      q = 50 + 2 * n,
      d = q + 2 * p,
      a = q - 3 * p,
      delta = 2 + (n % 8),
      ceiling = p - delta,
      floor = p + delta;
    return {
      given: [
        `Demand is Qd = ${d} − 2P and supply is Qs = (${a}) + 3P. Compare two separate policies: a ceiling of ${ceiling} and a floor of ${floor}. For the floor, the government does not purchase unsold units. Assume trade equals the smaller of supply and demand at a binding legal price.`,
        `Cầu là Qd = ${d} − 2P, cung là Qs = (${a}) + 3P. So sánh hai chính sách riêng: giá trần ${ceiling} và giá sàn ${floor}. Với giá sàn, nhà nước không mua phần không bán được. Giả định lượng giao dịch bằng lượng nhỏ hơn giữa cung và cầu tại giá ràng buộc.`,
      ],
      steps: [
        s(
          [
            "What is the market-clearing price before regulation?",
            "Giá cân bằng trước điều tiết là bao nhiêu?",
          ],
          p,
          [`Solve (${d} − ${a}) / (2 + 3).`, `Tính (${d} − ${a}) / (2 + 3).`],
        ),
        s(
          [
            "How many units can trade under the ceiling?",
            "Dưới giá trần giao dịch được bao nhiêu?",
          ],
          q - 3 * delta,
          [
            `The supply is smaller under the ceiling; substitute ${ceiling} into Qs.`,
            `Ở giá trần, cung nhỏ hơn; thay ${ceiling} vào Qs.`,
          ],
        ),
        s(
          [
            "Under the price floor, how many offered units remain unsold?",
            "Với giá sàn, bao nhiêu đơn vị chào bán không bán được?",
          ],
          5 * delta,
          [
            `Supply rises by 3 × ${delta}, while demand falls by 2 × ${delta}. Add the two gaps.`,
            `Cung tăng 3 × ${delta}, cầu giảm 2 × ${delta}. Cộng hai phần chênh.`,
          ],
        ),
      ],
    };
  },
);
export const choices = model(
  "budget-choice",
  [
    "Budget constraints and utility maximization",
    "Ngân sách và tối đa hóa thỏa dụng",
  ],
  (n) => {
    const py = 2 + (n % 5),
      px = 2 * py,
      x = 4 + n,
      m = 2 * px * x,
      y = x * 2;
    return {
      given: [
        `A student has budget M = ${m}. Good X costs ${px} and Y costs ${py}. Utility for divisible quantities is U = XY; more of either good is preferred. Later the price of X falls to ${py} while everything else is unchanged.`,
        `Sinh viên có ngân sách M = ${m}. Hàng X giá ${px}, Y giá ${py}. Thỏa dụng với lượng chia được là U = XY, nhiều hơn cả hai hàng đều được ưu tiên. Sau đó giá X giảm còn ${py}, các yếu tố khác không đổi.`,
      ],
      steps: [
        s(
          [
            "What is the original maximum affordable quantity of X if Y is zero?",
            "Ban đầu nếu Y bằng 0, mua tối đa bao nhiêu X?",
          ],
          2 * x,
          [
            `The x-intercept is M/Px = ${m}/${px}.`,
            `Giao điểm X là M/Px = ${m}/${px}.`,
          ],
        ),
        s(
          [
            "What is the original utility-maximizing quantity of Y?",
            "Lượng Y tối đa hóa thỏa dụng ban đầu là bao nhiêu?",
          ],
          y,
          [
            `U = XY gives equal spending on both goods. Spend ${m / 2} on Y at ${py} per unit.`,
            `U = XY cho mức chi bằng nhau cho hai hàng. Chi ${m / 2} cho Y với đơn giá ${py}.`,
          ],
        ),
        s(
          [
            "By how many utility units does maximum utility increase after X becomes cheaper?",
            "Thỏa dụng tối đa tăng bao nhiêu đơn vị sau khi X rẻ hơn?",
          ],
          x * y,
          [
            `Before: (${x}, ${y}), U = ${x * y}. After: (${y}, ${y}), U = ${y * y}. Compare the two levels for this stated utility function, not across people.`,
            `Trước: (${x}, ${y}), U = ${x * y}. Sau: (${y}, ${y}), U = ${y * y}. So hai mức trong cùng hàm đã cho, không so giữa hai người.`,
          ],
        ),
      ],
    };
  },
);
export const corners = model(
  "corner-choice",
  ["Corner choices and market demand", "Nghiệm góc và cầu thị trường"],
  (n) => {
    const a = 25 + 2 * n,
      b = 19 + n,
      p = 3 + (n % 6),
      p2 = p + 2 + (n % 11);
    const qa = (p: number) => Math.max(0, a - 2 * p),
      qb = (p: number) => Math.max(0, b - 3 * p);
    return {
      given: [
        `Two groups' demand schedules are QA = max(0, ${a} − 2P) and QB = max(0, ${b} − 3P). Both face the same price. Compare price ${p} with ${p2}. A consumer outside those groups has U = 3X + Y and faces the same price for X and Y; consider whether their solution is interior.`,
        `Biểu cầu hai nhóm là QA = max(0, ${a} − 2P) và QB = max(0, ${b} − 3P). Hai nhóm đối diện cùng giá. So giá ${p} với ${p2}. Một người ngoài hai nhóm có U = 3X + Y và giá X bằng giá Y; hãy xét nghiệm của họ có nội biên không.`,
      ],
      steps: [
        s(
          [
            `At P = ${p}, what quantity does group A buy?`,
            `Tại P = ${p}, nhóm A mua bao nhiêu?`,
          ],
          qa(p),
          [
            `Evaluate max(0, ${a} − 2 × ${p}).`,
            `Tính max(0, ${a} − 2 × ${p}).`,
          ],
        ),
        s(
          [
            `At P = ${p2}, what is market quantity for the two groups?`,
            `Tại P = ${p2}, lượng cầu thị trường của hai nhóm là bao nhiêu?`,
          ],
          qa(p2) + qb(p2),
          [
            `Add the nonnegative group quantities: ${qa(p2)} + ${qb(p2)}.`,
            `Cộng lượng không âm của hai nhóm: ${qa(p2)} + ${qb(p2)}.`,
          ],
        ),
        s(
          [
            "By how many units does market demand fall between the stated prices?",
            "Lượng cầu thị trường giảm bao nhiêu giữa hai mức giá?",
          ],
          qa(p) + qb(p) - qa(p2) - qb(p2),
          [
            `Subtract the new total from the old total after truncating individual quantities at zero. The separate consumer buys only X because it yields more utility per currency unit when prices are equal.`,
            `Lấy tổng cũ trừ tổng mới sau khi chặn lượng từng nhóm ở 0. Người tiêu dùng riêng chỉ mua X vì X cho nhiều thỏa dụng trên mỗi đồng hơn khi hai giá bằng nhau.`,
          ],
        ),
      ],
    };
  },
);

export const productivity = model(
  "productivity",
  [
    "Marginal product and efficient hiring",
    "Năng suất biên và thuê lao động hiệu quả",
  ],
  (n) => {
    const a = 16 + n,
      b = 9 + (n % 8),
      c = 4 + (n % 4),
      p = 3 + (n % 6),
      w = b * p - 1;
    return {
      given: [
        `With capital fixed, successive workers add ${a}, ${b}, and ${c} units of output. Output price is ${p}, wage per worker ${w}. Assume the firm takes both prices as given, starts with zero output, and faces no other variable costs.`,
        `Khi vốn cố định, ba lao động liên tiếp thêm ${a}, ${b} và ${c} đơn vị đầu ra. Giá đầu ra ${p}, lương mỗi người ${w}. Giả định hãng chấp nhận cả hai giá, bắt đầu với lượng 0 và không có chi phí biến đổi khác.`,
      ],
      steps: [
        s(
          [
            "What is total output with two workers?",
            "Hai lao động tạo tổng sản lượng bao nhiêu?",
          ],
          a + b,
          [
            `Add the first two increments: ${a} + ${b}.`,
            `Cộng hai phần tăng đầu: ${a} + ${b}.`,
          ],
        ),
        s(
          [
            "What is average product with all three workers?",
            "Năng suất bình quân khi dùng cả ba lao động bằng bao nhiêu?",
          ],
          (a + b + c) / 3,
          [
            `Divide total output ${a + b + c} by 3; this is not the third worker's marginal product.`,
            `Chia tổng ${a + b + c} cho 3; đây không phải năng suất biên của người thứ ba.`,
          ],
        ),
        s(
          [
            "If the firm maximizes profit, what is revenue minus labor cost?",
            "Nếu tối đa hóa lợi nhuận, doanh thu trừ tiền công bằng bao nhiêu?",
          ],
          (a + b) * p - 2 * w,
          [
            `The first two workers' marginal products times price exceed wage, while the third's is below it. With two workers use ${a + b} × ${p} − 2 × ${w}.`,
            `Giá trị sản phẩm biên của hai người đầu lớn hơn lương, của người thứ ba thấp hơn. Với hai người, tính ${a + b} × ${p} − 2 × ${w}.`,
          ],
        ),
      ],
    };
  },
);
export const inputMix = model(
  "input-mix",
  [
    "Isocost, isoquant, and least-cost inputs",
    "Đồng phí, đồng lượng và tối thiểu chi phí",
  ],
  (n) => {
    const q = 4 + n,
      w = 2 + (n % 5),
      r = 4 * w,
      spend = 4 * w * q;
    return {
      given: [
        `A firm needs Q = ${q} using technology Q = √(LK). The wage is ${w} and the rental rate of capital ${r}. Inputs are divisible and positive. Later wage and rental rate both double while technology becomes Q = 2√(LK).`,
        `Doanh nghiệp cần Q = ${q} với công nghệ Q = √(LK). Tiền công ${w}, giá thuê vốn ${r}. Hai đầu vào dương và chia được. Sau đó cả hai giá đầu vào gấp đôi, đồng thời công nghệ thành Q = 2√(LK).`,
      ],
      steps: [
        s(
          [
            "What product LK is initially needed?",
            "Ban đầu tích LK cần bằng bao nhiêu?",
          ],
          q * q,
          [
            `Square required output ${q}; this is the isoquant equation.`,
            `Bình phương mục tiêu ${q}; đó là phương trình đồng lượng.`,
          ],
        ),
        s(
          [
            "How much labor is used at the original minimum cost?",
            "Cần bao nhiêu lao động tại chi phí tối thiểu ban đầu?",
          ],
          2 * q,
          [
            `Use K/L = w/r = ¼. Therefore L²/4 = ${q * q} and positive L = ${2 * q}.`,
            `Dùng K/L = w/r = ¼. Suy ra L²/4 = ${q * q}, chọn nghiệm dương L = ${2 * q}.`,
          ],
          [
            `At the least-cost mix, the input ratio is K/L = w/r = ¼. Substitute K = L/4 into LK = ${q * q}, then take the positive root of L²/4 = ${q * q}.`,
            `Tại phối hợp đầu vào có chi phí thấp nhất, K/L = w/r = ¼. Thay K = L/4 vào LK = ${q * q}, rồi lấy nghiệm dương của L²/4 = ${q * q}.`,
          ],
        ),
        s(
          [
            "What is the cost-minimizing expenditure after both changes?",
            "Chi tiêu tối thiểu sau cả hai thay đổi là bao nhiêu?",
          ],
          spend,
          [
            `Old inputs were (${2 * q}, ${q / 2}). Improved productivity halves both at the same input-price ratio. Doubling the two prices exactly offsets halving the two inputs, so C remains ${spend}.`,
            `Đầu vào cũ là (${2 * q}; ${q / 2}). Công nghệ mới giảm một nửa cả hai với tỷ lệ giá đầu vào không đổi. Giá cả hai gấp đôi bù đúng lượng cả hai giảm một nửa, nên C vẫn ${spend}.`,
          ],
          [
            `At the same input-price ratio, the new technology halves both inputs. Each new price is twice its old value, so calculate total cost as (${2 * w} × ${q}) + (${2 * r} × ${q / 4}). This is unchanged from the original cost.`,
            `Với tỷ lệ giá đầu vào không đổi, công nghệ mới giảm một nửa lượng sử dụng của cả hai đầu vào. Mỗi mức giá lại tăng gấp đôi. Tính tổng chi phí bằng (${2 * w} × ${q}) + (${2 * r} × ${q / 4}). Tổng chi phí không đổi so với ban đầu.`,
          ],
        ),
      ],
    };
  },
);

export const cost = model(
  "cost-table",
  [
    "Classify costs and compare plants",
    "Phân loại chi phí và so sánh nhà xưởng",
  ],
  (n) => {
    const a = 15 + n,
      b = 6 + (n % 4),
      q = n + 4,
      c = a + 4 * q,
      linear = b - 4;
    return {
      given: [
        `Two plants can make the same output. Plant A has total cost ${a} + ${b}Q; plant B has total cost ${c} + ${linear}Q. Variable costs are proportional to output for each plant. A contract would require Q = ${q + 3}.`,
        `Hai xưởng làm cùng sản phẩm. Xưởng A có tổng chi phí ${a} + ${b}Q; xưởng B có ${c} + ${linear}Q. Chi phí biến đổi của từng xưởng tỷ lệ với lượng. Hợp đồng yêu cầu Q = ${q + 3}.`,
      ],
      steps: [
        s(
          [
            "What is plant A's fixed cost?",
            "Chi phí cố định của xưởng A bằng bao nhiêu?",
          ],
          a,
          [
            `Set Q = 0 in plant A's total cost.`,
            `Đặt Q = 0 trong tổng chi phí xưởng A.`,
          ],
        ),
        s(
          [
            "At what output do both plants have the same total cost?",
            "Hai xưởng có cùng tổng chi phí tại sản lượng nào?",
          ],
          q,
          [
            `The fixed-cost gap is ${4 * q}, and B saves 4 per unit. Divide ${4 * q} by 4.`,
            `Chênh lệch cố định là ${4 * q}, B tiết kiệm 4 mỗi đơn vị. Chia ${4 * q} cho 4.`,
          ],
        ),
        s(
          [
            "What is minimum total cost to satisfy the contract?",
            "Tổng chi phí tối thiểu để thực hiện hợp đồng bằng bao nhiêu?",
          ],
          c + linear * (q + 3),
          [
            `Contract quantity ${q + 3} is above the switch point ${q}. Use B: ${c} + ${linear} × ${q + 3}.`,
            `Lượng hợp đồng ${q + 3} cao hơn ngưỡng ${q}. Chọn B: ${c} + ${linear} × ${q + 3}.`,
          ],
        ),
      ],
    };
  },
);
export const firmChoice = model(
  "firm-choice",
  [
    "Price-taking output, shutdown, and profit",
    "Sản lượng chấp nhận giá, đóng cửa và lợi nhuận",
  ],
  (n) => {
    const q = 3 + n,
      v = 3 + (n % 8),
      f = (q + 1) ** 2,
      p = v + 2 * q,
      drop = n % 4 === 0 ? q + 1 : 2 + (n % 5),
      nextQ = Math.max(0, q - drop),
      p2 = p - 2 * drop;
    return {
      given: [
        `A competitive firm has TC = ${f} + ${v}Q + Q², an unavoidable fixed cost in the short run, and nonnegative output. Initial price is ${p}. Then price falls to ${p2}. There is no capacity cap.`,
        `Doanh nghiệp cạnh tranh có TC = ${f} + ${v}Q + Q², chi phí cố định không tránh được trong ngắn hạn và sản lượng không âm. Giá ban đầu là ${p}. Sau đó giá xuống ${p2}. Không có giới hạn công suất.`,
      ],
      steps: [
        s(
          [
            "What is marginal cost at Q = 1?",
            "Chi phí biên tại Q = 1 bằng bao nhiêu?",
          ],
          v + 2,
          [
            `MC = ${v} + 2Q. At one, add 2.`,
            `MC = ${v} + 2Q. Tại một, cộng 2.`,
          ],
        ),
        s(
          [
            "What output maximizes profit at the initial price?",
            "Sản lượng tối đa lợi nhuận ở giá ban đầu là bao nhiêu?",
          ],
          q,
          [
            `Equate rising MC and price: Q = (${p} − ${v})/2.`,
            `Cho MC tăng bằng giá: Q = (${p} − ${v})/2.`,
          ],
        ),
        s(
          [
            "At the new price, what is maximized economic profit? Enter a negative value for a loss.",
            "Ở giá mới, lợi nhuận kinh tế tối đa là bao nhiêu? Nhập số âm nếu lỗ.",
          ],
          nextQ ** 2 - f,
          [
            nextQ
              ? `Find Q = ${nextQ} using P = MC. The contribution above variable cost is Q² = ${nextQ ** 2}; subtract fixed cost ${f}.`
              : `Price does not exceed the marginal cost of starting production. Shut down and lose the unavoidable ${f}.`,
            nextQ
              ? `Tìm Q = ${nextQ} từ P = MC. Phần bù chi phí cố định là Q² = ${nextQ ** 2}; trừ chi phí cố định ${f}.`
              : `Giá không cao hơn chi phí biên bắt đầu sản xuất. Đóng cửa và chịu chi phí không tránh được ${f}.`,
          ],
        ),
      ],
    };
  },
);

export const objectives = model(
  "business-objectives",
  [
    "Distinguish maximum revenue from maximum profit",
    "Phân biệt doanh thu tối đa và lợi nhuận tối đa",
  ],
  (n) => {
    const t = 12 + n,
      mc = 4 + (n % 7),
      a = 2 * t,
      fixed = 8 + (n % 13),
      cap = 3 + n;
    return {
      given: [
        `A seller faces P = ${a} − Q and TC = ${fixed} + ${mc}Q. Compare unconstrained revenue and profit maximization, then impose a maximum production capacity of ${cap}. Quantities may be fractional; the firm operates at the given horizon.`,
        `Người bán có P = ${a} − Q và TC = ${fixed} + ${mc}Q. So sánh tối đa hóa doanh thu và lợi nhuận không ràng buộc, rồi đặt công suất tối đa ${cap}. Lượng có thể lẻ; doanh nghiệp tiếp tục hoạt động trong thời hạn xét.`,
      ],
      steps: [
        s(
          [
            "What output maximizes revenue without any capacity limit?",
            "Sản lượng nào tối đa hóa doanh thu khi không giới hạn công suất?",
          ],
          t,
          [`Set MR = ${a} − 2Q to zero.`, `Đặt MR = ${a} − 2Q bằng 0.`],
        ),
        s(
          [
            "What output maximizes profit without the capacity limit?",
            "Sản lượng nào tối đa hóa lợi nhuận khi không giới hạn công suất?",
          ],
          (a - mc) / 2,
          [
            `Set MR equal to MC: (${a} − ${mc})/2.`,
            `Đặt MR bằng MC: (${a} − ${mc})/2.`,
          ],
        ),
        s(
          [
            "What is maximum profit subject to capacity?",
            "Lợi nhuận tối đa với giới hạn công suất bằng bao nhiêu?",
          ],
          (a - cap - mc) * cap - fixed,
          [
            `At the cap, MR = ${a - 2 * cap} > MC = ${mc}, so profit is still increasing. Choose Q = ${cap}, then compute P × Q − TC.`,
            `Tại giới hạn, MR = ${a - 2 * cap} > MC = ${mc}, lợi nhuận còn tăng. Chọn Q = ${cap}, rồi tính P × Q − TC.`,
          ],
        ),
      ],
    };
  },
);

export const monopoly = model(
  "monopoly-policy",
  [
    "Monopoly output, taxation, and welfare",
    "Sản lượng độc quyền, thuế và phúc lợi",
  ],
  (n) => {
    const q = 9 + n,
      mc = 5 + (n % 9),
      a = mc + 2 * q,
      t = 2 * ((n % 5) + 2),
      after = q - t / 2;
    return {
      given: [
        `A uniform-price monopolist faces P = ${a} − Q and constant MC = ${mc}. Ignore fixed costs. Compare its unregulated optimum and a per-unit tax of ${t}. For the last question, calculate welfare loss at the unregulated monopoly output relative to efficient output.`,
        `Nhà độc quyền một giá đối diện P = ${a} − Q, MC không đổi = ${mc}. Bỏ qua chi phí cố định. So sánh tối ưu không điều tiết với thuế ${t} mỗi đơn vị. Ở câu cuối, tính tổn thất phúc lợi tại lượng độc quyền không điều tiết so với lượng hiệu quả.`,
      ],
      steps: [
        s(
          [
            "What is the monopoly quantity before tax?",
            "Lượng độc quyền trước thuế là bao nhiêu?",
          ],
          q,
          [
            `Set MR = ${a} − 2Q equal to ${mc}.`,
            `Đặt MR = ${a} − 2Q bằng ${mc}.`,
          ],
        ),
        s(
          [
            "What tax revenue does the government receive?",
            "Nhà nước thu thuế bao nhiêu?",
          ],
          t * after,
          [
            `MC with tax is ${mc + t}; MR equals it at Q = ${after}. Revenue is ${t} × ${after}.`,
            `MC sau thuế là ${mc + t}; MR bằng nó tại Q = ${after}. Thu thuế = ${t} × ${after}.`,
          ],
        ),
        s(
          [
            "What is deadweight loss before the tax?",
            "Tổn thất vô ích trước thuế là bao nhiêu?",
          ],
          (q * q) / 2,
          [
            `Efficient Q = ${2 * q}. At Qm the gap P − MC is ${q}. Use ½ × (${2 * q} − ${q}) × ${q}.`,
            `Lượng hiệu quả Q = ${2 * q}. Tại Qm, P − MC = ${q}. Tính ½ × (${2 * q} − ${q}) × ${q}.`,
          ],
        ),
      ],
    };
  },
);
export const pricing = model(
  "segment-pricing",
  [
    "Set prices for two groups and compare outcomes",
    "Định giá hai nhóm và so sánh kết quả",
  ],
  (n) => {
    const mc = 5 + (n % 9),
      a = 12 + 2 * n,
      b = 5 + n,
      pa = mc + 2 * a,
      pb = mc + 2 * b;
    return {
      given: [
        `A seller can prevent resale. Group A has inverse demand P = ${pa} − QA; group B has P = ${pb} − QB. Marginal cost for both groups is ${mc}. Ignore fixed cost; optimize group prices separately.`,
        `Người bán ngăn được bán lại. Nhóm A có cầu ngược P = ${pa} − QA; nhóm B có P = ${pb} − QB. Chi phí biên chung là ${mc}. Bỏ qua chi phí cố định và tối ưu riêng từng nhóm.`,
      ],
      steps: [
        s(["What quantity is sold to A?", "Bán cho nhóm A bao nhiêu?"], a, [
          `Set A's MR = ${pa} − 2QA to ${mc}.`,
          `Đặt MR nhóm A = ${pa} − 2QA bằng ${mc}.`,
        ]),
        s(
          [
            "What price is charged to group B?",
            "Giá bán cho nhóm B là bao nhiêu?",
          ],
          mc + b,
          [
            `Set B's MR to ${mc} to get QB = ${b}; then PB = ${pb} − ${b}.`,
            `Đặt MR của B bằng ${mc} được QB = ${b}; rồi PB = ${pb} − ${b}.`,
          ],
        ),
        s(
          [
            "What is total profit across both groups?",
            "Tổng lợi nhuận hai nhóm là bao nhiêu?",
          ],
          a * a + b * b,
          [
            `Each group's markup equals its own quantity in this linear example. Add ${a}² + ${b}² rather than using an unweighted average price.`,
            `Chênh giá so với MC của mỗi nhóm bằng lượng nhóm đó trong ví dụ tuyến tính. Cộng ${a}² + ${b}², không dùng giá bình quân không trọng số.`,
          ],
        ),
      ],
    };
  },
);
export const duopoly = model(
  "duopoly",
  [
    "Collusion, Cournot, and deviation incentives",
    "Hợp tác, Cournot và động cơ đi chệch",
  ],
  (n) => {
    const z = 4 + n,
      c = 7 + (n % 8),
      a = c + 12 * z,
      cartel = 6 * z,
      q = 4 * z;
    return {
      given: [
        `Two identical firms face market inverse demand P = ${a} − q₁ − q₂. Each has constant MC = ${c}. Ignore fixed costs. Compare equal cartel shares, a symmetric Cournot equilibrium, and a one-firm best response to the other firm keeping its cartel share.`,
        `Hai hãng giống nhau có cầu ngược P = ${a} − q₁ − q₂ và mỗi hãng có MC = ${c}. Bỏ qua chi phí cố định. So sánh cartel chia đều, Cournot đối xứng và phản ứng tốt nhất của một hãng khi hãng kia giữ lượng cartel.`,
      ],
      steps: [
        s(
          [
            "What is total cartel quantity?",
            "Tổng sản lượng cartel là bao nhiêu?",
          ],
          cartel,
          [
            `The cartel sets market MR equal to MC: Q = (${a} − ${c})/2.`,
            `Cartel đặt MR thị trường bằng MC: Q = (${a} − ${c})/2.`,
          ],
        ),
        s(
          [
            "What price clears the symmetric Cournot market?",
            "Giá cân bằng Cournot đối xứng là bao nhiêu?",
          ],
          a - 2 * q,
          [
            `Each firm's reaction yields q = (${a} − ${c})/3 = ${q}. Read price from demand at 2q.`,
            `Phản ứng đối xứng cho q = (${a} − ${c})/3 = ${q}. Đọc giá từ cầu tại 2q.`,
          ],
        ),
        s(
          [
            "If firm 2 keeps its cartel share, by how much can firm 1 increase its profit by best-responding instead of keeping its own cartel share?",
            "Nếu hãng 2 giữ lượng cartel, lợi nhuận hãng 1 tăng bao nhiêu khi chọn phản ứng tốt nhất thay vì giữ lượng cartel của mình?",
          ],
          (4.5 * z) ** 2 - 6 * z * (3 * z),
          [
            `Rival output is ${3 * z}. Best response is (${a} − ${c} − ${3 * z})/2 = ${4.5 * z}. At this response the markup equals that quantity; subtract the collusive profit (${6 * z}) × (${3 * z}).`,
            `Lượng đối thủ ${3 * z}. Phản ứng tốt nhất = (${a} − ${c} − ${3 * z})/2 = ${4.5 * z}. Khi đó chênh giá bằng lượng này; trừ lợi nhuận cartel (${6 * z}) × (${3 * z}).`,
          ],
        ),
      ],
    };
  },
);

export const labor = model(
  "labor-adjustment",
  [
    "Labor market shocks and binding wage floors",
    "Cú sốc lao động và sàn lương ràng buộc",
  ],
  (n) => {
    const l = 7 + 2 * n,
      w0 = 5 + (n % 9),
      d = w0 + 3 * l,
      w = w0 + l,
      delta = 2 + (n % 6),
      floor = w + 2 * delta;
    return {
      given: [
        `Competitive labor demand is W = ${d} − 2L, and supply W = ${w0} + L. All quantities are hours. Examine a wage floor of ${floor} at the original curves. Separately remove the floor and raise the demand intercept by ${3 * delta}.`,
        `Cầu lao động cạnh tranh W = ${d} − 2L, cung W = ${w0} + L. Lượng tính theo giờ. Xét sàn lương ${floor} với hai đường gốc. Trong tình huống khác, bỏ sàn và tăng tung độ gốc của cầu thêm ${3 * delta}.`,
      ],
      steps: [
        s(
          [
            "What is initial equilibrium employment?",
            "Việc làm cân bằng ban đầu là bao nhiêu?",
          ],
          l,
          [`Solve ${d} − 2L = ${w0} + L.`, `Giải ${d} − 2L = ${w0} + L.`],
        ),
        s(
          [
            "How many hours demanded are lost because of the wage floor?",
            "Sàn lương làm giảm cầu bao nhiêu giờ?",
          ],
          delta,
          [
            `A ${2 * delta} wage increase cuts quantity demanded by ${2 * delta}/2.`,
            `Lương tăng ${2 * delta} làm lượng cầu giảm ${2 * delta}/2.`,
          ],
        ),
        s(
          [
            "What is equilibrium wage after the demand shock without the floor?",
            "Lương cân bằng sau cú sốc cầu khi không có sàn là bao nhiêu?",
          ],
          w + delta,
          [
            `The intercept rises by ${3 * delta}; dividing by 3 gives ${delta} additional hours. Substitute the new employment into W = ${w0} + L.`,
            `Tung độ gốc tăng ${3 * delta}; chia 3 cho lượng tăng ${delta} giờ. Thay việc làm mới vào W = ${w0} + L.`,
          ],
        ),
      ],
    };
  },
);
export const rent = model(
  "capital-land",
  [
    "Rental income, land rent, and present value",
    "Thu nhập thuê, địa tô và giá trị hiện tại",
  ],
  (n) => {
    const q = 10 + (n % 14),
      h = q + 12 + n,
      r = h - q,
      raise = 4 + (n % 9),
      alt = r - 3,
      asset = (r + raise) * 10;
    return {
      given: [
        `Total land is fixed at L = ${q}. Inverse demand for rental space is R = ${h} − L and later increases to R = ${h + raise} − L. The next best use would pay a constant ${alt} per unit per year. Separately, a machine costs ${asset - 15} now and pays exactly ${asset + asset / 10} in one year, with no other receipts; discount at 10%.`,
        `Tổng đất cố định L = ${q}. Cầu thuê đất ngược là R = ${h} − L, sau tăng lên R = ${h + raise} − L. Mục đích tốt nhất thay thế trả cố định ${alt} mỗi đơn vị mỗi năm. Riêng một máy giá ${asset - 15} hôm nay, chỉ thu ${asset + asset / 10} sau một năm, không khoản khác; chiết khấu 10%.`,
      ],
      steps: [
        s(
          [
            "What is initial rent per unit of land?",
            "Giá thuê ban đầu mỗi đơn vị đất là bao nhiêu?",
          ],
          r,
          [
            `Read demand at fixed supply: ${h} − ${q}.`,
            `Đọc cầu tại cung cố định: ${h} − ${q}.`,
          ],
        ),
        s(
          [
            "What is the new annual economic rent per unit above the alternative use?",
            "Tô kinh tế mới mỗi đơn vị mỗi năm vượt phương án thay thế bao nhiêu?",
          ],
          r + raise - alt,
          [
            `New rent is ${r + raise}. Subtract the transfer payment ${alt}.`,
            `Giá thuê mới là ${r + raise}. Trừ khoản chuyển dụng ${alt}.`,
          ],
        ),
        s(
          [
            "What is the present value of the machine's future receipt, before deducting its purchase price?",
            "Giá trị hiện tại của khoản thu tương lai của máy, chưa trừ giá mua, bằng bao nhiêu?",
          ],
          asset,
          [
            `Discount one year: divide the receipt by 1.10. Only for NPV would you next subtract the purchase price.`,
            `Chiết khấu một năm: chia khoản thu cho 1,10. Chỉ khi tính NPV mới trừ giá mua ở bước sau.`,
          ],
        ),
      ],
    };
  },
);
