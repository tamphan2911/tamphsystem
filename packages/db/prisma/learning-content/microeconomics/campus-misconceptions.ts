import type {
  BankQuestion,
  Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { campusQuestions } from "./campus-bank";
import type { CampusSection } from "./campus-cases";
import { campusModels } from "./campus-assessment-cases";
import type { LocalText } from "./types";

const generic = [
  "The result cannot be compared because the amounts all use the same units.",
  "Không thể so kết quả vì mọi số liệu đều dùng cùng một đơn vị.",
] as const;

const misconceptions: readonly (readonly [
  originalCorrect: string,
  replacement: LocalText,
])[] = [
  [
    "Use the highest net earnings from one feasible alternative.",
    [
      "Use the largest gross payment without subtracting the costs of earning it.",
      "Lấy khoản tiền công cao nhất trước khi trừ chi phí để nhận được khoản đó.",
    ],
  ],
  [
    "It compares two feasible frontier points; it does not establish the cost of every further box.",
    [
      "Use the total bowls surrendered as the cost per box, without dividing by the extra boxes.",
      "Lấy tổng số tô canh phải bớt làm chi phí cho mỗi hộp, không chia cho số hộp tăng thêm.",
    ],
  ],
  [
    "The seller's quantity at the cap is an upper bound on trades; the buyer's quantity is not sales.",
    [
      "Use the pre-cap equilibrium quantity as sales at the cap because neither curve shifted.",
      "Dùng lượng cân bằng trước khi áp trần làm lượng bán sau khi áp trần vì hai đường không dịch chuyển.",
    ],
  ],
  [
    "It rose: price doubled, while quantity remained above half of its initial level.",
    [
      "Revenue stayed unchanged because price doubled and quantity must therefore have halved.",
      "Doanh thu không đổi vì giá tăng gấp đôi nên lượng bán phải giảm đúng một nửa.",
    ],
  ],
  [
    "Subtract the cost of the drinks first, then divide by the box price and round down.",
    [
      "Divide the original budget by the box price and round down, ignoring the drinks already bought.",
      "Chia ngân sách ban đầu cho giá hộp cơm rồi làm tròn xuống, không trừ tiền nước đã mua.",
    ],
  ],
  [
    "Compare the extra utility for each thousand VND spent on the two goods.",
    [
      "Spend half the budget on each good because the utility function has two terms.",
      "Chia đôi ngân sách cho hai món vì hàm thỏa dụng có hai số hạng.",
    ],
  ],
  [
    "Hold other inputs fixed and subtract output with two workers from output with three.",
    [
      "Use the full three-worker output because the oven and recipe did not change.",
      "Dùng toàn bộ sản lượng của ba người vì lò và công thức không đổi.",
    ],
  ],
  [
    "Compare cost at a fixed output and quality; this is not a test of returns to scale.",
    [
      "Compare the oven rentals alone: at the same output, differences in worker costs can be ignored.",
      "Chỉ so tiền thuê lò: khi sản lượng như nhau, có thể bỏ qua chênh lệch chi phí lao động.",
    ],
  ],
  [
    "It is paid in both cases; only costs and revenue that change affect the comparison.",
    [
      "Allocate part of the old fee to the extra meals and count it as a new cash cost of accepting the order.",
      "Phân bổ một phần tiền thuê cũ cho các suất làm thêm rồi xem đó là khoản tiền mặt mới phải chi nếu nhận đơn.",
    ],
  ],
  [
    "Open if sales cover the avoidable costs of this batch, even if total profit remains negative.",
    [
      "Open whenever the batch earns positive revenue, without checking how much it costs to produce.",
      "Cứ mở bán nếu mẻ hàng có doanh thu dương, không cần so với chi phí làm mẻ đó.",
    ],
  ],
  [
    "Use demand at the quantity where marginal revenue equals marginal cost.",
    [
      "Choose quantity where demand price equals marginal cost, then use that price as the monopoly price.",
      "Chọn sản lượng tại điểm giá trên đường cầu bằng chi phí cận biên rồi dùng mức giá đó làm giá độc quyền.",
    ],
  ],
  [
    "Each chooses Discount whether or not the rival discounts; the equilibrium is mutual discounting.",
    [
      "Each discounts only if the rival keeps its price; if the rival discounts, keeping is better.",
      "Mỗi quầy chỉ giảm giá khi bên kia giữ giá; nếu bên kia giảm thì giữ giá có lợi hơn.",
    ],
  ],
  [
    "Multiply extra meals by marginal revenue; compare with the wage for this hour.",
    [
      "Use the increase in revenue as the entire increase in profit; the hourly wage does not enter.",
      "Xem doanh thu tăng thêm là toàn bộ lợi nhuận tăng thêm, không trừ tiền công của giờ đó.",
    ],
  ],
  [
    "At the target buyer price, find buyer demand and solve for the seller price that supplies that amount.",
    [
      "Use the difference between the old equilibrium price and the target buyer price; keep the seller price at its old level.",
      "Lấy giá cân bằng cũ trừ giá mục tiêu của người mua và giữ nguyên mức giá người bán nhận trước đó.",
    ],
  ],
];

export function campusMisconceptionRevisions(
  sessionId: string,
  rules: Rule[],
  section: CampusSection,
) {
  const hard = rules.filter(
    (rule) => rule.kind === "SINGLE_CHOICE" && rule.difficulty === "HARD",
  );
  if (!hard.length) return [];
  // Reproduce just the affected slots; matching pools can depend on retained legacy questions.
  return campusQuestions(sessionId, hard, section, []).questions.flatMap(
    (stock) => {
      const options = stock.definition.options;
      const vi = stock.definitionVi?.options;
      const correct = stock.definition.correct?.[0];
      if (!options || !vi || correct === undefined) return [];
      const index = options.indexOf(generic[0]);
      if (index < 0 || vi[index] !== generic[1] || correct === index) return [];
      const replacement = misconceptions.find(
        ([en]) => en === options[correct],
      )?.[1];
      if (!replacement)
        throw new Error(`Missing misconception for ${stock.id}`);
      const updated: BankQuestion = {
        ...stock,
        definition: {
          ...stock.definition,
          options: options.map((value, i) =>
            i === index ? replacement[0] : value,
          ),
        },
        definitionVi: {
          ...stock.definitionVi,
          options: vi.map((value, i) => (i === index ? replacement[1] : value)),
        },
      };
      return [{ stock, updated }];
    },
  );
}

export function isCampusSection(key: string): key is CampusSection {
  return Object.hasOwn(campusModels, key);
}
