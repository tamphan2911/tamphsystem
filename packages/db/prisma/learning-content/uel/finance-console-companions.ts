import { financeCompanion, type Text } from "../coding-companions";
import { financePythonModules } from "./finance-python";

export const financeConsoleStarter =
  'a, b, c = map(int, input().split())\n\n# Calculate answer here.\n\nprint(format(round(answer, 4), ".12g"))\n';

export const financeConsoleExercises = financePythonModules.flatMap(({ key, studio }) =>
  studio.python ? [{
    id: `financial-software-python-${key}-${studio.id}-code`,
    plan: financeCompanion(key, "console-metric"),
    title: studio.title,
    rule: studio.rule,
    inputs: studio.variables,
    interpretation: studio.interpretation,
    solution: studio.python,
    examples: studio.examples.map(([, input]) => ({
      input,
      expected: Number(studio.calculate(...input).toFixed(4)),
    })),
  }] : [],
);

export const financeConsoleStructure: Text = [
  "The browser reads one line into a, b and c, runs your calculation, then prints answer. In the notebook, the sample is already loaded into those three variables. Edit only the calculation cell. Copy the calculation, not the sample assignments, back to Learn.",
  "Trình chạy trên web đọc một dòng vào ba biến a, b, c, thực hiện phần tính rồi in answer. Trong notebook, ô đầu đã gán dữ liệu mẫu cho ba biến. Chỉ sửa ô tính, rồi chép phần tính về Learn; không chép các dòng gán mẫu.",
];
