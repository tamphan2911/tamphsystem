import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const beginnerPythonFeedback: Readonly<Record<string, Bilingual>> = {
  "python-finance-setup-first-program": [
    "Assignment stores the value under a name. In a script it does not display anything; use print(value). A notebook can also show the value of a standalone expression at the end of a cell, but that is not what assignment does.",
    "Phép gán lưu giá trị dưới một tên biến. Trong tệp Python, dòng gán không in gì; muốn thấy giá trị, dùng print(value). Notebook còn có thể tự hiện giá trị của biểu thức đứng riêng ở cuối ô, nhưng đó không phải phép gán.",
  ],
  "ledger-signed-balances-trace": [
    "The code adds the receipt and subtracts the payment, so 90 + 40 − 150 returns −20 thousand VND. The result is signed: it indicates a shortfall, not 20 in available cash.",
    "Mã cộng khoản thu rồi trừ khoản chi: 90 + 40 − 150 ra −20 nghìn đồng. Dấu âm cho biết thiếu tiền, không phải còn 20 nghìn đồng để chi.",
  ],
  "ledger-signed-balances-lab": [
    "Both runs reach 130 before payment. The larger payment changes the printed close from 45 to −20 thousand VND; the opening and receipt did not change.",
    "Cả hai lượt chạy đều lên 130 trước khi chi. Khoản chi lớn hơn làm số dư cuối kỳ in ra giảm từ 45 xuống −20 nghìn đồng; số dư đầu kỳ và khoản thu vẫn giữ nguyên.",
  ],
  "ledger-signed-balances-practice": [
    "The program first reaches 150, then deducts 75. The last printed value is 75 thousand VND, not the intermediate balance of 150.",
    "Chương trình cộng khoản thu trước, được 150, rồi trừ 75. Giá trị in ở cuối là 75 nghìn đồng, không phải số dư trung gian 150.",
  ],
  "python-finance-numbers-type-choices": [
    "An ID labels a record; it is not a quantity. Converting a value like '007' to int gives 7 and loses the leading zeros. Keep it as text when those characters matter.",
    "Mã giao dịch dùng để nhận diện bản ghi, không phải đại lượng để tính. Đổi '007' sang int được 7 và mất hai số 0 đầu. Hãy giữ dạng chuỗi khi các ký tự đó có ý nghĩa.",
  ],
  "ledger-integer-money-trace": [
    "Convert dollars to cents first: 12 × 100 + 35 = 1,235. The fee is zero, so the program prints the same integer, 1235.",
    "Đổi đô la sang cent trước: 12 × 100 + 35 = 1.235. Vì phí bằng 0, chương trình in đúng số nguyên 1235.",
  ],
  "ledger-integer-money-lab": [
    "Both runs begin with 1,235 cents. The card purchase deducts 18 and gives 1,217; the fee-waived case gives 1,235, so its net amount is higher by 18 cents.",
    "Cả hai đều có 1.235 cent trước phí. Mua bằng thẻ bị trừ 18 cent, còn 1.217. Khi miễn phí, kết quả vẫn là 1.235, cao hơn 18 cent.",
  ],
  "ledger-integer-money-practice": [
    "The refund starts at 307 cents, then the 24-cent fee leaves 283. Keep all three intermediate amounts in cents so the program does not mix dollars and cents.",
    "Khoản hoàn tiền ban đầu là 307 cent. Trừ phí 24 cent còn 283. Giữ các giá trị đều tính bằng cent để chương trình không trộn đô la với cent.",
  ],
  "python-finance-control-if-else": [
    "The condition uses <=, so a request that equals the balance passes. Replacing <= with < would reject a request for exactly 150.",
    "Điều kiện dùng <= nên yêu cầu đúng bằng số dư vẫn được chấp nhận. Nếu đổi thành < thì yêu cầu rút đúng 150 sẽ bị từ chối.",
  ],
  "ledger-overdraft-boundary-trace": [
    "The withdrawal makes the balance 80 − 81 = −1. That satisfies balance < 0, so the fee is deducted and the result is −9 thousand VND.",
    "Sau khi rút, số dư là 80 − 81 = −1. Điều kiện balance < 0 đúng nên chương trình trừ thêm phí 8 và cho kết quả −9 nghìn đồng.",
  ],
  "ledger-overdraft-boundary-lab": [
    "The first run ends at zero and does not pay a fee. The second ends at −1 before the fee and −9 after it. The second value is lower because it crosses into the fee branch.",
    "Lượt đầu còn đúng 0 nên không mất phí. Lượt sau còn −1 trước phí và −9 sau phí. Kết quả thấp hơn vì lượt sau rơi vào nhánh trừ phí.",
  ],
  "ledger-overdraft-boundary-practice": [
    "After withdrawing 65 from 45, the balance is −20. The condition is true, so subtract another 6. The result is −26 thousand VND.",
    "Rút 65 từ số dư 45 thì còn −20. Điều kiện số dư âm đúng nên trừ thêm 6 tiền phí. Kết quả là −26 nghìn đồng.",
  ],
  "python-finance-functions-define-and-call": [
    "print displays text; return gives the caller a value to store or reuse. A function that only prints and reaches its end returns None, whatever appeared on the screen.",
    "print hiển thị nội dung, còn return chuyển giá trị cho chỗ gọi để lưu hoặc dùng tiếp. Nếu hàm chỉ in rồi chạy hết, hàm trả về None dù màn hình đã hiện kết quả.",
  ],
  "ledger-interest-function-trace": [
    "For 12 months the time factor is one year, so the function returns 12,000 × 0.06 × 1 = 720 thousand VND. The return value is interest only, not principal plus interest.",
    "12 tháng bằng một năm, nên hàm trả về 12.000 × 0,06 × 1 = 720 nghìn đồng. Giá trị trả về chỉ là tiền lãi, chưa cộng tiền gốc.",
  ],
  "ledger-interest-function-lab": [
    "Principal and annual percentage are unchanged. The function returns 360 for six months and 720 for twelve months. The time factor doubles under simple interest.",
    "Tiền gốc và lãi suất năm không đổi. Hàm trả 360 cho sáu tháng và 720 cho mười hai tháng. Với lãi đơn, thời gian gấp đôi thì tiền lãi gấp đôi.",
  ],
  "ledger-interest-function-practice": [
    "The annual interest on 9,000 at 8% is 720 thousand VND. Four months are one-third of a year, so the function returns 240 thousand VND.",
    "Với gốc 9.000 và lãi suất 8%, tiền lãi một năm là 720 nghìn đồng. Bốn tháng bằng một phần ba năm nên hàm trả về 240 nghìn đồng.",
  ],
  "python-finance-strings-string-positions": [
    "The stop index is excluded. For example, 'ABCDE'[1:3] contains the characters at indices 1 and 2, giving 'BC', not 'BCD'.",
    "Chỉ số kết thúc không được lấy. Chẳng hạn, 'ABCDE'[1:3] lấy ký tự ở vị trí 1 và 2, được 'BC', không phải 'BCD'.",
  ],
  "ledger-reference-format-trace": [
    "zfill pads to a minimum width; it does not shorten '1288'. The program builds '1288-00042', which has 4 + 1 + 5 = 10 characters.",
    "zfill chỉ thêm số 0 cho đủ độ dài tối thiểu, không cắt '1288'. Chương trình ghép '1288-00042', dài 4 + 1 + 5 = 10 ký tự.",
  ],
  "ledger-reference-format-lab": [
    "'007-00042' has nine characters. The longer branch code produces '1288-00042', which has ten. The hyphen and serial widths stay the same.",
    "'007-00042' dài chín ký tự. Mã chi nhánh dài hơn tạo '1288-00042', dài mười ký tự. Dấu gạch ngang và độ dài phần số thứ tự không đổi.",
  ],
  "ledger-reference-format-practice": [
    "The new width gives '000012' and the five-digit serial becomes '00231'. Joining them with a hyphen makes a string of 6 + 1 + 5 = 12 characters.",
    "Độ dài mới cho phần chi nhánh '000012', còn số thứ tự năm chữ số là '00231'. Ghép qua một dấu gạch ngang được 6 + 1 + 5 = 12 ký tự.",
  ],
  "ledger-quote-label-trace": [
    "The numeric quote is 245 + 90 − 25 = 310 basis points. The label may display 3.10%, but the calculation still stores the integer 310.",
    "Lãi báo giá là 245 + 90 − 25 = 310 điểm cơ bản. Nhãn có thể hiển thị 3,10%, nhưng phần tính toán vẫn lưu số nguyên 310.",
  ],
  "ledger-quote-label-lab": [
    "The standard quote is 340 basis points. The benchmark stays at 245, but the spread falls by 20 and the discount grows by 10, giving a quote of 310.",
    "Báo giá chuẩn là 340 điểm cơ bản. Lãi chuẩn vẫn là 245, nhưng biên độ giảm 20 và khoản giảm trừ tăng 10. Báo giá mới vì vậy còn 310.",
  ],
  "ledger-quote-label-practice": [
    "Add the new spread to 390 and subtract the discount: 390 + 70 − 9 = 451 basis points. Format 4.51% only after keeping 451 as the numeric result.",
    "Cộng biên độ mới vào 390 rồi trừ khoản giảm: 390 + 70 − 9 = 451 điểm cơ bản. Giữ 451 làm kết quả dạng số rồi mới định dạng thành 4,51%.",
  ],
  "python-finance-lists-slicing-and-sorting": [
    "sorted(values) builds a new sorted list; values is unchanged. values.sort() instead changes the original list in place and returns None.",
    "sorted(values) tạo danh sách mới đã sắp xếp, còn values giữ nguyên. Ngược lại, values.sort() sắp xếp ngay trên danh sách cũ và trả về None.",
  ],
  "ledger-minimum-cash-trace": [
    "The balances are 80, 240, and 130 thousand VND. min includes the opening 80, which is lower than either ending-of-day value.",
    "Các mức số dư là 80, 240 và 130 nghìn đồng. Hàm min xét cả số dư đầu 80, thấp hơn số dư cuối của cả hai ngày.",
  ],
  "ledger-minimum-cash-lab": [
    "Both paths finish at 130. Paying first produces balances 80, −30, 130, while collecting first produces 80, 240, 130. Their minima are −30 and 80 respectively, so collecting first is higher.",
    "Cả hai thứ tự đều kết thúc ở 130. Chi trước cho dãy 80, −30, 130; thu trước cho 80, 240, 130. Số dư thấp nhất lần lượt là −30 và 80, nên thu trước có đáy cao hơn.",
  ],
  "ledger-minimum-cash-practice": [
    "The list starts at 25, rises to 55, then falls to −25. The function returns the smallest balance (−25), not the largest single cash flow.",
    "Danh sách số dư bắt đầu ở 25, tăng lên 55 rồi giảm còn −25. Hàm trả về số dư thấp nhất là −25, không phải một khoản thu hay chi riêng.",
  ],
  "ledger-csv-reconcile-trace": [
    "Imported net is 740 − 470 = 270. The code subtracts the independent control of 230, leaving a positive gap of 40 thousand VND. The program flags a mismatch; it does not identify its cause.",
    "Tiền thu ròng đã nhập là 740 − 470 = 270. Trừ số đối chiếu độc lập 230 được chênh lệch dương 40 nghìn đồng. Chương trình phát hiện lệch nhưng chưa xác định được nguyên nhân.",
  ],
  "ledger-csv-reconcile-lab": [
    "The first run gives a zero gap. With 40 less recorded payment and the same receipt and control, the imported net and its gap each rise by 40 thousand VND.",
    "Lượt đầu không chênh lệch. Khi khoản chi ghi nhận giảm 40 mà thu và số đối chiếu giữ nguyên, tiền thu ròng đã nhập và chênh lệch đều tăng 40 nghìn đồng.",
  ],
  "ledger-csv-reconcile-practice": [
    "The imported net is 560 − 385 = 175. Subtracting the control of 190 gives −15 thousand VND, so the imported total is below the control by 15.",
    "Tiền thu ròng đã nhập là 560 − 385 = 175. Trừ số đối chiếu 190 được −15 nghìn đồng, nghĩa là tổng đã nhập thấp hơn số đối chiếu 15 nghìn.",
  ],
  "python-finance-files-sample-ledger": [
    "In this file, receipts are positive and payments are negative. Summing the signed values therefore subtracts payments automatically; do not subtract the negative payments a second time.",
    "Trong tệp này, khoản thu ghi dương và khoản chi ghi âm. Cộng các giá trị có dấu đã tính phần tiền chi ra; không trừ các khoản âm thêm một lần nữa.",
  ],
  "python-finance-tkinter-desktop-and-events": [
    "The button's command receives a function. Tkinter calls it when the button is clicked. Writing command=handler() would call the function while creating the button instead.",
    "Thuộc tính command nhận một hàm. Tkinter gọi hàm khi người dùng bấm nút. Nếu viết command=handler(), hàm sẽ chạy ngay lúc tạo nút.",
  ],
  "ledger-gui-validation-trace": [
    "The request of 81 exceeds the limit of 80. The rule rejects it and returns the unchanged balance of 200; no money is deducted.",
    "Yêu cầu rút 81 vượt hạn mức 80. Quy tắc từ chối và trả về số dư cũ là 200; không có khoản nào bị trừ.",
  ],
  "ledger-gui-validation-lab": [
    "A request equal to 80 passes and leaves 120. A request for 81 fails, leaving all 200 untouched. The higher balance in the second run means rejection, not a larger payment.",
    "Rút đúng 80 thì được chấp nhận và còn 120. Rút 81 bị từ chối nên vẫn còn đủ 200. Số dư cao hơn ở lượt sau không có nghĩa đã rút nhiều hơn; giao dịch không thực hiện.",
  ],
  "ledger-gui-validation-practice": [
    "The request is below the daily limit of 60, but it exceeds available cash of 40. Both tests must pass. The function rejects the request and returns 40 unchanged.",
    "Khoản rút chưa vượt hạn mức ngày 60 nhưng lại vượt số dư 40. Phải thỏa cả hai điều kiện. Hàm từ chối yêu cầu và giữ nguyên số dư 40.",
  ],
};
