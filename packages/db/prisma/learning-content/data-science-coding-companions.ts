import { example } from "./applied-practice";
import { companionLink, type Text } from "./coding-companions";
import { dataSciencePractice } from "./data-science-practice-units";
import { node, p, type ReadingFigure } from "./lesson-figures/model";
import { scienceStudios } from "./studios/data-science";
import { consoleStudioExercise, financeConsoleStarter, financeConsoleStructure, renderMetricPractice } from "./uel/finance-console-companions";

const flows: Record<string, readonly [Text, Text, Text]> = {
  profile: [
    p("Three readings in input order", "Ba giá trị theo thứ tự đầu vào"),
    p("Filter out -1; retain valid zeros", "Loại -1 và giữ số 0 hợp lệ"),
    p("Calculate the spread or handle an empty list", "Tính khoảng biến thiên hoặc xử lý danh sách rỗng"),
  ],
  numpy: [
    p("Two readings, their sum, and the threshold", "Hai giá trị, tổng của chúng và ngưỡng"),
    p("Build an inclusive Boolean mask", "Tạo mặt nạ Boolean, tính cả hai cận"),
    p("Sum the selected values", "Cộng các giá trị được chọn"),
  ],
  pandas: [
    p("Read each amount with its group label", "Đọc từng giá trị cùng nhãn nhóm"),
    p("Skip invalid values and update group totals", "Bỏ giá trị không hợp lệ và cộng dồn theo nhóm"),
    p("Subtract the South total from the North total", "Lấy tổng nhóm Bắc trừ tổng nhóm Nam"),
  ],
  audit: [
    p("Read the three measurements", "Đọc ba giá trị đo"),
    p("Exclude -1 and count the remaining values", "Loại -1 rồi đếm các giá trị còn lại"),
    p("Suppress below two; otherwise round the mean down", "Ẩn kết quả nếu còn dưới hai giá trị; nếu đủ, làm tròn trung bình xuống"),
  ],
};

const figureId = (key: string) => "python-data-science-structure-" + key;
export const legacyScienceHelloStarter = 'def say_hello():\n    # Write code to print "Hello World!"\n    pass\n\nsay_hello()';
export const legacyScienceHelloPlan = { course: "python-data-science", stem: "first-program", base: "ipynb" };
export const legacyScienceHelloTask: Text = [
  "Complete say_hello() so calling it prints exactly Hello World! on one line. Keep the call after the function definition.",
  "Hoàn thành hàm say_hello() để khi gọi hàm, chương trình in đúng Hello World! trên một dòng. Giữ lệnh gọi hàm ở sau phần định nghĩa.",
];
const legacyScienceHelloExplanation: Text = [
  "Defining the function does not print anything. The call runs its indented body; print writes the exact text followed by a newline.",
  "Khi định nghĩa hàm, chương trình chưa in gì. Lệnh gọi chạy thân hàm đã thụt lề; print in đúng chuỗi rồi xuống dòng.",
];

export function renderLegacyScienceHello(initialCode: string | null, body: string | null, lang: 0 | 1) {
  if (body?.trim() || initialCode !== legacyScienceHelloStarter) return;
  return [
    "::reading-figure " + figureId("hello"),
    legacyScienceHelloTask[lang],
    companionLink(legacyScienceHelloPlan, lang),
    "::reading-answer",
    legacyScienceHelloExplanation[lang],
    companionLink(legacyScienceHelloPlan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}
export const scienceStudioCoding = scienceStudios.flatMap((module) =>
  module.flatMap((studio) =>
    consoleStudioExercise(studio, { course: "python-data-science", stem: studio.id, base: "ipynb" }, ""),
  ),
);
export const scienceCodingPlans = dataSciencePractice.map((unit) => {
  const id = "python-data-science-" + unit.key + "-applied-lab";
  const cases = [unit.cases(1), unit.boundary, unit.cases(9)];
  return {
    id,
    unit,
    starter: unit.vars.join(", ") + " = map(int, input().split())\n\n# Compute and print the result.\n",
    flow: flows[unit.key]!,
    plan: { course: "python-data-science", stem: unit.key + "-lab", base: "ipynb" },
    cases: cases.map((input) => ({ input, expected: Number(example(unit, 2, input).answer) })),
  };
});

export const scienceCodingFigures = Object.fromEntries(
  scienceCodingPlans.map((task): [string, ReadingFigure] => [
    figureId(task.unit.key), {
      kind: "flow",
      title: p("How the program is organized", "Cách tổ chức chương trình"),
      caption: task.unit.stages[2].explain,
      steps: task.flow.map((step, i) => node(
        [p("Read", "Đọc đầu vào"), p("Transform", "Xử lý"), p("Report", "In kết quả")][i]!, step,
      )),
      inline: true,
      target: { id: task.id },
    },
  ]),
);
scienceCodingFigures[figureId("hello")] = {
  kind: "flow",
  title: p("Define the function before calling it", "Định nghĩa hàm trước khi gọi"),
  caption: legacyScienceHelloExplanation,
  steps: [
    node(p("Define", "Định nghĩa"), p("The indented lines form the function body.", "Các dòng thụt lề là thân hàm.")),
    node(p("Call", "Gọi hàm"), p("say_hello() runs that body.", "say_hello() thực thi thân hàm.")),
    node(p("Print", "In kết quả"), p("Check the exact capitalization and punctuation.", "Kiểm tra chính xác chữ hoa, chữ thường và dấu chấm than.")),
  ],
  inline: true,
  target: { suffix: "first-program" },
};

export function renderScienceCodingTask(id: string, initialCode: string | null, body: string, lang: 0 | 1) {
  const studioId = /-study-studios-v1-(ds-[a-z0-9-]+)$/.exec(id)?.[1];
  if (studioId) {
    const studio = scienceStudioCoding.find((task) => task.id === studioId);
    if (studio && initialCode === financeConsoleStarter && body.includes(studio.rule[lang])) return [
      lang ? "## Cấu trúc mã" : "## Code structure",
      financeConsoleStructure[lang],
      body,
      companionLink(studio.plan, lang),
      "::reading-answer",
      studio.interpretation[lang],
      companionLink(studio.plan, lang, true),
      "::end-reading-answer",
    ].join("\n\n");
    return renderMetricPractice(scienceStudioCoding, studioId, body, lang);
  }
  const task = scienceCodingPlans.find((entry) => entry.id === id);
  if (!task || initialCode !== task.starter || !body.includes(task.unit.labGoal[lang])) return;
  return [
    "::reading-figure " + figureId(task.unit.key),
    body,
    companionLink(task.plan, lang),
    "::reading-answer",
    task.unit.stages[2].explain[lang],
    companionLink(task.plan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}
