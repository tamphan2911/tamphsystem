import { rExample } from "./r-foundations-format";
import { example } from "./r-returns-readings";
import { priceColumns } from "./r-returns-examples";
import type { Text } from "./types";

type Workshop = { title: Text; body: Text; minutes: number };
const task = (title: Text, body: Text, minutes = 12): Workshop => ({
  title,
  body,
  minutes,
});

export const rReturnsWorkshops = {
  "containers-worked": task(
    [
      "Worked example: Fill and label a holdings matrix",
      "Ví dụ: Điền và gắn nhãn ma trận vị thế",
    ],
    [
      `## Read the flat input in its recorded order

The desk recorded holdings in batches: Monday first (10 units of 0007, 15 of 0012), then Tuesday (8 and 12). Use two session rows and two instrument columns. Since entries arrive one session at a time, fill by row. The total down 0007's column should be 10 + 8 = 18 unit-sessions, useful for checking shape but not a tradable holding on either day.

${example("matrix")}

The first console line shows Monday's two holdings. The second sums the columns, producing 18 and 27. With the default column fill, the first row would be 10 and 8 instead; the shape would still look correct.

## Try it yourself

Before running the quick check, label the rows and columns in the new data. Predict the first row and trace one column so you can tell the difference between a fill error and an indexing error.`,
      `## Đọc vector theo thứ tự ghi nhận

Bộ phận danh mục ghi vị thế theo phiên: thứ Hai trước (10 đơn vị mã 0007, 15 mã 0012), rồi thứ Ba (8 và 12). Dùng hai dòng phiên và hai cột mã. Dữ liệu đi theo từng phiên, nên điền theo dòng. Tổng cột 0007 là 10 + 8 = 18 đơn vị-phiên, dùng kiểm tra dữ liệu chứ không phải vị thế có thể giao dịch trong một ngày.

${example("matrix")}

Dòng in đầu là hai vị thế thứ Hai. Dòng sau cộng theo cột, cho 18 và 27. Nếu điền theo cột mặc định, dòng đầu thành 10 và 8; kích thước vẫn có vẻ đúng.

## Tự luyện tập

Trước khi chạy kiểm tra nhanh, đặt nhãn dòng và cột cho dữ liệu mới. Dự đoán dòng đầu và đối chiếu một cột để phân biệt lỗi thứ tự điền với lỗi chỉ mục.`,
    ],
  ),
  "containers-practice": task(
    [
      "Practice: Count missing observations by instrument",
      "Thực hành: Đếm giá thiếu theo mã",
    ],
    [
      `## Audit coverage before calculating returns

The desk expects four scheduled observations for each instrument, regardless of how many prices arrive. On the reference matrix, \`is.na(prices)\` produces a logical matrix of the same shape. A column sum counts TRUE as one and FALSE as zero: 0007 has no missing prices, while 0012 has one. A row sum instead tells you which dates have gaps.

${rExample(priceColumns + '\ncat(colSums(is.na(prices)), "\\n")', "0 1")}

## Apply to a revised feed

In the editor, the two feeds have a different coverage pattern. Count missing observations independently for each column; keep the instrument order. If a genuine zero appeared in an amount table it would still be observed, so test missingness with \`is.na()\` rather than equality to zero.`,
      `## Kiểm tra độ bao phủ trước khi tính lợi suất

Bộ phận danh mục kỳ vọng bốn mức giá cho mỗi tài sản theo lịch, bất kể nguồn gửi được bao nhiêu. Với ma trận chuẩn, \`is.na(prices)\` trả ma trận logic cùng kích thước. Tổng theo cột tính TRUE là 1 và FALSE là 0: mã 0007 đủ giá, mã 0012 thiếu một. Tổng theo dòng lại cho biết ngày nào bị thiếu.

${rExample(priceColumns + '\ncat(colSums(is.na(prices)), "\\n")', "0 1")}

## Áp dụng cho dữ liệu cập nhật

Hai cột trong trình soạn mã có mẫu thiếu khác. Đếm riêng từng cột và giữ thứ tự mã. Nếu một ô số tiền thực sự bằng 0 thì đó vẫn là quan sát; hãy dùng \`is.na()\`, không so với 0.`,
    ],
  ),
  "uel-finance-r-r-structures-lab": task(
    ["Compare two final-session returns", "So sánh lợi suất ở phiên cuối"],
    [
      `## Predict the spread before changing the last move

Keep returns of +5% and −4% fixed, so both paths enter the last session at 100.8. Compare a final gain of +2% with a final loss of −2%. A four-point difference in last-period rates applies to a balance of 100.8, not 100: the terminal gap is 100.8 × 0.04 = 4.032. Dividing that gap by the shared initial 100 and converting to percent gives 4.032 percentage points.

## Check in the comparison and then in R

Both cases use the same opening wealth and first two returns. Identify which case produces a loss overall and why. In the code check, use the two new final outcomes to compare terminal return, not the isolated final input.

::study-lab uel-finance-r-r-structures`,
      `## Dự đoán chênh lệch trước khi đổi phiên cuối

Giữ hai lợi suất +5% và −4%, nên cả hai đường bước vào phiên cuối tại 100,8. So phiên cuối tăng +2% với giảm −2%. Chênh bốn điểm phần trăm tác động lên 100,8, không phải 100: chênh giá trị cuối là 100,8 × 0,04 = 4,032. Chia chênh lệch cho vốn chung 100 rồi đổi ra phần trăm, được 4,032 điểm phần trăm.

## Đối chiếu tình huống rồi kiểm tra trong R

Hai trường hợp có cùng vốn đầu và hai lợi suất đầu. Xác định trường hợp nào lỗ cả kỳ và giải thích vì sao. Ở bài kiểm tra bằng mã, dùng hai biến động cuối mới để so lợi suất cả kỳ, không chỉ lấy hiệu hai đầu vào cuối.

::study-lab uel-finance-r-r-structures`,
    ],
  ),
  "different-types-worked": task(
    [
      "Worked example: Convert fee labels without using factor codes",
      "Ví dụ: Đọc nhãn phí, không dùng mã nội bộ của factor",
    ],
    [
      `## Read the rates, not the positions of the labels

On a legacy extract, fees appear as factor labels. A factor maps each observation to a level, which is why \`as.numeric(fees)\` returns internal codes 1 and 2 even though the displayed labels are decimal rates. Convert the factor to its labels first, then parse those strings. Check that a non-missing label didn't become an unexpected \`NA\`.

${example("factors")}

The second fee is 0.012, or 1.2%. On 200 thousand VND the fee is 2.4 thousand VND. Multiplying by the factor code 2 would instead suggest 400 thousand VND and clearly fail reconciliation.

## Try it yourself

Inspect the new labels. Check whether they are decimals or written in percent, then calculate the fee for the specified row in the editor.`,
      `## Đọc tỷ lệ, không lấy vị trí của nhãn

Trong bảng xuất cũ, mức phí nằm dưới dạng nhãn factor. Factor ánh xạ từng quan sát vào một mức, nên \`as.numeric(fees)\` trả mã 1 và 2 dù nhãn hiển thị là tỷ lệ thập phân. Chuyển factor thành nhãn ký tự trước rồi chuyển các nhãn đó thành số. Kiểm tra nhãn có dữ liệu không bị biến thành \`NA\` ngoài dự kiến.

${example("factors")}

Mức phí thứ hai là 0,012, tức 1,2%. Trên 200 nghìn đồng, tiền phí là 2,4 nghìn. Nếu nhân với mã nội bộ 2, kết quả sai thành 400 nghìn và không thể đối soát.

## Tự luyện tập

Xem các nhãn mới mang tỷ lệ thập phân hay phần trăm, rồi tính phí cho dòng được yêu cầu trong trình soạn mã.`,
    ],
  ),
  "different-types-practice": task(
    [
      "Practice: Reconcile a partial classification lookup",
      "Thực hành: Đối soát bảng phân nhóm còn thiếu",
    ],
    [
      `## Keep missing classifications visible

The reference file has three positions totaling 10 + 15 + 8 = 33 units across instrument records. The lookup covers two codes. Joining left keeps three rows and flags 0045 as unclassified. Counting units here is a join check, not a valuation; a unit of one instrument can have a different price from another.

## Work with a revised table

1. Check that each lookup ID occurs no more than once.
2. Join using only \`id\`; don't join by accidental shared columns.
3. Count original positions and unresolved classifications after the join. A lower row count suggests positions were discarded; a larger row count suggests a repeated lookup key.

## Decide what to report

An unclassified position can remain in the overall exposure report. Report it as unresolved in any sleeve breakdown rather than spreading it across known groups.`,
      `## Không che mất vị thế chưa phân nhóm

Bảng chuẩn có ba vị thế với tổng số lượng 10 + 15 + 8 = 33 đơn vị theo các dòng mã. Bảng tra cứu có hai mã. Nối trái giữ ba dòng và cho biết 0045 chưa phân nhóm. Tổng số lượng chỉ dùng kiểm tra dữ liệu nối, không phải định giá; một đơn vị của hai tài sản có thể có giá khác nhau.

## Làm với bảng mới

1. Kiểm tra mỗi mã tra cứu xuất hiện nhiều nhất một lần.
2. Chỉ nối theo \`id\`, không dựa vào các tên cột tình cờ giống nhau.
3. Kiểm tra số dòng vị thế và số nhóm chưa xác định. Ít dòng hơn gợi ý vị thế bị loại; nhiều dòng hơn gợi ý khóa tra cứu lặp.

## Xác định cách báo cáo

Vị thế chưa phân nhóm vẫn thuộc tổng mức phơi nhiễm. Trình bày riêng như khoản chưa phân nhóm, không tự chia vào các nhóm đã biết.`,
    ],
  ),
  "returns-worked": task(
    [
      "Worked example: Reconcile simple and log returns",
      "Ví dụ: Đối chiếu lợi suất đơn và lợi suất log",
    ],
    [
      `## One price path, two representations

Use the positive prices of 0007 from March 9–12. The first simple return is 105 / 100 − 1 = 0.05. The first log return is log(105 / 100) ≈ 0.048790. They are close for small moves, but not equal. Over adjacent intervals the log ratios add because each intermediate price cancels in the product of ratios.

${example("log")}

\`diff(log(px))\` subtracts consecutive logged prices. The first printed line contains log returns in decimal units. \`expm1(sum(log_move))\` converts the cumulative log return back into a simple return; multiply by 100 to report 2.816%.

## Try it yourself

For the editor's path, compare the compounded decimal returns with the exponentiated sum of log returns. Report the simple result in percent, not the raw log sum.`,
      `## Một đường giá, hai cách biểu diễn

Dùng các giá dương của mã 0007 từ 09 đến 12/03. Lợi suất đơn đầu tiên là 105 / 100 − 1 = 0,05. Lợi suất log đầu tiên là log(105 / 100) ≈ 0,048790. Khi biến động nhỏ, hai số gần nhau nhưng không bằng. Qua các kỳ liền nhau, log của các tỷ số cộng được vì giá trung gian triệt tiêu trong tích tỷ số.

${example("log")}

\`diff(log(px))\` lấy hiệu giữa log của hai giá liên tiếp. Dòng đầu in lợi suất log dạng thập phân. \`expm1(sum(log_move))\` đổi lợi suất log lũy kế thành lợi suất đơn; nhân 100 để báo 2,816%.

## Tự luyện tập

Với đường giá trong trình soạn mã, so lợi suất đơn lũy kế với kết quả đổi từ tổng log. In lợi suất đơn theo phần trăm, không in tổng log thô.`,
    ],
  ),
  "returns-practice": task(
    [
      "Practice: Label a multi-session return",
      "Thực hành: Ghi đúng kỳ hạn của lợi suất qua khoảng thiếu",
    ],
    [
      `## Report what the data support

One instrument is missing a scheduled close. Keep the full calendar and use the closest known endpoints only to describe a return over that whole span. In the reference table 0012 went from 80.8 to 82.416 across two intervals, so the combined move is +2%. Neither daily component can be computed separately. Filling forward would create a zero return and then a 2% return by assumption, not observation.

## Reconcile the updated feed

Find the two supplied endpoints, compute their percent change, and count the scheduled intervals between them. Report those two values in the requested order. Ask separately whether the daily file is ready for a one-session risk model; endpoint coverage alone does not make it ready.`,
      `## Chỉ báo cáo điều dữ liệu cho phép

Một tài sản thiếu giá đóng cửa của một phiên dự kiến. Giữ nguyên lịch và chỉ dùng hai mức đã biết gần nhất để mô tả lợi suất qua cả khoảng. Trong bảng chuẩn, mã 0012 từ 80,8 lên 82,416 qua hai khoảng phiên, tức +2%. Không tính riêng được hai lợi suất ngày. Điền giá cũ sẽ tạo một phiên 0% rồi một phiên 2% theo giả định, không phải quan sát.

## Đối soát dữ liệu mới

Tìm hai mốc giá đã biết, tính phần trăm thay đổi và đếm số khoảng phiên giữa chúng. In hai đại lượng theo thứ tự yêu cầu. Đánh giá riêng liệu bảng ngày đã dùng được cho mô hình rủi ro một phiên chưa; có hai đầu mút chưa có nghĩa là đủ quan sát ngày.`,
    ],
  ),
  "uel-finance-r-r-structures-practice": task(
    [
      "Practice: Audit the arithmetic shortcut",
      "Thực hành: Kiểm tra sai lệch khi cộng lợi suất",
    ],
    [
      `## Use a round trip to expose the error

A 10% decline takes 100 to 90. A 10% gain then applies to 90 and adds only 9, leaving 99. The arithmetic sum of the two moves is zero, but the holding lost 1%. The difference between compounded and summed returns is −1 percentage point in this example. It is a discrepancy measure, not another money loss.

## Practice on revised trades

Calculate both the compounded return and the simple sum. Subtract the sum from the compounded value, preserve its sign, and round only the final difference. Check the compound result independently by starting at 100 and applying each factor.`,
      `## Dùng một vòng giảm rồi tăng để thấy sai lệch

Giảm 10% đưa 100 về 90. Tăng 10% sau đó chỉ cộng 9 vì tính trên 90, nên còn 99. Tổng số học của hai tỷ lệ bằng 0 nhưng khoản nắm giữ lỗ 1%. Lợi suất lũy kế trừ tổng số học bằng −1 điểm phần trăm. Đây là độ chênh giữa hai cách tính, không phải thêm một khoản lỗ bằng tiền.

## Làm với giao dịch mới

Tính lợi suất lũy kế và tổng số học. Lấy lũy kế trừ tổng, giữ dấu và chỉ làm tròn hiệu cuối cùng. Đối chiếu độc lập bằng cách bắt đầu từ 100 rồi áp từng hệ số.`,
    ],
  ),
  "r-structures-r-code": task(
    [
      "R practice: Build a wealth path from new returns",
      "Thực hành R: Dựng đường giá trị từ lợi suất mới",
    ],
    [
      `## Task

Riverbank asks for the full normalized wealth path, including the opening value, and the terminal percent return. Use the initial wealth and three new percentage returns in the editor.

1. Create the growth factors by converting percent to decimal and adding one.
2. Use the cumulative product so the console can show wealth after every move, not just the last amount.
3. Include the opening value as the first entry and pass the final amount back through the return formula.

## Check your approach

The reference path 100 → 105 → 100.8 → 102.816 has four values for three returns. A listing that starts at 105 omits the opening value. Do not round after every move; format the final output only.`,
      `## Yêu cầu

Riverbank cần cả đường giá trị gồm vốn gốc và lợi suất cuối kỳ theo phần trăm. Dùng vốn đầu và ba lợi suất phần trăm mới đã có trong mã.

1. Đổi phần trăm thành thập phân rồi cộng 1 để được hệ số tăng trưởng.
2. Tính tích lũy kế để in giá trị sau mỗi biến động, không chỉ giá trị cuối.
3. Đưa vốn gốc vào vị trí đầu và dùng giá trị cuối để tính lại lợi suất cả kỳ.

## Đối chiếu cách làm

Đường chuẩn 100 → 105 → 100,8 → 102,816 có bốn mức cho ba lợi suất. Nếu bắt đầu in từ 105 thì thiếu vốn gốc. Không làm tròn từng bước; chỉ định dạng đầu ra cuối.`,
    ],
    16,
  ),
  "simulation-worked": task(
    [
      "Worked example: Compare three terminal outcomes",
      "Ví dụ: So sánh ba kết quả cuối kỳ",
    ],
    [
      `## Enumerate first so the simulation is interpretable

Three two-session paths start at 100. For path A, +2% then −1% gives 100 × 1.02 × 0.99 = 100.98. Path B loses 3% then gains 1%, ending at 97.97. Path C has 0% then +2%, ending at 102. Store paths as rows and time steps as columns.

${example("scenarios")}

Here \`apply(..., 1, prod)\` calculates one product for each row. One terminal value is strictly below 100, so the share is 1 / 3. If these were deliberately chosen stress scenarios rather than equally likely draws, this share would describe only the table, not their real-world likelihood.

## Try it yourself

Find the new terminal values row by row. State the strict loss rule before counting; equality to the opening value is not a loss.`,
      `## Liệt kê trường hợp trước để hiểu mô phỏng

Ba đường hai phiên đều bắt đầu tại 100. Đường A tăng 2% rồi giảm 1%, cho 100 × 1,02 × 0,99 = 100,98. Đường B giảm 3% rồi tăng 1%, còn 97,97. Đường C không đổi rồi tăng 2%, được 102. Lưu mỗi đường một dòng, mỗi bước thời gian một cột.

${example("scenarios")}

Ở đây \`apply(..., 1, prod)\` nhân riêng từng dòng. Một giá trị cuối thấp hơn 100 nên tỷ lệ là 1 / 3. Nếu đây là các kịch bản căng thẳng được chọn có chủ đích, không phải mẫu đồng xác suất, tỷ lệ chỉ mô tả bảng chứ không đo khả năng thực tế.

## Tự luyện tập

Tính giá trị cuối mới theo từng dòng. Nêu điều kiện lỗ trước khi đếm: bằng vốn đầu không phải lỗ.`,
    ],
  ),
  "simulation-practice": task(
    [
      "Practice: Estimate a loss share over many paths",
      "Thực hành: Ước lượng tỷ lệ lỗ qua nhiều đường mô phỏng",
    ],
    [
      `## Simulate a fixed horizon

The desk now asks about three future steps rather than a single path. Draw 3 × 2,000 states from −3%, 0%, and +2% with replacement. Unlike the worked table with paths as rows, the script below stores one draw sequence in each column, so the margin in \`apply()\` is 2.

${example("simulation")}

For this run, about 60.05% end below 100 and the median is 98.94. That is a result of the assumed states, equal weights, independence and three-step horizon. The percentage is not calibrated to Riverbank's actual risk.

## Try it yourself

In the editor, use the supplied shock matrix and confirm the path axis before aggregating. Report terminal wealth per path and the fraction strictly below start. Then consider what would change if negative moves were more likely to occur together than the model assumes.`,
      `## Mô phỏng một kỳ hạn cố định

Bộ phận danh mục muốn đánh giá ba bước tương lai thay vì một đường. Rút có hoàn lại 3 × 2.000 trạng thái từ −3%, 0% và +2%. Khác bảng ví dụ trước lưu đường theo dòng, mã dưới đặt mỗi chuỗi rút trong một cột, nên chiều tính trong \`apply()\` là 2.

${example("simulation")}

Trong lần chạy này, khoảng 60,05% đường kết thúc dưới 100 và trung vị là 98,94. Kết quả phụ thuộc tập trạng thái, xác suất bằng nhau, giả định độc lập và kỳ hạn ba bước; đây không phải rủi ro thực đã hiệu chỉnh của Riverbank.

## Tự luyện tập

Trong trình soạn mã, dùng ma trận cú sốc cho sẵn và kiểm tra chiều biểu diễn đường trước khi tổng hợp. In giá trị cuối từng đường và tỷ lệ thấp hơn vốn đầu. Sau đó, suy nghĩ kết quả có thể khác thế nào nếu các phiên giảm thường đi cùng nhau hơn giả định.`,
    ],
    15,
  ),
  "r-structures-decision-memo": task(
    [
      "Case wrap-up: Prepare Riverbank's audited return report",
      "Tổng hợp: Lập báo cáo lợi suất đã đối soát cho Riverbank",
    ],
    [
      `## Answer the desk's two questions

Can the desk compare the instruments on the same holding horizon? Can it make a one-session risk comparison using this file? Separate those decisions: both instruments have March 9 and March 12 endpoints, but only instrument 0007 has a complete daily path.

| Instrument | Opening | Closing | Holding-period return | One-session returns available |
| --- | ---: | ---: | ---: | ---: |
| 0007 | 100 | 102.816 | 2.816% | 3 of 3 |
| 0012 | 80 | 82.416 | 3.020% | 1 of 3 |

## Explain the evidence

For 0012, 82.416 / 80 − 1 = 0.0302; that result uses only comparable endpoints. The missing middle price invalidates both neighboring one-session moves. The small performance gap at the endpoints does not justify saying 0012 was less volatile. Keep any unclassified position separate in the sleeve breakdown, and label any modeled scenario results as simulation.

## Deliverable

Produce the same four checks for the revised two-column extract: the holding-period return and number of calculable one-session returns for each instrument. State why incomplete coverage limits the risk comparison.`,
      `## Trả lời hai câu hỏi của bộ phận danh mục

Có thể so hai tài sản trên cùng kỳ nắm giữ không? Có thể so rủi ro một phiên từ tệp này không? Hãy tách hai quyết định: cả hai mã có giá đầu 09/03 và cuối 12/03, nhưng chỉ mã 0007 có đủ giá từng ngày.

| Mã | Giá đầu | Giá cuối | Lợi suất cả kỳ | Lợi suất một phiên có thể tính |
| --- | ---: | ---: | ---: | ---: |
| 0007 | 100 | 102,816 | 2,816% | 3/3 |
| 0012 | 80 | 82,416 | 3,020% | 1/3 |

## Giải thích căn cứ

Với mã 0012, 82,416 / 80 − 1 = 0,0302; kết quả chỉ dùng hai đầu mút có thể so sánh. Thiếu giá giữa kỳ làm cả hai lợi suất kề đó không tính được. Chênh lệch nhỏ ở hai đầu mút không đủ để kết luận 0012 ít biến động hơn. Trong báo cáo theo nhóm, tách riêng vị thế chưa phân nhóm và ghi rõ kết quả mô hình là mô phỏng.

## Kết quả cần nộp

Lập lại bốn số đối soát trên cho bảng hai cột mới: lợi suất cả kỳ và số lợi suất một phiên tính được cho từng mã. Nêu vì sao dữ liệu chưa đủ làm hạn chế so sánh rủi ro.`,
    ],
    18,
  ),
};
