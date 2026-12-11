import { createHash } from "node:crypto";
import type {
  BankQuestion,
  Rule,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  hasRotationCapacity,
  isProgressive,
  slotKey,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";
import { chapters } from "./python-finance";
import financeVi from "./python-finance.vi.json";
import { practiceBank } from "./applied-practice";
import { financePractice } from "./finance-practice-units";
import { dataSciencePractice } from "./data-science-practice-units";
import { microAssessmentVariants } from "./microeconomics";
import { households } from "./microeconomics/households";
import { firms } from "./microeconomics/firms";
import { structures } from "./microeconomics/structures";

type Bilingual = readonly [string, string];
type Card = { term: Bilingual; meaning: Bilingual };
type ModuleBank = {
  id: string;
  questions: BankQuestion[];
  hardKind?: "SHORT_ANSWER" | "SINGLE_CHOICE" | "MULTIPLE_CHOICE";
};
const card = (
  en: string,
  vi: string,
  meaning: string,
  meaningVi: string,
): Card => ({ term: [en, vi], meaning: [meaning, meaningVi] });

const pythonExtras: readonly (readonly Card[])[] = [
  [
    card(
      "Assignment",
      "Phép gán",
      "Stores a value under a name rather than testing equality.",
      "Lưu một giá trị theo tên, không kiểm tra bằng nhau.",
    ),
    card(
      "Console output",
      "Kết quả bảng điều khiển",
      "Displays a result with print so it can be compared with a hand calculation.",
      "Hiển thị kết quả bằng print để đối chiếu với phép tính tay.",
    ),
    card(
      "Interpreter configuration",
      "Cấu hình trình thông dịch",
      "Determines which Python installation and environment run the selected file.",
      "Xác định bản Python và môi trường chạy tệp được chọn.",
    ),
  ],
  [
    card(
      "int",
      "int",
      "Represents a whole number, such as a share count or an amount in cents.",
      "Biểu diễn số nguyên như lượng cổ phiếu hoặc tiền tính bằng xu.",
    ),
    card(
      "Floor division",
      "Chia lấy phần nguyên",
      "Rounds a division result down; multiplying first can avoid truncating a small rate too early.",
      "Làm tròn kết quả chia xuống; nhân trước tránh cắt tỷ lệ nhỏ quá sớm.",
    ),
    card(
      "bool",
      "bool",
      "Represents the truth value of a test.",
      "Biểu diễn giá trị đúng hoặc sai của một phép kiểm tra.",
    ),
  ],
  [
    card(
      "Inclusive guard",
      "Điều kiện bao gồm điểm biên",
      "Allows withdrawal equal to available balance if the amount is positive.",
      "Cho phép rút đúng số dư khả dụng nếu số rút dương.",
    ),
    card(
      "while",
      "while",
      "Repeats while a condition holds; changing the controlling value can let it terminate.",
      "Lặp khi điều kiện đúng; cập nhật biến điều khiển có thể giúp kết thúc.",
    ),
    card(
      "Loop accumulator",
      "Biến tích lũy",
      "Updates state through iterations instead of resetting it for each row.",
      "Cập nhật trạng thái qua nhiều vòng thay vì đặt lại ở mỗi hàng.",
    ),
  ],
  [
    card(
      "Returned value",
      "Giá trị trả về",
      "Can be used in another calculation without printing inside the function.",
      "Dùng được trong phép tính khác mà không phải in bên trong hàm.",
    ),
    card(
      "Local scope",
      "Phạm vi cục bộ",
      "Names assigned inside a function normally belong to that call.",
      "Tên được gán trong hàm thường thuộc phạm vi của lời gọi đó.",
    ),
    card(
      "Boundary test",
      "Kiểm thử trường hợp biên",
      "Checks where a fee cap, minimum, or validation rule first changes the result.",
      "Kiểm tra nơi mức trần phí, ngưỡng hoặc kiểm tra dữ liệu bắt đầu đổi kết quả.",
    ),
  ],
  [
    card(
      "Leading zeros",
      "Số 0 ở đầu",
      "Part of a fixed-width identifier that can disappear if converted to an integer.",
      "Là phần của mã có độ dài cố định, có thể mất khi đổi thành số nguyên.",
    ),
    card(
      "Slicing",
      "Cắt chuỗi",
      "Takes a substring up to but not including the stop position.",
      "Lấy đoạn chuỗi đến trước chỉ số dừng.",
    ),
    card(
      "Parsing",
      "Tách và đọc trường",
      "Separates a structured string into fields before converting their types.",
      "Tách chuỗi có cấu trúc thành trường trước khi đổi kiểu.",
    ),
  ],
  [
    card(
      "Running balance",
      "Số dư lũy kế",
      "Includes all changes up to a given point and can dip below the closing balance.",
      "Gồm mọi thay đổi đến một thời điểm và có thể thấp hơn số dư cuối.",
    ),
    card(
      "sorted()",
      "sorted()",
      "Returns a sorted list without reordering the original list.",
      "Trả về danh sách đã sắp xếp mà không đổi thứ tự danh sách gốc.",
    ),
    card(
      "Nested list",
      "Danh sách nested",
      "Stores separate groups of values as inner lists.",
      "Lưu các nhóm giá trị riêng dưới dạng danh sách con.",
    ),
  ],
  [
    card(
      "CSV parser",
      "Bộ đọc CSV",
      "Preserves delimiters inside quoted fields rather than splitting them into extra columns.",
      "Giữ dấu phân cách trong trường có ngoặc kép thay vì tách thêm cột.",
    ),
    card(
      "Schema validation",
      "Kiểm tra lược đồ",
      "Checks required columns before treating a bad value as a row-level error.",
      "Kiểm tra cột bắt buộc trước khi coi giá trị sai là lỗi cấp hàng.",
    ),
    card(
      "Deduplication",
      "Loại bản ghi trùng",
      "Uses a record identifier and a stated rule for which occurrence to keep.",
      "Dùng mã bản ghi và quy tắc nêu rõ sẽ giữ lần xuất hiện nào.",
    ),
  ],
  [
    card(
      "Callback",
      "Hàm xử lý sự kiện",
      "Runs when a widget event occurs rather than when the handler is assigned.",
      "Chạy khi có sự kiện của thành phần giao diện, không phải lúc gán hàm.",
    ),
    card(
      "Input validation",
      "Kiểm tra dữ liệu nhập",
      "Handles missing or malformed entries before passing numeric arguments to a calculation.",
      "Xử lý ô trống hoặc sai định dạng trước khi truyền số vào hàm tính.",
    ),
    card(
      "Separation of concerns",
      "Tách trách nhiệm",
      "Keeps reusable calculations independent of a window or display widget.",
      "Giữ hàm tính tái sử dụng độc lập với cửa sổ hay ô hiển thị.",
    ),
  ],
];

const dataCards: readonly (readonly Card[])[] = [
  [
    card(
      "Observation",
      "Quan sát",
      "One recorded value in an ordered input list.",
      "Một giá trị ghi nhận trong danh sách đầu vào có thứ tự.",
    ),
    card(
      "Missing marker",
      "Giá trị đánh dấu thiếu",
      "A sentinel excluded before computing statistics; it is not a measured zero.",
      "Dấu hiệu cần bỏ trước khi tính thống kê; không phải số 0 đo được.",
    ),
    card(
      "Valid count",
      "Số quan sát hợp lệ",
      "Counts retained readings after applying the missing-value rule.",
      "Đếm các phép đo được giữ sau khi áp dụng quy tắc dữ liệu thiếu.",
    ),
    card(
      "Spread",
      "Khoảng biến thiên",
      "Subtracts the smallest retained value from the largest.",
      "Lấy giá trị giữ lại lớn nhất trừ nhỏ nhất.",
    ),
    card(
      "List order",
      "Thứ tự danh sách",
      "Index zero selects the first recorded value, not the smallest one.",
      "Chỉ số 0 chọn giá trị ghi đầu tiên, không phải nhỏ nhất.",
    ),
    card(
      "Empty case",
      "Trường hợp rỗng",
      "Requires an explicit rule rather than trying to take a maximum of no values.",
      "Cần quy tắc riêng thay vì lấy cực đại khi không có giá trị.",
    ),
  ],
  [
    card(
      "Array index",
      "Chỉ số mảng",
      "Identifies a position; the first position is zero.",
      "Chỉ vị trí; vị trí đầu tiên là 0.",
    ),
    card(
      "Boolean mask",
      "Mặt nạ Boolean",
      "Stores one keep-or-drop decision per observation.",
      "Lưu một quyết định giữ hay bỏ cho mỗi quan sát.",
    ),
    card(
      "Elementwise intersection",
      "Giao theo phần tử",
      "Combines two masks so rows satisfy both conditions.",
      "Kết hợp hai mặt nạ để hàng thỏa cả hai điều kiện.",
    ),
    card(
      "Inclusive range",
      "Khoảng gồm hai cận",
      "Accepts observations exactly equal to either boundary.",
      "Giữ cả quan sát đúng bằng một trong hai cận.",
    ),
    card(
      "Count versus total",
      "Đếm so với tổng",
      "Distinguishes how many observations pass from the sum of their values.",
      "Phân biệt số quan sát đạt với tổng giá trị của chúng.",
    ),
    card(
      "Aligned data",
      "Dữ liệu thẳng hàng",
      "Keeps each decision paired with the observation at the same position.",
      "Ghép mỗi quyết định với quan sát ở đúng vị trí tương ứng.",
    ),
  ],
  [
    card(
      "Group key",
      "Khóa nhóm",
      "Identifies the subset a row belongs to.",
      "Xác định nhóm mà hàng thuộc về.",
    ),
    card(
      "Grouped sum",
      "Tổng theo nhóm",
      "Aggregates a selected numeric column separately for each key.",
      "Tính tổng riêng một cột số cho từng khóa.",
    ),
    card(
      "Group count",
      "Số lượng theo nhóm",
      "Tracks the number of contributing rows instead of their total value.",
      "Theo dõi số hàng đóng góp thay vì tổng giá trị.",
    ),
    card(
      "Validation before aggregation",
      "Kiểm tra trước tổng hợp",
      "Drops invalid observations before group results are calculated.",
      "Loại quan sát sai trước khi tính kết quả theo nhóm.",
    ),
    card(
      "Dictionary accumulator",
      "Biến tích lũy dạng từ điển",
      "Adds repeated group values to the stored total rather than replacing it.",
      "Cộng giá trị của nhóm lặp vào tổng đã lưu thay vì ghi đè.",
    ),
    card(
      "Absent group",
      "Nhóm vắng",
      "Needs a documented fallback if it is referenced in a comparison.",
      "Cần giá trị thay thế được nêu rõ khi đem so sánh.",
    ),
  ],
  [
    card(
      "Mean numerator",
      "Tử số trung bình",
      "Sums only the observations intentionally retained.",
      "Chỉ cộng các quan sát chủ định giữ lại.",
    ),
    card(
      "Mean denominator",
      "Mẫu số trung bình",
      "Counts the same retained observations used for the sum.",
      "Đếm đúng tập quan sát đã dùng trong tổng.",
    ),
    card(
      "Disclosure cutoff",
      "Ngưỡng công bố",
      "Suppresses a result when too few valid observations contribute.",
      "Không công bố kết quả khi quá ít quan sát hợp lệ.",
    ),
    card(
      "Rounding rule",
      "Quy tắc làm tròn",
      "Defines the final reported precision without changing which rows count.",
      "Xác định độ chính xác cuối mà không đổi tập hàng được đếm.",
    ),
    card(
      "Valid zero",
      "Số 0 hợp lệ",
      "Contributes to the denominator even though it adds nothing to the sum.",
      "Được tính vào mẫu số dù không làm tăng tổng.",
    ),
    card(
      "Audit check",
      "Đối chiếu số liệu",
      "Reports the retained count with the result to distinguish missing data from genuine values.",
      "Báo số quan sát giữ lại kèm kết quả để phân biệt dữ liệu thiếu và giá trị thật.",
    ),
  ],
];

const microExtras: Record<string, readonly Card[]> = {
  foundations: [
    card(
      "Sunk cost",
      "Chi phí chìm",
      "A paid, unrecoverable amount that does not change a new decision's marginal cost.",
      "Khoản đã trả không thu hồi được, không làm đổi chi phí biên của quyết định mới.",
    ),
    card(
      "Productive efficiency",
      "Hiệu quả sản xuất",
      "A point where changing the mix to make more of one product means sacrificing the other.",
      "Điểm mà muốn sản xuất thêm một mặt hàng phải hy sinh mặt hàng kia.",
    ),
  ],
  markets: [
    card(
      "Tax incidence",
      "Gánh nặng thuế",
      "Compares buyer and seller price changes, not only which party remits the tax.",
      "So thay đổi giá của người mua và người bán, không chỉ xem bên nộp thuế.",
    ),
  ],
  consumer: [
    card(
      "Corner solution",
      "Nghiệm góc",
      "Concentrates all spending on the more useful substitute per unit of money in a linear utility model.",
      "Dồn chi tiêu vào hàng thay thế có thỏa dụng trên mỗi đồng cao hơn trong mô hình tuyến tính.",
    ),
    card(
      "Substitution effect",
      "Hiệu ứng thay thế",
      "The response toward a relatively cheaper good while holding the preference rank constant.",
      "Phản ứng về phía hàng tương đối rẻ hơn khi giữ thứ hạng thỏa dụng không đổi.",
    ),
  ],
  production: [
    card(
      "Marginal product",
      "Năng suất biên",
      "Measures extra physical output from one more unit of an input while other inputs stay fixed.",
      "Đo lượng sản phẩm tăng từ thêm một đơn vị đầu vào khi giữ đầu vào khác cố định.",
    ),
  ],
  costs: [
    card(
      "Average variable cost",
      "Chi phí biến đổi bình quân",
      "Divides variable cost by output and excludes fixed cost.",
      "Lấy chi phí biến đổi chia sản lượng, không gồm chi phí cố định.",
    ),
    card(
      "Marginal revenue",
      "Doanh thu biên",
      "Is zero at the interior maximum of a concave total revenue curve.",
      "Bằng 0 tại cực đại nội biên của đường tổng doanh thu lõm.",
    ),
  ],
  competition: [
    card(
      "Break-even price",
      "Giá hòa vốn",
      "Covers total average cost at the firm's profit-maximizing quantity.",
      "Bù chi phí bình quân toàn bộ tại sản lượng tối đa hóa lợi nhuận.",
    ),
    card(
      "Shutdown price",
      "Giá đóng cửa",
      "Marks the cutoff below which short-run revenue cannot cover variable cost.",
      "Là ngưỡng dưới đó doanh thu ngắn hạn không đủ bù chi phí biến đổi.",
    ),
  ],
  imperfect: [
    card(
      "Best response",
      "Phản ứng tốt nhất",
      "Maximizes a firm's payoff for a particular rival action.",
      "Tối đa lợi ích của một hãng khi giữ hành động của đối thủ cho trước.",
    ),
  ],
  factors: [
    card(
      "Marginal revenue product",
      "Doanh thu sản phẩm biên",
      "Multiplies marginal product by marginal revenue from output.",
      "Nhân sản phẩm biên với doanh thu biên của sản lượng.",
    ),
  ],
  review: [
    card(
      "Opportunity cost",
      "Chi phí cơ hội",
      "The value of the best alternative that a decision forgoes.",
      "Giá trị của phương án tốt nhất bị bỏ qua.",
    ),
    card(
      "Competitive equilibrium",
      "Cân bằng cạnh tranh",
      "Matches planned purchases and sales at a common price.",
      "Làm lượng muốn mua và bán bằng nhau tại một mức giá.",
    ),
    card(
      "Budget constraint",
      "Ràng buộc ngân sách",
      "Limits a consumer's spending to available income at stated prices.",
      "Giới hạn chi tiêu người mua theo thu nhập và các mức giá đã cho.",
    ),
    card(
      "Average cost",
      "Chi phí bình quân",
      "Divides total cost by positive output.",
      "Chia tổng chi phí cho sản lượng dương.",
    ),
    card(
      "Deadweight loss",
      "Tổn thất vô ích",
      "Gains from trade lost compared with efficient output, not a payment transferred to another party.",
      "Lợi ích giao dịch mất so với lượng hiệu quả, không phải khoản chuyển cho bên khác.",
    ),
    card(
      "Derived demand",
      "Cầu dẫn xuất",
      "Demand for a factor that follows from the value it adds to sales.",
      "Cầu yếu tố xuất phát từ giá trị nó làm tăng doanh thu.",
    ),
  ],
};

export function conceptual(cards: readonly Card[]): BankQuestion[] {
  const combinations: Card[][] = [];
  function choose(start: number, items: Card[], count: number) {
    if (!count) {
      combinations.push(items);
      return;
    }
    for (let i = start; i <= cards.length - count; i++)
      choose(i + 1, [...items, cards[i]!], count - 1);
  }
  choose(0, [], 3);
  choose(0, [], 4);
  return combinations.slice(0, 48).map((items, index) => ({
    id: `terms-${index + 1}`,
    kind: "MATCHING",
    difficulty: "MEDIUM",
    prompt: `Match each concept to its meaning: ${items.map((item) => item.term[0]).join("; ")}.`,
    promptVi: `Ghép khái niệm với ý nghĩa phù hợp: ${items.map((item) => item.term[1]).join("; ")}.`,
    definition: {
      pairs: items.map((item) => ({
        left: item.term[0],
        right: item.meaning[0],
      })),
    },
    definitionVi: {
      pairs: items.map((item) => ({
        left: item.term[1],
        right: item.meaning[1],
      })),
    },
  }));
}

function pythonBank(index: number, finance: boolean) {
  const unit = (finance ? financePractice : dataSciencePractice)[index]!;
  const cards = finance
    ? [
        ...chapters[index]!.concepts.map(({ term, meaning }, i) =>
          card(
            term,
            term,
            meaning,
            financeVi.chapters[index]!.concepts[i] ?? meaning,
          ),
        ),
        ...pythonExtras[index]!,
      ]
    : dataCards[index]!;
  const variants = [0, 1].flatMap((batch) =>
    practiceBank(unit, "review", 230 + batch * 320).map(({ key, ...row }) => ({
      ...row,
      id: `applied-${batch}-${key}`,
    })),
  );
  return [...variants, ...conceptual(cards)];
}

function microBank(chapter: string, index: number) {
  const content = [...households, ...firms, ...structures].find(
    (item) => item.key === chapter,
  );
  const cards = [
    ...(content?.concepts.map((item) => ({
      term: item.title,
      meaning: item.explanation.map(
        (text) => text.split(/(?<=[.?!])\s/u)[0]!,
      ) as unknown as Bilingual,
    })) ?? []),
    ...(microExtras[chapter] ?? []),
  ];
  return [
    ...microAssessmentVariants(chapter, 2 * index + 5),
    ...microAssessmentVariants(chapter, 2 * index + 7),
    ...conceptual(cards),
  ];
}

export function moduleAssessmentBank(
  family: "finance" | "science" | "micro",
  index: number,
  id: string,
  key: string,
): ModuleBank {
  return {
    id,
    questions:
      family === "micro"
        ? microBank(key, index)
        : pythonBank(index, family === "finance"),
  };
}

const rule = (
  poolKey: string,
  kind: Rule["kind"],
  difficulty: Rule["difficulty"],
  count: number,
  points: number,
): Rule => ({ poolKey, kind, difficulty, count, points });

export function composeAssessment(
  sessionId: string,
  modules: readonly ModuleBank[],
  kind: "SECTION_REVIEW" | "MIDTERM" | "FINAL",
) {
  const one = modules[0]?.id ?? "";
  const blueprint: Rule[] =
    kind === "SECTION_REVIEW"
      ? [
          rule(one, "SINGLE_CHOICE", "EASY", 2, 1),
          rule(one, "MATCHING", "MEDIUM", 2, 2),
          rule(one, "MULTIPLE_CHOICE", "MEDIUM", 2, 2),
          rule(one, modules[0]?.hardKind ?? "SHORT_ANSWER", "HARD", 2, 3),
          rule(one, "MATCHING", "HARD", 2, 3),
        ]
      : [
          ...modules.map((m) => rule(m.id, "SINGLE_CHOICE", "EASY", 1, 1)),
          ...modules.map((m) => rule(m.id, "MATCHING", "MEDIUM", 1, 2)),
          ...modules.map((m, i) =>
            rule(
              m.id,
              i % 3 === 2 || i === modules.length - 1
                ? "MATCHING"
                : (m.hardKind ?? "SHORT_ANSWER"),
              "HARD",
              1,
              3,
            ),
          ),
        ];
  const requiredSlots = new Set(blueprint.map(slotKey));
  const seen = new Set<string>();
  const questions = modules.flatMap(({ id, questions }) =>
    questions.flatMap((q) => {
      const signature = JSON.stringify([id, q.kind, q.prompt, q.definition]);
      if (
        seen.has(signature) ||
        !requiredSlots.has(slotKey({ ...q, poolKey: id }))
      )
        return [];
      seen.add(signature);
      return [
        {
          ...q,
          poolKey: id,
          id: createHash("sha256")
            .update(JSON.stringify([sessionId, id, q.id]))
            .digest("hex")
            .slice(0, 32),
        },
      ];
    }),
  );
  if (!isProgressive(blueprint) || !hasRotationCapacity(blueprint, questions))
    throw new Error(`Incomplete assessment bank for ${sessionId}.`);
  const seconds =
    60 *
    (kind === "SECTION_REVIEW"
      ? 32
      : kind === "MIDTERM"
        ? Math.max(32, 8 * modules.length)
        : Math.max(45, 8 * modules.length));
  return { blueprint, questions, seconds };
}
