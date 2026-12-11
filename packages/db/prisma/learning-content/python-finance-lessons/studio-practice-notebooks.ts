import { companionLink, introCompanion } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { output, py } from "./shared";
import { studioSolutions } from "./studio-solutions";
import {
  financeWalkthroughStudios,
  financeWalkthroughs,
  financeWalkthroughUpdate,
} from "./studio-walkthroughs";

export type StudioTopic = keyof typeof studioSolutions;
type Text = ReturnType<typeof p>;

const starter: Record<StudioTopic, string> = {
  "ledger-signed-balances":
    "opening = 55\norders = ([100, -70], [-70, 100])\n# TODO: Build a separate path for each order.",
  "ledger-integer-money":
    "orders = [(5, 2, 7), (0, 3, 7)]\n# TODO: Produce gross cents, net cents and the display label.",
  "ledger-overdraft-boundary":
    "opening = 70\nfee = 4\nwithdrawals = [69, 70, 71]\n# TODO",
  "ledger-interest-function":
    "deposits = [(15000, 9, 2), (15000, 9, 0), (1000, 5, 1)]\n# TODO: Return interest, then calculate maturity separately.",
  "ledger-reference-format":
    "rows = [(34, 4, 9), (12345, 4, 90000)]\n# TODO: Pad the fields, then check the actual width.",
  "ledger-quote-label":
    "offers = [(360, 75, 25), (360, 75, 115)]\n# TODO: Compare integer rates and format them for display.",
  "ledger-minimum-cash":
    "schedules = [(60, [-75, 100]), (60, [100, -75]), (25, [10, 30])]\n# TODO: Include the opening balance in every path.",
  "ledger-csv-reconcile":
    "statement = (200, 110)\nimports = [(200, 110), (210, 120)]\n# TODO: Return receipts, payments and net differences.",
  "ledger-gui-validation":
    "balance, limit = 30, 50\nrequests = (30, 0, -10)\n# TODO: Report the decision and resulting balance.",
};

export const studioNotebook = (id: StudioTopic, kind: "workshop" | "trace") =>
  introCompanion(`studio-${id.slice("ledger-".length)}-${kind}`);

const bilingual = (render: (lang: 0 | 1) => string) => p(render(0), render(1));

export const studioWorkshopNotebooks = financeWalkthroughStudios.map(
  (studio) => {
    const id = studio.id as StudioTopic;
    const walkthrough = financeWalkthroughs[id];
    const { python, lab, practice } = financeWalkthroughUpdate(studio);
    const solution = studioSolutions[id];
    const practiceBody = (lang: 0 | 1) => {
      const beforeCheck = (lang ? practice.contentVi : practice.content).split(
        "\n\n::end-reading-answer\n\n",
      )[1]!;
      return [
        independentPractice(
          [
            p(
              walkthrough.task[0] +
                "\n\n" +
                companionLink(studioNotebook(id, "workshop"), 0),
              walkthrough.task[1] +
                "\n\n" +
                companionLink(studioNotebook(id, "workshop"), 1),
            ),
            bilingual((locale) =>
              [
                walkthrough.answer[locale],
                py(solution.code).trim(),
                output(solution.output).trim(),
                companionLink(studioNotebook(id, "workshop"), locale, true),
              ].join("\n\n"),
            ),
          ],
          lang,
        ),
        beforeCheck,
      ].join("\n\n");
    };
    return {
      id,
      title: studio.title,
      predict: walkthrough.predict,
      read: walkthrough.read,
      task: walkthrough.task,
      answer: walkthrough.answer,
      starter: starter[id],
      solution,
      python,
      expected: walkthrough.outputs.join("\n"),
      header: p(
        "The first code cell reproduces the three tabs of the interactive lab. Use the second code cell to solve the workshop, which uses different inputs.",
        "Ô mã đầu tái hiện ba thẻ của bài tương tác. Dùng ô mã thứ hai để làm bài thực hành với dữ liệu khác.",
      ),
      original: { lab, practice },
      renderPractice: practiceBody,
      renderLab: (lang: 0 | 1) =>
        [
          lang ? lab.contentVi : lab.content,
          lang
            ? `${companionLink(studioNotebook(id, "workshop"), lang)} để chạy lại ba thẻ. Bài thực hành nằm trong ô mã riêng của cùng notebook.`
            : `${companionLink(studioNotebook(id, "workshop"), lang)} to rerun the three tabs. The same notebook has a separate cell for the workshop.`,
        ].join("\n\n"),
      variables: studio.variables,
      example: studio.examples[1],
      codeBody: studio.python!,
      sampleValue: studio.calculate(...studio.examples[1][1]),
    };
  },
);

type TraceNotes = {
  lesson: Text;
  transfer: Text;
  explanation: Text;
};

const traceNotes: Record<StudioTopic, TraceNotes> = {
  "ledger-signed-balances": {
    lesson: p(
      "A receipt is a positive input and the payment is a positive magnitude to subtract. Closing cash does not capture the timing of the two movements. Check the payment's effect separately before relying on the closing figure.",
      "Khoản thu và khoản chi đều nhập dưới dạng số dương; trong phép tính phải trừ khoản chi. Số dư chốt ngày không cho biết khoản nào xảy ra trước. Hãy kiểm tra riêng tác động của khoản chi trước khi dựa vào số dư cuối.",
    ),
    transfer: p(
      "Run opening 55, receipt 30 and payment 70. Then change only the payment to 100 and check that the new close is negative. In a separate line of work, use the order 'pay first, receive later' to show the temporary low point in the first case.",
      "Chạy với số dư đầu 55, thu 30 và chi 70. Sau đó chỉ đổi khoản chi thành 100 và kiểm tra số dư cuối chuyển sang âm. Thử tính riêng số dư thấp nhất trong ca đầu nếu chi trước, thu sau.",
    ),
    explanation: p(
      "The first close is 15; paying 100 instead leaves -15. In the first case, paying 70 before the receipt reaches -15 before recovering to 15.",
      "Ca đầu chốt ở 15; nếu chi 100 thì chốt ở -15. Ở ca đầu, nếu chi 70 trước khi thu, số dư có lúc xuống -15 rồi mới lên 15.",
    ),
  },
  "ledger-integer-money": {
    lesson: p(
      "Use one unit for the arithmetic: cents. Multiplying the whole-dollar input by 100 converts that field. The other two fields are already cents. Format a dollar label only after finding the numeric result.",
      "Dùng cùng một đơn vị trong phép tính: xu. Nhân phần đô la nguyên với 100 để đổi sang xu. Hai trường còn lại đã tính bằng xu. Chỉ tạo nhãn theo đô la sau khi tính ra kết quả số.",
    ),
    transfer: p(
      "Trace 9 dollars plus 4 cents with a 27-cent fee. Print the net in cents, then print a dollar label separately. Repeat for zero dollars and 3 cents with a 7-cent fee; keep the negative sign.",
      "Theo dõi khoản 9 đô la 4 xu với phí 27 xu. In số xu thực nhận rồi in riêng nhãn theo đô la. Thử thêm khoản 0 đô la 3 xu với phí 7 xu; giữ dấu âm.",
    ),
    explanation: p(
      "The first numeric result is 877 cents, displayed as 8.77 dollars. The second is -4 cents, displayed as -0.04 dollars. The display changes, not the amount.",
      "Kết quả số đầu tiên là 877 xu, hiển thị thành 8,77 đô la. Kết quả sau là -4 xu, hiển thị thành -0,04 đô la. Giá trị tiền không đổi khi đổi cách hiển thị.",
    ),
  },
  "ledger-overdraft-boundary": {
    lesson: p(
      "This policy allows the withdrawal, then charges a fee if the balance before the fee is strictly negative. Testing only an overdraft cannot distinguish < from <=.",
      "Quy tắc này cho thực hiện khoản rút, sau đó mới tính phí nếu số dư trước phí nhỏ hơn 0. Chỉ thử trường hợp thấu chi sẽ không phân biệt được < và <=.",
    ),
    transfer: p(
      "With starting cash of 100 and a fee of 7, run withdrawals of 99, 100 and 101. Assert all three balances. Then change the comparison to <= and identify the affected case.",
      "Với số dư đầu 100 và phí 7, thử rút 99, 100 và 101. Dùng assert kiểm tra cả ba số dư. Sau đó đổi phép so sánh thành <= và xác định ca bị ảnh hưởng.",
    ),
    explanation: p(
      "The results are 1, 0 and -8. The <= version wrongly charges 7 when the withdrawal exactly equals the starting cash.",
      "Ba kết quả là 1, 0 và -8. Nếu dùng <=, chương trình thu nhầm phí 7 khi số tiền rút đúng bằng số dư đầu.",
    ),
  },
  "ledger-interest-function": {
    lesson: p(
      "The function returns interest, not the value at maturity. Convert the annual percentage to a fraction and the term to years. Then multiply by principal. This is simple interest, without compounding.",
      "Hàm trả tiền lãi, không trả tổng tiền đáo hạn. Đổi tỷ lệ phần trăm năm sang dạng tỷ lệ, đổi số tháng sang số năm rồi nhân với tiền gốc. Bài này tính lãi đơn, không tính lãi kép.",
    ),
    transfer: p(
      "Test 6,000 thousand VND at 4% for nine months and for zero months. Print interest and maturity amount separately. Assert the returned interest and show what the caller adds.",
      "Thử gửi 6 triệu đồng với lãi suất năm 4% trong chín tháng và trong 0 tháng. In riêng tiền lãi và tiền đáo hạn. Dùng assert kiểm tra tiền lãi hàm trả về, rồi chỉ ra nơi gọi phải cộng số nào.",
    ),
    explanation: p(
      "Nine months earns 180 thousand VND. The caller adds 6,000 to get 6,180, while a zero-month term earns zero.",
      "Chín tháng cho 180 nghìn đồng tiền lãi. Nơi gọi cộng thêm 6.000 nghìn tiền gốc để được 6.180 nghìn; kỳ hạn 0 tháng không sinh lãi.",
    ),
  },
  "ledger-reference-format": {
    lesson: p(
      "Apply width rules to individual fields. A minimum width tells Python how much to pad a short field, not how to shorten a long one. Include the separator in the length.",
      "Áp độ rộng cho từng trường. Độ rộng tối thiểu cho biết cần đệm bao nhiêu ký tự khi trường quá ngắn, không yêu cầu cắt chuỗi dài. Khi tính độ dài, tính cả dấu phân cách.",
    ),
    transfer: p(
      "Format branch 82 at width four and serial 19 at minimum width five. Print the reference and its length. Then change the branch to 12882, keeping both width rules unchanged.",
      "Định dạng mã chi nhánh 82 với độ rộng bốn ký tự và số thứ tự 19 với ít nhất năm ký tự. In mã đầy đủ và độ dài. Sau đó đổi mã chi nhánh thành 12882, giữ nguyên hai độ rộng.",
    ),
    explanation: p(
      "The first result is 0082-00019 with length 10. The longer branch remains 12882, giving 12882-00019 with length 11.",
      "Kết quả đầu là 0082-00019, dài 10 ký tự. Mã dài hơn vẫn là 12882, nên 12882-00019 có 11 ký tự.",
    ),
  },
  "ledger-quote-label": {
    lesson: p(
      "Work in integer basis points for rate calculations. Divide by 100 to display a percentage. Use 100 basis points per percentage point when interpreting changes.",
      "Tính lãi suất bằng số nguyên theo điểm cơ bản. Chia cho 100 khi hiển thị dưới dạng phần trăm. Khi diễn giải thay đổi, 100 điểm cơ bản bằng một điểm phần trăm.",
    ),
    transfer: p(
      "Start with benchmark 260, spread 85 and discount 20. Keep the stored quote and print a percent label. Increase only the discount to 35; print the difference between the integer quotes before formatting it.",
      "Dùng lãi suất tham chiếu 260, biên độ 85 và ưu đãi 20. Giữ kết quả số rồi in nhãn phần trăm. Chỉ tăng ưu đãi lên 35; tính và in chênh lệch giữa hai giá trị nguyên trước khi định dạng.",
    ),
    explanation: p(
      "The rates are 325 and 310 basis points, displayed as 3.25% and 3.10%. The change is -15 basis points, or -0.15 percentage points.",
      "Hai mức là 325 và 310 điểm cơ bản, hiển thị 3,25% và 3,10%. Chênh lệch là -15 điểm cơ bản, tức giảm 0,15 điểm phần trăm.",
    ),
  },
  "ledger-minimum-cash": {
    lesson: p(
      "Treat signed flows as changes and the running balance as a stock. The minimum must include the opening snapshot. Shortfall is the distance below zero, while a minimum can remain positive.",
      "Dòng tiền có dấu là mức thay đổi, còn số dư lũy kế là số tiền đang có. Khi tìm mức thấp nhất phải xét cả số dư đầu. Phần thiếu là số tiền cần bù để trở về 0; số dư thấp nhất vẫn có thể dương.",
    ),
    transfer: p(
      "Run the path from 60, then -75 and +40. Print the path, the minimum, and the final balance. Reverse the two flows and compare the minima while holding the closing balance fixed.",
      "Bắt đầu ở 60, sau đó cộng -75 và +40. In dãy số dư, mức thấp nhất và số dư cuối. Đảo thứ tự hai dòng tiền rồi so sánh hai mức thấp nhất khi số dư cuối không đổi.",
    ),
    explanation: p(
      "Paying first gives [60, -15, 25] and requires funding of 15. Receiving first gives [60, 100, 25], a minimum of 25, and the same close.",
      "Chi trước cho [60, -15, 25] và cần bù 15. Thu trước cho [60, 100, 25], mức thấp nhất là 25, còn số dư cuối vẫn như cũ.",
    ),
  },
  "ledger-csv-reconcile": {
    lesson: p(
      "The independent control total comes from a statement or another source. Compare imported receipts minus imported payments with that control. A zero gap does not prove individual rows are right.",
      "Số đối chiếu độc lập đến từ sao kê hoặc nguồn khác. Lấy tổng thu trừ tổng chi trong bản nhập rồi so với số đối chiếu. Chênh lệch bằng 0 không chứng minh từng dòng đều đúng.",
    ),
    transfer: p(
      "Use imported receipts 600, payments 425, and independent net 190. Print the signed gap. Then add 20 to both import totals and check whether the gap changes. Do not download a CSV: these inputs are already totals.",
      "Dùng tổng thu nhập 600, tổng chi 425 và số ròng đối chiếu 190. In chênh lệch có dấu. Sau đó cộng 20 vào cả tổng thu và tổng chi rồi kiểm tra chênh lệch có đổi không. Không cần tải CSV vì đầu vào đã là số tổng hợp.",
    ),
    explanation: p(
      "Both imports give 175 net and a gap of -15. The equal changes cancel, so inspect receipts, payments and row-level controls separately.",
      "Hai lần đều có số ròng 175 và chênh lệch -15. Hai thay đổi bằng nhau triệt tiêu nhau, nên cần kiểm tra riêng tổng thu, tổng chi và từng dòng.",
    ),
  },
  "ledger-gui-validation": {
    lesson: p(
      "Check three conditions before subtracting: the amount is positive, it does not exceed the balance, and it does not exceed the allowance. A rejection preserves the balance. Test the rule without Tkinter first.",
      "Trước khi trừ tiền, kiểm tra ba điều kiện: khoản rút dương, không vượt số dư và không vượt hạn mức. Nếu từ chối, giữ nguyên số dư. Hãy thử quy tắc này mà chưa cần mở Tkinter.",
    ),
    transfer: p(
      "Start each trial with balance 100 and allowance 50. Ask for 65, exactly 50, and -1. Print each resulting balance and check that the negative amount cannot add to the balance.",
      "Mỗi lần thử đều bắt đầu với số dư 100 và hạn mức 50. Lần lượt thử rút 65, đúng 50 và -1. In số dư của từng lần và kiểm tra khoản âm không làm tăng số dư.",
    ),
    explanation: p(
      "The balances are 100, 50 and 100. The first request fails the allowance check, the second is valid, and the third fails the positivity check.",
      "Ba số dư là 100, 50 và 100. Khoản đầu vượt hạn mức; khoản thứ hai hợp lệ; khoản cuối không dương nên bị từ chối.",
    ),
  },
};

const additional: Record<
  StudioTopic,
  {
    cases: readonly (readonly [readonly number[], number])[];
    code?: string;
    output: string;
  }
> = {
  "ledger-signed-balances": {
    cases: [
      [[55, 30, 70], 15],
      [[55, 30, 100], -15],
    ],
    code: "opening, receipt, payment = cases[0][0]\nprint(min(opening, opening - payment, opening - payment + receipt))",
    output: "15\n-15\n-15",
  },
  "ledger-integer-money": {
    cases: [
      [[9, 4, 27], 877],
      [[0, 3, 7], -4],
    ],
    code: 'for cents in results:\n    sign = "-" if cents < 0 else ""\n    whole, remainder = divmod(abs(cents), 100)\n    print(f"{sign}{whole}.{remainder:02d}")',
    output: "877\n-4\n8.77\n-0.04",
  },
  "ledger-overdraft-boundary": {
    cases: [
      [[100, 99, 7], 1],
      [[100, 100, 7], 0],
      [[100, 101, 7], -8],
    ],
    code: "assert (100 - 100) - (7 if 100 - 100 <= 0 else 0) == -7",
    output: "1\n0\n-8",
  },
  "ledger-interest-function": {
    cases: [
      [[6000, 4, 9], 180],
      [[6000, 4, 0], 0],
    ],
    code: "print(6000 + interest(6000, 4, 9), 6000 + interest(6000, 4, 0))",
    output: "180\n0\n6180.0 6000.0",
  },
  "ledger-reference-format": {
    cases: [
      [[82, 4, 19], 10],
      [[12882, 4, 19], 11],
    ],
    code: 'for branch in (82, 12882):\n    print(str(branch).zfill(4) + "-" + str(19).zfill(5))',
    output: "10\n11\n0082-00019\n12882-00019",
  },
  "ledger-quote-label": {
    cases: [
      [[260, 85, 20], 325],
      [[260, 85, 35], 310],
    ],
    code: 'before, after = results\nprint(f"{before / 100:.2f}%", f"{after / 100:.2f}%")\nprint(after - before)',
    output: "325\n310\n3.25% 3.10%\n-15",
  },
  "ledger-minimum-cash": {
    cases: [
      [[60, -75, 40], -15],
      [[60, 40, -75], 25],
    ],
    code: "for flows in ([-75, 40], [40, -75]):\n    path = [60]\n    for flow in flows:\n        path.append(path[-1] + flow)\n    print(path, min(path), path[-1])",
    output: "-15\n25\n[60, -15, 25] -15 25\n[60, 100, 25] 25 25",
  },
  "ledger-csv-reconcile": {
    cases: [
      [[600, 425, 190], -15],
      [[620, 445, 190], -15],
    ],
    output: "-15\n-15",
  },
  "ledger-gui-validation": {
    cases: [
      [[100, 65, 50], 100],
      [[100, 50, 50], 50],
      [[100, -1, 50], 100],
    ],
    output: "100\n50\n100",
  },
};

export const studioTraceNotebooks = studioWorkshopNotebooks.map((plan) => {
  const note = traceNotes[plan.id];
  const attempts = additional[plan.id];
  const worked = `a, b, c = ${plan.example[1].join(", ")}\n${plan.codeBody}\nprint(format(round(answer, 4), ".12g"))`;
  const answer = [
    `cases = ${JSON.stringify(attempts.cases)}`,
    "results = []",
    "for (a, b, c), expected in cases:",
    ...plan.codeBody.split("\n").map((line) => line && "    " + line),
    "    assert answer == expected",
    "    results.append(answer)",
    '    print(format(round(answer, 4), ".12g"))',
    attempts.code && "\n" + attempts.code,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
  const starterCode = `cases = ${JSON.stringify(attempts.cases.map(([input]) => input))}\n# TODO: Run each case and compare the outputs.`;
  const example = (lang: 0 | 1) =>
    plan.example[0][lang] +
    ": " +
    plan.variables
      .map((label, i) => `${label[lang]} = ${plan.example[1][i]}`)
      .join("; ") +
    ".";
  return {
    id: plan.id,
    title: plan.title,
    notes: note.lesson,
    task: note.transfer,
    explanation: note.explanation,
    example,
    worked,
    expected: String(Number(plan.sampleValue.toFixed(4))),
    starter: starterCode,
    solution: { code: answer, output: attempts.output },
    render: (lang: 0 | 1) =>
      [
        lang ? "## Quy tắc cần theo dõi" : "## What to trace",
        note.lesson[lang],
        lang ? "## Chạy ví dụ" : "## Run the example",
        example(lang),
        py(worked).trim(),
        independentPractice(
          [
            p(
              note.transfer[0] +
                "\n\n" +
                companionLink(studioNotebook(plan.id, "trace"), 0),
              note.transfer[1] +
                "\n\n" +
                companionLink(studioNotebook(plan.id, "trace"), 1),
            ),
            bilingual((locale) =>
              [
                note.explanation[locale],
                py(answer).trim(),
                output(attempts.output).trim(),
                companionLink(studioNotebook(plan.id, "trace"), locale, true),
              ].join("\n\n"),
            ),
          ],
          lang,
        ),
        lang
          ? "**Tự kiểm tra:** chạy lại ví dụ ở đầu bài. Câu hỏi bên dưới dùng đúng bộ dữ liệu của ví dụ, không dùng bộ số trong bài tự luyện."
          : "**Self-check:** rerun the worked example above. The question below uses those inputs, not the separate practice data.",
      ].join("\n\n"),
  };
});
