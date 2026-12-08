import { foundationReading, rExample } from "./r-foundations-format";

const balanceCode = rExample(
  "opening <- 100\nrate_percent <- 6\nfee <- 2\ninterest <- opening * (rate_percent / 100)\ngross <- opening + interest\nnet <- gross - fee\nprint(c(interest, gross, net, net - opening))",
  "[1]   6 106 104   4",
);
const balance = foundationReading(
  16,
  [
    `You have already stored the inputs for Riverbank account 0012. Now the desk needs to reconcile the end-of-period statement. Keep track of interest earned, balance before charges, and balance after charges. The three amounts also let you test whether a higher fee would leave the account below its opening balance.

## Build the balance from cash movements

Start with the balance that earns interest. Convert the quoted percentage to a decimal, then multiply by the opening balance. Add interest to get the gross balance. Deduct the fee to get the net balance. Finally, compare the net balance with the opening balance to see the actual gain or loss. All money must use the same unit.

## Worked example

Use an opening balance of 100 thousand VND, 6% interest for one period, and a 2-thousand-VND end-of-period fee.

> **Balance reconciliation**
>
> Interest = 100 × 0.06 = 6\\
> Gross balance = 100 + 6 = 106\\
> Net balance = 106 − 2 = 104\\
> Net change = 104 − 100 = **+4 thousand VND**

${balanceCode}

\`c()\` puts the four results on one line, in the order specified. The last number is the net **change**, while the third is the net **balance**. If you increase the fee by 2 and leave the other inputs alone, interest and gross stay at 6 and 106. The new net balance is 102 and the gain drops to 2.

## Notes

- This model applies one period of simple interest and deducts a fixed fee afterward.
- When the fee equals interest, the balance is unchanged. A larger fee produces a net loss.
- Round for display at the end. Keep the intermediate amounts available to reconcile small differences.`,
    `Ở buổi trước, tài khoản 0012 có 106 nghìn đồng sau khi cộng lãi. Sao kê Riverbank còn ghi một khoản phí cuối kỳ. Để kiểm tra số dư trên sao kê, bạn cần tách riêng tiền lãi và tiền phí. Khi đó, nếu số dư cuối kỳ thấp hơn số dư đầu kỳ, bạn có thể chỉ ra khoản chênh lệch đến từ đâu.

## Tính lãi trước, trừ phí sau

Đổi lãi suất sang dạng thập phân rồi nhân với số dư đầu kỳ để tính tiền lãi. Cộng khoản lãi vào số dư đầu kỳ để có **số dư trước phí**. Sau khi trừ phí, bạn có **số dư cuối kỳ**. Lấy số dư cuối kỳ trừ số dư đầu kỳ để biết tài khoản thực tăng hay giảm bao nhiêu. Trong ví dụ này, mọi khoản tiền đều tính bằng nghìn đồng.

## Ví dụ có lời giải

Tài khoản 0012 có 100 nghìn đồng đầu kỳ, hưởng lãi suất 6% và chịu phí 2 nghìn đồng vào cuối kỳ.

> **Đối soát số dư**
>
> Tiền lãi = 100 × 0,06 = 6\\
> Số dư trước phí = 100 + 6 = 106\\
> Số dư cuối kỳ = 106 − 2 = 104\\
> Mức tăng sau phí = 104 − 100 = **4 nghìn đồng**

${balanceCode}

Hàm \`c()\` gom bốn kết quả vào một vectơ; \`print()\` in chúng theo thứ tự đã viết. Số thứ ba, **104**, là số dư cuối kỳ. Số cuối, **4**, cho biết tài khoản tăng bao nhiêu so với đầu kỳ. Nếu phí tăng từ 2 lên 4 nghìn đồng, tiền lãi vẫn là 6 và số dư trước phí vẫn là 106. Khi đó, số dư cuối kỳ còn 102 và tài khoản chỉ tăng 2 nghìn đồng.

## Ghi chú

- Bài này tính lãi một lần trên số dư đầu kỳ và trừ phí cố định vào cuối kỳ.
- Nếu phí bằng tiền lãi, số dư cuối kỳ bằng số dư đầu kỳ. Phí cao hơn tiền lãi thì số dư giảm.
- Chỉ làm tròn khi trình bày. Giữ số chưa làm tròn để đối chiếu nếu kết quả lệch nhẹ.`,
  ],
  [
    "1. Use 180 thousand VND opening balance, a one-period rate of 5%, and a fee of 12 thousand VND.\n2. Change the inputs in the script and use R to print interest, gross balance, net balance, and net change.\n3. Write one sentence explaining whether the original capital was preserved.",
    "1. Đổi số dư đầu kỳ thành 180 nghìn đồng, lãi suất thành 5% và phí thành 12 nghìn đồng.\n2. Chạy mã R để in tiền lãi, số dư trước phí, số dư cuối kỳ và chênh lệch so với đầu kỳ.\n3. Dựa vào số cuối cùng, cho biết tài khoản còn đủ số tiền gốc không và giải thích vì sao.",
  ],
  [
    "Keep the principal and rate fixed. Determine the largest fee that leaves the original capital intact. Enter that fee in the script and verify that the net change is zero.",
    "Giữ nguyên số dư đầu kỳ và lãi suất. Tìm mức phí cao nhất để số dư cuối kỳ vẫn bằng số dư đầu kỳ. Thay mức phí trong mã rồi kiểm tra xem chênh lệch có bằng 0 không.",
  ],
  [
    "### Compare interest with the fee\n\nThe interest is 9, gross is 189, and net is **177 thousand VND**. The net change is **−3** because the fee exceeds interest by 3. The largest fee that preserves capital is **9 thousand VND**. With that fee, 189 − 9 returns the opening balance of 180.",
    "### Tiền phí đã làm số dư thay đổi thế nào?\n\nTiền lãi là 9 nghìn đồng nên số dư trước phí là 189 nghìn đồng. Trừ 12 nghìn đồng tiền phí thì còn **177 nghìn đồng**, thấp hơn đầu kỳ 3 nghìn đồng.\n\nMức phí cao nhất để giữ nguyên tiền gốc là **9 nghìn đồng**, đúng bằng tiền lãi. Chạy lại với mức phí này, R cho số dư cuối kỳ là 180 nghìn đồng và chênh lệch bằng 0.",
  ],
);

const traceCode = rExample(
  'a <- 100\nb <- 6\nc <- 2\n\nanswer <- a * (1 + b / 100) - c\ncat(format(round(answer, 4), scientific = FALSE, trim = TRUE, decimal.mark = "."), "\\n", sep = "")',
  "104",
);
const trace = foundationReading(
  18,
  [
    `Riverbank's reviewer gets a single R expression for the closing balance of account 0012. To audit it, trace the same intermediate quantities you used earlier. This reading connects those named steps to the compact expression and shows why a rate supplied on the wrong scale changes the result.

## Read the inputs and the calculation

In the exercise template, \`a\` is the opening balance in thousand VND, \`b\` is the interest rate on the percentage scale, and \`c\` is the fee in thousand VND. The expression divides \`b\` by 100 and adds 1 before multiplying. The subtraction happens after multiplication. The assignment then stores the numeric result under the required name, \`answer\`.

## Worked example

> **Trace the expression**
>
> Rate conversion = 6 ÷ 100 = 0.06\\
> Growth factor = 1 + 0.06 = 1.06\\
> Balance before fee = 100 × 1.06 = 106\\
> Value stored in answer = 106 − 2 = **104**

${traceCode}

The last line handles display. \`round(answer, 4)\` rounds to at most four decimal places in the printed result. \`format()\` uses ordinary decimal notation with a decimal point, and \`cat()\` writes the text and a newline. Those calls leave the stored value of \`answer\` unchanged. In the exercise, keep the output line provided so the checker can compare the expected number.

## Notes

- Use the names given in an exercise template. In your own scripts, choose more descriptive names than a, b, and c.
- Keep the fee outside the parentheses. It is an amount of money, while the growth factor has no monetary unit.
- With this template, use \`b <- 6\` for 6%. Using 0.06 with \`b / 100\` converts the rate twice.`,
    `Trong báo cáo Riverbank, bạn gặp một dòng mã gộp toàn bộ phép tính số dư của tài khoản 0012. Bạn đã làm từng bước ở buổi trước, nên có thể đọc dòng này theo cùng thứ tự: đổi lãi suất, tính số dư trước phí rồi trừ phí. Cách đọc đó cũng giúp tìm lỗi khi ai đó nhập lãi suất ở dạng thập phân vào chỗ đang cần số phần trăm.

## R tính theo thứ tự nào?

Trong mã mẫu, \`a\` là số dư đầu kỳ, \`b\` là lãi suất ghi theo phần trăm và \`c\` là phí. Hai khoản tiền đều tính bằng nghìn đồng. R tính biểu thức trong ngoặc trước: chia \`b\` cho 100 rồi cộng 1. Sau đó, R nhân với số dư đầu kỳ, trừ phí và gán kết quả cho \`answer\`.

## Ví dụ có lời giải

> **Lần theo biểu thức**
>
> Lãi suất dạng thập phân = 6 ÷ 100 = 0,06\\
> Hệ số sau khi tính lãi = 1 + 0,06 = 1,06\\
> Số dư trước phí = 100 × 1,06 = 106\\
> Số dư cuối kỳ = 106 − 2 = **104 nghìn đồng**

${traceCode}

Dòng cuối chỉ định cách in kết quả. \`round(answer, 4)\` làm tròn số dùng để in đến bốn chữ số thập phân. \`format()\` chuyển số đó thành văn bản với dấu chấm thập phân, còn \`cat()\` in văn bản rồi xuống dòng. Không có phép gán mới cho \`answer\`, nên giá trị đã lưu trong \`answer\` vẫn giữ nguyên. Khi kiểm thử, giữ dòng in có sẵn để kết quả đúng định dạng.

## Ghi chú

- Trong bài này, giữ tên biến như mã mẫu. Với mã viết riêng, nên chọn tên cho biết biến chứa số dư, lãi suất hay phí.
- Trừ phí sau khi đã tính số dư có lãi. Phí là một khoản tiền, còn \`1 + b / 100\` là một hệ số.
- Nhập \`b <- 6\` cho lãi suất 6%. Nếu nhập \`b <- 0.06\`, phép chia cho 100 trong công thức sẽ làm lãi suất nhỏ đi thêm 100 lần.`,
  ],
  [
    "1. Keep a = 100 and b = 6. Change only c from 2 to 4.\n2. Write down the rate, growth factor, gross balance, and predicted answer before running the script.\n3. Run all lines and explain which calculation is affected by the fee change.",
    "1. Giữ `a` bằng 100 và `b` bằng 6. Chỉ tăng phí `c` từ 2 lên 4 nghìn đồng.\n2. Chạy lại mã. Đối chiếu lãi suất dạng thập phân, hệ số sau khi tính lãi và số dư trước phí với ví dụ.\n3. Cho biết bước nào thay đổi và vì sao số dư cuối kỳ giảm.",
  ],
  [
    "Reset c to 2. Someone replaces b = 6 with b = 0.06 and keeps the formula. Write the rate the formula actually uses and predict the printed balance. Fix the input so the script follows the exercise convention.",
    "Đưa phí `c` về 2. Thử nhập `b <- 0.06` mà giữ nguyên công thức. Chạy mã và ghi lại lãi suất mà phép tính thực sự dùng, cùng số dư R in ra. Sau đó sửa `b` để công thức tính đúng lãi suất 6%.",
  ],
  [
    "### Find the first step that differs\n\nWith a fee of 4, the rate is 0.06, the growth factor is 1.06, and gross is still 106. Only the subtraction changes, so the script prints **102**. With b = 0.06, the calculation uses 0.0006, giving gross 100.06 and net **98.06**. To use the original formula, restore b = 6.",
    "### Đối chiếu từng bước\n\nKhi phí tăng lên 4 nghìn đồng, lãi suất vẫn là 0,06 ở dạng thập phân, hệ số vẫn là 1,06 và số dư trước phí vẫn là 106 nghìn đồng. Chỉ bước trừ phí thay đổi, nên R in **102**.\n\nKhi nhập `b <- 0.06`, R còn chia tiếp cho 100 và dùng lãi suất 0,0006. Số dư trước phí là 100,06 nghìn đồng. Trừ phí 2 nghìn đồng thì còn **98,06 nghìn đồng**. Dùng lại `b <- 6` để khôi phục cách tính trong ví dụ.",
  ],
);

export const rFoundationsCalculations = {
  "uel-finance-r-r-basics-reading": balance,
  "r-basics-r-trace": trace,
};
