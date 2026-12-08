import { foundationReading, rExample } from "./r-foundations-format";

const balanceCode = rExample(
  "opening <- 100\nrate_percent <- 6\nfee <- 2\ninterest <- opening * (rate_percent / 100)\ngross <- opening + interest\nnet <- gross - fee\nprint(c(interest, gross, net, net - opening))",
  "[1]   6 106 104   4",
);
const balance = foundationReading(
  16,
  [
    `A savings account can earn interest and still finish with less money than it started with. To explain how, keep track of three amounts: the interest earned, the balance before charges, and the balance after charges. Reporting just the interest can make an account look more profitable than it was.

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
    `Tài khoản tiết kiệm có thể sinh lãi nhưng vẫn kết kỳ với ít tiền hơn lúc đầu. Để giải thích, hãy theo dõi ba khoản: tiền lãi, số dư trước phí và số dư sau phí. Nếu chỉ báo cáo tiền lãi, bạn có thể khiến tài khoản trông sinh lời hơn thực tế.

## Tính số dư từ các khoản phát sinh

Bắt đầu với số dư được hưởng lãi. Đổi lãi suất phần trăm sang dạng thập phân rồi nhân với số dư đầu kỳ. Cộng lãi để ra số dư trước phí, sau đó trừ phí để ra số dư ròng. Cuối cùng, so số dư ròng với số dư đầu kỳ để xác định lãi hoặc lỗ thực tế. Mọi khoản tiền phải dùng cùng một đơn vị.

## Ví dụ có lời giải

Dùng số dư đầu kỳ 100 nghìn đồng, lãi suất 6% trong một kỳ và phí cuối kỳ 2 nghìn đồng.

> **Đối soát số dư**
>
> Tiền lãi = 100 × 0,06 = 6\\
> Số dư trước phí = 100 + 6 = 106\\
> Số dư ròng = 106 − 2 = 104\\
> Thay đổi ròng = 104 − 100 = **+4 nghìn đồng**

${balanceCode}

\`c()\` gom bốn kết quả trên một dòng theo thứ tự đã chỉ định. Số cuối là **mức thay đổi** ròng, còn số thứ ba là **số dư** ròng. Nếu chỉ tăng phí thêm 2, tiền lãi và số dư trước phí vẫn là 6 và 106. Số dư ròng mới là 102 và khoản tăng giảm xuống còn 2.

## Ghi chú

- Mô hình tính lãi đơn một kỳ rồi mới trừ phí cố định.
- Nếu phí bằng tiền lãi, số dư giữ nguyên. Nếu phí cao hơn tiền lãi, số dư giảm ròng.
- Làm tròn ở bước trình bày cuối cùng. Giữ kết quả trung gian để đối soát sai lệch nhỏ.`,
  ],
  [
    "1. Use 180 thousand VND opening balance, a one-period rate of 5%, and a fee of 12 thousand VND.\n2. Calculate interest, gross balance, net balance, and net change by hand. Run the script with those inputs and compare each output.\n3. Write one sentence explaining whether the original capital was preserved.",
    "1. Dùng số dư đầu kỳ 180 nghìn đồng, lãi suất một kỳ 5% và phí 12 nghìn đồng.\n2. Tính tay tiền lãi, số dư trước phí, số dư ròng và thay đổi ròng. Chạy mã với các đầu vào đó và đối chiếu từng kết quả.\n3. Viết một câu giải thích vốn ban đầu có được bảo toàn không.",
  ],
  [
    "Keep the principal and rate fixed. Determine the largest fee that leaves the original capital intact. Enter that fee in the script and verify that the net change is zero.",
    "Giữ nguyên vốn và lãi suất. Tìm mức phí lớn nhất vẫn giữ được vốn ban đầu. Nhập mức phí đó và kiểm tra thay đổi ròng bằng 0.",
  ],
  [
    "### Compare interest with the fee\n\nThe interest is 9, gross is 189, and net is **177 thousand VND**. The net change is **−3** because the fee exceeds interest by 3. The largest fee that preserves capital is **9 thousand VND**. With that fee, 189 − 9 returns the opening balance of 180.",
    "### So sánh tiền lãi với phí\n\nTiền lãi là 9, số dư trước phí là 189 và số dư ròng là **177 nghìn đồng**. Thay đổi ròng là **−3** vì phí cao hơn lãi 3. Phí lớn nhất để bảo toàn vốn là **9 nghìn đồng**. Với mức phí đó, 189 − 9 cho đúng số dư ban đầu 180.",
  ],
  {
    prompt: [
      "An account opens with 200 thousand VND. It earns 4% in one period and pays a fee of 10 thousand VND after interest.\n\nWhich closing balance and net change are correct?",
      "Một tài khoản có 200 nghìn đồng đầu kỳ, hưởng lãi 4% trong một kỳ và trả phí 10 nghìn đồng sau khi tính lãi.\n\nCặp số dư cuối kỳ và mức thay đổi ròng nào đúng?",
    ],
    options: [
      ["198, down 2 thousand VND", "198, giảm 2 nghìn đồng"],
      ["208, up 8 thousand VND", "208, tăng 8 nghìn đồng"],
      ["190, down 10 thousand VND", "190, giảm 10 nghìn đồng"],
    ],
    correct: 0,
    explanation: [
      "You accounted for both cash movements. The account earned 8 and paid 10, leaving 198 thousand VND.",
      "Bạn đã tính cả hai khoản phát sinh. Tài khoản nhận 8 và trả 10, còn 198 nghìn đồng.",
    ],
  },
);

const traceCode = rExample(
  'a <- 100\nb <- 6\nc <- 2\n\nanswer <- a * (1 + b / 100) - c\ncat(format(round(answer, 4), scientific = FALSE, trim = TRUE, decimal.mark = "."), "\\n", sep = "")',
  "104",
);
const trace = foundationReading(
  18,
  [
    `A single R expression can calculate the entire balance. When its output looks surprising, trace it in the same order R evaluates it. This reading connects the named steps from the previous example to the compact version used in the coding exercises.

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
    `Một biểu thức R có thể tính toàn bộ số dư. Khi kết quả bất ngờ, hãy lần theo đúng thứ tự R thực hiện. Bài đọc này nối các bước có tên ở ví dụ trước với dạng rút gọn dùng trong bài thực hành lập trình.

## Đọc đầu vào và lần theo phép tính

Trong mã mẫu, \`a\` là số dư đầu kỳ tính bằng nghìn đồng, \`b\` là lãi suất theo thang phần trăm và \`c\` là phí tính bằng nghìn đồng. Biểu thức chia \`b\` cho 100 rồi cộng 1 trước khi nhân. Phép trừ thực hiện sau phép nhân. Cuối cùng, phép gán lưu kết quả số dưới tên bắt buộc là \`answer\`.

## Ví dụ có lời giải

> **Lần theo biểu thức**
>
> Đổi lãi suất = 6 ÷ 100 = 0,06\\
> Hệ số tăng trưởng = 1 + 0,06 = 1,06\\
> Số dư trước phí = 100 × 1,06 = 106\\
> Giá trị lưu vào answer = 106 − 2 = **104**

${traceCode}

Dòng cuối xử lý việc hiển thị. \`round(answer, 4)\` làm tròn kết quả in đến tối đa bốn chữ số thập phân. \`format()\` dùng dạng thập phân thông thường với dấu chấm và \`cat()\` in chuỗi cùng ký tự xuống dòng. Các lệnh đó giữ nguyên giá trị lưu trong \`answer\`. Khi làm bài, hãy giữ dòng in có sẵn để bộ kiểm tra so sánh đúng kết quả.

## Ghi chú

- Dùng đúng tên biến trong mã mẫu. Trong mã riêng, hãy chọn tên dễ hiểu hơn a, b và c.
- Giữ phép trừ phí ngoài ngoặc. Phí là số tiền, còn hệ số tăng trưởng không có đơn vị tiền.
- Với mã mẫu này, nhập \`b <- 6\` cho lãi suất 6%. Nhập 0,06 rồi vẫn dùng \`b / 100\` sẽ quy đổi hai lần.`,
  ],
  [
    "1. Keep a = 100 and b = 6. Change only c from 2 to 4.\n2. Write down the rate, growth factor, gross balance, and predicted answer before running the script.\n3. Run all lines and explain which calculation is affected by the fee change.",
    "1. Giữ a = 100 và b = 6. Chỉ đổi c từ 2 thành 4.\n2. Ghi lãi suất đã đổi, hệ số tăng trưởng, số dư trước phí và kết quả dự kiến trước khi chạy mã.\n3. Chạy mọi dòng và giải thích bước nào chịu tác động của việc đổi phí.",
  ],
  [
    "Reset c to 2. Someone replaces b = 6 with b = 0.06 and keeps the formula. Write the rate the formula actually uses and predict the printed balance. Fix the input so the script follows the exercise convention.",
    "Đặt lại c bằng 2. Một người thay b = 6 bằng b = 0,06 và giữ công thức. Ghi lãi suất thực sự được dùng và dự đoán số dư in ra. Sửa đầu vào để tuân theo quy ước của bài.",
  ],
  [
    "### Find the first step that differs\n\nWith a fee of 4, the rate is 0.06, the growth factor is 1.06, and gross is still 106. Only the subtraction changes, so the script prints **102**. With b = 0.06, the calculation uses 0.0006, giving gross 100.06 and net **98.06**. To use the original formula, restore b = 6.",
    "### Tìm bước đầu tiên bị lệch\n\nVới phí 4, lãi suất là 0,06, hệ số là 1,06 và số dư trước phí vẫn là 106. Chỉ phép trừ thay đổi nên mã in **102**. Nếu b = 0,06, phép tính dùng 0,0006, cho số dư trước phí 100,06 và số dư ròng **98,06**. Để dùng công thức gốc, hãy đặt lại b = 6.",
  ],
  {
    prompt: [
      "The script calculates answer <- a * (1 + b / 100) - c. The quoted rate is 6%.\n\nWhich value should you assign to b to use this formula as written?",
      "Mã tính answer <- a * (1 + b / 100) - c. Lãi suất niêm yết là 6%.\n\nCần gán giá trị nào cho b để dùng nguyên công thức?",
    ],
    options: [
      ["0.06", "0.06"],
      ["6", "6"],
      ["0.0006", "0.0006"],
    ],
    correct: 1,
    explanation: [
      "You matched the input to the formula. It divides 6 by 100 to obtain the decimal rate 0.06.",
      "Bạn đã chọn đầu vào phù hợp với công thức. Phép chia 6 cho 100 cho lãi suất thập phân 0,06.",
    ],
  },
);

export const rFoundationsCalculations = {
  "uel-finance-r-r-basics-reading": balance,
  "r-basics-r-trace": trace,
};
