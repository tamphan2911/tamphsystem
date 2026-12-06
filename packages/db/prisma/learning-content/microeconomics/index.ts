import type {
  BankQuestion,
  Definition,
  Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  choices,
  controls,
  corners,
  cost,
  duopoly,
  elastic,
  firmChoice,
  frontier,
  inputMix,
  labor,
  marketTax,
  monopoly,
  objectives,
  opportunity,
  pricing,
  productivity,
  rent,
  type Calculation,
  type Case,
} from "./calculations";
import { getFigureText } from "./figures";
import { firms } from "./firms";
import { households } from "./households";
import { structures } from "./structures";
import { mit, openstax, type LocalText } from "./types";

export const microeconomics = {
  id: "microeconomics",
  title: "Microeconomics",
  titleVi: "Kinh tế học vi mô",
  level: "BASIC" as const,
  description:
    "A first-year course based on UEL’s ECO1001 syllabus. Use original diagrams and worked calculations to understand scarcity, markets, consumer choice, production and cost, competition, monopoly, oligopoly, and factor markets. Secondary-school algebra is enough. No programming is required.",
  descriptionVi:
    "Khóa học năm nhất theo đề cương ECO1001 của Trường Đại học Kinh tế - Luật. Dùng đồ thị và bài tính có lời giải để học khan hiếm, thị trường, lựa chọn tiêu dùng, sản xuất và chi phí, cạnh tranh, độc quyền, độc quyền nhóm và thị trường yếu tố. Chỉ cần đại số phổ thông, không cần lập trình.",
};

type Check = {
  prompt: string;
  promptVi: string;
  options: string[];
  optionsVi: string[];
  correct: number;
};

type Reading = {
  key: string;
  title: string;
  titleVi: string;
  content: string;
  contentVi: string;
  estimatedMinutes: number;
  completionCheck: Check;
};

type QuizQuestion = BankQuestion;
type Quiz = {
  key: string;
  title: LocalText;
  questions: QuizQuestion[];
  minutes: number;
};
type Chapter = {
  key: string;
  title: LocalText;
  lessons: Reading[];
  quizzes: Quiz[];
};

export const microBlueprint: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "SHORT_ANSWER", difficulty: "HARD", count: 1, points: 3 },
  { kind: "MATCHING", difficulty: "HARD", count: 1, points: 4 },
];

const both = (f: (index: 0 | 1) => string): LocalText => [f(0), f(1)];

function note(
  key: string,
  title: LocalText,
  contents: LocalText,
  minutes: number,
  question: LocalText,
  options: readonly LocalText[],
  correct: number,
): Reading {
  return {
    key,
    title: title[0],
    titleVi: title[1],
    content: contents[0],
    contentVi: contents[1],
    estimatedMinutes: minutes,
    completionCheck: {
      prompt: question[0],
      promptVi: question[1],
      options: options.map((x) => x[0]),
      optionsVi: options.map((x) => x[1]),
      correct,
    },
  };
}

function format(value: number, lang: 0 | 1) {
  return Number(value.toFixed(2)).toLocaleString(lang ? "vi-VN" : "en-US", {
    useGrouping: false,
    maximumFractionDigits: 2,
  });
}

function answers(value: number) {
  const rounded = Number(value.toFixed(2));
  const numbers = new Set([String(rounded), rounded.toFixed(2)]);
  if (Number(rounded.toFixed(1)) === rounded) numbers.add(rounded.toFixed(1));
  return [
    ...new Set(
      [...numbers].flatMap((n) => [
        n,
        n.replace(".", ","),
        n.replace("-", "−"),
        n.replace("-", "−").replace(".", ","),
      ]),
    ),
  ];
}

function reference(link: readonly [string, string], lang: 0 | 1) {
  return `${lang ? "Đọc thêm" : "Further reading"}: [${link[0]}](${link[1]}).`;
}

function figureEmbed(id: string, lang: 0 | 1) {
  const desc = getFigureText(id, lang);
  if (!desc) throw new Error(`No Microeconomics diagram: ${id}`);
  const src = `/api/learn/microeconomics/figures/${id}?lang=${lang ? "vi" : "en"}`;
  return `![${desc}](${src})\n\n[${lang ? "Mở hình kích thước đầy đủ" : "Open full-size figure"}](${src})`;
}

function solved(example: Case, lang: 0 | 1) {
  return [
    example.given[lang],
    ...example.steps.map(
      (step, i) =>
        `${i + 1}. **${step.ask[lang]}** ${step.work[lang]} **${lang ? "Kết quả" : "Result"}: ${format(step.answer, lang)}.**`,
    ),
  ].join("\n\n");
}

function clinic(calculation: Calculation, index: number): Reading {
  const a = calculation.caseAt(1 + index * 2);
  const b = calculation.caseAt(3 + index * 2);
  const check = calculation.caseAt(5 + index * 2);
  const last = check.steps[2];
  const options = [last.answer + 2, last.answer, last.answer - 3].map((value) =>
    both((lang) => format(value, lang)),
  );
  return note(
    calculation.key + "-workshop",
    [
      `Calculation workshop: ${calculation.title[0]}`,
      `Thực hành tính toán: ${calculation.title[1]}`,
    ],
    both((lang) =>
      [
        lang
          ? "Làm trên giấy hoặc dùng máy tính. Viết đơn vị và phương trình trước khi thay số. Nếu gặp kết quả lẻ, làm tròn đến hai chữ số thập phân ở cuối."
          : "Work on paper or with a calculator. Write units and equations before substituting. For noninteger results, round to two decimals only at the end.",
        lang ? "## Bài giải mẫu" : "## Fully worked example",
        solved(a, lang),
        lang ? "## Tự giải một trường hợp khác" : "## Solve a second case",
        b.given[lang],
        b.steps.map((step, i) => `${i + 1}. ${step.ask[lang]}`).join("\n"),
        lang ? "## Đối chiếu lời giải" : "## Check your reasoning",
        b.steps
          .map(
            (step, i) =>
              `${i + 1}. ${step.work[lang]} **${format(step.answer, lang)}.**`,
          )
          .join("\n"),
      ].join("\n\n"),
    ),
    18,
    both((lang) => `${check.given[lang]}\n\n${last.ask[lang]}`),
    options,
    1,
  );
}

const start = [
  "Solve the following questions without programming. Use the supplied units and round noninteger answers to two decimals.",
  "Giải các câu sau không cần lập trình. Dùng đơn vị đã cho; làm tròn kết quả không nguyên đến hai chữ số thập phân.",
] as const;

export function buildEconomicsQuiz(
  chapter: string,
  key: string,
  title: LocalText,
  pool: readonly Calculation[],
  minutes: number,
  batch: number,
): Quiz {
  const questions: QuizQuestion[] = [];
  const pick = (i: number) => pool[i % pool.length]!;
  for (let i = 0; i < 12; i++) {
    const seed = 10 + batch * 13 + i;
    const add = (
      slot: number,
      stem: LocalText,
      definition: Definition,
      definitionVi: Definition = definition,
    ) => {
      const { kind, difficulty } = microBlueprint[slot]!;
      questions.push({
        id: `${chapter}-${key}-${slot + 1}-${i + 1}`,
        kind,
        difficulty,
        prompt: stem[0],
        promptVi: stem[1],
        definition,
        definitionVi,
      });
    };
    const easy = pick(i).caseAt(seed);
    const first = easy.steps[0];
    const incorrect = [first.answer + 2, first.answer - 1, first.answer + 6];
    const firstValues = [...incorrect];
    firstValues.splice(i % 4, 0, first.answer);
    const stem = (source: Case, index: 0 | 1 | 2, lang: 0 | 1) =>
      [source.given[lang], source.steps[index].ask[lang]].join("\n\n");
    add(
      0,
      both((lang) => stem(easy, 0, lang)),
      { options: firstValues.map((v) => format(v, 0)), correct: [i % 4] },
      { options: firstValues.map((v) => format(v, 1)), correct: [i % 4] },
    );

    const a = pick(i + 1).caseAt(seed + 15);
    const b = pick(i + 2).caseAt(seed + 36);
    const comparison = both((lang) =>
      [
        lang
          ? "Chọn đúng hai kết quả: một cho A và một cho B."
          : "Select exactly two correct results: one for A and one for B.",
        `A. ${stem(a, 1, lang)}`,
        `B. ${stem(b, 1, lang)}`,
      ].join("\n\n"),
    );
    const options = (lang: 0 | 1) => [
      `A: ${format(a.steps[1].answer, lang)}`,
      `B: ${format(b.steps[1].answer + 3, lang)}`,
      `A: ${format(a.steps[1].answer - 2, lang)}`,
      `B: ${format(b.steps[1].answer, lang)}`,
    ];
    // Change the location of the correct choices while keeping indexes aligned in both languages.
    const rotate = (values: string[]) =>
      values.slice(i % 4).concat(values.slice(0, i % 4));
    const correct = [0, 3].map((index) => (index - (i % 4) + 4) % 4);
    add(
      1,
      comparison,
      { options: rotate(options(0)), correct },
      { options: rotate(options(1)), correct },
    );

    const hard = pick(i + 3).caseAt(seed + 57);
    const accepted = answers(hard.steps[2].answer);
    add(
      2,
      both(
        (lang) =>
          `${stem(hard, 2, lang)}\n\n${lang ? "Chỉ nhập số; giữ dấu âm nếu có, làm tròn đến hai chữ số nếu cần." : "Enter the number only; include a minus sign when needed. Round to two decimals if necessary."}`,
      ),
      { accepted },
    );

    // Each labeled calculation has a visibly distinct result, so matching is unambiguous after shuffling.
    const audit = [
      pick(i + 4).caseAt(seed + 80),
      pick(i + 5).caseAt(seed + 106),
      pick(i + 6).caseAt(seed + 120),
    ];
    const seen = new Set<string>();
    for (let k = 0; k < audit.length; k++) {
      const item = pick(i + 4 + k);
      let retry = 0;
      while (seen.has(format(audit[k]!.steps[2].answer, 0)) && retry < 80) {
        audit[k] = item.caseAt(seed + 140 + k * 21 + ++retry);
      }
      const value = format(audit[k]!.steps[2].answer, 0);
      if (seen.has(value))
        throw new Error(
          `Duplicate output in ${chapter}/${key} calculation audit.`,
        );
      seen.add(value);
    }
    const labels = ["A", "B", "C"];
    const pair = (lang: 0 | 1) =>
      audit.map((row, k) => ({
        left: labels[k]!,
        right: format(row.steps[2].answer, lang),
      }));
    add(
      3,
      both((lang) =>
        [
          lang
            ? "Kiểm tra ba phép tính độc lập dưới đây. Ghép A, B và C với kết quả tương ứng; làm tròn ở bước cuối."
            : "Audit these three independent calculations. Match A, B, and C to their results; round only at the end.",
          ...audit.map((row, k) => `${labels[k]}. ${stem(row, 2, lang)}`),
        ].join("\n\n"),
      ),
      { pairs: pair(0) },
      { pairs: pair(1) },
    );
  }
  return { key, title, questions, minutes };
}

const calculators: Record<string, readonly Calculation[]> = {
  foundations: [opportunity, frontier],
  markets: [marketTax, elastic, controls],
  consumer: [choices, corners],
  production: [productivity, inputMix],
  costs: [cost, objectives],
  competition: [firmChoice],
  monopoly: [monopoly, pricing],
  imperfect: [duopoly],
  factors: [labor, rent],
};

export function microAssessmentVariants(chapter: string, batch: number) {
  const pool =
    chapter === "review"
      ? Object.values(calculators).flat()
      : calculators[chapter];
  if (!pool?.length)
    throw new Error(`Missing Microeconomics cases for ${chapter}.`);
  return buildEconomicsQuiz(
    `microeconomics-${chapter}`,
    `assessment-variants-${batch}`,
    ["", ""],
    pool,
    0,
    batch,
  ).questions;
}

const reviewNotes: Reading[] = [
  note(
    "reading-method",
    ["Choose the model before calculating", "Chọn mô hình trước khi tính"],
    [
      "## A checklist for the first line of a solution\n\nName the actor, the choice variable, the objective, the constraint, and the time horizon. A consumer chooses quantities within a budget; a firm chooses output given costs and a demand curve; a market equilibrium instead equates quantities that different people want to buy and sell.\n\n## Worked comparison\n\nAt P = 14, a competitive firm reads its price as given and sets 14 = MC for its own quantity. A monopolist facing P = 40 − Q cannot treat 14 as its marginal revenue. It derives MR = 40 − 2Q, solves MR = MC, and then reads P on demand. If the problem says a wage floor, write separate labor supplied and demanded rather than maximize the wage.\n\n## Diagnose a wrong solution\n\nA classmate solves a consumer problem by setting MUx = MUy. This only works under special prices. Divide utilities by their prices for a smooth interior optimum; if it is a corner, compare feasible bundles instead.",
      "## Danh sách kiểm tra ở dòng đầu bài giải\n\nNêu tác nhân, biến lựa chọn, mục tiêu, ràng buộc và thời hạn. Người tiêu dùng chọn lượng trong ngân sách; doanh nghiệp chọn sản lượng với chi phí và đường cầu; cân bằng thị trường lại cho bằng nhau lượng mà các bên khác nhau muốn mua và bán.\n\n## So sánh có lời giải\n\nTại P = 14, doanh nghiệp cạnh tranh xem giá cho trước và đặt 14 = MC để chọn lượng riêng. Nhà độc quyền có P = 40 − Q không thể coi 14 là doanh thu biên; trước hết suy ra MR = 40 − 2Q, giải MR = MC rồi đọc P trên cầu. Nếu đề nói lương sàn, viết riêng cung và cầu lao động, không tìm lương tối đa.\n\n## Chẩn đoán bài giải sai\n\nBạn học đặt MUx = MUy khi giải bài tiêu dùng. Điều này chỉ đúng với giá đặc biệt. Chia thỏa dụng biên cho giá tại nghiệm nội biên trơn; nếu là nghiệm góc, so sánh các giỏ khả thi.",
    ],
    12,
    [
      "What extra equation supplements a consumer's interior tangency?",
      "Phương trình nào bổ sung cho tiếp xúc nội biên của người tiêu dùng?",
    ],
    [
      ["The budget equation", "Phương trình ngân sách"],
      ["The firm's total cost", "Chi phí tổng của doanh nghiệp"],
      [
        "Market demand equals market supply",
        "Cầu thị trường bằng cung thị trường",
      ],
    ],
    0,
  ),
  note(
    "policy-memo",
    [
      "Write a short policy memo with your evidence",
      "Viết bản ghi nhớ chính sách ngắn có bằng chứng",
    ],
    [
      "## Prompt\n\nA city wants affordable meals. Compare a binding ceiling of 6 with a subsidy of 3 in the market from Chapter 2. Assume no external effects and no government purchase of unsold meals. Work in groups if available: one person solves both equilibria; a second draws and labels; a third challenges assumptions and drafts the conclusion.\n\n## Evidence to include\n\nAt the ceiling: supply 16, demand 28, shortage 12, and at most 16 formal trades. Under the subsidy: buyers pay 6, sellers receive 9, 28 units sell, and budget outlay is 84. The same buyer price does not mean the same availability or social cost.\n\n## Write the recommendation\n\nSeparate prediction from your policy judgment. A defensible memo states a target group, the budget implication, and a missing fact such as how scarce units are assigned. Give an alternative and identify one piece of data that could change the recommendation.",
      "## Đề bài\n\nThành phố muốn suất ăn dễ tiếp cận. So sánh giá trần có hiệu lực 6 với trợ cấp 3 trong thị trường ở Chương 2. Giả sử không có ngoại tác và không có mua bù của nhà nước. Nếu làm nhóm: một người giải hai cân bằng, người thứ hai vẽ và ghi nhãn, người thứ ba phản biện giả định và viết kết luận.\n\n## Bằng chứng cần có\n\nVới giá trần: cung 16, cầu 28, thiếu 12, giao dịch chính thức tối đa 16. Với trợ cấp: người mua trả 6, người bán nhận 9, bán 28 đơn vị, chi ngân sách 84. Cùng giá người mua không có nghĩa cùng khả năng tiếp cận hay chi phí xã hội.\n\n## Viết khuyến nghị\n\nTách dự đoán khỏi đánh giá chính sách. Bản ghi nhớ thuyết phục nêu nhóm mục tiêu, hệ quả ngân sách và thông tin còn thiếu như cách phân phối lượng hàng khan hiếm. Đề xuất phương án khác và chỉ ra dữ liệu nào có thể làm thay đổi khuyến nghị.",
    ],
    25,
    [
      "What fact is especially important when comparing the two policies at the same buyer price?",
      "Yếu tố nào đặc biệt quan trọng khi so sánh hai chính sách có cùng giá người mua?",
    ],
    [
      ["The units actually traded", "Lượng thực sự giao dịch"],
      ["The color of the graph", "Màu của đồ thị"],
      ["Only the posted price", "Chỉ giá niêm yết"],
    ],
    0,
  ),
  note(
    "production-to-labor",
    [
      "Connect goods markets to factor markets",
      "Kết nối thị trường hàng hóa với thị trường yếu tố",
    ],
    [
      "## From sales to hiring\n\nCompare a competitive producer selling at P = 20 with a price-setting producer whose MR at its chosen sales is 14. Both have MPL = 3 for the next worker and pay a wage of 50. The competitive producer gains 20 × 3 = 60 of marginal revenue and hires; the price-setting one gains 14 × 3 = 42 and does not. Multiplying both by 20 would apply the wrong marginal value to the second firm.\n\n## Add a technology change\n\nIf the next worker's MPL becomes 4, marginal contributions become 80 and 56, both above the wage. This comparison holds wage and product terms fixed. Market-wide adoption can change equilibrium wages and output prices too; those are further steps, not already included.\n\n## Apply the same logic elsewhere\n\nReplace a worker with an hour of machine rental. Use marginal product of machine time and compare the value with the rental rate; do not use the entire purchase price for one hour.",
      "## Từ bán hàng đến thuê lao động\n\nSo sánh một hãng cạnh tranh bán ở P = 20 với hãng có quyền định giá có MR tại lượng đã chọn là 14. Cả hai có MPL của người tiếp theo bằng 3 và lương 50. Hãng cạnh tranh thu thêm 20 × 3 = 60 nên thuê; hãng định giá thu thêm 14 × 3 = 42 nên không thuê. Nhân cả hai với 20 là dùng sai giá trị biên cho hãng thứ hai.\n\n## Bổ sung thay đổi công nghệ\n\nNếu MPL của người tiếp theo thành 4, doanh thu tăng thêm là 80 và 56, đều vượt lương. So sánh này giữ lương và điều kiện bán hàng cố định. Ứng dụng công nghệ trên cả thị trường còn có thể làm đổi lương và giá đầu ra cân bằng; đó là bước phân tích khác.\n\n## Áp dụng ở thị trường khác\n\nThay người lao động bằng một giờ thuê máy. Dùng sản phẩm biên của giờ máy và so giá trị với giá thuê; không dùng toàn bộ giá mua cho một giờ.",
    ],
    14,
    [
      "With MR = 14 and MPL = 4, what is marginal revenue product?",
      "Với MR = 14 và MPL = 4, doanh thu sản phẩm biên bằng bao nhiêu?",
    ],
    [
      ["42", "42"],
      ["56", "56"],
      ["80", "80"],
    ],
    1,
  ),
  note(
    "source-guide",
    ["Read further and check assumptions", "Đọc thêm và kiểm tra giả định"],
    [
      `## Course map\n\nThis Learning Hub course follows the topics of UEL’s ECO1001 outline. Its original examples, figures, and quiz questions are for practice; they do not reproduce university exams or official grading.\n\n## Reference reading\n\n- [OpenStax, Principles of Microeconomics 3e](${openstax}/preface): introductory definitions, market graphs, and additional background.\n- [MIT OpenCourseWare, Principles of Microeconomics](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/): lecture handouts, summaries, and problem sets for independent study.\n- For the Vietnamese textbooks listed in the syllabus, see N. Gregory Mankiw, *Kinh tế học vi mô*, and Nguyễn Văn Luân (ed.), *Giáo trình Kinh tế học vi mô*. Consult your library for the exact editions.\n\n## Check a claim\n\nFor any policy statement, identify the comparison group, the outcome measured, the time horizon, and what the model assumes. Observation alone does not show whether a policy caused the change.`,
      `## Bản đồ khóa học\n\nKhóa học trên Learning Hub bám theo các chủ đề của đề cương ECO1001, Trường Đại học Kinh tế - Luật. Ví dụ, hình và câu hỏi được soạn riêng để thực hành, không sao chép đề thi hay quy chế chấm điểm của trường.\n\n## Tài liệu đọc\n\n- [OpenStax, Principles of Microeconomics 3e](${openstax}/preface): định nghĩa, đồ thị thị trường và kiến thức nền.\n- [MIT OpenCourseWare, Principles of Microeconomics](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/): tài liệu bài giảng, tóm tắt và bộ bài tập tự học.\n- Giáo trình tiếng Việt nêu trong đề cương gồm *Kinh tế học vi mô* của N. Gregory Mankiw và *Giáo trình Kinh tế học vi mô* do Nguyễn Văn Luân chủ biên. Tra cứu thư viện để tìm đúng ấn bản.\n\n## Kiểm tra một nhận định\n\nVới mọi nhận định về chính sách, hãy xác định nhóm so sánh, kết quả đo được, thời gian và giả định mô hình. Chỉ quan sát thấy thay đổi chưa chứng minh được chính sách gây ra nó.`,
    ],
    10,
    [
      "What should you identify before making a causal claim?",
      "Trước khi kết luận nhân quả, cần xác định điều gì?",
    ],
    [
      [
        "A meaningful counterfactual or comparison",
        "Tình huống đối chứng hay phép so sánh phù hợp",
      ],
      ["Only a large percentage", "Chỉ một tỷ lệ phần trăm lớn"],
      ["The author's preferred policy", "Chính sách tác giả ưa thích"],
    ],
    0,
  ),
];

export function buildMicroeconomics(): Chapter[] {
  const chapters = [...households, ...firms, ...structures].map(
    (chapter, index): Chapter => {
      const models = calculators[chapter.key]!;
      const lessons = chapter.concepts.map((item, position) =>
        note(
          item.key,
          item.title,
          both((lang) =>
            [
              ...(position === 0
                ? [
                    `${lang ? "**Mục tiêu chương:**" : "**Chapter goals:**"} ${chapter.goals[lang]}`,
                  ]
                : []),
              item.explanation[lang],
              ...(item.figure ? [figureEmbed(item.figure, lang)] : []),
              lang ? "## Ví dụ có lời giải" : "## Worked example",
              item.worked[lang],
              lang ? "## Tự áp dụng" : "## Try a variation",
              item.practice[lang],
              reference(chapter.reference, lang),
            ].join("\n\n"),
          ),
          item.figure ? 10 : 8,
          item.check.question,
          item.check.choices,
          item.check.answer,
        ),
      );
      for (const [step, model] of models.entries())
        lessons.push(clinic(model, step));
      const quizzes = [
        buildEconomicsQuiz(
          `microeconomics-${chapter.key}`,
          "chapter-quiz",
          [
            "Chapter quiz: " + chapter.title[0],
            "Bài tập tính giờ: " + chapter.title[1],
          ],
          models,
          16,
          index,
        ),
      ];
      if (chapter.key === "markets")
        quizzes.push(
          buildEconomicsQuiz(
            `microeconomics-${chapter.key}`,
            "welfare-quiz",
            [
              "Applied exercise: tax, surplus, and price controls",
              "Bài tập vận dụng: thuế, thặng dư và giá quy định",
            ],
            [marketTax, controls],
            19,
            12,
          ),
        );
      return { key: chapter.key, title: chapter.title, lessons, quizzes };
    },
  );
  return [
    ...chapters,
    {
      key: "review",
      title: ["Review and applied analysis", "Ôn tập và phân tích ứng dụng"],
      lessons: [...reviewNotes, clinic(marketTax, 7), clinic(duopoly, 8)],
      quizzes: [
        buildEconomicsQuiz(
          "microeconomics-review",
          "cumulative",
          ["Cumulative practice exam", "Bài luyện tập tổng hợp"],
          Object.values(calculators).flat(),
          25,
          18,
        ),
      ],
    },
  ];
}

export function quizInstructions(lang: 0 | 1) {
  return `${start[lang]}\n\n${
    lang
      ? "Các câu đầu kiểm tra đọc biểu và mô hình. Các câu sau yêu cầu tính nhiều bước, so sánh tình huống hoặc ghép kết quả. Vẽ sơ đồ nháp khi cần."
      : "The opening questions check model setup. Later questions require multistep calculations, comparisons, or matching model outputs. Sketch a diagram when it helps."
  }`;
}
