import { companionLink } from "../coding-companions";
import { independentPractice } from "../reading-structure";
import { pair as p } from "../studios/model";
import { readingNotebook } from "./notebook-reading";
import { output, py } from "./shared";
import type { StudioTopic } from "./studio-practice-notebooks";
import { financeWalkthroughStudios } from "./studio-walkthroughs";

type Text = ReturnType<typeof p>;
type Task = {
  instruction: Text;
  explanation: Text;
  code: string;
  result: string;
  feedback: Text;
};

const tasks: Record<StudioTopic, Task> = {
  "ledger-signed-balances": {
    instruction: p(
      "Write a function that takes opening cash and a list of signed transactions, then returns the balance path including opening cash. Start at 55 and apply a payment of 70 before a receipt of 30. Print the path, closing cash and its lowest point. Reverse those entries and assert that the closing balances match.",
      "Viết hàm nhận số dư đầu và danh sách giao dịch có dấu, rồi trả dãy số dư gồm cả số dư đầu. Bắt đầu ở 55 nghìn đồng, chi 70 nghìn rồi thu 30 nghìn. In dãy số dư, số dư cuối và mức thấp nhất. Đảo thứ tự hai giao dịch rồi dùng assert kiểm tra hai số dư cuối bằng nhau.",
    ),
    explanation: p(
      "Both orders close at 15 thousand VND. Only paying first creates a shortfall: the balance falls to −15. Closing cash cannot tell you when funding was needed.",
      "Cả hai cách đều chốt ở 15 nghìn đồng. Chỉ cách chi trước bị thiếu tiền: số dư xuống −15 nghìn. Chỉ nhìn số dư cuối thì không biết lúc nào cần bù tiền.",
    ),
    code: `def balances(opening, changes):
    path = [opening]
    for change in changes:
        path.append(path[-1] + change)
    return path

pay_first = balances(55, [-70, 30])
receive_first = balances(55, [30, -70])
assert pay_first[-1] == receive_first[-1] == 15
for path in (pay_first, receive_first):
    print(path, path[-1], min(path))`,
    result: "[55, -15, 15] 15 -15\n[55, 85, 15] 15 15",
    feedback: p(
      "The path is 90 → 130 → 45. The payment is a positive magnitude to subtract once.",
      "Dãy số dư là 90 → 130 → 45 nghìn đồng. Khoản chi được nhập dưới dạng số dương nên chỉ trừ một lần.",
    ),
  },
  "ledger-integer-money": {
    instruction: p(
      "A refund starts at 9 dollars and 4 cents, less a fee of 27 cents. Calculate the net in integer cents. Create a separate two-decimal dollar label with divmod. Test your formatter with −4 cents as well.",
      "Khoản hoàn là 9 đô la và 4 xu trước khi trừ phí 27 xu. Tính số tiền thực nhận bằng số nguyên xu. Dùng divmod để tạo chuỗi theo đô la, có hai chữ số sau dấu chấm. Thử thêm với −4 xu để kiểm tra cách hiển thị dấu âm.",
    ),
    explanation: p(
      "The gross is 904 cents and the net is 877. Format the absolute number of cents, then add the sign, so −4 cents becomes -0.04 rather than -1.96.",
      "Trước phí là 904 xu, sau phí còn 877 xu. Hãy định dạng trị tuyệt đối rồi mới thêm dấu: −4 xu sẽ hiện thành -0.04, không phải -1.96.",
    ),
    code: `def usd(cents):
    sign = "-" if cents < 0 else ""
    dollars, remainder = divmod(abs(cents), 100)
    return f"{sign}{dollars}.{remainder:02d}"

gross_cents = 9 * 100 + 4
net_cents = gross_cents - 27
assert net_cents == 877 and usd(-4) == "-0.04"
print(net_cents, usd(net_cents))
print(usd(-4))`,
    result: "877 8.77\n-0.04",
    feedback: p(
      "Convert 12 dollars to 1,200 cents, add 35 cents, then subtract the 18-cent fee. The integer result is 1,217 cents.",
      "Đổi 12 đô la thành 1.200 xu, cộng 35 xu rồi trừ phí 18 xu. Kết quả số nguyên là 1.217 xu.",
    ),
  },
  "ledger-overdraft-boundary": {
    instruction: p(
      "Start each trial at 120 thousand VND with a fee of 5. Run withdrawals of 119, 120 and 121. Print the balance before the fee and the final balance. Add an assertion that catches charging a fee when the pre-fee balance is exactly zero.",
      "Mỗi lượt bắt đầu với 120 nghìn đồng, phí thấu chi 5 nghìn. Thử rút 119, 120 và 121 nghìn. In số dư trước phí và số dư cuối. Thêm assert để phát hiện trường hợp thu nhầm phí khi số dư trước phí đúng bằng 0.",
    ),
    explanation: p(
      "The before-fee balances are 1, 0 and −1. Only the last is negative; the final balances are 1, 0 and −6.",
      "Số dư trước phí lần lượt là 1, 0 và −1 nghìn. Chỉ lần cuối có số dư âm nên ba số dư cuối là 1, 0 và −6 nghìn.",
    ),
    code: `closing = []
for withdrawal in (119, 120, 121):
    before_fee = 120 - withdrawal
    after_fee = before_fee
    if before_fee < 0:
        after_fee -= 5
    closing.append(after_fee)
    print(before_fee, after_fee)
assert closing == [1, 0, -6]`,
    result: "1 1\n0 0\n-1 -6",
    feedback: p(
      "Opening and withdrawal are both 80, leaving zero. The rule is strictly below zero, so no fee is charged.",
      "Số dư đầu và khoản rút đều là 80 nghìn, nên còn 0. Quy tắc chỉ thu phí khi số dư nhỏ hơn 0.",
    ),
  },
  "ledger-interest-function": {
    instruction: p(
      "Define an interest function that returns only the interest. Call it for 6,000 thousand VND at 4% a year for nine months. Outside the function, compute and print the maturity amount. Separately test that a zero-month term returns zero rather than the principal.",
      "Viết hàm chỉ trả về tiền lãi. Gọi hàm cho khoản gửi 6 triệu đồng với lãi suất năm 4% trong chín tháng. Tính và in số tiền đáo hạn ở ngoài hàm. Thử riêng kỳ hạn 0 tháng để kiểm tra hàm trả 0, không trả tiền gốc.",
    ),
    explanation: p(
      "The function converts 4% to 0.04 and nine months to three quarters of a year, then returns 180 thousand VND. The caller adds the principal to reach 6,180.",
      "Hàm đổi 4% thành 0,04 và chín tháng thành ba phần tư năm, rồi trả 180 nghìn đồng tiền lãi. Phần gọi hàm cộng thêm tiền gốc để được 6.180 nghìn đồng.",
    ),
    code: `def interest(principal, annual_percent, months):
    return principal * (annual_percent / 100) * (months / 12)

principal = 6000
earned = interest(principal, 4, 9)
assert interest(principal, 4, 0) == 0
print(f"{earned:.2f}", f"{principal + earned:.2f}")`,
    result: "180.00 6180.00",
    feedback: p(
      "Six months is half a year. 12,000 × 0.06 × 0.5 gives 360 thousand VND of interest, not the total at maturity.",
      "Sáu tháng bằng nửa năm. 12.000 × 0,06 × 0,5 cho 360 nghìn đồng tiền lãi, không phải tổng tiền đáo hạn.",
    ),
  },
  "ledger-reference-format": {
    instruction: p(
      "Format branch 82 with a minimum width of four and serial 19 with a minimum width of five. Print the complete reference and its length. Change the branch to 12882 and check that padding never truncates an identifier.",
      "Định dạng mã chi nhánh 82 với ít nhất bốn chữ số và số thứ tự 19 với ít nhất năm chữ số. In mã đã ghép và độ dài. Đổi mã chi nhánh thành 12882 để kiểm tra thao tác thêm số 0 không cắt bớt mã.",
    ),
    explanation: p(
      "The hyphen counts. The first result has 10 characters. The five-digit branch stays intact, making the second reference 11 characters long.",
      "Dấu gạch ngang cũng là một ký tự. Mã đầu dài 10 ký tự. Mã chi nhánh năm chữ số được giữ nguyên nên mã thứ hai dài 11 ký tự.",
    ),
    code: `for branch in (82, 12882):
    branch_text = str(branch).zfill(4)
    serial_text = str(19).zfill(5)
    reference = branch_text + "-" + serial_text
    assert branch_text.endswith(str(branch)) and len(branch_text) >= 4
    print(reference, len(reference))`,
    result: "0082-00019 10\n12882-00019 11",
    feedback: p(
      "007 has three characters and 00042 has five. The hyphen contributes one more: nine in all.",
      "007 có ba ký tự, 00042 có năm ký tự. Cộng thêm dấu gạch ngang được chín ký tự.",
    ),
  },
  "ledger-quote-label": {
    instruction: p(
      "Use benchmark 260, spread 85 and discount 20, all in basis points. Store the quote as an integer and print a separate percentage label. Change only the discount to 35. Compare the stored integer values before formatting either result.",
      "Dùng lãi suất tham chiếu 260, biên độ 85 và mức giảm 20, cùng tính bằng điểm cơ bản. Lưu lãi suất báo giá dưới dạng số nguyên và in riêng chuỗi phần trăm. Chỉ đổi mức giảm thành 35. So sánh hai giá trị số nguyên trước khi định dạng.",
    ),
    explanation: p(
      "The stored quotes are 325 and 310 basis points. The labels are 3.25% and 3.10%. A decrease of 15 basis points is a decrease of 0.15 percentage points, not 15%.",
      "Hai giá trị lưu là 325 và 310 điểm cơ bản, hiển thị lần lượt là 3,25% và 3,10%. Giảm 15 điểm cơ bản là giảm 0,15 điểm phần trăm, không phải giảm 15%.",
    ),
    code: `quote_before = 260 + 85 - 20
quote_after = 260 + 85 - 35
change = quote_after - quote_before
assert change == -15
for quote in (quote_before, quote_after):
    print(quote, f"{quote / 100:.2f}%")
print(change)`,
    result: "325 3.25%\n310 3.10%\n-15",
    feedback: p(
      "Add spread to benchmark, then subtract discount: 245 + 110 − 15 gives 340 basis points. Format 3.40% only for display.",
      "Cộng biên độ vào lãi suất tham chiếu rồi trừ mức giảm: 245 + 110 − 15 = 340 điểm cơ bản. Chỉ đổi thành 3,40% để hiển thị.",
    ),
  },
  "ledger-minimum-cash": {
    instruction: p(
      "Start at 60 thousand VND and apply flows of −75 and +40. Use a loop to print the path, lowest balance, required funding and closing cash. Run the same program with two positive flows of 5 and 10 to check that the opening balance counts in the minimum.",
      "Bắt đầu với 60 nghìn đồng, rồi cộng lần lượt −75 và +40 nghìn. Dùng vòng lặp để in dãy số dư, mức thấp nhất, số tiền cần bù và số dư cuối. Chạy lại với hai khoản thu 5 và 10 nghìn để kiểm tra số dư đầu có được tính khi tìm mức thấp nhất không.",
    ),
    explanation: p(
      "The first path falls to −15 and needs 15 in funding even though it closes at 25. The second path starts at its lowest point (60) and needs no funding.",
      "Dãy đầu xuống −15 nghìn, cần bù 15 nghìn dù chốt ở 25 nghìn. Dãy sau thấp nhất ngay đầu kỳ (60 nghìn) và không cần bù.",
    ),
    code: `for flows in ([-75, 40], [5, 10]):
    path = [60]
    for flow in flows:
        path.append(path[-1] + flow)
    low = min(path)
    funding = max(0, -low)
    print(path, low, funding, path[-1])
assert low == 60`,
    result: "[60, -15, 25] -15 15 25\n[60, 65, 75] 60 0 75",
    feedback: p(
      "The path is [80, −30, 130]. Compare the balances, including 80 at opening. The −110 is a flow, not a balance.",
      "Dãy số dư là [80, −30, 130] nghìn đồng. So sánh các số dư, kể cả 80 nghìn đầu kỳ. −110 là một khoản chi có dấu, không phải số dư.",
    ),
  },
  "ledger-csv-reconcile": {
    instruction: p(
      "After importing, receipts total 600 and payments 425; the independently reported net is 190. Print the imported net and signed gap. Increase receipts and payments by 20 each and assert that the gap is unchanged. Explain one investigation you would make before adjusting any entry. No separate CSV is needed.",
      "Sau khi đọc tệp, tổng thu là 600 và tổng chi là 425 nghìn đồng; số ròng đối chiếu từ nguồn độc lập là 190 nghìn. In số ròng trong tệp và chênh lệch có dấu. Tăng cả tổng thu lẫn tổng chi thêm 20 nghìn, rồi dùng assert kiểm tra chênh lệch không đổi. Nêu một việc cần kiểm tra trước khi sửa giao dịch. Không cần tải tệp CSV riêng.",
    ),
    explanation: p(
      "Both imports net to 175 thousand VND, 15 below the control. A missing receipt, duplicate payment, or cutoff difference could explain the gap; the totals alone cannot tell you which.",
      "Cả hai lần, số ròng trong tệp là 175 nghìn đồng, thấp hơn số đối chiếu 15 nghìn. Có thể thiếu khoản thu, trùng khoản chi hoặc khác mốc thời gian. Chỉ nhìn số tổng hợp không đủ để biết nguyên nhân.",
    ),
    code: `control = 190
gaps = []
for receipts, payments in ((600, 425), (620, 445)):
    imported_net = receipts - payments
    gap = imported_net - control
    gaps.append(gap)
    print(imported_net, gap)
assert gaps == [-15, -15]`,
    result: "175 -15\n175 -15",
    feedback: p(
      "740 − 510 is 230, which equals the independent control. The gap is zero, but that does not prove every row is correct.",
      "740 − 510 = 230 nghìn đồng, bằng số đối chiếu độc lập. Chênh lệch bằng 0 không chứng minh từng giao dịch đều đúng.",
    ),
  },
  "ledger-gui-validation": {
    instruction: p(
      "With balance 60 and remaining allowance 85, test requests of 70 and exactly 60 as separate cases. Return a status and the resulting balance without opening Tkinter. Check that the rejected request preserves the balance and identifies which rule was violated.",
      "Với số dư 60 và hạn mức còn lại 85, thử rút 70 và đúng 60 ở hai lượt riêng. Trả trạng thái và số dư sau khi xử lý, không cần mở Tkinter. Kiểm tra lượt bị từ chối giữ nguyên số dư và báo đúng điều kiện không đạt.",
    ),
    explanation: p(
      "70 is within the allowance but exceeds the balance. Keep 60 and return a separate status. Withdrawing exactly 60 satisfies both upper limits and leaves zero.",
      "70 không vượt hạn mức, nhưng vượt số dư. Giữ số dư 60 và trả trạng thái riêng. Rút đúng 60 không vượt giới hạn nào và đưa số dư về 0.",
    ),
    code: `def validate(balance, amount, allowance):
    if amount <= 0:
        return "nonpositive", balance
    if amount > balance:
        return "insufficient_funds", balance
    if amount > allowance:
        return "over_limit", balance
    return "accepted", balance - amount

first = validate(60, 70, 85)
second = validate(60, 60, 85)
assert first == ("insufficient_funds", 60) and second == ("accepted", 0)
print(*first)
print(*second)`,
    result: "insufficient_funds 60\naccepted 0",
    feedback: p(
      "The request of 80 is positive and equals the remaining allowance while staying below the balance. 200 − 80 leaves 120.",
      "Khoản rút 80 là số dương, đúng bằng hạn mức còn lại và thấp hơn số dư. Số dư mới là 200 − 80 = 120.",
    ),
  },
};

const definitions: Record<
  StudioTopic,
  {
    parameters: string;
    body: string;
    columns: Text;
    results: readonly [string, string, string];
    note?: Text;
  }
> = {
  "ledger-signed-balances": {
    parameters: "opening, receipt, payment",
    body: "    after_receipt = opening + receipt\n    return opening, after_receipt, after_receipt - payment",
    columns: p(
      "Opening, after receipt, closing (thousand VND).",
      "Số dư đầu, sau khoản thu, số dư cuối (nghìn đồng).",
    ),
    results: ["90 130 45", "90 130 -20", "45 150 75"],
    note: p(
      "This calculation records receipt before payment. 'Supplier paid early' changes the payment amount; the transfer task is where you vary the event order.",
      "Phép tính này ghi khoản thu trước khoản chi. Dòng “trả nhà cung cấp sớm” chỉ đổi số tiền chi; phần vận dụng mới thay thứ tự giao dịch.",
    ),
  },
  "ledger-integer-money": {
    parameters: "dollars, extra_cents, fee_cents",
    body: '    gross = dollars * 100 + extra_cents\n    net = gross - fee_cents\n    sign = "-" if net < 0 else ""\n    whole, cents = divmod(abs(net), 100)\n    return gross, net, f"{sign}{whole}.{cents:02d}"',
    columns: p(
      "Gross cents, net cents, dollar label.",
      "Số xu trước phí, số xu sau phí, chuỗi theo đô la.",
    ),
    results: ["1235 1217 12.17", "1235 1235 12.35", "307 283 2.83"],
  },
  "ledger-overdraft-boundary": {
    parameters: "opening, withdrawal, fee",
    body: "    before_fee = opening - withdrawal\n    applies = before_fee < 0\n    return before_fee, applies, before_fee - (fee if applies else 0)",
    columns: p(
      "Balance before fee, whether the fee applies, balance after fee (thousand VND).",
      "Số dư trước phí, có thu phí hay không, số dư sau phí (nghìn đồng).",
    ),
    results: ["0 False 0", "-1 True -9", "-20 True -26"],
  },
  "ledger-interest-function": {
    parameters: "principal, annual_percent, months",
    body: '    interest = principal * (annual_percent / 100) * (months / 12)\n    return f"{interest:.2f}", f"{principal + interest:.2f}"',
    columns: p(
      "Interest and principal plus interest, formatted for display (thousand VND). The transfer exercise separates the interest function from formatting.",
      "Tiền lãi và tổng gốc lãi hiển thị theo nghìn đồng. Phần vận dụng tách hàm tính lãi khỏi khâu định dạng.",
    ),
    results: ["360.00 12360.00", "720.00 12720.00", "240.00 9240.00"],
  },
  "ledger-reference-format": {
    parameters: "branch, width, serial",
    body: '    reference = str(branch).zfill(width) + "-" + str(serial).zfill(5)\n    return reference, len(reference)',
    columns: p(
      "Complete reference and actual character count.",
      "Mã đã ghép và số ký tự thực tế.",
    ),
    results: ["007-00042 9", "1288-00042 10", "000012-00231 12"],
  },
  "ledger-quote-label": {
    parameters: "benchmark, spread, discount",
    body: '    stored = benchmark + spread - discount\n    return stored, f"{stored / 100:.2f}%"',
    columns: p(
      "Stored rate in basis points, then its percentage label.",
      "Lãi suất lưu theo điểm cơ bản, rồi chuỗi phần trăm tương ứng.",
    ),
    results: ["340 3.40%", "310 3.10%", "451 4.51%"],
  },
  "ledger-minimum-cash": {
    parameters: "opening, monday_flow, tuesday_flow",
    body: "    path = [opening]\n    for flow in (monday_flow, tuesday_flow):\n        path.append(path[-1] + flow)\n    return path, min(path)",
    columns: p(
      "Balance path including opening cash, followed by its minimum (thousand VND).",
      "Dãy số dư gồm cả số dư đầu, rồi mức thấp nhất (nghìn đồng).",
    ),
    results: ["[80, -30, 130] -30", "[80, 240, 130] 80", "[25, 55, -25] -25"],
  },
  "ledger-csv-reconcile": {
    parameters: "receipts, payments, statement_net",
    body: "    imported_net = receipts - payments\n    return imported_net, imported_net - statement_net",
    columns: p(
      "Net from the import, then import minus independent control (thousand VND). Inputs are totals after parsing, not raw CSV rows.",
      "Số ròng trong tệp, rồi chênh lệch giữa số đó và số đối chiếu độc lập (nghìn đồng). Đầu vào là số tổng hợp sau khi đọc tệp, không phải dòng CSV thô.",
    ),
    results: ["230 0", "270 40", "175 -15"],
    note: p(
      "**CSV** means comma-separated values. Quoted text can contain a comma without creating a new field. This exercise starts after parsing, so it uses the totals directly.",
      "**CSV** là định dạng văn bản dùng dấu phẩy để ngăn các trường. Dấu phẩy nằm trong trường có ngoặc kép vẫn thuộc trường đó. Bài này bắt đầu sau khi đọc tệp, nên dùng trực tiếp các số tổng hợp.",
    ),
  },
  "ledger-gui-validation": {
    parameters: "balance, amount, allowance",
    body: "    accepted = 0 < amount <= min(balance, allowance)\n    return accepted, balance - amount if accepted else balance",
    columns: p(
      "Whether the request is accepted and the balance after the decision. No window is opened.",
      "Yêu cầu có được chấp nhận không và số dư sau khi xử lý. Ví dụ không mở cửa sổ.",
    ),
    results: ["True 120", "False 200", "False 40"],
    note: p(
      "A graphical user interface (GUI) displays controls such as fields and buttons. Test the withdrawal rule first, then use its separate status and balance values in the callback.",
      "Giao diện đồ họa (GUI) gồm những thành phần như ô nhập và nút bấm. Kiểm thử quy tắc rút tiền trước, rồi dùng riêng trạng thái và số dư khi viết hàm xử lý nút bấm.",
    ),
  },
};

const transferInputs: Record<StudioTopic, string> = {
  "ledger-signed-balances": "opening = 55\norders = ([-70, 30], [30, -70])",
  "ledger-integer-money":
    "dollars, extra_cents, fee = 9, 4, 27\nformat_test = -4",
  "ledger-overdraft-boundary":
    "opening, fee = 120, 5\nwithdrawals = (119, 120, 121)",
  "ledger-interest-function":
    "principal, annual_percent = 6000, 4\nterms = (9, 0)",
  "ledger-reference-format": "branches = (82, 12882)\nwidth, serial = 4, 19",
  "ledger-quote-label": "benchmark, spread = 260, 85\ndiscounts = (20, 35)",
  "ledger-minimum-cash": "opening = 60\nschedules = ([-75, 40], [5, 10])",
  "ledger-csv-reconcile": "control = 190\nimports = ((600, 425), (620, 445))",
  "ledger-gui-validation": "balance, allowance = 60, 85\nrequests = (70, 60)",
};

export const studioOverviews = financeWalkthroughStudios.map((studio) => {
  const id = studio.id as StudioTopic;
  const task = tasks[id];
  const problem = definitions[id];
  const [[, example], [, comparison], [, practice]] = studio.examples;
  const call = (inputs: readonly number[]) =>
    `print(*review_case(${inputs.join(", ")}))`;
  const header = `def review_case(${problem.parameters}):\n${problem.body}`;
  const practiceData = `practice_inputs = (${practice.join(", ")})`;
  const starter = `${practiceData}\n# TODO\n\n${transferInputs[id]}\n# TODO`;
  const answer = `${practiceData}\nprint(*review_case(*practice_inputs))\n\n${task.code}`;
  const notebook = readingNotebook(
    "studio-" + id.slice("ledger-".length) + "-overview",
  );
  const prompt = (lang: 0 | 1) =>
    (lang
      ? `Chạy hàm review_case với dữ liệu luyện tập (${practice.join(", ")}) theo thứ tự các tham số trong ví dụ. Sau đó viết mã cho yêu cầu sau:\n\n`
      : `Run review_case on the practice inputs (${practice.join(", ")}) in the parameter order shown above. Then write code for the following task:\n\n`) +
    task.instruction[lang];
  const solution = (lang: 0 | 1) =>
    [
      lang
        ? `Dòng đầu là kết quả của dữ liệu luyện tập: ${problem.results[2]}. Các dòng sau là kết quả bài vận dụng.`
        : `The first line is the result for the practice inputs: ${problem.results[2]}. The remaining lines are for the transfer task.`,
      task.explanation[lang],
    ].join("\n\n");
  const expected = problem.results[2] + "\n" + task.result;
  const worked = `${header}\n\n${call(example)}\n${call(comparison)}`;
  return {
    id,
    notebook,
    title: studio.title,
    concept: studio.definition,
    columns: problem.columns,
    worked,
    workedOutput: problem.results.slice(0, 2).join("\n"),
    starter,
    prompt,
    solution,
    answer,
    expected,
    feedback: task.feedback,
    render(content: string, lang: 0 | 1) {
      const marker = lang
        ? "\n\n## Tự luyện tập\n\n"
        : "\n\n## Try it yourself\n\n";
      const begin = content.indexOf(marker);
      if (begin < 0) throw new Error("Missing studio overview practice: " + id);
      const head = content
        .slice(0, begin)
        .replace(/\n\n```python\n[\s\S]*?\n```/g, "");
      const practiceText = (locale: 0 | 1) =>
        prompt(locale) + "\n\n" + companionLink(notebook, locale);
      const answerText = (locale: 0 | 1) =>
        [
          solution(locale),
          py(answer).trim(),
          output(expected).trim(),
          companionLink(notebook, locale, true),
        ].join("\n\n");
      return [
        head,
        lang
          ? "## Chạy lại hai tình huống bằng Python"
          : "## Run both cases in Python",
        problem.note?.[lang],
        problem.columns[lang],
        py(worked).trim(),
        independentPractice(
          [
            p(practiceText(0), practiceText(1)),
            p(answerText(0), answerText(1)),
          ],
          lang,
        ),
      ]
        .filter(Boolean)
        .join("\n\n");
    },
  };
});
