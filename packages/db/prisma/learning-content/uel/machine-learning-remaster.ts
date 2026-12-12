import { independentPractice } from "../reading-structure";
import { companionLink, mlCompanion } from "../coding-companions";
import { mlFoundations } from "./machine-learning-remaster-foundations";
import { mlModels } from "./machine-learning-remaster-models";
import type { ModelCase } from "./machine-learning-remaster-types";
import { machineLearningModules } from "./machine-learning";
import type { Text } from "./types";
import { naturalMachineLearningVietnamese } from "./machine-learning-wording";

export const machineLearningCourseId = "machine-learning";
export const mlCasework = { ...mlFoundations, ...mlModels };
export type ModelCaseKey = keyof typeof mlCasework;
export const modelSectionKeys = Object.keys(mlCasework) as ModelCaseKey[];
export const mlFence = (body: string, lang = "python") =>
  `\x60\x60\x60${lang}\n${body}\n\x60\x60\x60`;
export const mlFunction = (body: string) =>
  ["def solve(data):", ...body.split("\n").map((line) => "    " + line)].join(
    "\n",
  );

const harness = `import json

def normalize(value):
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, (list, tuple)):
        return [normalize(item) for item in value]
    return value
`;

export function modelProgram(body: string, sample?: unknown) {
  const input =
    sample === undefined ? "input()" : JSON.stringify(JSON.stringify(sample));
  return [
    harness,
    mlFunction(body),
    `\ndata = json.loads(${input})`,
    'print(json.dumps(normalize(solve(data)), separators=(",", ":")))',
  ].join("\n");
}

function caseTable(key: ModelCaseKey, lang: 0 | 1) {
  const labels = {
    learning: [
      lang
        ? "Mã hồ sơ | Ngày chấm điểm | Ngày biết kết quả"
        : "Application | Scored day | Outcome known",
      ["A | 7 | 9", "B | 8 | 10", "C | 10 | 15"],
    ],
    linear: [
      lang
        ? "Dư nợ (triệu đồng) | Thu hồi (triệu đồng)"
        : "Balance (million VND) | Recovery (million VND)",
      ["1 | 4", "2 | 6", "3 | 8"],
    ],
    logistic: [
      lang
        ? "Giá trị x | Xác suất | Cờ rà soát"
        : "Predictor x | Probability | Review flag",
      lang
        ? ["-1 | 0,2689 | 0", "0 | 0,5000 | 1", "1 | 0,7311 | 1"]
        : ["-1 | 0.2689 | 0", "0 | 0.5000 | 1", "1 | 0.7311 | 1"],
    ],
    neighbors: [
      lang
        ? "Dư nợ (triệu đồng) | Số ngày trễ | Nhãn huấn luyện"
        : "Balance (million VND) | Days late | Training label",
      ["1200 | 1 | 1", "1000 | 4 | 0"],
    ],
    bayes: [
      lang ? "Trễ hạn | Thiếu giấy tờ | Nhãn" : "Late | Missing papers | Label",
      ["0 | 0 | 0", "0 | 1 | 0", "1 | 0 | 1", "1 | 1 | 1"],
    ],
    svm: [
      lang
        ? "Điểm quyết định | Nhãn thật | Biên có dấu"
        : "Decision score | True label | Signed margin",
      ["2 | 1 | 2", "-1 | -1 | 1", "0 | -1 | 0", "-1 | 1 | -1"],
    ],
    trees: [
      lang ? "Nhóm dư nợ | Nhãn" : "Balance band | Class label",
      ["1 | 0", "2 | 0", "3 | 1", "4 | 1"],
    ],
    ensembles: [
      lang
        ? "Cây | Hồ sơ đã dùng | Dự báo ngoài mẫu"
        : "Tree | In-bag cases | Eligible prediction",
      ["1 | 0, 1 | 2 → 0", "2 | 0, 2 | 1 → 1", "3 | 1, 2 | 0 → 0"],
    ],
  } as const;
  const [header, rows] = labels[key];
  return [
    `| ${header} |`,
    `| ${header
      .split(" | ")
      .map(() => "---")
      .join(" | ")} |`,
    ...rows.map((row) => `| ${row} |`),
  ].join("\n");
}

const caseGoals: Record<ModelCaseKey, Text> = {
  learning: [
    "Separate scoring time from label availability before generating predictions.",
    "Phân biệt ngày chấm điểm và ngày biết kết quả trước khi chia dữ liệu.",
  ],
  linear: [
    "Fit a baseline on training rows, compare future predictions, and check the constant-input case.",
    "Ước lượng mô hình chuẩn từ tập huấn luyện, dự báo hồ sơ mới và kiểm tra trường hợp dư nợ không đổi.",
  ],
  logistic: [
    "Interpret log-odds, turn scores into probabilities, then choose review flags with a stated threshold.",
    "Giải thích log tỷ số chênh, đổi điểm sang xác suất rồi gán cờ theo ngưỡng đã nêu.",
  ],
  neighbors: [
    "Compare raw and scaled distances, use nearest rows to vote, and account for ties.",
    "So sánh khoảng cách trước và sau đổi thang đo, lấy phiếu từ các điểm gần nhất và xử lý hòa.",
  ],
  bayes: [
    "Combine class frequencies with evidence for present and absent flags; recognize the independence assumption.",
    "Dùng tỷ lệ lớp và xác suất của cả dấu hiệu có lẫn không có; nêu giả định độc lập có điều kiện.",
  ],
  svm: [
    "Distinguish the decision score, predicted label, and signed margin.",
    "Phân biệt điểm quyết định, nhãn dự báo và biên có dấu.",
  ],
  trees: [
    "Compare candidate splits with consistent inequalities, row-count weights, and tie-breaking.",
    "So sánh các ngưỡng chia với cùng quy tắc phân nhánh, trọng số và cách xử lý khi bằng điểm.",
  ],
  ensembles: [
    "Explain bagging and feature sampling, then combine eligible out-of-bag votes without leakage.",
    "Giải thích lấy mẫu bootstrap và lấy mẫu đặc trưng; gộp phiếu ngoài mẫu mà không dùng lại dữ liệu đã huấn luyện cây.",
  ],
};

export function addModelCaseNotebook(
  body: string,
  key: ModelCaseKey,
  lang: 0 | 1,
) {
  const heading = lang ? "## Tự luyện tập\n\n" : "## Try it yourself\n\n";
  const example = mlCompanion(key + "-case");
  if (!body.includes(heading) || !body.includes("\n\n::end-reading-answer"))
    return body;
  const instructions = lang
    ? "Mở bằng Jupyter Notebook. Chạy ô ví dụ, sau đó gọi lại hàm với dữ liệu mới ở ô luyện tập."
    : "Open in Jupyter Notebook. Run the worked example, then call the same function with the fresh data in the practice cell.";
  return body
    .replace("Reference output: `", "Reference output:\n\n`")
    .replace("Kết quả đối chiếu: `", "Kết quả đối chiếu:\n\n`")
    .replace(
      heading,
      heading + companionLink(example, lang) + " " + instructions + "\n\n",
    )
    .replace(
      "\n\n::end-reading-answer",
      "\n\n" + companionLink(example, lang, true) + "\n\n::end-reading-answer",
    );
}

export function modelCaseWork(key: ModelCaseKey) {
  const plan: ModelCase = mlCasework[key];
  const [input, answer] = plan.examples[0]!;
  const [variation, variationAnswer] = plan.examples[1]!;
  const worked = (lang: 0 | 1) =>
    [
      lang
        ? "## Bài toán ở nhóm phân tích tín dụng"
        : "## Credit analytics case",
      plan.task[lang],
      caseTable(key, lang),
      lang ? "## Đọc kết quả từng bước" : "## Walk through the result",
      plan.explanation[lang],
      mlFence(modelProgram(plan.solution, input)),
      mlFence(JSON.stringify(answer), "text"),
      lang
        ? "## Kết quả này không cho biết điều gì?"
        : "## What this result does not show",
      plan.limitation[lang],
      independentPractice(
        [
          [langVariation(0, variation), langVariation(1, variation)],
          [
            "Reference output: " +
              mlFence(JSON.stringify(variationAnswer), "text"),
            "Kết quả đối chiếu: " +
              mlFence(JSON.stringify(variationAnswer), "text"),
          ],
        ],
        lang,
      ),
      ...(key === "bayes"
        ? []
        : [
            `${plan.reading[0][lang]} ${lang ? "(tiếng Anh)" : "(English)"}. [Source](${plan.reading[1]})`,
          ]),
    ].join("\n\n");
  const submit = (lang: 0 | 1) =>
    [
      plan.task[lang],
      caseTable(key, lang),
      lang ? "## Dữ liệu mẫu để chạy thử" : "## Sample program input",
      mlFence(JSON.stringify(input), "json"),
      lang ? "## Kết quả mẫu" : "## Sample output",
      mlFence(JSON.stringify(answer), "text"),
      lang
        ? "Viết phần thân của hàm `solve(data)`. Mã có sẵn đọc một dòng JSON và in giá trị hàm trả về. Nhập dòng mẫu vào ô dữ liệu để chạy thử, sau đó chọn **Kiểm thử bài làm** để chạy thêm các trường hợp khác."
        : "Implement `solve(data)`. The provided code reads one JSON line and prints the return value. Enter the sample in the input box to try it, then use **Check solution** to run more cases.",
    ].join("\n\n");
  return {
    worked: {
      type: "LESSON_TEXT" as const,
      title: plan.title[0],
      titleVi: plan.title[1],
      content: addModelCaseNotebook(worked(0), key, 0),
      contentVi: addModelCaseNotebook(worked(1), key, 1),
      estimatedMinutes: 18,
    },
    submit: {
      title: `Python submission: ${plan.title[0]}`,
      titleVi: `Nộp mã Python: ${plan.title[1]}`,
      content: submit(0),
      contentVi: submit(1),
      initialCode: modelProgram("raise NotImplementedError"),
      expectedOutput: null,
      completionTests: plan.examples.map(([data, expected]) => ({
        input: JSON.stringify(data),
        expectedOutput: JSON.stringify(expected),
      })),
      estimatedMinutes: 24,
    },
  };
}

function langVariation(lang: 0 | 1, input: unknown) {
  return [
    lang
      ? "Thử dữ liệu sau. Dự đoán kết quả và tìm một quy tắc có thể làm kết quả đổi trước khi chạy."
      : "Predict the result for this input. Before running, identify one rule that could change the output.",
    mlFence(JSON.stringify(input), "json"),
  ].join("\n\n");
}

export function modelSectionIntro(key: ModelCaseKey) {
  const section = machineLearningModules.find((item) => item.key === key)!;
  const body = (lang: 0 | 1) =>
    [
      lang ? "## Nội dung phần học" : "## Topics covered",
      section.topics
        .map(
          ({ title }) =>
            `- ${lang ? naturalMachineLearningVietnamese(title[1]) : title[0]}`,
        )
        .join("\n"),
      lang ? "## Tình huống thực hành" : "## Running case",
      lang
        ? "Một nhóm phân tích tín dụng đang thử nghiệm quy trình trên dữ liệu giả lập. Không dùng kết quả để ra quyết định về người vay thật."
        : "A credit analytics team is testing a workflow on synthetic data. Do not use the results for decisions about actual borrowers.",
      mlCasework[key].title[lang] + ". " + caseGoals[key][lang],
      mlCasework[key].limitation[lang],
    ].join("\n\n");
  return {
    type: "LESSON_INTRODUCTION" as const,
    content: body(0),
    contentVi: body(1),
    estimatedMinutes: 8,
  };
}
