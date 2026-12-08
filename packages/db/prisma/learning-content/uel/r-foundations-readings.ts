import { foundationReading, rExample } from "./r-foundations-format";

const ledger = rExample(
  "opening <- 100\nrate_percent <- 6\nfee <- 2\n\nrate <- rate_percent / 100\ninterest <- opening * rate\ngross <- opening + interest\nclosing <- gross - fee\nprint(interest)\nprint(gross)\nprint(closing)",
  "[1] 6\n[1] 106\n[1] 104",
);
const orientation = foundationReading(
  16,
  [
    `Imagine a savings statement that lists an opening balance, an interest rate, and a fee. Your supervisor asks you to explain the final balance. A script gives you a record of the inputs and the order of the calculation. You can hand over that record, and a colleague can run it again with the same numbers or change one input to test a different case.

This section starts with that calculation. Next, you will read a small table while keeping account IDs intact, answer a probability question under a model, and inspect a series with a missing observation. You need no prior R experience. Predict one result by hand before running each example so you have something to compare with the output.

## From a statement to a script

Write down the units and the timing first. All money in this example is in **thousand VND**, and the 6% rate applies once to the opening balance. Calculate interest, add it to the opening balance, and then deduct the fixed fee. Keeping intermediate results makes it possible to locate a discrepancy.

## Worked example

| Input | Value |
| --- | ---: |
| Opening balance | 100 thousand VND |
| Interest rate | 6% for one period |
| Fee | 2 thousand VND |

> **By hand**
>
> Interest = 100 × (6 ÷ 100) = 6 thousand VND\\
> Gross balance = 100 + 6 = 106 thousand VND\\
> Closing balance = 106 − 2 = **104 thousand VND**

${ledger}

Read \`opening <- 100\` as “store 100 under the name opening.” The first three lines name the inputs. The next four lines reuse those names to calculate the results in order. The three \`print()\` calls display interest, gross balance, and closing balance in that same order. R adds \`[1]\` to mark the first value on a console line. It is separate from the result.

## Notes

- Keep monetary units consistent. Enter 2 for a fee of 2,000 VND when the other inputs use thousand VND.
- Enter a quoted 6% as \`6\` and divide by 100, or enter \`0.06\` directly. Convert the rate only once.
- Record when the fee is charged. Deducting it first would change the amount that earns interest.`,
    `Hãy hình dung một sao kê tiết kiệm ghi số dư đầu kỳ, lãi suất và phí. Người phụ trách yêu cầu bạn giải thích số dư cuối kỳ. Mã lệnh lưu lại đầu vào và thứ tự tính toán. Đồng nghiệp có thể chạy lại mã với cùng số liệu hoặc đổi một đầu vào để thử tình huống khác.

Phần này bắt đầu bằng phép tính đó. Tiếp theo, bạn sẽ đọc bảng mà vẫn giữ nguyên mã tài khoản, trả lời câu hỏi xác suất theo một mô hình và kiểm tra một chuỗi có quan sát bị thiếu. Bạn không cần biết R trước. Hãy dự đoán một kết quả bằng tay trước khi chạy mỗi ví dụ để có căn cứ đối chiếu.

## Từ sao kê đến mã lệnh

Trước hết, ghi rõ đơn vị và thời điểm phát sinh. Mọi số tiền trong ví dụ đều tính bằng **nghìn đồng** và lãi suất 6% áp dụng một lần cho số dư đầu kỳ. Tính tiền lãi, cộng vào số dư đầu kỳ, sau đó trừ phí cố định. Lưu riêng kết quả trung gian giúp bạn xác định phép tính nào gây sai lệch.

## Ví dụ có lời giải

| Đầu vào | Giá trị |
| --- | ---: |
| Số dư đầu kỳ | 100 nghìn đồng |
| Lãi suất | 6% cho một kỳ |
| Phí | 2 nghìn đồng |

> **Tính bằng tay**
>
> Tiền lãi = 100 × (6 ÷ 100) = 6 nghìn đồng\\
> Số dư trước phí = 100 + 6 = 106 nghìn đồng\\
> Số dư cuối kỳ = 106 − 2 = **104 nghìn đồng**

${ledger}

Đọc \`opening <- 100\` là “lưu số 100 dưới tên opening”. Ba dòng đầu đặt tên cho các đầu vào. Bốn dòng tiếp theo dùng lại các tên đó để tính lần lượt. Ba lệnh \`print()\` lần lượt in tiền lãi, số dư trước phí và số dư cuối kỳ. Ký hiệu \`[1]\` do R thêm để đánh dấu giá trị đầu tiên trên một dòng kết quả.

## Ghi chú

- Dùng cùng đơn vị tiền. Nếu phí là 2.000 đồng, hãy nhập 2 khi các đầu vào khác dùng đơn vị nghìn đồng.
- Nhập lãi suất 6% là \`6\` rồi chia cho 100, hoặc nhập trực tiếp \`0.06\`. Chỉ quy đổi một lần.
- Ghi rõ thời điểm thu phí. Trừ phí trước khi tính lãi làm thay đổi số tiền sinh lãi.`,
  ],
  [
    "1. Copy the script into an R script. Set the opening balance to 150 thousand VND, the rate to 8%, and the fee to 5 thousand VND.\n2. Predict the interest, gross balance, and closing balance by hand. Run all lines, then record those three amounts and the net change from the opening balance.",
    "1. Sao chép mã vào một tệp lệnh R. Dùng số dư đầu kỳ 150 nghìn đồng, lãi suất 8% và phí 5 nghìn đồng.\n2. Tính tay tiền lãi, số dư trước phí và số dư cuối kỳ. Chạy mọi dòng, sau đó ghi ba khoản đó và mức thay đổi ròng so với đầu kỳ.",
  ],
  [
    "Raise only the fee to 14 thousand VND. Which two printed values stay the same? Report the new closing balance and explain why it is below the starting balance.",
    "Chỉ tăng phí lên 14 nghìn đồng. Hai giá trị in nào giữ nguyên? Ghi số dư cuối kỳ mới và giải thích vì sao nó thấp hơn đầu kỳ.",
  ],
  [
    "### Reconcile your results\n\nAt 8%, 150 earns 12 thousand VND, so gross is 162. Deducting 5 leaves **157**, a net gain of **7**. With the higher fee, interest and gross stay at 12 and 162. Closing falls to **148** because the fee exceeds interest by 2. If gross changed, check that you edited only the fee.",
    "### Đối soát kết quả\n\nVới lãi suất 8%, 150 sinh 12 nghìn đồng tiền lãi, nên số dư trước phí là 162. Trừ phí 5 còn **157**, tăng ròng **7**. Khi tăng phí, tiền lãi và số dư trước phí vẫn là 12 và 162. Số dư cuối kỳ giảm còn **148** vì phí cao hơn tiền lãi 2. Nếu số dư trước phí thay đổi, hãy kiểm tra xem bạn có sửa đầu vào nào ngoài phí không.",
  ],
  {
    prompt: [
      "A savings account opens with 100 thousand VND, earns 6% for one period and pays a fee of 2 thousand VND after interest.\n\nWhat closing balance should your script report?",
      "Tài khoản tiết kiệm có 100 nghìn đồng đầu kỳ, hưởng lãi 6% trong một kỳ và trả phí 2 nghìn đồng sau khi tính lãi.\n\nMã cần báo số dư cuối kỳ là bao nhiêu?",
    ],
    options: [
      ["106 thousand VND", "106 nghìn đồng"],
      ["104 thousand VND", "104 nghìn đồng"],
      ["98 thousand VND", "98 nghìn đồng"],
    ],
    correct: 1,
    explanation: [
      "You added 6 thousand VND in interest before deducting the 2-thousand-VND fee.",
      "Bạn đã cộng 6 nghìn đồng tiền lãi rồi trừ 2 nghìn đồng tiền phí.",
    ],
  },
  [
    "## Further reading\n\n[An Introduction to R: Simple manipulations](https://cran.r-project.org/doc/manuals/r-release/R-intro.html#Simple-manipulations-numbers-and-vectors)",
    "## Đọc thêm\n\n[An Introduction to R: Simple manipulations (tiếng Anh)](https://cran.r-project.org/doc/manuals/r-release/R-intro.html#Simple-manipulations-numbers-and-vectors)",
  ],
);

const objectsCode = rExample(
  "opening <- 100\nrate <- 6 / 100\nclosing <- opening * (1 + rate)\nprint(closing)\nprint(opening)\nprint(opening == closing)",
  "[1] 106\n[1] 100\n[1] FALSE",
);
const objects = foundationReading(
  16,
  [
    `A colleague asks how a savings balance changed. You need both the original amount and the amount after interest to answer. Give them separate names in R so you can compare them later. This also makes each step easier to read than a formula made entirely of numbers.

## Store a value or compare two values

A named value is an **object** you can use later. R evaluates the expression on the right of \`<-\`, then stores the result under the name on the left. The right side can be a single number or an expression using objects you already created. The operator \`==\` asks whether two values are equal. It returns \`TRUE\` or \`FALSE\` and leaves the objects unchanged.

## Worked example

Start with 100 thousand VND and earn 6% for one period without a fee. For every unit of opening balance, you keep one unit and earn another 0.06.

> **By hand**
>
> Closing balance = 100 × (1 + 0.06) = **106 thousand VND**

${objectsCode}

The first two lines create \`opening\` and \`rate\`. The third adds 1 and the rate inside parentheses and then multiplies by the opening balance. R stores 106 in \`closing\`. The two print statements confirm both values. The comparison returns \`FALSE\` because 100 and 106 differ. The first object was never reassigned.

## Notes

- \`opening\` and \`Opening\` are different names in R.
- Run the whole script from the top after editing an input. Otherwise, the next line can reuse a value left over in memory.
- For calculations with rounding, allow a small numerical tolerance before deciding two results disagree.`,
    `Một đồng nghiệp hỏi số dư tiết kiệm thay đổi thế nào. Bạn cần cả số tiền ban đầu và số tiền sau khi tính lãi. Hãy đặt hai tên riêng trong R để tiện so sánh về sau. Cách này cũng dễ đọc hơn một công thức chỉ có các con số.

## Lưu hoặc so sánh giá trị

Giá trị có tên là một **đối tượng** mà bạn có thể dùng lại. R tính biểu thức bên phải \`<-\` rồi lưu kết quả dưới tên bên trái. Vế phải có thể là một số hoặc phép tính dùng các đối tượng đã tạo. Toán tử \`==\` hỏi hai giá trị có bằng nhau không. Nó trả về \`TRUE\` hoặc \`FALSE\` và giữ nguyên các đối tượng.

## Ví dụ có lời giải

Bắt đầu với 100 nghìn đồng, hưởng lãi 6% trong một kỳ và không thu phí. Với mỗi đơn vị tiền ban đầu, bạn giữ lại một đơn vị và nhận thêm 0,06 đơn vị tiền lãi.

> **Tính bằng tay**
>
> Số dư cuối kỳ = 100 × (1 + 0,06) = **106 nghìn đồng**

${objectsCode}

Hai dòng đầu tạo \`opening\` và \`rate\`. Dòng thứ ba cộng 1 với lãi suất trong ngoặc rồi nhân với số dư đầu kỳ. R lưu 106 vào \`closing\`. Hai lệnh in xác nhận cả hai giá trị. Phép so sánh trả về \`FALSE\` vì 100 và 106 khác nhau. Đối tượng ban đầu chưa được gán lại.

## Ghi chú

- \`opening\` và \`Opening\` là hai tên khác nhau trong R.
- Sau khi sửa đầu vào, chạy lại toàn bộ mã từ đầu. Nếu không, dòng tiếp theo có thể dùng giá trị cũ trong bộ nhớ.
- Với phép tính có làm tròn, hãy chấp nhận một sai số nhỏ trước khi kết luận hai kết quả khác nhau.`,
  ],
  [
    "1. Set the opening balance to 250 and the quoted rate to 4%. Predict both printed balances.\n2. Run all lines. Record both balances and the logical result. Explain why calculating the closing balance leaves the opening balance unchanged.",
    "1. Đổi số dư đầu kỳ thành 250 và lãi suất thành 4%. Dự đoán cả hai số dư.\n2. Chạy mọi dòng. Ghi hai số dư và kết quả logic. Giải thích vì sao phép tính số dư cuối kỳ giữ nguyên số dư đầu kỳ.",
  ],
  [
    "The same account pays a fee of 12 thousand VND. Create a new object called `fee`, then store the amount left after the fee in `net`. Print `net` and `net < opening`. Explain the logical result.",
    "Tài khoản đó phải trả phí 12 nghìn đồng. Tạo đối tượng `fee` rồi lưu số dư sau phí vào `net`. In `net` và `net < opening`. Giải thích kết quả logic.",
  ],
  [
    "### Follow the assignments\n\nAt 4%, 250 earns 10. Closing is 260, opening still prints 250, and the equality test is FALSE. For the second task, subtract 12 from 260 and assign the result to net. That prints **248**. The comparison is TRUE because 248 is below 250. If R says it cannot find fee, run the assignment that creates it first.",
    "### Theo dõi phép gán\n\nVới lãi suất 4%, 250 sinh 10. Số dư cuối kỳ là 260, số dư đầu kỳ vẫn in 250 và phép so sánh bằng cho FALSE. Ở bài vận dụng, trừ 12 từ 260 rồi gán vào net. Kết quả là **248**. Phép so sánh cho TRUE vì 248 nhỏ hơn 250. Nếu R báo không tìm thấy fee, hãy chạy dòng tạo đối tượng đó trước.",
  ],
  {
    prompt: [
      "In a new R session, you run opening <- 100 and then closing <- opening + 6.\n\nWhat will print(opening) display?",
      "Trong phiên R mới, bạn chạy opening <- 100 rồi chạy closing <- opening + 6.\n\nLệnh print(opening) hiển thị giá trị nào?",
    ],
    options: [
      ["106", "106"],
      ["6", "6"],
      ["100", "100"],
    ],
    correct: 2,
    explanation: [
      "You tracked the assignment correctly. The addition stores 106 in closing and leaves opening at 100.",
      "Bạn đã theo dõi đúng phép gán. Phép cộng lưu 106 vào closing và giữ nguyên opening ở 100.",
    ],
  },
);

export const rFoundationsIntroduction = {
  "r-basics-brief": orientation,
  "objects-concept": objects,
};
