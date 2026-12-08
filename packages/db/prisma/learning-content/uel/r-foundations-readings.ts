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
    `Sao kê tài khoản 0012 của Riverbank ghi số dư đầu kỳ là 100 nghìn đồng và lãi suất 6%. Khi đối chiếu sao kê, bạn cần giữ lại số dư ban đầu để biết tài khoản đã tăng hay giảm bao nhiêu. Ta sẽ lưu số dư ban đầu dưới một tên và kết quả tính được dưới một tên khác. Bài này dừng ở số dư trước phí. Bạn sẽ tính thêm phí ở buổi sau.

## Phép gán và phép so sánh

Trong R, bạn có thể đặt tên cho một **đối tượng** để gọi lại khi cần. Chẳng hạn, \`opening <- 100\` lưu số 100 dưới tên \`opening\`. Dấu \`<-\` là toán tử gán: R tính vế phải trước, rồi lưu kết quả dưới tên ở vế trái. Vế phải có thể là một số hoặc một phép tính dùng các tên đã tạo.

Dấu \`==\` dùng để kiểm tra hai giá trị có bằng nhau hay không. R trả về \`TRUE\` nếu bằng nhau và \`FALSE\` nếu khác nhau. Phép so sánh này không làm thay đổi giá trị đã lưu.

## Ví dụ có lời giải

Tài khoản có 100 nghìn đồng vào đầu kỳ. Lãi suất 6% nghĩa là cứ 100 nghìn đồng tiền gốc thì được cộng 6 nghìn đồng tiền lãi trong kỳ này. Ta tính số dư sau khi cộng lãi và chưa trừ phí.

> **Số dư sau khi cộng lãi**
>
> Số dư trước phí = 100 × (1 + 0,06) = **106 nghìn đồng**

${objectsCode}

Hai dòng đầu lưu số dư đầu kỳ vào \`opening\` và lãi suất dạng thập phân vào \`rate\`. Ở dòng tiếp theo, R tính \`1 + rate\` trong ngoặc trước, rồi nhân với \`opening\` và gán kết quả 106 cho \`closing\`.

Hai lệnh \`print()\` đầu tiên lần lượt in 106 và 100. Ký hiệu \`[1]\` chỉ vị trí của giá trị đầu tiên trên dòng, không phải một phần của số dư. Phép so sánh trả về \`FALSE\` vì \`opening\` vẫn là 100 còn \`closing\` là 106.

## Ghi chú

- R phân biệt chữ hoa và chữ thường. \`opening\` và \`Opening\` là hai tên khác nhau.
- Sau khi đổi số liệu, chạy lại đoạn mã từ đầu để các phép tính dùng giá trị mới.
- Khi so sánh kết quả tính bằng số thập phân, đôi lúc cần cho phép sai số rất nhỏ do cách máy tính lưu số.`,
  ],
  [
    "1. Set the opening balance to 250 and the quoted rate to 4%. Predict both printed balances.\n2. Run all lines. Record both balances and the logical result. Explain why calculating the closing balance leaves the opening balance unchanged.",
    "1. Đổi số dư đầu kỳ thành 250 nghìn đồng và lãi suất thành 4%. Trước khi chạy, thử đoán hai lệnh in sẽ cho số nào.\n2. Chạy lại toàn bộ đoạn mã. Ghi số dư sau khi cộng lãi, số dư đầu kỳ và kết quả so sánh. Chỉ ra dòng nào gán giá trị cho `closing` và vì sao dòng đó không đổi `opening`.",
  ],
  [
    "The same account pays a fee of 12 thousand VND. Create a new object called `fee`, then store the amount left after the fee in `net`. Print `net` and `net < opening`. Explain the logical result.",
    "Giả sử tài khoản phải trả thêm 12 nghìn đồng tiền phí. Lưu mức phí vào `fee`, rồi lấy số dư sau khi cộng lãi trừ phí và gán kết quả cho `net`. In `net` và `net < opening` để xem số dư sau phí có thấp hơn số dư đầu kỳ không.",
  ],
  [
    "### Follow the assignments\n\nAt 4%, 250 earns 10. Closing is 260, opening still prints 250, and the equality test is FALSE. For the second task, subtract 12 from 260 and assign the result to net. That prints **248**. The comparison is TRUE because 248 is below 250. If R says it cannot find fee, run the assignment that creates it first.",
    "### Đối chiếu với kết quả R\n\nTài khoản có 250 nghìn đồng, lãi suất 4% nên tiền lãi là 10 nghìn đồng. R in số dư sau khi cộng lãi là **260**, rồi in số dư đầu kỳ là **250**. Hai số khác nhau nên phép so sánh bằng trả về `FALSE`.\n\nỞ bài vận dụng, trừ phí 12 nghìn đồng thì còn **248 nghìn đồng**. Vì 248 nhỏ hơn 250, `net < opening` trả về `TRUE`. Nếu R báo không tìm thấy `fee`, hãy chạy dòng gán mức phí trước khi tính `net`.",
  ],
);

export const rFoundationsReadings = {
  "objects-concept": objects,
};
