import { independentPractice } from "../reading-structure";
import { financeStudios } from "../studios/python-finance";
import { pair as p, type Studio } from "../studios/model";
import { output, py } from "./shared";
import { studioSolutions } from "./studio-solutions";

type Inputs = Studio["examples"][number][1];
type Trial = readonly [Inputs, number];
type Text = ReturnType<typeof p>;
type Walkthrough = {
  predict: Text;
  read: Text;
  task: Text;
  answer: Text;
  trials: readonly Trial[];
  trace: string;
  outputs: readonly string[];
};

export const financeWalkthroughs = {
  "ledger-signed-balances": {
    predict: p(
      "The stall opens with 90 thousand VND and receives 40. The first two tabs change only the supplier payment, from 85 to 150. Before opening the second tab, decide whether the till can have a negative closing balance. The payment inputs are positive amounts: subtract them once.",
      "Quầy mở cửa với 90 nghìn đồng rồi thu thêm 40 nghìn. Hai thẻ đầu chỉ khác khoản trả nhà cung cấp: 85 hoặc 150 nghìn. Trước khi mở thẻ thứ hai, hãy đoán xem cuối ngày quầy có thể âm tiền hay không. Số tiền chi được nhập dưới dạng số dương: chỉ trừ một lần.",
    ),
    read: p(
      "Each line prints opening cash, cash after the receipt, and closing cash, all in thousand VND. The first two lines both reach 130 after receipt; they close at 45 and −20. In the weekend case the intermediate balance is 150 and the close is 75. The chart assumes the receipt comes first. A positive close does not prove there was cash to pay earlier.",
      "Mỗi dòng in số dư đầu ngày, sau khi thu và cuối ngày, đều tính bằng nghìn đồng. Hai dòng đầu cùng lên 130 sau khi thu, rồi chốt ở 45 và −20. Cuối tuần, hai mốc tương ứng là 150 và 75. Biểu đồ giả sử thu trước, chi sau. Cuối ngày còn tiền không có nghĩa là lúc phải trả đã đủ tiền.",
    ),
    task: p(
      "A new stall opens with 55, receives 100 and pays 70, in thousand VND. Write a Python function that takes opening cash and a list of signed changes and returns the balance after each entry, including opening cash. Call it for `[100, -70]` and `[-70, 100]`. Print the closing and lowest balances for each order. Which order needs temporary funding?",
      "Một quầy khác có 55 nghìn đồng đầu ngày, thu 100 nghìn và chi 70 nghìn. Viết hàm Python nhận số dư đầu ngày và danh sách các khoản có dấu, rồi trả dãy số dư gồm cả số dư đầu ngày. Gọi hàm với `[100, -70]` và `[-70, 100]`. In số dư cuối ngày và số dư thấp nhất của mỗi cách. Cách nào cần bù tiền tạm thời?",
    ),
    answer: p(
      "Start with `[opening]`. In a loop append `balances[-1] + change`. The paths are `[55, 155, 85]` and `[55, -15, 85]`. Read the final element and use `min(balances)` for the low point. Both close at 85; paying first leaves a temporary shortfall of 15 thousand VND.",
      "Khởi tạo `[opening]`. Trong vòng lặp, thêm `balances[-1] + change` vào danh sách. Hai dãy số dư là `[55, 155, 85]` và `[55, -15, 85]`. Lấy phần tử cuối để biết số dư chốt ngày; dùng `min(balances)` để tìm mức thấp nhất. Cả hai chốt ở 85 nghìn, nhưng chi trước thiếu 15 nghìn trong ngày.",
    ),
    trials: [
      [[35, 0, 60], -25],
      [[10, 70, 80], 0],
    ],
    trace:
      "    after_receipt = a + b\n    print(a, after_receipt, after_receipt - c)",
    outputs: ["90 130 45", "90 130 -20", "45 150 75"],
  },
  "ledger-integer-money": {
    predict: p(
      "The first order is $12.35. The processor either keeps 18 cents or waives the fee. Compare the posted net under those two policies. Then inspect the refund in the third tab: the extra 7 cents means $3.07, not $3.70.",
      "Đơn đầu tiên trị giá 12 đô la 35 cent. Bên xử lý thanh toán giữ 18 cent hoặc miễn phí. Hãy so số tiền thực nhận trong hai trường hợp. Sau đó xem khoản hoàn ở thẻ thứ ba: 3 đô la và 7 cent được viết là 3,07 đô la, không phải 3,70.",
    ),
    read: p(
      "The columns are gross cents, net cents, and a display label. Waiving the fee raises the net from 1217 to 1235 cents. The refund starts at 307 cents and nets 283. Use integer cents for arithmetic, then format the label once; never add the label to the ledger.",
      "Ba cột lần lượt là số tiền trước phí, số tiền sau phí (cùng tính bằng cent) và chuỗi dùng để hiển thị. Miễn phí làm số thực nhận tăng từ 1217 lên 1235 cent. Khoản hoàn là 307 cent trước phí và còn 283 cent sau phí. Hãy tính bằng số nguyên rồi mới định dạng; không cộng chuỗi hiển thị vào sổ.",
    ),
    task: p(
      "A processor tests two USD rows stored as `(whole dollars, extra cents, fee cents)`: `(5, 2, 7)` and `(0, 3, 7)`. Write Python that prints gross cents, net cents, and a label with two digits after the decimal point. A fee can exceed the amount in this simulation. Make sure the label preserves the minus sign even when the net is less than one dollar in magnitude.",
      "Bên xử lý thử hai dòng USD dạng `(số đô la nguyên, cent lẻ, phí tính bằng cent)`: `(5, 2, 7)` và `(0, 3, 7)`. Viết Python in số cent trước phí, sau phí và chuỗi hiển thị có đúng hai chữ số sau dấu chấm. Trong mô phỏng này phí có thể lớn hơn khoản thu. Kiểm tra chuỗi vẫn giữ dấu âm khi số thực nhận âm chưa đến một đô la.",
    ),
    answer: p(
      "The first row is `502 495 4.95`; the second is `3 -4 -0.04`. Keep the sign separate and use `divmod(abs(net), 100)` for the two label components. Using `net // 100` and `net % 100` directly would turn −4 cents into a misleading `-1.96` label.",
      "Dòng đầu là `502 495 4.95`; dòng hai là `3 -4 -0.04`. Lấy dấu riêng, rồi dùng `divmod(abs(net), 100)` để tách đô la và cent. Nếu chia lấy phần nguyên và lấy dư trực tiếp trên số âm, −4 cent có thể bị hiển thị sai thành `-1.96`.",
    ),
    trials: [
      [[5, 2, 7], 495],
      [[0, 3, 7], -4],
    ],
    trace:
      '    gross = a * 100 + b\n    net = gross - c\n    dollars, cents = divmod(abs(net), 100)\n    sign = "-" if net < 0 else ""\n    print(gross, net, f"{sign}{dollars}.{cents:02d}")',
    outputs: ["1235 1217 12.17", "1235 1235 12.35", "307 283 2.83"],
  },
  "ledger-overdraft-boundary": {
    predict: p(
      "The account opens at 80 thousand VND. Compare withdrawing exactly 80 with withdrawing 81. The fee is 8 and applies only if the balance after withdrawal is below zero. Predict the fee flag for each case before checking the tabs.",
      "Tài khoản có 80 nghìn đồng. So lần rút đúng 80 nghìn với lần rút 81 nghìn. Phí là 8 nghìn và chỉ thu nếu số dư sau khi rút nhỏ hơn 0. Trước khi xem các thẻ, hãy đoán lần nào bị tính phí.",
    ),
    read: p(
      "The columns are balance before fee, fee flag, and final balance. The first two rows print `0 False 0` and `-1 True -9`. The partly funded case prints `-20 True -26`. Using `<=` would wrongly charge 8 when the pre-fee balance is zero; testing only negative cases would miss the defect.",
      "Ba cột là số dư trước phí, có thu phí hay không và số dư cuối. Hai dòng đầu in `0 False 0` và `-1 True -9`. Trường hợp cuối in `-20 True -26`. Nếu dùng `<=`, chương trình sẽ thu nhầm 8 nghìn khi số dư trước phí bằng 0. Chỉ thử số dư âm thì không phát hiện được lỗi này.",
    ),
    task: p(
      "Use opening cash of 70 thousand VND and a fee of 4. In Python, loop over withdrawals of 69, 70 and 71. Write assertions for the three closing balances under the stated policy. Then temporarily replace `<` with `<=` and identify which assertion fails. Restore the correct comparison.",
      "Đặt số dư đầu là 70 nghìn đồng, phí 4 nghìn. Dùng Python lặp qua các mức rút 69, 70 và 71 nghìn. Viết `assert` kiểm tra số dư cuối ở cả ba lần theo quy định trên. Sau đó tạm đổi `<` thành `<=`, tìm câu `assert` bị lỗi rồi sửa lại điều kiện.",
    ),
    answer: p(
      "The closing balances are `[1, 0, -5]`. A list assertion such as `assert result == [1, 0, -5]` checks the full boundary. The `<=` version produces `[1, -4, -5]`; only the withdrawal exactly equal to opening cash is misclassified.",
      "Ba số dư cuối là `[1, 0, -5]`. Có thể kiểm tra cả ba bằng `assert result == [1, 0, -5]`. Bản dùng `<=` cho `[1, -4, -5]`: chỉ lần rút đúng bằng số dư ban đầu bị xử lý sai.",
    ),
    trials: [
      [[70, 69, 4], 1],
      [[70, 71, 4], -5],
    ],
    trace:
      "    balance = a - b\n    fee_applies = balance < 0\n    print(balance, fee_applies, balance - (c if fee_applies else 0))",
    outputs: ["0 False 0", "-1 True -9", "-20 True -26"],
  },
  "ledger-interest-function": {
    predict: p(
      "Hold the deposit at 12,000 thousand VND and the annual rate at 6%. Change the term from six to twelve months. Predict what will double: the interest, the principal, or the amount at maturity. This model uses simple interest and no fees.",
      "Giữ vốn gốc ở 12 triệu đồng và lãi suất năm 6%. Đổi kỳ hạn từ sáu lên mười hai tháng. Hãy đoán khoản nào tăng gấp đôi: tiền lãi, tiền gốc hay số tiền nhận khi đáo hạn. Ví dụ dùng lãi đơn và không có phí.",
    ),
    read: p(
      "The columns are interest and maturity amount in thousand VND. The interest doubles from 360 to 720. The maturity amount moves from 12,360 to 12,720, not double. The third deposit, 9,000 at 8% for four months, earns 240. Have the function return only the interest; the caller adds principal when it needs a maturity amount.",
      "Hai cột là tiền lãi và số tiền đáo hạn, tính bằng nghìn đồng. Tiền lãi tăng gấp đôi từ 360 lên 720 nghìn. Số tiền đáo hạn chỉ tăng từ 12.360 lên 12.720 nghìn, không tăng gấp đôi. Khoản thứ ba gửi 9 triệu với lãi suất 8% trong bốn tháng, nhận 240 nghìn tiền lãi. Hàm chỉ trả tiền lãi; cộng tiền gốc ở chỗ gọi hàm nếu cần số đáo hạn.",
    ),
    task: p(
      "Define `interest(principal, annual_percent, months)`. Test 15,000 thousand VND at 9% for two months and for zero months. For each, print exactly two values: interest from the function and the amount the calling code computes at maturity. Then run a one-month check with 1,000 at 5% and round only for display.",
      "Viết hàm `interest(principal, annual_percent, months)`. Thử gửi 15 triệu đồng với lãi suất năm 9% trong hai tháng, rồi thử kỳ hạn bằng 0. Mỗi lần in riêng tiền lãi hàm trả về và số đáo hạn do phần gọi hàm tính. Cuối cùng thử 1 triệu đồng với lãi suất 5% trong một tháng; chỉ làm tròn khi hiển thị.",
    ),
    answer: p(
      "Use `principal * (annual_percent / 100) * (months / 12)`. The first two pairs are `(225, 15225)` and `(0, 15000)` in thousand VND. The last interest is approximately 4.1667 thousand VND. If the zero-month call returns 15000, the function returns the wrong quantity.",
      "Dùng `principal * (annual_percent / 100) * (months / 12)`. Hai kết quả đầu là `(225, 15225)` và `(0, 15000)`, tính bằng nghìn đồng. Tiền lãi cuối xấp xỉ 4,1667 nghìn đồng. Nếu hàm trả 15000 ở kỳ hạn bằng 0 thì hàm đã trả nhầm tiền đáo hạn thay vì tiền lãi.",
    ),
    trials: [
      [[15000, 9, 0], 0],
      [[1000, 5, 1], 4.1667],
    ],
    trace:
      '    interest = a * (b / 100) * (c / 12)\n    print(f"{interest:.4f}", f"{a + interest:.4f}")',
    outputs: [
      "360.0000 12360.0000",
      "720.0000 12720.0000",
      "240.0000 9240.0000",
    ],
  },
  "ledger-reference-format": {
    predict: p(
      "The export joins a branch code and serial number with a hyphen. Compare branch 7 with branch 1288 while the requested minimum branch width is 3 and the serial stays 42. Predict what happens to the four-digit branch. The number shown in the tabs is the length, not the reference itself.",
      "Tệp xuất ghép mã chi nhánh và số thứ tự bằng dấu gạch ngang. So chi nhánh 7 với 1288 khi phần đầu cần ít nhất ba chữ số và số thứ tự vẫn là 42. Hãy đoán chương trình xử lý mã bốn chữ số ra sao. Kết quả trên thẻ là độ dài chuỗi, không phải mã hoàn chỉnh.",
    ),
    read: p(
      "Python builds `007-00042`, `1288-00042`, and `000012-00231`, with lengths 9, 10, and 12. The serial uses five digits in all three. Minimum width pads shorter strings but does not cut longer ones. A fixed-width downstream system would need a separate validation rule before export.",
      "Python tạo `007-00042`, `1288-00042` và `000012-00231`, dài lần lượt 9, 10 và 12 ký tự. Phần số thứ tự có năm chữ số ở cả ba dòng. Độ rộng tối thiểu chỉ thêm số 0, không cắt bớt. Nếu hệ thống nhận bắt buộc đúng độ rộng, phải kiểm tra riêng trước khi xuất.",
    ),
    task: p(
      "Test `(branch, minimum width, serial)` rows `(34, 4, 9)` and `(12345, 4, 90000)`. In Python, print the complete reference and length for each. Add a separate `if` check to flag a branch that would be rejected by a receiving system demanding exactly four digits. Do not truncate the five-digit branch.",
      "Thử hai dòng dạng `(mã chi nhánh, độ rộng tối thiểu, số thứ tự)`: `(34, 4, 9)` và `(12345, 4, 90000)`. Viết Python in mã đã ghép và độ dài. Dùng `if` riêng để cảnh báo khi hệ thống nhận đòi mã chi nhánh đúng bốn chữ số. Không cắt bớt mã năm chữ số.",
    ),
    answer: p(
      "`str(34).zfill(4)` gives `0034`, so the first line is `0034-00009 10`. The second is `12345-90000 11`. Check `len(branch_text) > width` if the receiver requires an exact width after padding: only the second should be flagged.",
      "`str(34).zfill(4)` cho `0034`, nên dòng đầu là `0034-00009 10`. Dòng thứ hai là `12345-90000 11`. Nếu hệ thống nhận đòi độ rộng cố định, kiểm tra `len(branch_text) > width` sau khi thêm số 0: chỉ dòng thứ hai cần cảnh báo.",
    ),
    trials: [
      [[34, 4, 9], 10],
      [[12345, 4, 90000], 11],
    ],
    trace:
      '    branch = str(a).zfill(b)\n    reference = branch + "-" + str(c).zfill(5)\n    print(reference, len(reference))',
    outputs: ["007-00042 9", "1288-00042 10", "000012-00231 12"],
  },
  "ledger-quote-label": {
    predict: p(
      "The first two loans use the same 245 bp benchmark. The second lowers the spread from 110 to 90 bp and raises the discount from 15 to 25 bp. Before comparing the quotes, decide whether these two changes move the rate in the same direction. A basis point (bp) is 0.01 percentage points.",
      "Hai khoản vay đầu cùng dùng lãi suất tham chiếu 245 điểm cơ bản. Ở khoản thứ hai, biên độ giảm từ 110 xuống 90 điểm còn mức ưu đãi tăng từ 15 lên 25 điểm. Trước khi so báo giá, hãy xem hai thay đổi đẩy lãi suất cùng chiều hay ngược chiều. Một điểm cơ bản bằng 0,01 điểm phần trăm.",
    ),
    read: p(
      "The first quote is 340 bp (3.40%); the second is 310 bp (3.10%). The 20 bp spread cut and 10 bp extra discount both lower the quote. The third quote is 451 bp (4.51%). Keep the stored quote and any later difference in integer bp; the percentage string is a display value.",
      "Báo giá đầu là 340 điểm cơ bản (3,40%), báo giá sau là 310 điểm (3,10%). Biên độ giảm 20 điểm và ưu đãi tăng 10 điểm, cả hai đều làm lãi suất giảm. Báo giá thứ ba là 451 điểm (4,51%). Hãy lưu lãi suất và chênh lệch bằng số nguyên theo điểm cơ bản; chuỗi phần trăm chỉ để hiển thị.",
    ),
    task: p(
      "One lender quotes `(360, 75, 25)` and `(360, 75, 115)` in `(benchmark, spread, discount)` bp. Write a Python function returning integer bp and format both labels outside the function. Print the change from the first offer to the second in bp and in percentage points. Do not subtract the text labels.",
      "Một bên cho vay báo hai bộ `(360, 75, 25)` và `(360, 75, 115)` theo thứ tự `(tham chiếu, biên độ, ưu đãi)`, cùng đơn vị điểm cơ bản. Viết hàm Python trả số nguyên, rồi tạo hai chuỗi phần trăm bên ngoài hàm. In mức thay đổi từ báo giá đầu sang báo giá sau theo điểm cơ bản và theo điểm phần trăm. Không lấy hai chuỗi trừ nhau.",
    ),
    answer: p(
      "The stored values are 410 and 320, displayed as `4.10%` and `3.20%`. Compute `320 - 410` on the integers: the change is −90 bp, or −0.90 percentage points. That is not a 90% decline in the rate.",
      "Hai giá trị lưu là 410 và 320, định dạng trong Python thành `4.10%` và `3.20%`. Tính `320 - 410` trên hai số nguyên: thay đổi −90 điểm cơ bản, tức giảm 0,90 điểm phần trăm. Không phải lãi suất giảm 90%.",
    ),
    trials: [
      [[360, 75, 25], 410],
      [[390, 70, 0], 460],
    ],
    trace: '    quote = a + b - c\n    print(quote, f"{quote / 100:.2f}%")',
    outputs: ["340 3.40%", "310 3.10%", "451 4.51%"],
  },
  "ledger-minimum-cash": {
    predict: p(
      "Both schedules open at 80 thousand VND. One pays 110 on Monday and collects 160 on Tuesday; the other collects first and pays later. Predict whether the schedule changes closing cash, minimum cash, or both. Include the opening balance when looking for the minimum.",
      "Cả hai lịch đều bắt đầu với 80 nghìn đồng. Lịch thứ nhất chi 110 nghìn vào thứ Hai rồi thu 160 nghìn vào thứ Ba; lịch kia thu trước, chi sau. Hãy đoán đổi lịch sẽ làm thay đổi số dư cuối, số dư thấp nhất hay cả hai. Khi tìm mức thấp nhất, nhớ tính cả số dư đầu.",
    ),
    read: p(
      "The two paths are `[80, -30, 130]` and `[80, 240, 130]`. They close at 130, but only the first needs 30 thousand VND in temporary funding. In the third case `[25, 55, -25]`, the low point is on Tuesday. These are balances at the recorded steps; a one-line daily net cannot show intraday timing.",
      "Hai dãy số dư là `[80, -30, 130]` và `[80, 240, 130]`. Cùng chốt ở 130 nghìn, nhưng chỉ lịch đầu cần bù tạm 30 nghìn. Ở trường hợp thứ ba `[25, 55, -25]`, mức thấp nhất rơi vào thứ Ba. Đây là các số dư tại mốc ghi nhận; một số ròng cho cả ngày không cho biết diễn biến trong ngày.",
    ),
    task: p(
      "Start at 60 thousand VND. Use a loop to compare signed flows `[-75, 100]` and `[100, -75]`, then try a separate opening of 25 with flows `[10, 30]`. Print the balance path and calculate `max(0, -min(path))`. The result is funding needed, not the most negative balance itself.",
      "Bắt đầu với 60 nghìn đồng. Dùng vòng lặp so hai dãy thu chi có dấu `[-75, 100]` và `[100, -75]`; sau đó thử số dư đầu 25 nghìn với dòng tiền `[10, 30]`. In dãy số dư rồi tính `max(0, -min(path))`. Kết quả là số tiền cần bù, không phải chính số dư âm thấp nhất.",
    ),
    answer: p(
      "The paths are `[60, -15, 85]`, `[60, 160, 85]` and `[25, 35, 65]`. The funding needs are 15, 0 and 0 thousand VND. The third case catches code that initializes the list after the first flow: its minimum must be 25, not 35.",
      "Ba dãy số dư là `[60, -15, 85]`, `[60, 160, 85]` và `[25, 35, 65]`. Số tiền cần bù lần lượt là 15, 0 và 0 nghìn. Trường hợp thứ ba phát hiện lỗi bỏ quên số dư đầu khi tạo danh sách: mức thấp nhất phải là 25, không phải 35.",
    ),
    trials: [
      [[60, -75, 100], -15],
      [[25, 10, 30], 25],
    ],
    trace:
      "    path = [a]\n    for flow in (b, c):\n        path.append(path[-1] + flow)\n    print(path, min(path))",
    outputs: ["[80, -30, 130] -30", "[80, 240, 130] 80", "[25, 55, -25] -25"],
  },
  "ledger-csv-reconcile": {
    predict: p(
      "This check starts after import, with receipt and payment totals in thousand VND and an independent net from the statement. The first two cases keep the receipt at 740 and statement net at 230. Predict the sign of `imported net - statement net` if the importer records only 470 of the 510 paid. Here a positive difference means the import overstates net cash.",
      "Bước này thực hiện sau khi đọc tệp. Ta có tổng thu, tổng chi và số thu trừ chi lấy độc lập từ sao kê, cùng tính bằng nghìn đồng. Hai trường hợp đầu giữ tổng thu 740 và số ròng trên sao kê 230. Nếu tệp chỉ ghi chi 470 thay vì 510, hãy đoán dấu của `số ròng trong tệp - số ròng trên sao kê`. Chênh lệch dương nghĩa là tệp ghi số ròng cao hơn thực tế.",
    ),
    read: p(
      "The columns are imported net and difference from the statement. The outputs are `230 0`, `270 40` and `175 -15`. An import can match on net even when two individual rows are wrong. Use the file-import lessons for row-level checks; here the inputs are already totals, not raw CSV fields.",
      "Hai cột là số ròng trong tệp và chênh lệch so với sao kê. Kết quả lần lượt là `230 0`, `270 40` và `175 -15`. Hai dòng sai vẫn có thể bù trừ làm số ròng khớp. Các bài đọc tệp sẽ kiểm tra đến từng giao dịch; đầu vào ở đây đã là số tổng hợp, không phải các cột thô trong CSV.",
    ),
    task: p(
      "The statement shows receipts of 200 and payments of 110. In Python, compare two import summaries `(200, 110)` and `(210, 120)` against it. Return three differences in order: receipts, payments and net, always import minus statement. Which bad import passes the net check? Why would duplicate-ID and row-count checks still be useful even when all three totals match?",
      "Sao kê có tổng thu 200 và tổng chi 110. Dùng Python đối chiếu hai bộ tổng từ tệp `(200, 110)` và `(210, 120)` với sao kê. Trả ba chênh lệch theo thứ tự: tổng thu, tổng chi, số ròng; luôn lấy số trong tệp trừ số trên sao kê. Tệp nào sai mà vẫn khớp số ròng? Vì sao vẫn nên kiểm tra số dòng và mã trùng ngay cả khi cả ba tổng đều khớp?",
    ),
    answer: p(
      "The difference tuples are `(0, 0, 0)` and `(10, 10, 0)`. Net difference equals receipt difference minus payment difference. The second import fails the gross checks but passes the net check. Even gross checks can miss, for instance, one missing receipt and one unrelated duplicate receipt of the same amount.",
      "Hai bộ chênh lệch là `(0, 0, 0)` và `(10, 10, 0)`. Chênh lệch số ròng bằng chênh lệch thu trừ chênh lệch chi. Tệp thứ hai lệch ở cả tổng thu lẫn tổng chi nhưng vẫn khớp số ròng. Ngay cả tổng thu cũng có thể khớp dù thiếu một khoản thu và một khoản khác cùng số tiền lại bị ghi hai lần.",
    ),
    trials: [
      [[615, 420, 200], -5],
      [[615, 415, 200], 0],
    ],
    trace:
      "    imported_net = a - b\n    print(imported_net, imported_net - c)",
    outputs: ["230 0", "270 40", "175 -15"],
  },
  "ledger-gui-validation": {
    predict: p(
      "The form shows a balance of 200 and a remaining daily allowance of 80. Compare requests for 80 and 81. A request must be positive and no more than both the balance and the allowance. The third case keeps the request below the allowance but exceeds available cash. Each tab is a separate request with its own starting values.",
      "Biểu mẫu hiện số dư 200 và hạn mức rút còn lại trong ngày là 80. So hai yêu cầu rút 80 và 81. Số tiền rút phải dương, không vượt số dư cũng không vượt hạn mức còn lại. Ở trường hợp thứ ba, yêu cầu không vượt hạn mức nhưng vượt số tiền đang có. Mỗi thẻ là một lượt thử riêng, không dùng số dư từ thẻ trước.",
    ),
    read: p(
      "The first request is accepted and leaves 120. The next two are rejected and leave 200 and 40. Print both status and balance when testing, so an unchanged number cannot be mistaken for an accepted operation. In Tkinter, a rejected entry keeps the displayed balance and has its own error message.",
      "Lần đầu hợp lệ và còn 120. Hai lần sau bị từ chối, số dư vẫn là 200 và 40. Khi kiểm thử, in cả trạng thái lẫn số dư để không nhầm số dư giữ nguyên với giao dịch thành công. Trên Tkinter, nếu từ chối thì giữ nguyên số dư hiển thị và báo lỗi ở vị trí riêng.",
    ),
    task: p(
      "Without opening a GUI, write `check_withdrawal(balance, amount, limit)` returning an acceptance flag and a new balance. With balance 30 and remaining limit 50, test 30, 0 and −10 separately, resetting the balance to 30 for each call. Add an assertion that a negative amount cannot increase the balance.",
      "Không cần mở giao diện. Viết hàm `check_withdrawal(balance, amount, limit)` trả trạng thái chấp nhận và số dư mới. Với số dư 30 và hạn mức còn 50, thử riêng các mức 30, 0 và −10; mỗi lần gọi lại dùng số dư 30. Thêm `assert` để bảo đảm số tiền rút âm không làm tăng số dư.",
    ),
    answer: p(
      "Use `0 < amount <= min(balance, limit)`. Expected pairs are `(True, 0)`, `(False, 30)` and `(False, 30)`. For example, `assert check_withdrawal(30, -10, 50) == (False, 30)` catches a check that uses only upper bounds and accidentally credits 10.",
      "Dùng `0 < amount <= min(balance, limit)`. Ba cặp kết quả là `(True, 0)`, `(False, 30)` và `(False, 30)`. Chẳng hạn, `assert check_withdrawal(30, -10, 50) == (False, 30)` bắt được lỗi chỉ kiểm tra giới hạn trên, khiến số dư tăng nhầm 10.",
    ),
    trials: [
      [[30, 30, 50], 0],
      [[30, -10, 50], 30],
    ],
    trace:
      "    accepted = 0 < b <= min(a, c)\n    print(accepted, a - b if accepted else a)",
    outputs: ["True 120", "False 200", "False 40"],
  },
} satisfies Record<keyof typeof studioSolutions, Walkthrough>;

export const financeWalkthroughStudios = financeStudios.flat();

export function financeWalkthroughUpdate(studio: Studio) {
  const plan =
    financeWalkthroughs[studio.id as keyof typeof financeWalkthroughs];
  if (!plan) throw new Error(`No Python walkthrough for ${studio.id}`);
  const solution = studioSolutions[studio.id as keyof typeof studioSolutions];
  const python = `cases = ${JSON.stringify(studio.examples.map(([, values]) => values))}\nfor a, b, c in cases:\n${plan.trace}`;
  const lab = (lang: 0 | 1) =>
    [
      lang
        ? "## Dự đoán trước khi đổi tình huống"
        : "## Predict before switching cases",
      plan.predict[lang],
      `::study-lab ${studio.id}`,
      lang ? "## Kiểm tra bằng Python" : "## Reproduce in Python",
      lang
        ? "Chạy đoạn mã dưới đây. Mỗi dòng kết quả ứng với một thẻ, theo thứ tự từ trái sang phải."
        : "Run the code below. Each line corresponds to a tab, in display order.",
      py(python).trim(),
      plan.read[lang],
    ].join("\n\n");
  const solutionBody = (lang: 0 | 1) =>
    [
      plan.answer[lang],
      py(solution.code).trim(),
      output(solution.output).trim(),
    ].join("\n\n");
  const practice = (lang: 0 | 1) => {
    const [label, inputs] = studio.examples[2];
    const original = studio.variables
      .map((name, index) => `${name[lang]}: \`${inputs[index]}\``)
      .join("; ");
    return [
      independentPractice(
        [plan.task, p(solutionBody(0), solutionBody(1))],
        lang,
      ),
      lang
        ? `**Trước khi đánh dấu hoàn thành:** chạy lại mã của bài tương tác với bộ dữ liệu “${label[lang]}” (${original}). Câu hỏi bên dưới dùng tình huống này, không dùng số liệu mới trong bài tự luyện.`
        : `**Before marking complete:** run the walkthrough code again for “${label[lang]}” (${original}). The check below refers to that case, not the new practice inputs.`,
    ].join("\n\n");
  };
  return {
    lab: { content: lab(0), contentVi: lab(1), estimatedMinutes: 14 },
    practice: {
      content: practice(0),
      contentVi: practice(1),
      estimatedMinutes: 17,
    },
    extraTests: plan.trials.map(([inputs, expected]) => ({
      input: inputs.join(" "),
      expectedOutput: String(expected),
    })),
    python,
  };
}
