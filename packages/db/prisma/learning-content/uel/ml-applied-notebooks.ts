import { companionLink, mlCompanion } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { machineLearningLabs } from "./machine-learning-labs";
import { mlFence } from "./machine-learning-remaster";
import { mlSynthesis, mlSynthesisCode } from "./machine-learning-synthesis";
import { machineLearningModules } from "./machine-learning";
import { mlLabExtensions } from "./ml-lab-notebook-code";
import { mlSectionMemos } from "./ml-section-memos";
import { mlStudioNotebookCode } from "./ml-studio-notebook-code";
import { mlWalkthroughs } from "./ml-walkthroughs";
import { p } from "./module-kit";
import type { Text } from "./types";

type Role =
  "reading" | "trace" | "lab" | "practice" | "memo" | "application" | "video";
type Locale = 0 | 1;
type Plan = {
  key: string;
  title: Text;
  intro: Text;
  setup?: string;
  task: Text;
  starter: string;
  answer: Text;
  solution: string;
  reference?: string;
  packages?: string;
  lessons: readonly { id: string; role: Role; feedback?: Text }[];
};
const runNotebook = (lang: Locale, hasExample: boolean) =>
  hasExample
    ? lang
      ? "Mở bằng Jupyter Notebook. Chạy các ô ví dụ trước rồi viết mã ở ô thực hành."
      : "Open in Jupyter Notebook. Run the worked cells first, then write code in the practice cell."
    : lang
      ? "Mở bằng Jupyter Notebook. Dùng các biến đã khai báo sẵn để viết phần tính toán cho bản khuyến nghị."
      : "Open in Jupyter Notebook. Use the supplied variables to write the calculations for your recommendation.";

const memoInputs: Record<keyof typeof mlSectionMemos, string> = {
  learning:
    "rows = [('A',4,9), ('B',6,13), ('C',8,12), ('D',13,16), ('E',14,19)]\ncutoff, audit = 12, 17",
  linear:
    "actual = [18,24,20]\nforecasts = {'regression': [20,22,19], 'last-value': [17,18,24]}",
  logistic:
    "validation = [(0.60,13,10),(0.75,9,7)]\nconfirmed, capacity, later_alerts = 14, 13, 16\nfalse_cost, miss_cost = 2, 6",
  neighbors:
    "groups = {'A': [(0.4,1),(0.8,1),(1.1,0)], 'B': [(0.7,0),(1.0,1),(2.6,1)]}\nmax_distance, capacity = 1.5, 1",
  bayes:
    "prior, positive_likelihood, negative_likelihood = 0.2, 0.75, 0.25\ncopies, threshold = (1, 2), 0.60",
  svm: "rows = [('A',1,1.8,0.7),('B',0,1.6,0.2),('C',1,0.9,0.5),('D',0,-0.2,-0.5)]\nbudget = 2",
  trees:
    "validation_count = 40\nmistakes = {'shallow': 8, 'deep': 11}\nlater_count, later_events = 0, 0",
  ensembles:
    "validation_count, latency_limit = 50, 40\ncandidates = [('tree',9,18), ('forest',10,55)]",
};

const memos: Plan[] = (
  Object.keys(mlSectionMemos) as (keyof typeof mlSectionMemos)[]
).map((key) => {
  const memo = mlSectionMemos[key];
  return {
    key: key + "-memo",
    title: memo.title,
    intro: memo.evidence,
    task: p(
      memo.task[0] +
        " Write your recommendation in at most 150 words after checking the output.",
      memo.task[1] +
        " Sau khi kiểm tra kết quả, viết khuyến nghị trong tối đa 150 từ.",
    ),
    starter: memoInputs[key] + "\n# TODO",
    answer: memo.answer,
    solution: memo.code,
    reference: memo.output,
    lessons: [
      { id: `machine-learning-${key}-${key}-decision-memo`, role: "memo" },
    ],
  };
});

const studios: Plan[] = machineLearningModules.map(({ key, studio }) => {
  const unit = key as keyof typeof mlStudioNotebookCode;
  const detail = mlStudioNotebookCode[unit];
  const comparison = mlWalkthroughs[unit];
  const [baseline, changed, independent] = studio.examples;
  const inputs = `practice_inputs = (${independent[1].join(", ")})\nalternate_inputs = ${detail.alternate}`;
  const print = "    print(*(round(value, 4) for value in measure(*inputs)))";
  const intro = (lang: Locale) =>
    studio.definition[lang] +
    "\n\n" +
    detail.columns[lang] +
    "\n\n" +
    (lang ? "Thứ tự đầu vào: " : "Input order: ") +
    studio.variables.map((name) => name[lang]).join(" / ") +
    ".";
  const task = (lang: Locale) =>
    detail.transfer[lang] +
    "\n\n" +
    (lang
      ? "In mọi cột cho cả hai lượt rồi giải thích vì sao kết quả đổi."
      : "Print every column for both runs and explain why the result changes.");
  const answer = (lang: Locale) =>
    comparison.answer[lang] +
    "\n\n" +
    (lang
      ? "So hai dòng cuối trong notebook lời giải. Các phép assert kiểm tra trực tiếp thay đổi được yêu cầu."
      : "Compare the last two rows of the solution notebook. Its assertions check the requested change directly.");
  return {
    key: key + "-studio",
    title: studio.title,
    intro: p(intro(0), intro(1)),
    setup:
      detail.function +
      "\n\n" +
      `for inputs in [${JSON.stringify(baseline[1])}, ${JSON.stringify(changed[1])}]:\n${print}`,
    task: p(task(0), task(1)),
    starter: inputs + "\n# TODO",
    answer: p(answer(0), answer(1)),
    solution:
      inputs +
      "\nresult = measure(*practice_inputs)\nchanged = measure(*alternate_inputs)\n" +
      detail.assertion +
      "\nfor row in (result, changed):\n    print(*(round(value, 4) for value in row))",
    lessons: (["reading", "trace", "lab", "practice"] as const).map((role) => ({
      id: `machine-learning-${key}-${studio.id}-${role}`,
      role,
      feedback: comparison.answer,
    })),
  };
});

const labs: Plan[] = Object.entries(machineLearningLabs).flatMap(
  ([section, lessons]) =>
    lessons.map((lesson) => {
      const reference = mlLabExtensions[lesson.key]!;
      return {
        key: lesson.key + "-application",
        title: lesson.title,
        intro: lesson.task,
        setup: lesson.code,
        task: reference.task,
        answer: p(
          lesson.expected[0] + "\n\n" + reference.answer[0],
          lesson.expected[1] + "\n\n" + reference.answer[1],
        ),
        starter: reference.starter,
        solution: reference.code,
        packages:
          lesson.key === "chronological-arima"
            ? "numpy statsmodels"
            : "numpy scikit-learn",
        lessons: [
          {
            id: `machine-learning-${section}-${section}-${lesson.key}`,
            role: "application" as const,
            feedback: lesson.expected,
          },
        ],
      };
    }),
);
const synthesis = mlLabExtensions.synthesis!;
labs.push({
  key: "synthesis-application",
  title: p(mlSynthesis.title, mlSynthesis.titleVi),
  intro: p(
    "Compare models on synthetic data by Brier score; choose a threshold by validation cost. The final cohort is separate and this is an offline evaluation.",
    "So các mô hình trên dữ liệu giả lập bằng điểm Brier; chọn ngưỡng theo chi phí trên tập xác thực. Tập cuối tách riêng và đây là đánh giá hồi cứu.",
  ),
  setup: mlSynthesisCode,
  task: synthesis.task,
  starter: synthesis.starter,
  solution: synthesis.code,
  answer: synthesis.answer,
  packages: "numpy scikit-learn",
  lessons: [
    { id: "machine-learning-ensembles-synthesis-v1", role: "application" },
  ],
});

const videos: Plan[] = [
  {
    key: "logistic-video",
    title: p(
      "Keep probabilities separate from review decisions",
      "Tách xác suất khỏi quyết định rà soát",
    ),
    intro: p(
      "Logistic regression first computes a linear score, then applies the sigmoid to obtain a probability. The review cutoff is chosen separately. These original study notes accompany the StatQuest video; they are not a transcript.",
      "Hồi quy logistic trước hết tính điểm tuyến tính, rồi dùng hàm sigmoid để đổi điểm thành xác suất. Ngưỡng rà soát được chọn riêng. Đây là ghi chú học tập đi kèm video StatQuest, không phải bản chép lời.",
    ),
    setup: `from math import exp

def probability(score):
    return 1 / (1 + exp(-score))

scores = [-1.0, 0.0, 1.0]
probabilities = [probability(score) for score in scores]
print([round(value, 4) for value in probabilities])`,
    task: p(
      "Use the three probabilities from the example. Compare the flags at 0.50 and 0.70, including equality. Add an assertion that the second rule flags fewer cases without recomputing their probabilities.",
      "Dùng ba xác suất vừa tính. So các cờ khi đặt ngưỡng 0,50 và 0,70, có tính trường hợp đúng bằng ngưỡng. Dùng assert kiểm tra quy tắc thứ hai gắn ít cờ hơn mà không tính lại xác suất.",
    ),
    starter: "thresholds = (0.50, 0.70)\n# TODO",
    answer: p(
      "Scores −1, 0 and 1 give probabilities about 0.2689, 0.5 and 0.7311. The first rule flags the second and third cases, and the second rule flags only the third. Changing the threshold changes a decision, not a probability.",
      "Các điểm −1, 0 và 1 cho xác suất xấp xỉ 0,2689; 0,5 và 0,7311. Quy tắc đầu gắn cờ hồ sơ hai và ba, quy tắc sau chỉ gắn cờ hồ sơ ba. Đổi ngưỡng làm đổi quyết định, không làm đổi xác suất.",
    ),
    solution: `flags = [[p >= threshold for p in probabilities] for threshold in (0.50, 0.70)]
assert [sum(row) for row in flags] == [2, 1]
print(*flags, sep="\\n")`,
    lessons: [
      { id: "machine-learning-logistic-watch-yIYKR4sgzI8", role: "video" },
    ],
  },
  {
    key: "ensembles-video",
    title: p(
      "Count only eligible out-of-bag votes",
      "Chỉ đếm phiếu ngoài mẫu hợp lệ",
    ),
    intro: p(
      "Each forest tree trains on a bootstrap draw. A tree may vote out-of-bag for a row only if the row did not appear in its draw. A row with no eligible votes has no out-of-bag prediction. These original notes accompany the StatQuest video; they are not a transcript.",
      "Mỗi cây trong rừng học từ một mẫu có hoàn lại. Cây chỉ được bỏ phiếu ngoài mẫu cho một hồ sơ nếu hồ sơ đó không xuất hiện trong mẫu huấn luyện của cây. Không có phiếu hợp lệ thì chưa có dự báo ngoài mẫu. Đây là ghi chú học tập đi kèm video StatQuest, không phải bản chép lời.",
    ),
    setup: `def report(case, trees):
    votes = [prediction for in_bag, prediction in trees if case not in in_bag]
    prediction = int(sum(votes) * 2 > len(votes)) if votes else None
    return votes, prediction

trees = [(["A", "A", "C"], 1), (["B", "C", "C"], 0), (["A", "B", "C"], 1)]
print(report("A", trees))`,
    task: p(
      "Use the displayed tree draws to get the out-of-bag votes for B and C. Add a tree drawn from A, A and B that votes 1 for C. Check that C goes from no prediction to a prediction of 1.",
      "Dùng các mẫu huấn luyện trên để tìm phiếu ngoài mẫu của B và C. Thêm một cây học từ A, A và B, dự báo C là 1. Kiểm tra C chuyển từ chưa có dự báo sang dự báo 1.",
    ),
    starter: 'cases = ("B", "C")\nadded_tree = (["A", "A", "B"], 1)\n# TODO',
    answer: p(
      "B was omitted by the first tree and receives its vote of 1. All three original trees saw C, so no prediction can be reported for C until the extra tree omits it.",
      "Cây đầu chưa dùng B nên phiếu ngoài mẫu của B là 1. Cả ba cây ban đầu đều đã dùng C, nên chưa có dự báo ngoài mẫu cho C cho đến khi thêm cây không học từ C.",
    ),
    solution: `assert report("B", trees) == ([1], 1)
assert report("C", trees) == ([], None)
assert report("C", trees + [(["A", "A", "B"], 1)]) == ([1], 1)
print(report("B", trees))
print(report("C", trees))
print(report("C", trees + [(["A", "A", "B"], 1)]))`,
    lessons: [
      { id: "machine-learning-ensembles-watch-J4Wdy0Wc_xQ", role: "video" },
    ],
  },
];

export const mlAppliedNotebooks = [...studios, ...memos, ...labs, ...videos];
export const mlAppliedCompanion = (plan: Plan) => mlCompanion(plan.key);
export const mlAppliedSetup = (plan: Plan, lang: Locale) =>
  plan.packages
    ? lang
      ? `Chọn kernel của môi trường Anaconda đã cài các gói cần thiết. Nếu báo thiếu gói, chạy \`%pip install ${plan.packages}\` trong một ô riêng, khởi động lại kernel rồi chạy notebook từ đầu. Không cần tải dữ liệu ngoài.`
      : `Use the kernel for your Anaconda environment. If a package is missing, run \`%pip install ${plan.packages}\` in a separate cell, restart the kernel, and run the notebook from the top. No external data is needed.`
    : lang
      ? "Chỉ cần Python 3, không cần cài gói hay tải dữ liệu ngoài."
      : "Use Python 3. No extra packages or external data are required.";

export function mlAppliedBody(
  plan: Plan,
  role: Role,
  prior: string,
  lang: Locale,
) {
  const notebook = mlAppliedCompanion(plan);
  const starter = (locale: Locale) =>
    companionLink(notebook, locale) + " " + runNotebook(locale, !!plan.setup);
  const reference = (locale: Locale) =>
    [
      plan.answer[locale],
      plan.reference && mlFence(plan.reference, "text"),
      companionLink(notebook, locale, true),
    ]
      .filter(Boolean)
      .join("\n\n");
  const task = (locale: Locale) => plan.task[locale] + "\n\n" + starter(locale);
  const practice = independentPractice(
    [p(task(0), task(1)), p(reference(0), reference(1))],
    lang,
  );
  if (role === "memo")
    return prior
      .replace(
        "\n\n::reading-answer",
        "\n\n" + starter(lang) + "\n\n::reading-answer",
      )
      .replace(
        "\n\n::end-reading-answer",
        "\n\n" +
          companionLink(notebook, lang, true) +
          "\n\n::end-reading-answer",
      );
  if (role === "application") {
    const previous = prior
      .split(lang ? "\n\n## Kiểm tra kết quả" : "\n\n## Expected result")[0]!
      .replace(
        "Run locally as one Python notebook cell",
        "Run locally in Jupyter Notebook",
      )
      .replace(
        "Chạy một ô notebook Python trên máy",
        "Chạy trong Jupyter Notebook trên máy",
      );
    return previous + "\n\n" + mlAppliedSetup(plan, lang) + "\n\n" + practice;
  }
  if (role === "video")
    return [
      prior,
      lang ? "## Ghi chú học tập" : "## Study notes",
      plan.intro[lang],
      practice,
    ].join("\n\n");
  const start = prior.split(
    lang ? "\n\n## Tự luyện tập\n\n" : "\n\n## Try it yourself\n\n",
  )[0]!;
  const intro =
    role === "practice"
      ? start.split(lang ? "\n\nÁp dụng quy tắc" : "\n\nApply the rule")[0]!
      : start;
  return intro + "\n\n" + practice;
}
