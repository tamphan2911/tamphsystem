import { companionLink, financeCompanion, type Text } from "../coding-companions";
import { studioNumber, studioSessions, type Studio } from "../studios/model";
import { financePythonModules } from "./finance-python";

export const financeConsoleStarter =
  'a, b, c = map(int, input().split())\n\n# Calculate answer here.\n\nprint(format(round(answer, 4), ".12g"))\n';

export function consoleStudioExercise(
  studio: Studio,
  plan: ReturnType<typeof financeCompanion>,
  prefix: string,
) {
  if (!studio.python) return [];
  return [{
    id: prefix + studio.id + "-code",
    practiceId: prefix + studio.id + "-practice",
    plan,
    title: studio.title,
    rule: studio.rule,
    inputs: studio.variables,
    interpretation: studio.interpretation,
    result: studio.result,
    originalPractice: studioSessions(studio).find(({ key }) => key === studio.id + "-practice"),
    solution: studio.python,
    examples: studio.examples.map(([, input]) => ({
      input,
      expected: Number(studio.calculate(...input).toFixed(4)),
    })),
  }];
}

export const financeConsoleExercises = financePythonModules.flatMap(({ key, studio }) =>
  consoleStudioExercise(studio, financeCompanion(key, "console-metric"), "financial-software-python-" + key + "-"),
);

export const financeConsoleStructure: Text = [
  "The browser reads one line into a, b and c, runs your calculation, then prints answer. In the notebook, the sample is already loaded into those three variables. Edit only the calculation cell. Copy the calculation, not the sample assignments, back to Learn.",
  "Trình chạy trên web đọc một dòng vào ba biến a, b, c, thực hiện phần tính rồi in answer. Trong notebook, ô đầu đã gán dữ liệu mẫu cho ba biến. Chỉ sửa ô tính, rồi chép phần tính về Learn; không chép các dòng gán mẫu.",
];

export function renderFinanceMetricPractice(id: string, body: string, lang: 0 | 1) {
  return renderMetricPractice(financeConsoleExercises, id, body, lang);
}

export function renderMetricPractice(tasks: ReturnType<typeof consoleStudioExercise>, id: string, body: string, lang: 0 | 1) {
  const task = tasks.find((exercise) => exercise.practiceId === id);
  if (!task || body !== (lang ? task.originalPractice?.contentVi : task.originalPractice?.content)) return;
  const caseHeader = body.split("\n\n").slice(0, 2).join("\n\n");
  const sample = task.examples[2]!;
  return [
    lang ? "## Cấu trúc mã" : "## Code structure",
    lang
      ? "Ô đầu gán ba đầu vào cho a, b và c. Ô thứ hai tính answer; ô cuối in kết quả. Dùng tên biến thay vì đưa số mẫu thẳng vào công thức."
      : "The first cell assigns the three inputs to a, b and c. The second calculates answer; the last prints it. Use the variable names in your formula instead of hard-coding the sample values.",
    caseHeader,
    lang
      ? "Tải notebook, chọn trường hợp 3 trong ô đầu, rồi viết phép tính Python trong ô thứ hai. Ghi giá trị, đơn vị và một điều không thể kết luận chỉ từ kết quả này."
      : "Open the notebook, select case 3 in the first cell, then write the Python calculation in the second cell. Record the value, its units, and one thing the result alone cannot tell you.",
    task.rule[lang],
    companionLink(task.plan, lang),
    "::reading-answer",
    task.result[lang] + ": **" + studioNumber(sample.expected, lang) + "**. " + task.interpretation[lang],
    companionLink(task.plan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}
