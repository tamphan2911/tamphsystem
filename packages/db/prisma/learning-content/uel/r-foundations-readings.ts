import { foundationReading, rExample } from "./r-foundations-format";

const objectsCode = rExample(
  "opening <- 100\nrate <- 6 / 100\nclosing <- opening * (1 + rate)\nprint(closing)\nprint(opening)\nprint(opening == closing)",
  "[1] 106\n[1] 100\n[1] FALSE",
);
const objects = foundationReading(
  16,
  [
    `Start Riverbank's reconciliation by recording the opening balance of account 0012 before applying its 6% rate. The desk needs the opening amount, the interest, and the eventual closing amount as separate values. In this first script, stop before the fee so you can verify how R stores values. The next session adds the fee and reconciles the statement.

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
    `Bắt đầu đối soát tại Riverbank bằng cách ghi số dư đầu kỳ của tài khoản 0012 trước khi áp dụng lãi suất 6%. Nhóm cần tách số dư đầu, tiền lãi và số dư cuối. Trong mã đầu tiên, dừng trước khi trừ phí để kiểm tra cách R lưu giá trị. Bài sau sẽ thêm phí để đối soát sao kê.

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
);

export const rFoundationsReadings = {
  "objects-concept": objects,
};
