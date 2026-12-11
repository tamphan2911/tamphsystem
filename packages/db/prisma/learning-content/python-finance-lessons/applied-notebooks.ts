import { practiceLessons, type Inputs } from "../applied-practice";
import { financePractice } from "../finance-practice-units";
import { introCompanion } from "../coding-companions";
import { studioSessions } from "../studios/model";
import {
  financeWalkthroughStudios,
  financeWalkthroughUpdate,
} from "./studio-walkthroughs";

type Text = readonly [en: string, vi: string];
type Trial = { input: string; expectedOutput: string };

type AppliedNotes = {
  fields: Text;
  task: Text;
  explanation: Text;
  extra: readonly [Inputs, Inputs];
};

const notes: Record<string, AppliedNotes> = {
  setup: {
    fields: [
      "opening balance, deposit, withdrawal (whole dong)",
      "số dư đầu, tiền nộp, tiền rút (đồng)",
    ],
    task: [
      "Deposit and withdrawal are nonnegative amounts. Add the deposit, subtract the withdrawal, and deduct a service fee of 3 dong only when the withdrawal is greater than zero. Print the closing balance. It can be negative.",
      "Tiền nộp và tiền rút đều là số không âm. Cộng tiền nộp, trừ tiền rút, rồi trừ phí 3 đồng nếu khoản rút lớn hơn 0. In số dư cuối ngày; số dư có thể âm.",
    ],
    explanation: [
      "Compute the balance before fees. A deposit with no withdrawal still changes the balance, and a withdrawal can leave the account below zero. Do not replace a negative closing balance with zero.",
      "Tính số dư trước phí. Không rút tiền thì vẫn phải cộng tiền nộp. Sau khi rút, số dư có thể âm; không tự thay số dư âm bằng 0.",
    ],
    extra: [
      [150, 22, 0],
      [15, 0, 20],
    ],
  },
  numbers: {
    fields: [
      "share count, price per share in cents, commission rate as a whole percentage",
      "số cổ phiếu, giá mỗi cổ phiếu tính bằng xu, tỷ lệ phí tính theo phần trăm nguyên",
    ],
    task: [
      "All inputs are nonnegative integers. An order with no shares costs zero. For a filled order, multiply shares by unit price, calculate the percentage commission on that gross amount and round it down, then add a fixed 5-cent charge. Print the total cost in cents.",
      "Cả ba đầu vào là số nguyên không âm. Lệnh có số cổ phiếu bằng 0 không mất tiền. Với lệnh đã khớp, lấy số cổ phiếu nhân đơn giá, tính phí theo tỷ lệ trên tổng đó rồi làm tròn xuống. Cộng thêm 5 xu phí cố định và in tổng số tiền phải trả, tính bằng xu.",
    ],
    explanation: [
      "Check the quantity before charging a fixed fee. In a filled order, compute gross * rate // 100, not gross * (rate // 100). A zero rate does not waive the fixed charge.",
      "Kiểm tra số lượng trước khi tính phí cố định. Với lệnh đã khớp, dùng gross * rate // 100, không dùng gross * (rate // 100). Tỷ lệ 0% không làm mất phí cố định.",
    ],
    extra: [
      [0, 99, 3],
      [2, 99, 1],
    ],
  },
  control: {
    fields: [
      "opening balance, first requested amount, second requested amount",
      "số dư đầu, số tiền đề nghị lần một, số tiền đề nghị lần hai",
    ],
    task: [
      "Process both requests in input order. Approve a request only when it is positive and no greater than the current balance. Subtract approved requests immediately. Print the balance after both decisions.",
      "Xét hai khoản theo thứ tự đầu vào. Chỉ chấp nhận khoản dương và không vượt số dư hiện tại. Nếu chấp nhận, trừ ngay khoản đó khỏi số dư. In số dư sau cả hai lần xét.",
    ],
    explanation: [
      "Compare the second request with the updated balance, not the opening amount. Equality is allowed. A negative request must never act like a deposit.",
      "So khoản thứ hai với số dư đã cập nhật, không phải số dư ban đầu. Cho phép chi đúng bằng số dư. Không biến khoản đề nghị âm thành tiền nộp.",
    ],
    extra: [
      [30, 1, 30],
      [40, -5, 40],
    ],
  },
  functions: {
    fields: [
      "first transaction amount, second transaction amount, shared fee cap (whole dong)",
      "giá trị giao dịch thứ nhất, giá trị giao dịch thứ hai, mức phí tối đa dùng chung (đồng)",
    ],
    task: [
      "Write a helper that returns the fee for one transaction: 10% rounded down to whole dong and limited by the supplied cap. Call the helper twice and print the sum of the two returned fees. Do not apply the cap to the sum.",
      "Viết hàm phụ trả về phí cho một giao dịch: 10% làm tròn xuống đến đồng, nhưng không vượt mức tối đa đã cho. Gọi hàm hai lần rồi in tổng hai khoản phí trả về. Không áp mức tối đa lên tổng phí.",
    ],
    explanation: [
      "The helper must return a number, not print it. Apply min separately to each fee. With cap zero the two fees are both zero, even when the transactions are positive.",
      "Hàm phụ phải trả số bằng return, không in trực tiếp. Dùng min cho từng khoản phí. Nếu mức tối đa bằng 0, cả hai khoản phí bằng 0 dù giao dịch có số tiền dương.",
    ],
    extra: [
      [49, 60, 5],
      [80, 60, 0],
    ],
  },
  strings: {
    fields: [
      "numeric ID, gross amount in cents, base fee in cents",
      "mã dạng số, số tiền trước phí tính bằng xu, phí cơ bản tính bằng xu",
    ],
    task: [
      "Create a three-field label separated by |. Format the nonnegative ID to at least four digits and add spaces around the fields. Split and trim the fields; keep the formatted ID as text. Subtract the base fee, then deduct another 2 cents only if the ID does not start with 0. Print the signed net amount.",
      "Tạo nhãn ba trường, ngăn cách bằng |. Định dạng mã không âm thành ít nhất bốn chữ số, rồi chèn khoảng trắng quanh các trường. Tách các trường, bỏ khoảng trắng và giữ mã đã định dạng dưới dạng chuỗi. Trừ phí cơ bản, rồi trừ thêm 2 xu nếu mã không bắt đầu bằng 0. In số tiền ròng, giữ nguyên dấu.",
    ],
    explanation: [
      "Here you create a label from a number; unlike the boundary reading, the ID is not already a string. 04d pads but never truncates. Keep the formatted string through the prefix test.",
      "Ở bài này mã đầu vào là số và bạn phải tạo nhãn, khác với bài trường hợp biên dùng mã đã có sẵn. 04d thêm số 0 nhưng không cắt mã. Giữ mã dưới dạng chuỗi khi kiểm tra ký tự đầu.",
    ],
    extra: [
      [999, 12, 2],
      [1000, 12, 2],
    ],
  },
  lists: {
    fields: [
      "opening balance, credit amount, debit amount",
      "số dư đầu, khoản nộp, khoản rút",
    ],
    task: [
      "Credit and debit are nonnegative amounts. Build a list that starts with the opening balance, then records the balance after the debit, then after the credit. Print the lowest of the three values, even if it is negative.",
      "Khoản nộp và khoản rút đều không âm. Tạo danh sách gồm số dư đầu, số dư sau khi rút, rồi số dư sau khi nộp. In giá trị nhỏ nhất trong ba giá trị, kể cả khi âm.",
    ],
    explanation: [
      "Add the signed movements in order: -debit, then credit. The final balance alone cannot reveal the low point. If the debit is zero, the opening value still belongs in the history.",
      "Cộng từng khoản theo đúng thứ tự: -debit rồi đến credit. Số dư cuối không cho biết mức thấp nhất trong ngày. Nếu khoản rút bằng 0, vẫn giữ số dư đầu trong dãy.",
    ],
    extra: [
      [20, 25, 0],
      [20, 25, 25],
    ],
  },
  files: {
    fields: [
      "signed amount for A, signed amount for B, signed adjustment per valid ID",
      "số tiền có dấu của A, số tiền có dấu của B, mức điều chỉnh có dấu trên mỗi mã hợp lệ",
    ],
    task: [
      "Build a miniature CSV with rows A,first; A,adjustment; B,second; and C,missing (the comma separates ID from amount, and the semicolons mark separate rows). Use csv.reader, keep only the first valid amount per ID, and skip C. Apply the adjustment once to each retained amount, then print the adjusted sum. No external CSV is needed for this lab.",
      "Tạo CSV nhỏ gồm bốn dòng: A,first; A,adjustment; B,second; C,missing. Dấu phẩy ngăn mã và số tiền; dấu chấm phẩy ở đây chỉ dùng để tách các dòng. Dùng csv.reader, giữ số tiền hợp lệ đầu tiên của mỗi mã và bỏ dòng C. Áp mức điều chỉnh một lần cho mỗi dòng giữ lại, rồi in tổng đã điều chỉnh. Bài này không cần tệp CSV bên ngoài.",
    ],
    explanation: [
      "A's second row is a duplicate, not a replacement. The literal missing does not contribute an amount. If both valid amounts are zero, both IDs still receive the adjustment.",
      "Dòng A thứ hai là bản ghi trùng, không thay thế dòng đầu. Chuỗi missing không phải số tiền. Nếu cả hai số tiền hợp lệ đều bằng 0, vẫn điều chỉnh cho đủ hai mã.",
    ],
    extra: [
      [0, 0, 3],
      [10, -10, -3],
    ],
  },
  tkinter: {
    fields: [
      "starting balance, deposit per period, number of periods",
      "số dư ban đầu, tiền nộp mỗi kỳ, số kỳ",
    ],
    task: [
      "All inputs are nonnegative integers. Write a calculation function that runs without a window. In each period, add the deposit, then add 1% of that funded balance rounded down to whole units. Print the balance after the last period. Zero periods leave the starting balance unchanged.",
      "Cả ba đầu vào là số nguyên không âm. Viết hàm tính chạy được mà không mở cửa sổ. Mỗi kỳ, cộng tiền nộp trước rồi cộng lãi 1% trên số dư sau khi nộp, làm tròn xuống đến đơn vị nguyên. In số dư sau kỳ cuối. Nếu số kỳ bằng 0, giữ nguyên số dư ban đầu.",
    ],
    explanation: [
      "The first interest calculation uses the balance after the deposit. The next iteration starts from the resulting balance, including interest. This is not the capstone's annual model.",
      "Lần tính lãi đầu dùng số dư sau khi nộp. Kỳ tiếp theo bắt đầu từ kết quả đã gồm lãi kỳ trước. Quy tắc này không phải mô hình tính theo năm của đồ án.",
    ],
    extra: [
      [95, 5, 1],
      [100, 0, 2],
    ],
  },
};

export type IntroConsoleNotebook = {
  key: string;
  title: Text;
  task: Text;
  format: Text;
  explanation: Text;
  initialCode: string;
  solutionCode: string;
  tests: readonly Trial[];
  priorTests: readonly Trial[];
};

const numericSolution = [
  "if shares == 0:",
  "    print(0)",
  "else:",
  "    gross = shares * price_cents",
  "    commission = gross * percent // 100",
  "    print(gross + commission + 5)",
].join("\n");

const compactOutput = 'print(format(round(answer, 4), ".12g"))';

const studioNotes: Record<string, Text> = {
  "ledger-signed-balances": [
    "The payment is already a positive magnitude. Subtract it once, even when the result is negative. The grader wants closing cash, not the lowest balance during the day.",
    "Khoản chi được nhập dưới dạng số dương. Chỉ trừ một lần, kể cả khi số dư thành âm. Trình chấm cần số dư cuối ngày, không phải mức thấp nhất trong ngày.",
  ],
  "ledger-integer-money": [
    "Convert whole dollars to cents before adding the extra cents. A fee larger than the amount gives a negative net. Print cents, not a dollar label.",
    "Đổi số đô la nguyên sang xu trước khi cộng số xu lẻ. Nếu phí lớn hơn số tiền thì kết quả âm. In số xu, không in chuỗi theo đô la.",
  ],
  "ledger-overdraft-boundary": [
    "Index the fee decision to the balance before fees. Exactly zero is not negative. A withdrawal one unit above the balance is the first case that incurs the fee.",
    "Xét phí dựa trên số dư trước phí. Đúng bằng 0 không phải số âm. Rút vượt số dư một đơn vị là ca đầu tiên phải chịu phí.",
  ],
  "ledger-interest-function": [
    "Convert the annual percentage using division by 100 and the term using months divided by 12. Return interest alone, then let the supplied print line round it.",
    "Chia tỷ lệ phần trăm năm cho 100 và đổi số tháng thành phần của một năm bằng cách chia 12. Chỉ trả về tiền lãi; để dòng in có sẵn làm tròn khi hiển thị.",
  ],
  "ledger-reference-format": [
    "Pad the branch to at least the supplied width and the serial to at least five digits. The separator counts as one character. The grader wants the length, not the reference.",
    "Thêm số 0 để phần mã chi nhánh đạt ít nhất độ rộng đã cho và số thứ tự đạt ít nhất năm chữ số. Dấu gạch ngang tính là một ký tự. Trình chấm cần độ dài, không cần in mã hoàn chỉnh.",
  ],
  "ledger-quote-label": [
    "Add the spread and subtract the discount, keeping all three values in whole basis points. A percentage label is useful for display but is not the requested numeric output.",
    "Cộng biên độ rồi trừ ưu đãi, giữ cả ba giá trị dưới dạng số nguyên theo điểm cơ bản. Chuỗi phần trăm chỉ dùng để hiển thị, không phải kết quả số cần nộp.",
  ],
  "ledger-minimum-cash": [
    "Build the path in the order given; compare the opening value as well as both later balances. This lets a shortfall appear even when the final balance is positive.",
    "Tạo dãy theo đúng thứ tự đầu vào; xét cả số dư đầu lẫn hai số dư sau đó. Bài làm phải thấy lúc thiếu tiền ngay cả khi số dư cuối dương.",
  ],
  "ledger-csv-reconcile": [
    "Subtract payments from receipts before comparing with the statement. The result can be negative, zero, or positive. A zero difference alone does not prove the imported rows were correct.",
    "Lấy tổng thu trừ tổng chi trước khi so với sao kê. Chênh lệch có thể âm, bằng 0 hoặc dương. Chênh lệch bằng 0 chưa chứng minh từng dòng nhập đều đúng.",
  ],
  "ledger-gui-validation": [
    "A valid amount must be positive and must not exceed either balance or allowance. Return the original balance after a rejection. That is a number, not a status label.",
    "Khoản rút hợp lệ phải dương và không vượt cả số dư lẫn hạn mức. Nếu từ chối, trả số dư ban đầu. Kết quả cần là số, không phải nhãn trạng thái.",
  ],
};

export const introAppliedNotebooks: IntroConsoleNotebook[] =
  financePractice.map((unit) => {
    const original = practiceLessons(unit)[2]!;
    const topic = notes[unit.key]!;
    const priorTests = original.completionTests as Trial[];
    const numeric = unit.key === "numbers";
    return {
      key: unit.key + "-applied-lab",
      title: [original.title, original.titleVi!],
      task: topic.task,
      format: [
        `Read three integers on one line in this order: ${topic.fields[0]}. Print only the result, as an integer.`,
        `Đọc ba số nguyên trên một dòng theo thứ tự: ${topic.fields[1]}. Chỉ in kết quả dưới dạng số nguyên, không kèm nhãn.`,
      ],
      explanation: topic.explanation,
      initialCode: original.initialCode!,
      solutionCode: `${unit.vars.join(", ")} = map(int, input().split())\n\n${numeric ? numericSolution : unit.stages[2].code}`,
      priorTests,
      tests: [
        ...priorTests,
        ...topic.extra.map((values) => ({
          input: values.join(" "),
          expectedOutput: String(
            numeric && values[0] === 0 ? 0 : unit.stages[2].solve(...values),
          ),
        })),
      ],
    };
  });

export const introStudioNotebooks: IntroConsoleNotebook[] =
  financeWalkthroughStudios.map((studio) => {
    const original = studioSessions(studio).find(
      (lesson) => lesson.type === "EXERCISE_CODING",
    )!;
    const tests = [
      ...(original.completionTests as Trial[]),
      ...financeWalkthroughUpdate(studio).extraTests,
    ];
    const isCsvSummary = studio.id === "ledger-csv-reconcile";
    return {
      key: studio.id.slice("ledger-".length) + "-studio-code",
      title: [original.title, original.titleVi!],
      task: isCsvSummary
        ? [
            "Start after the CSV import. You receive total receipts, total payments as a positive magnitude, and the net cash from an independent statement, all in thousand VND. Report imported net minus statement net. A positive result means the import overstates net cash. This lab does not read a CSV file.",
            "Bắt đầu sau khi đã đọc CSV. Đầu vào gồm tổng thu, tổng chi ghi dưới dạng số dương và số tiền ròng lấy từ sao kê độc lập, đều tính bằng nghìn đồng. In số ròng của tệp trừ số ròng trên sao kê. Kết quả dương nghĩa là tệp ghi số ròng cao hơn thực tế. Bài này không đọc tệp CSV.",
          ]
        : studio.rule,
      format: [
        `Read three integers on one line: ${studio.variables.map((pair) => pair[0]).join(" / ")}. Assign the result to answer. Keep the supplied print line, which prints just the value rounded to at most four decimal places for these cases.`,
        `Đọc ba số nguyên trên một dòng: ${studio.variables.map((pair) => pair[1]).join(" / ")}. Gán kết quả cho answer. Giữ dòng print có sẵn; với các ca trong bài, dòng này chỉ in giá trị đã làm tròn đến tối đa bốn chữ số thập phân.`,
      ],
      explanation: studioNotes[studio.id]!,
      initialCode: original.initialCode!,
      solutionCode: `a, b, c = map(int, input().split())\n\n${studio.python}\n\n${compactOutput}`,
      tests,
      priorTests: tests,
    };
  });

export const introConsoleNotebooks = [
  ...introAppliedNotebooks,
  ...introStudioNotebooks,
];

export const consoleCompanion = (plan: IntroConsoleNotebook) =>
  introCompanion(plan.key);

export function consoleNotebookProgram(
  plan: IntroConsoleNotebook,
  solution: boolean,
) {
  const source = solution
    ? plan.solutionCode
    : plan.initialCode.replace(/#[^\n]+/, "raise NotImplementedError");
  const rows = source.trimEnd().split("\n");
  return [
    "def run_case(line):",
    "    input = lambda: line",
    ...rows.map((row) => row && "    " + row),
  ].join("\n");
}

export function consolePracticeCases(plan: IntroConsoleNotebook) {
  return (
    "cases = " +
    JSON.stringify(
      plan.tests.map(({ input, expectedOutput }) => [input, expectedOutput]),
    )
  );
}

export const consoleNotebookChecks = [
  "from contextlib import redirect_stdout",
  "from io import StringIO",
  "",
  "for line, expected in cases:",
  "    stream = StringIO()",
  "    try:",
  "        with redirect_stdout(stream):",
  "            run_case(line)",
  "    except NotImplementedError:",
  "        print('TODO')",
  "        break",
  "    actual = stream.getvalue().strip()",
  "    assert actual == expected, (line, actual, expected)",
  "    print(f'{line}: {actual}')",
].join("\n");
