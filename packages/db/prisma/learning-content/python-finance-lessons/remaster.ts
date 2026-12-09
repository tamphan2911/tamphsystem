import { independentPractice } from "../reading-structure";
import { ledgerCases, py4eRoot, type LedgerKey } from "./remaster-cases";
import { output, py, type Lesson } from "./shared";

export const beginnerPythonCourseId = "introduction-to-python-in-finance";
export const beginnerPythonModules = Object.keys(ledgerCases) as LedgerKey[];
export const ledgerRoles = ["intro", "worked", "submit"] as const;

const asPython = (lines: string) =>
  ["def solve(data):", ...lines.split("\n").map((line) => `    ${line}`)].join(
    "\n",
  );
const jsonLiteral = (value: unknown) =>
  `json.loads(${JSON.stringify(JSON.stringify(value))})`;
const renderValue = (value: unknown) => JSON.stringify(value);
const io = "\n\ndata = json.loads(input())\nprint(json.dumps(solve(data)))";

export const ledgerCode = (body: string) =>
  `import json\n\n${asPython(body)}${io}`;
export const ledgerFunction = (body: string) => py(asPython(body)).trim();

function readableOutput(value: unknown) {
  return Array.isArray(value) ? `[${value.join(", ")}]` : renderValue(value);
}

function exampleInput(input: unknown) {
  if (typeof input === "string" && input.includes("\n"))
    return `\x60\x60\x60csv\n${input}\n\x60\x60\x60`;
  return `\x60${renderValue(input)}\x60`;
}

export function beginnerPythonLedger(key: LedgerKey): Lesson[] {
  const plan = ledgerCases[key];
  const [sample, sampleOutput] = plan.cases[0];
  const [variation, variationOutput] = plan.cases[1];
  const reference = new URL(plan.reading[1], py4eRoot).href;
  const reading = (lang: 0 | 1) =>
    `${plan.reading[0][lang]} ${lang ? "(tiếng Anh)" : "(English)"}. [Source](${reference})`;
  const lesson = (
    role: (typeof ledgerRoles)[number],
    type: Lesson["type"],
    time: number,
    en: string,
    vi: string,
    body: (lang: 0 | 1) => string,
  ): Lesson => ({
    key: `ledger-${role}-v1`,
    type,
    title: en,
    titleVi: vi,
    estimatedMinutes: time,
    content: body(0),
    contentVi: body(1),
  });
  return [
    lesson(
      "intro",
      "LESSON_INTRODUCTION",
      5,
      `Section introduction: ${plan.topics[0]}`,
      `Giới thiệu: ${plan.topics[1]}`,
      (lang) =>
        [
          lang ? "## Nội dung phần học" : "## Topics covered",
          plan.topics[lang],
          lang ? "## Tình huống ở quầy giao dịch" : "## Branch ledger case",
          plan.contract[lang],
          lang
            ? "Bạn sẽ đọc một ví dụ, kiểm tra một trường hợp dễ sai rồi nộp hàm Python. Hàm phải dùng được với dữ liệu khác, không chỉ cho ra đúng kết quả ở dòng mẫu."
            : "You will trace a worked example, check a boundary, then submit a Python function. It must work on new inputs, not just the example.",
        ].join("\n\n"),
    ),
    lesson("worked", "LESSON_TEXT", 12, plan.title[0], plan.title[1], (lang) =>
      [
        lang ? "## Yêu cầu và đơn vị" : "## Task and units",
        plan.contract[lang],
        lang ? "## Đầu vào mẫu" : "## Sample input",
        exampleInput(sample),
        lang ? "## Theo dõi từng bước" : "## Trace the example",
        plan.explanation[lang],
        py(
          `import json\n\n${asPython(plan.solution)}\n\nexample = ${jsonLiteral(sample)}\nprint(json.dumps(solve(example)))`,
        ),
        output(readableOutput(sampleOutput)),
        lang ? "## Trường hợp dễ sai" : "## Boundary to check",
        plan.boundary[lang],
        independentPractice(
          [
            [
              `Replace the sample input with the following data. Predict the result before running.\n\n${exampleInput(variation)}`,
              `Thay đầu vào mẫu bằng dữ liệu sau. Dự đoán kết quả trước khi chạy.\n\n${exampleInput(variation)}`,
            ],
            [
              `Expected Python output: \`${readableOutput(variationOutput)}\`.`,
              `Kết quả Python cần in: \`${readableOutput(variationOutput)}\`.`,
            ],
          ],
          lang,
        ),
        reading(lang),
      ].join("\n\n"),
    ),
    {
      ...lesson(
        "submit",
        "EXERCISE_CODING",
        17,
        `Submit Python: ${plan.title[0].toLowerCase()}`,
        `Nộp mã Python: ${plan.title[1][0]!.toLowerCase()}${plan.title[1].slice(1)}`,
        (lang) =>
          [
            plan.contract[lang],
            lang
              ? "Viết phần thân hàm `solve(data)`. Giữ nguyên hai dòng đọc dữ liệu và in kết quả ở cuối đoạn mã. Hệ thống chuyển dữ liệu đầu vào từ JSON thành giá trị Python trước khi gọi hàm."
              : "Complete the body of `solve(data)`. Leave the input and print lines at the bottom unchanged. The starter parses JSON into Python values before calling your function.",
            lang ? "## Dữ liệu mẫu để chạy thử" : "## Sample program input",
            `\x60\x60\x60json\n${JSON.stringify(sample)}\n\x60\x60\x60`,
            lang ? "## Kết quả" : "## Expected output",
            output(readableOutput(sampleOutput)),
            lang
              ? "Nhập dữ liệu mẫu vào ô **Dữ liệu đầu vào** để chạy thử. Khi chọn **Kiểm thử bài làm**, hệ thống sẽ chạy mã của bạn với nhiều bộ dữ liệu."
              : "Enter the sample in **Program input** for a trial run. **Check solution** runs your program on several different inputs.",
          ].join("\n\n"),
      ),
      codingLanguage: "python",
      initialCode: ledgerCode("raise NotImplementedError"),
      completionTests: plan.cases.map(([input, expected]) => ({
        input: renderValue(input),
        expectedOutput: readableOutput(expected),
      })),
    },
  ];
}
