import { deepen, p, type ReadingExpansion } from "../reading-depth";

export const ledgerDepth: Readonly<Record<string, ReadingExpansion>> = {
  "ledger-signed-balances": deepen(
    p(
      "Opening cash is a stock before either transaction happens. A receipt and a payment are flows. A signed ledger represents direction, so a payment recorded as a positive input must be subtracted once, not negated and then subtracted again.",
      "Tiền đầu kỳ là lượng trước hai giao dịch. Thu và chi là dòng tiền. Sổ có dấu biểu diễn hướng nên khoản chi ghi đầu vào dương chỉ trừ một lần, không đổi âm rồi lại trừ.",
    ),
    p(
      "Compute a balance after each event: start from opening cash, add the receipt, then subtract the payment. Check independently that closing minus opening equals receipts minus payments. Keep the transaction order if there is a rule about the lowest intraday balance.",
      "Tính số dư sau từng sự kiện: bắt đầu từ tiền đầu kỳ, cộng thu rồi trừ chi. Kiểm độc lập số cuối trừ đầu bằng thu trừ chi. Giữ thứ tự nếu có quy tắc số dư thấp nhất trong ngày.",
    ),
    p(
      "After starting with 90 and receiving 40, cash is 130 thousand VND. A payment of 85 leaves **45 thousand VND**. Net flow is 40 − 85 = −45, so the check is 90 + (−45) = 45. The closing stock and net flow have opposite signs here.",
      "Bắt đầu 90 rồi thu 40 cho 130 nghìn đồng. Chi 85 còn **45 nghìn đồng**. Dòng ròng 40 − 85 = −45, nên phép đối soát là 90 + (−45) = 45. Lượng cuối và dòng ròng mang dấu ngược nhau ở đây.",
    ),
    p(
      "Changing the payment from 85 to 150 lowers the closing amount by 65, to **−20 thousand VND**. If the larger payment happens before the receipt, the balance temporarily goes to −60 even though the final result is still −20.",
      "Đổi khoản chi từ 85 thành 150 làm số cuối giảm 65 xuống **−20 nghìn đồng**. Nếu chi lớn xảy ra trước khi thu, số dư tạm xuống −60 dù số cuối vẫn −20.",
    ),
    p(
      "An account opens at 55, pays 70, then receives 30, all in thousand VND. Report both closing cash and the minimum after either event.",
      "Tài khoản đầu kỳ 55, chi 70 rồi thu 30, tất cả theo nghìn đồng. Báo tiền cuối và mức thấp nhất sau hai sự kiện.",
    ),
    p(
      "Path: 55 → −15 → 15. Closing cash is **15** and the minimum **−15** thousand VND. Ending positive did not prevent an earlier shortfall.",
      "Chuỗi: 55 → −15 → 15. Tiền cuối **15** và thấp nhất **−15** nghìn đồng. Kết thúc dương không ngăn được thiếu hụt sớm hơn.",
    ),
  ),
  "ledger-integer-money": deepen(
    p(
      "A minor unit is a labeled accounting unit, not just a formatting preference. For dollars and cents, one dollar equals 100 cents. Converting both amounts and fees to cents allows exact integer arithmetic on that currency.",
      "Đơn vị nhỏ nhất là đơn vị kế toán có nhãn, không chỉ kiểu hiển thị. Với đô la và cent, một đô la bằng 100 cent. Chuyển cả số tiền và phí về cent để cộng trừ chính xác bằng số nguyên.",
    ),
    p(
      "Convert only the whole-dollar part by multiplying by 100. Add the cents field as-is, then deduct the fee in cents. Decide at the reporting boundary whether to display cents or format a dollar amount with exactly two digits after the decimal.",
      "Chỉ đổi phần đô la nguyên bằng cách nhân 100. Cộng phần cent như đã ghi rồi trừ phí theo cent. Đến bước báo cáo mới chọn hiển thị cent hay đô la với đúng hai chữ số sau dấu thập phân.",
    ),
    p(
      "For 12 dollars and 35 cents with an 18-cent fee: 12×100 = 1,200 cents; gross is 1,235; net is **1,217 cents**, displayed as **$12.17**. If the fee is waived, gross is still 1,235, and only the deduction is removed.",
      "Với 12 đô la, 35 cent và phí 18 cent: 12×100 = 1.200 cent; gộp là 1.235; ròng **1.217 cent**, hiển thị **12,17 đô la**. Nếu miễn phí, gộp vẫn 1.235 và chỉ bỏ phần khấu trừ.",
    ),
    p(
      "Seven dollars and five cents is 705 cents, not 750. When checking an export, compare the stored integer and the displayed price; leading zeroes in the fractional part affect meaning.",
      "Bảy đô la năm cent là 705 cent, không phải 750. Khi kiểm tệp xuất, đối chiếu số nguyên lưu và giá hiển thị; số 0 đầu ở phần lẻ ảnh hưởng ý nghĩa.",
    ),
    p(
      "A refund is 9 dollars and 4 cents before a 27-cent charge. Report the net in cents and in dollars.",
      "Khoản hoàn là 9 đô la và 4 cent trước phí 27 cent. Báo khoản ròng theo cent và đô la.",
    ),
    p(
      "Gross = 9×100+4 = 904 cents. Net = 904−27 = **877 cents**, or **$8.77**. Subtract the fee in the same unit as gross.",
      "Gộp = 9×100+4 = 904 cent. Ròng = 904−27 = **877 cent**, tức **8,77 đô la**. Trừ phí bằng cùng đơn vị với tiền gộp.",
    ),
  ),
  "ledger-overdraft-boundary": deepen(
    p(
      "An overdraft fee is a separate charge evaluated on the balance immediately after the withdrawal. Here we intentionally let the withdrawal go through and then check for a fee; this is a different policy from refusing the withdrawal.",
      "Phí thấu chi là khoản riêng xét trên số dư ngay sau rút. Ở đây giao dịch được thực hiện rồi mới xét phí; đây là chính sách khác với từ chối giao dịch rút.",
    ),
    p(
      "Trace two states: balance before fee = opening − withdrawal, and balance after fee. Only apply the fee to the second state if the first is strictly negative. Test an input at zero, just below, and just above; those are more informative than three large overdrafts.",
      "Lần theo hai trạng thái: số dư trước phí = đầu kỳ − tiền rút, và số dư sau phí. Chỉ áp phí cho trạng thái sau nếu trạng thái trước âm thực sự. Thử tại 0, hơi dưới và hơi trên; các điểm đó có ích hơn ba ca thấu chi lớn.",
    ),
    p(
      "With 80 thousand VND and a withdrawal of 80, the before-fee balance is 0 and the final balance stays **0**. With a withdrawal of 81, the before-fee balance is −1; the 8-thousand fee produces **−9**. The extra withdrawal is one unit, but the total balance difference is nine.",
      "Với 80 nghìn đồng và rút 80, trước phí là 0 và cuối vẫn **0**. Nếu rút 81, trước phí −1; phí 8 nghìn cho **−9**. Tiền rút tăng một đơn vị nhưng số dư cuối chênh chín.",
    ),
    p(
      "Using a non-strict comparison, zero would be charged too. A 79-thousand withdrawal would still leave +1 in either version, so testing only that row would not detect the mistake.",
      "Dùng so sánh không nghiêm thì 0 cũng bị tính phí. Rút 79 nghìn vẫn còn +1 trong cả hai phiên bản, nên chỉ kiểm dòng này không phát hiện lỗi.",
    ),
    p(
      "Opening is 120, fee is 5, and withdrawals of 119, 120 and 121 are separate cases. Give the closing balances.",
      "Đầu kỳ 120, phí 5, các khoản rút 119, 120 và 121 là ba ca độc lập. Tính số dư cuối.",
    ),
    p(
      "Before-fee results are +1, 0, −1. Fee applies only to −1. The final sequence is **1, 0, −6**, in the input's units.",
      "Kết quả trước phí là +1, 0, −1. Chỉ −1 chịu phí. Chuỗi kết quả cuối là **1, 0, −6**, theo đơn vị đầu vào.",
    ),
  ),
  "ledger-interest-function": deepen(
    p(
      "A function contract states what to pass in and what comes back. Define the rate as an annual percentage and the term as months so the caller cannot confuse 6 percent with a rate fraction of 6 or six months with six years.",
      "Hợp đồng hàm nêu đầu vào và kết quả trả về. Định nghĩa lãi suất là phần trăm một năm và kỳ hạn theo tháng để nơi gọi không nhầm 6 phần trăm với phần số 6 hoặc sáu tháng với sáu năm.",
    ),
    p(
      "Convert the annual percentage by dividing by 100 and the term to years by dividing by 12. Multiply both by principal. Keep display formatting outside the calculation, and let the caller decide separately whether it needs interest or the final balance.",
      "Đổi phần trăm năm bằng cách chia 100, kỳ hạn sang năm bằng cách chia 12. Nhân cả hai với vốn gốc. Định dạng hiển thị bên ngoài phép tính và để nơi gọi quyết định cần lãi riêng hay số dư cuối.",
    ),
    p(
      "Principal 12,000 thousand VND, 6% annually and six months give a yearly fraction 0.06 and a term of 0.5 year. Interest is 12,000×0.06×0.5 = **360 thousand VND**. The maturity amount is **12,360 thousand VND**, but it is not what this function returns.",
      "Gốc 12.000 nghìn đồng, lãi 6% năm và kỳ sáu tháng cho phần số 0,06 và kỳ 0,5 năm. Lãi là 12.000×0,06×0,5 = **360 nghìn đồng**. Số đáo hạn **12.360 nghìn đồng**, nhưng không phải kết quả hàm này trả.",
    ),
    p(
      "Holding the same deposit for 12 months doubles simple interest to 720, because the term factor doubles. This linear extension is not compounding: the second six months is still calculated on the original principal.",
      "Giữ cùng khoản gửi 12 tháng làm lãi đơn gấp đôi thành 720 vì hệ số kỳ hạn gấp đôi. Đây không phải lãi kép: sáu tháng sau vẫn tính trên vốn gốc.",
    ),
    p(
      "For 6,000 thousand VND at 4% annually over nine months, what value should the function return?",
      "Với 6.000 nghìn đồng, lãi năm 4% trong chín tháng, hàm nên trả giá trị nào?",
    ),
    p(
      "Use 6,000×0.04×(9/12) = **180 thousand VND** of interest. A separate caller can add principal to obtain 6,180.",
      "Dùng 6.000×0,04×(9/12) = **180 nghìn đồng** tiền lãi. Nơi gọi riêng có thể cộng gốc để ra 6.180.",
    ),
  ),
  "ledger-reference-format": deepen(
    p(
      "A reference is an identifier with a documented layout. A zero in a padded reference can be meaningful for matching data even if it is irrelevant in arithmetic. Define each field's type and width before joining fields.",
      "Mã tham chiếu là định danh có bố cục quy định. Số 0 trong mã đệm có thể có nghĩa khi ghép dữ liệu dù không có ý nghĩa số học. Định nghĩa kiểu và độ dài từng trường trước khi nối.",
    ),
    p(
      "Convert the branch and serial numbers to text. Pad the branch to its required minimum and the serial to five positions. Insert one hyphen and count every character including the hyphen. Validate an exact-width rule separately when the destination requires one.",
      "Đổi mã chi nhánh và số thứ tự thành chuỗi. Đệm chi nhánh tới mức tối thiểu và số thứ tự đủ năm vị trí. Thêm một gạch ngang rồi đếm cả gạch. Kiểm riêng quy tắc độ dài chính xác nếu hệ thống đích yêu cầu.",
    ),
    p(
      "Branch 7 at width 3 becomes 007; serial 42 becomes 00042. The joined reference is **007-00042** and has 3 + 1 + 5 = **9 characters**. The returned number 9 describes length, not the reference itself.",
      "Chi nhánh 7 với độ dài 3 thành 007; số thứ tự 42 thành 00042. Mã ghép **007-00042** dài 3 + 1 + 5 = **9 ký tự**. Số 9 trả về mô tả độ dài, không phải bản thân mã.",
    ),
    p(
      "Branch 1288 already has four digits. Padding to at least three keeps all four, so the new string has 10 characters. Truncating it could make distinct branches share an identifier.",
      "Chi nhánh 1288 đã có bốn chữ số. Đệm tối thiểu ba giữ đủ bốn, nên chuỗi mới có 10 ký tự. Cắt đi có thể làm các chi nhánh khác nhau trùng mã.",
    ),
    p(
      "Format branch 82 with minimum width 4 and serial 19 with width 5. What is the reference and length?",
      "Định dạng chi nhánh 82 với độ dài tối thiểu 4 và số thứ tự 19 độ dài 5. Mã và độ dài là gì?",
    ),
    p(
      "Branch 0082 and serial 00019 give **0082-00019**. Count 4 + 1 + 5 = **10 characters**.",
      "Chi nhánh 0082 và số thứ tự 00019 cho **0082-00019**. Đếm 4 + 1 + 5 = **10 ký tự**.",
    ),
  ),
  "ledger-quote-label": deepen(
    p(
      "A basis point is a unit for a rate difference. Adding 10 basis points to 3.00% gives 3.10%, not 13.00%. Keeping rates as integer basis points avoids mixing human-readable percentages with internal numeric values.",
      "Điểm cơ bản là đơn vị cho chênh lệch tỷ lệ. Cộng 10 điểm cơ bản vào 3,00% cho 3,10%, không phải 13,00%. Lưu tỷ lệ dưới dạng số nguyên điểm cơ bản tránh trộn phần trăm hiển thị với số nội bộ.",
    ),
    p(
      "Express benchmark, spread and discount in basis points first. Add the spread, subtract the discount, then divide the final value by 100 only when preparing a percent label. Keep the stored number for comparison and reporting calculations.",
      "Đưa lãi chuẩn, biên độ và chiết giảm về điểm cơ bản trước. Cộng biên, trừ chiết giảm rồi chỉ chia kết quả cho 100 khi tạo nhãn phần trăm. Giữ số lưu để so và tính báo cáo.",
    ),
    p(
      "With benchmark 245, spread 110 and discount 15, the pre-discount quote is 355 basis points. Subtracting 15 gives **340 basis points**; the percent label is **3.40%**. For multiplying by a principal later, convert 340 basis points to fraction 0.034.",
      "Với chuẩn 245, biên 110, chiết giảm 15, báo giá trước giảm là 355 điểm cơ bản. Trừ 15 cho **340 điểm cơ bản**; nhãn phần trăm **3,40%**. Khi nhân với vốn gốc sau này, đổi 340 điểm cơ bản thành phần số 0,034.",
    ),
    p(
      "Reducing the spread by 20 and increasing the discount by 10 lowers the quote by 30 basis points in all. The percent label changes by 0.30 percentage points, not by 30 percent.",
      "Giảm biên 20 và tăng chiết giảm 10 làm báo giá giảm tổng 30 điểm cơ bản. Nhãn phần trăm đổi 0,30 điểm phần trăm, không phải 30 phần trăm.",
    ),
    p(
      "Benchmark is 260, spread 85, discount 20, all in basis points. What numeric quote and percent label should you retain?",
      "Lãi chuẩn 260, biên 85, chiết giảm 20, đều theo điểm cơ bản. Giữ giá trị báo giá và nhãn phần trăm nào?",
    ),
    p(
      "Quote = 260+85−20 = **325 basis points**; label = **3.25%**. The integer 325 remains the stored numeric value.",
      "Báo giá = 260+85−20 = **325 điểm cơ bản**; nhãn **3,25%**. Số nguyên 325 vẫn là giá trị lưu.",
    ),
  ),
  "ledger-minimum-cash": deepen(
    p(
      "Liquidity can fail temporarily even when a period closes with enough cash. The minimum cash position is a property of the entire ordered path, including the opening amount, not a function of closing cash alone.",
      "Thanh khoản có thể thiếu tạm thời dù cuối kỳ đủ tiền. Vị thế tiền thấp nhất là thuộc tính cả chuỗi có thứ tự, kể cả số mở đầu, không chỉ phụ thuộc tiền cuối.",
    ),
    p(
      "Write one row per date or event. Carry forward each prior balance, add the next signed flow, and record the result. Find the minimum balance across the complete sequence; do not take the minimum of the separate flows.",
      "Viết một dòng mỗi ngày hay sự kiện. Chuyển tiếp số dư trước, cộng dòng có dấu kế và ghi kết quả. Lấy số dư nhỏ nhất cả chuỗi, không lấy số nhỏ nhất của các dòng tiền riêng.",
    ),
    p(
      "Starting from 80, a payment of 110 followed by a receipt of 160 leads to 80 → −30 → 130 thousand VND. The minimum is **−30**, not −110, because the opening stock funds 80 of the payment.",
      "Bắt đầu 80, chi 110 rồi thu 160 cho 80 → −30 → 130 nghìn đồng. Mức thấp nhất **−30**, không phải −110 vì tiền đầu kỳ tài trợ được 80 của khoản chi.",
    ),
    p(
      "Reverse the order: 80 → 240 → 130. Closing cash remains 130, but the minimum is **80**. A policy that checks only closing cash cannot distinguish these paths.",
      "Đảo thứ tự: 80 → 240 → 130. Tiền cuối vẫn 130 nhưng thấp nhất **80**. Chính sách chỉ kiểm tiền cuối không phân biệt được hai chuỗi.",
    ),
    p(
      "Opening cash is 60, first flow is −75, second flow is +40, all in thousand VND. How large is the greatest cash shortfall, and what is the ending balance?",
      "Tiền đầu 60, dòng đầu −75, dòng sau +40, tất cả theo nghìn đồng. Thiếu tiền lớn nhất bao nhiêu và số dư cuối là gì?",
    ),
    p(
      "Path is 60 → −15 → 25. The greatest shortfall is **15 thousand VND** below zero and cash ends at **25 thousand VND**.",
      "Chuỗi là 60 → −15 → 25. Thiếu lớn nhất **15 nghìn đồng** dưới 0 và tiền cuối **25 nghìn đồng**.",
    ),
  ),
  "ledger-csv-reconcile": deepen(
    p(
      "A comma-separated values (CSV) file stores observations as text rows. A control total comes from a separate source, such as the exported batch summary, not from recomputing the same imported rows. Independence makes a mismatch informative.",
      "Tệp giá trị phân cách bằng dấu phẩy (CSV) lưu quan sát theo dòng văn bản. Tổng kiểm soát đến từ nguồn riêng, như tóm tắt lô xuất, không tính lại từ chính các dòng đã nhập. Nguồn độc lập khiến chênh lệch có ý nghĩa.",
    ),
    p(
      "Check required columns and allowed transaction kinds, then compute receipts minus payments. Subtract the independent control total with that same sign convention. Reconcile differences before posting, and examine unique IDs and missing amounts even when totals agree.",
      "Kiểm cột bắt buộc và loại giao dịch hợp lệ rồi tính thu trừ chi. Trừ tổng kiểm soát độc lập theo cùng quy ước dấu. Đối soát chênh trước ghi sổ và xem mã duy nhất cùng giá trị thiếu dù tổng khớp.",
    ),
    p(
      "Receipt 740 less payment 510 gives 230 thousand VND, equal to the 230 control, so the difference is **0**. If imported payment is only 470, net import becomes 270 and the difference is **+40**. The import is 40 above the control; a missing payment is one possible cause.",
      "Thu 740 trừ chi 510 cho 230 nghìn đồng bằng kiểm soát 230 nên chênh **0**. Nếu chi đã nhập chỉ 470, số nhập thuần 270 và chênh **+40**. Nhập cao hơn kiểm soát 40; thiếu khoản chi là một nguyên nhân có thể.",
    ),
    p(
      "Omitting a receipt of 20 and a payment of 20 changes the row count but cancels in the net. A zero gap is not evidence that every entry arrived once. Check rows and IDs separately.",
      "Thiếu khoản thu 20 và chi 20 làm đổi số dòng nhưng triệt tiêu trong số thuần. Chênh 0 không chứng minh mỗi dòng đến đúng một lần. Kiểm số dòng và mã riêng.",
    ),
    p(
      "Imported receipts are 600 and payments 425. Control total is 190. Calculate the gap and say which direction to investigate first.",
      "Thu nhập 600, chi 425. Tổng kiểm soát 190. Tính chênh và nêu hướng kiểm tra đầu tiên.",
    ),
    p(
      "Net import is **175**; the signed gap is **−15**. Check for a missed receipt, duplicated payment or cutoff difference before making any ledger adjustment.",
      "Nhập thuần **175**; chênh có dấu **−15**. Kiểm tra thiếu thu, chi trùng hoặc khác mốc thời gian trước khi điều chỉnh sổ.",
    ),
  ),
  "ledger-gui-validation": deepen(
    p(
      "A graphical user interface (GUI) collects input and shows a result. A callback connects an event such as clicking a button to validation and calculation. The same withdrawal rule should be testable without opening the window.",
      "Giao diện đồ họa (GUI) nhận đầu vào và hiển thị kết quả. Hàm callback nối sự kiện như bấm nút với kiểm tra và phép tính. Cùng quy tắc rút tiền phải kiểm thử được mà không mở cửa sổ.",
    ),
    p(
      "Read the entry as text, then parse it separately. If the numeric amount is positive and no greater than both available balance and daily limit, update the balance label. Otherwise show a validation message and leave the balance label unchanged.",
      "Đọc ô nhập dưới dạng chữ rồi chuyển thành số riêng. Nếu số tiền dương và không vượt cả số dư lẫn hạn mức ngày thì cập nhật nhãn số dư. Nếu không, hiện thông báo kiểm tra và giữ nhãn số dư.",
    ),
    p(
      "Opening balance 200 and limit 80 give an effective ceiling min(200, 80) = 80. Request 80 is allowed, so the balance becomes **120**. Request 81 exceeds the ceiling and leaves **200**, with a separate explanation of the rejection.",
      "Số dư đầu 200 và hạn mức 80 cho trần hiệu lực min(200, 80) = 80. Yêu cầu 80 được duyệt, số dư thành **120**. Yêu cầu 81 vượt trần và giữ **200**, với giải thích từ chối riêng.",
    ),
    p(
      "If available balance falls below the daily limit, balance becomes the binding constraint. Entering text such as ‘unknown’ is different: it must fail conversion before any rule compares numbers.",
      "Nếu số dư thấp hơn hạn mức ngày thì số dư là ràng buộc quyết định. Nhập chữ như ‘unknown’ khác: phải báo lỗi chuyển kiểu trước khi quy tắc so số.",
    ),
    p(
      "Balance is 60, limit is 85, and the user requests 70. Would the callback update the balance label? What should it report?",
      "Số dư 60, hạn mức 85, người dùng yêu cầu 70. Callback có cập nhật nhãn số dư không? Nên báo gì?",
    ),
    p(
      "No. The effective ceiling is **60**. Keep the balance at 60 and report insufficient available funds, even though 70 fits the daily limit of 85.",
      "Không. Trần hiệu lực là **60**. Giữ số dư 60 và báo không đủ tiền, dù 70 vẫn nằm trong hạn mức ngày 85.",
    ),
  ),
};
