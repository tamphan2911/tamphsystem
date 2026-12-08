import { foundationReading, rExample } from "./r-foundations-format";
import { results } from "./r-returns-examples";

export function example(key: keyof typeof results) {
  const { code, output } = results[key];
  return rExample(code, output);
}

const matrixDoc =
  "https://stat.ethz.ch/R-manual/R-devel/library/base/html/matrix.html";
const joinDoc =
  "https://stat.ethz.ch/R-manual/R-devel/library/base/html/merge.html";
const cumulativeDoc =
  "https://stat.ethz.ch/R-manual/R-devel/library/base/html/cumsum.html";
const seedDoc =
  "https://stat.ethz.ch/R-manual/R-devel/library/base/html/Random.html";

export const rReturnsReadings = {
  "containers-concept": foundationReading(
    13,
    [
      `## How should Riverbank store four sessions of prices?

Riverbank's portfolio desk tracks two instruments, identified by character strings \`0007\` and \`0012\`. The prices below are synthetic, in thousand VND per unit, and comparable across dates. One observation was not delivered. The question is whether the desk can compute changes without pairing the wrong dates or assets.

| Session | 0007 | 0012 |
| --- | ---: | ---: |
| Mar 9 | 100 | 80 |
| Mar 10 | 105 | 80.8 |
| Mar 11 | 100.8 | Missing |
| Mar 12 | 102.816 | 82.416 |

## Choose the dimensions

A numeric vector holds the prices of one instrument in order. A matrix gives those vectors a common row index (session) and column index (instrument). An array can add a third dimension, such as base versus stress scenario, without mixing different kinds of information. An asset identifier belongs in a column label, not in a numeric cell.

## Worked example: index by date and instrument

\`cbind()\` binds the two price vectors as columns. Label the rows with date strings. Look up the second instrument on March 10 by both labels. Next, take its full column with \`drop = FALSE\` so it stays a matrix instead of simplifying to a vector.

${example("vector")}

The original shape is 4 × 2. The selected price is 80.8 thousand VND. With \`drop = FALSE\` the column remains 4 × 1; functions expecting a matrix can keep using a row and column index.

## Notes

- A zero is a value; \`NA\` records an unobserved price. Keep the missing session in its row.
- When creating a matrix from a flat vector, R fills columns unless you request \`byrow = TRUE\`. Verify the meaning of the labels as well as the dimensions. [Source](${matrixDoc})`,
      `## Riverbank nên lưu giá của bốn phiên như thế nào?

Bộ phận danh mục của Riverbank theo dõi hai tài sản có mã ký tự \`0007\` và \`0012\`. Giá minh họa tính bằng nghìn đồng mỗi đơn vị, có thể so sánh giữa các ngày. Nguồn chưa gửi một quan sát. Bài toán là tính biến động mà không ghép nhầm phiên hoặc tài sản.

| Phiên | 0007 | 0012 |
| --- | ---: | ---: |
| 09/03 | 100 | 80 |
| 10/03 | 105 | 80,8 |
| 11/03 | 100,8 | Thiếu |
| 12/03 | 102,816 | 82,416 |

## Chọn các chiều dữ liệu

Vector số chứa giá của một tài sản theo thứ tự. Ma trận đưa các vector vào cùng chỉ mục dòng (phiên) và cột (tài sản). Mảng có thể thêm chiều thứ ba, chẳng hạn kịch bản cơ sở và căng thẳng, mà không trộn các loại thông tin khác nhau. Mã tài sản nằm ở nhãn cột, không phải ô số.

## Ví dụ: truy xuất theo ngày và mã

\`cbind()\` ghép hai vector giá thành các cột. Gắn nhãn dòng bằng chuỗi ngày. Dùng cả hai nhãn để tìm giá tài sản thứ hai vào 10/03. Khi lấy toàn bộ một cột, thêm \`drop = FALSE\` nếu bước sau vẫn cần ma trận.

${example("vector")}

Ma trận ban đầu có 4 dòng và 2 cột. Giá cần tìm là 80,8 nghìn đồng. Với \`drop = FALSE\`, cột vẫn có dạng ma trận 4 × 1, nên các hàm cần chỉ số dòng và cột có thể dùng tiếp.

## Ghi chú

- Số 0 là một giá trị; \`NA\` là giá chưa quan sát được. Giữ nguyên dòng của phiên thiếu.
- Khi lập ma trận từ vector phẳng, R điền theo cột nếu không có \`byrow = TRUE\`. Kiểm tra cả ý nghĩa nhãn lẫn kích thước. [Source](${matrixDoc})`,
    ],
    [
      "Extract both prices for March 10 and name the one that is missing on March 11.",
      "Trích hai giá vào 10/03 và xác định mã nào thiếu giá vào 11/03.",
    ],
    [
      "A reporting function expects a 2 × 1 matrix for instrument 0012 on March 10 and 11. Which row selector and argument should you use, and what should the two cells contain?",
      "Hàm lập báo cáo cần ma trận 2 × 1 của mã 0012 vào 10 và 11/03. Chọn dòng và tham số nào, hai ô chứa gì?",
    ],
    [
      "March 10 contains 105 and 80.8. Instrument 0012 is missing on March 11. Select the two row labels and column `0012`, keeping `drop = FALSE`. The result has 80.8 then `NA`; deleting the second row would lose its date.",
      "Ngày 10/03 có giá 105 và 80,8. Mã 0012 thiếu giá ngày 11/03. Chọn hai nhãn dòng và cột `0012`, giữ `drop = FALSE`. Hai ô là 80,8 và `NA`; xóa dòng thứ hai sẽ làm mất ngày tương ứng.",
    ],
  ),
  "different-types-concept": foundationReading(
    13,
    [
      `## Attach a classification without losing a position

The desk has a position file with one row per instrument. The allocation lookup gives each known instrument a sleeve, a reporting group such as Equity or Income. A data frame holds both labels and numeric holdings while preserving their different types. A factor represents categories as labels with levels; its integer codes do not measure the size or risk of a position.

## Verify the join key first

Here \`id\` is the lookup key. Use character IDs to preserve leading zeros. A left join keeps all position rows and fills missing lookup fields with \`NA\`. Test uniqueness on the lookup before the join: if one ID has two classifications, one holding can appear twice.

## Worked example: audit the left join

Three positions hold 10, 15, and 8 units. Only the first two codes appear in the lookup. The check with \`anyDuplicated()\` stops the script if a lookup key is repeated. Then \`merge(..., all.x = TRUE)\` attaches the group and the console reports the output row count, unmatched count, and unresolved ID.

${example("joins")}

All three positions survive. The missing classification belongs to 0045; its 8 units are still owned. An inner join would drop the position and make the incomplete lookup difficult to notice.

## Notes

- If positions have dates, the expected unique key may be instrument and date. If classifications change over time, join only the classification applicable on that date.
- Do not convert a factor straight to numeric when you intend to parse its labels. [Source](${joinDoc})`,
      `## Ghép nhóm báo cáo mà không làm mất vị thế

Bảng vị thế của Riverbank có một dòng cho mỗi tài sản. Bảng tra cứu gắn mỗi mã đã phân loại với một nhóm báo cáo, chẳng hạn cổ phiếu hoặc thu nhập. Khung dữ liệu lưu nhãn và số lượng theo kiểu riêng. Factor biểu diễn nhóm bằng nhãn và các mức; mã số nguyên nội bộ không đo quy mô hay rủi ro của vị thế.

## Kiểm tra khóa trước khi nối

Ở đây, khóa tra cứu là \`id\`. Dùng mã dạng ký tự để giữ số 0 đứng đầu. Nối trái giữ tất cả dòng vị thế và điền \`NA\` cho trường tra cứu chưa khớp. Kiểm tra khóa duy nhất trước khi nối: một mã có hai nhóm có thể làm một vị thế xuất hiện hai lần.

## Ví dụ: kiểm tra phép nối trái

Ba vị thế lần lượt có 10, 15 và 8 đơn vị. Chỉ hai mã đầu có trong bảng tra cứu. \`anyDuplicated()\` giúp dừng mã nếu khóa tra cứu lặp. Sau đó, \`merge(..., all.x = TRUE)\` gắn nhóm và in số dòng đầu ra, số dòng chưa khớp và mã chưa phân loại.

${example("joins")}

Cả ba vị thế vẫn còn. Mã 0045 chưa có nhóm nhưng 8 đơn vị vẫn thuộc danh mục. Nếu nối trong, dòng đó biến mất và người đọc khó phát hiện bảng tra cứu còn thiếu.

## Ghi chú

- Nếu bảng vị thế có ngày, khóa duy nhất có thể là mã và ngày. Nếu nhóm thay đổi theo thời gian, phải ghép đúng nhóm có hiệu lực vào ngày đó.
- Không chuyển thẳng factor sang số nếu mục đích là đọc giá trị trong nhãn. [Source](${joinDoc})`,
    ],
    [
      "Before running the example, predict the exact row count for an inner join. Then compare with the left-join result.",
      "Trước khi chạy, dự đoán số dòng nếu nối trong. Sau đó so với kết quả nối trái.",
    ],
    [
      "Suppose the lookup lists 0007 twice, once in each sleeve. If the duplicate guard were removed, what row count would the left join produce? How would this affect a total of shares?",
      "Giả sử bảng tra cứu ghi mã 0007 hai lần, mỗi dòng một nhóm. Nếu bỏ kiểm tra trùng, nối trái cho bao nhiêu dòng? Tổng số lượng bị ảnh hưởng thế nào?",
    ],
    [
      "The inner join has 2 rows. With a duplicate 0007 and no guard, the left join has 4 rows: 0007 contributes twice, while 0012 and 0045 each contribute once. Summing shares after the join would overstate the total by the repeated 10 units. Resolve the duplicate by evidence before reporting.",
      "Nối trong có 2 dòng. Nếu mã 0007 lặp và bỏ kiểm tra, nối trái cho 4 dòng: mã 0007 xuất hiện hai lần, còn 0012 và 0045 mỗi mã một lần. Tổng số lượng sẽ cao hơn 10 đơn vị bị lặp. Cần đối chiếu nguồn để xử lý trùng trước khi báo cáo.",
    ],
  ),
  "returns-concept": foundationReading(
    15,
    [
      `## What counts as a one-session return?

The desk wants to compare the same trading interval for both instruments. A simple return measures proportional change: divide the end price by the start price and subtract one. A log return is the natural log of the same ratio. The simple return multiplies wealth through its growth factor; log returns over consecutive intervals add and can be converted back.

## Pair dates within each instrument

First arrange one row per scheduled session and one column per instrument. If you instead hold a long table, sort and lag within instrument; its first record has no prior close. In the matrix, the rows after the first supply endings and the rows before the last supply beginnings. Do not replace a gap by zero or remove missing rows before pairing.

## Worked example: show the gap rather than guessing

On March 10, 0007 moves from 100 to 105, giving 100 × (105 / 100 − 1) = 5%. The next move, 105 to 100.8, gives −4%. The March 12 price gives +2%. The 0012 series has 1% on March 10. Its March 11 and March 12 one-session returns both need the missing March 11 price.

${example("daily")}

The console lists returns ending March 10, 11, and 12 in order. The two missing returns for 0012 mark a lack of evidence, not flat performance.

## Notes

- A comparable two-session move from 80.8 to 82.416 is +2%; there is no way to recover the two individual moves from just their endpoints.
- Prices must be positive to take logs. Use prices adjusted as appropriate for corporate actions, or account for dividends and splits explicitly. The example has no intervening distribution.`,
      `## Thế nào là lợi suất một phiên?

Riverbank muốn so sánh cùng khoảng giao dịch giữa hai tài sản. Lợi suất đơn đo thay đổi tương đối: chia giá cuối cho giá đầu rồi trừ 1. Lợi suất log là log tự nhiên của cùng tỷ số. Lợi suất đơn tác động lên vốn qua hệ số tăng trưởng; các lợi suất log của các kỳ nối tiếp cộng được và có thể đổi về lợi suất đơn.

## Ghép ngày trong từng mã

Trước hết, bố trí mỗi phiên dự kiến một dòng và mỗi tài sản một cột. Nếu dùng bảng dài, sắp xếp và tìm giá trễ riêng trong từng mã; dòng đầu của mỗi mã chưa có giá trước. Với ma trận, bỏ dòng đầu để lấy giá cuối và bỏ dòng cuối để lấy giá đầu cho từng cặp. Không điền số 0 hay bỏ dòng thiếu trước khi ghép.

## Ví dụ: giữ khoảng trống thay vì đoán

Ngày 10/03, mã 0007 tăng từ 100 lên 105, tức 100 × (105 / 100 − 1) = 5%. Từ 105 về 100,8 cho −4%. Giá 12/03 cho +2%. Mã 0012 có lợi suất 1% vào 10/03. Hai lợi suất một phiên kết thúc vào 11/03 và 12/03 đều cần giá 11/03 đang thiếu.

${example("daily")}

Kết quả in theo thứ tự các kỳ kết thúc ngày 10, 11 và 12/03. Hai giá trị thiếu ở mã 0012 biểu thị chưa có bằng chứng, không phải giá đứng yên.

## Ghi chú

- Hai đầu mút 80,8 và 82,416 cho lợi suất hai phiên +2%; không thể suy ra biến động từng phiên chỉ từ hai giá đó.
- Giá phải dương để lấy log. Dùng giá điều chỉnh phù hợp với sự kiện doanh nghiệp, hoặc xử lý cổ tức và chia tách riêng. Ví dụ không có khoản phân phối xen giữa.`,
    ],
    [
      "Calculate 0012's one-session return ending March 10 by hand. Identify the two observations that determine it.",
      "Tính tay lợi suất một phiên của mã 0012 kết thúc ngày 10/03. Chỉ ra hai quan sát dùng để tính.",
    ],
    [
      "If the March 11 price for 0012 is verified as 81.608, calculate the next two one-session returns. Does summing them reproduce the exact two-session move?",
      "Nếu xác minh giá 11/03 của mã 0012 là 81,608, tính hai lợi suất một phiên kế tiếp. Cộng chúng có ra đúng mức tăng hai phiên không?",
    ],
    [
      "March 10 uses 80 and 80.8, giving 1%. Then 81.608 / 80.8 − 1 = 1%; the final 82.416 / 81.608 − 1 is about 0.9901%. Their sum is about 1.9901%; the product of the growth factors minus one is exactly 2%.",
      "Ngày 10/03 dùng 80 và 80,8, cho 1%. Tiếp theo, 81,608 / 80,8 − 1 = 1%; kỳ cuối 82,416 / 81,608 − 1 khoảng 0,9901%. Tổng số học khoảng 1,9901%; nhân hai hệ số tăng trưởng rồi trừ 1 cho đúng 2%.",
    ],
  ),
  "uel-finance-r-r-structures-reading": foundationReading(
    12,
    [
      `## Reconcile a holding-period result

Riverbank's report starts instrument 0007 at 100. A signed percent return applies to the money at the start of that interval. Because that balance changes, a +5% gain and a −4% loss cannot simply be netted as +1%. Convert percent to a growth factor, then chain those factors.

## Worked example: from 100 to terminal wealth

| Interval ending | Return | Growth factor | Wealth |
| --- | ---: | ---: | ---: |
| Mar 9 (base) | — | — | 100 |
| Mar 10 | +5% | 1.05 | 105 |
| Mar 11 | −4% | 0.96 | 100.8 |
| Mar 12 | +2% | 1.02 | 102.816 |

After the first gain, 105 × 0.96 = 100.8, not 101. The last gain applies to 100.8, so 100.8 × 1.02 = 102.816. Divide terminal by initial wealth and subtract one: the holding-period return is **2.816%**. The arithmetic sum is 3%, a difference of 0.184 percentage points.

${example("compound")}

\`cumprod()\` preserves the intermediate growth factors multiplied up to each point; \`tail(wealth, 1)\` retrieves the last level. [Source](${cumulativeDoc})

## Notes

- These are time-linked returns for one holding with no external flow. A deposit is not a price gain.
- Compare +2% with −2% only in the final interval: the first two steps stay at 100.8 under both paths.`,
      `## Đối soát lợi suất của cả kỳ nắm giữ

Báo cáo Riverbank lấy 100 làm vốn ban đầu của mã 0007. Lợi suất có dấu của mỗi kỳ tác động lên số tiền ở đầu kỳ đó. Vì vốn thay đổi, tăng 5% rồi giảm 4% không thể gộp bằng phép cộng thành tăng 1%. Đổi phần trăm thành hệ số tăng trưởng rồi nhân nối tiếp.

## Ví dụ: từ vốn 100 đến giá trị cuối kỳ

| Kết thúc kỳ | Lợi suất | Hệ số | Giá trị |
| --- | ---: | ---: | ---: |
| 09/03 (gốc) | — | — | 100 |
| 10/03 | +5% | 1,05 | 105 |
| 11/03 | −4% | 0,96 | 100,8 |
| 12/03 | +2% | 1,02 | 102,816 |

Sau phiên tăng đầu tiên, 105 × 0,96 = 100,8, không phải 101. Mức tăng cuối tính trên 100,8, nên 100,8 × 1,02 = 102,816. Lấy giá trị cuối chia giá trị đầu rồi trừ 1, được lợi suất cả kỳ **2,816%**. Tổng số học là 3%, chênh 0,184 điểm phần trăm.

${example("compound")}

\`cumprod()\` giữ tích lũy kế các hệ số tại từng thời điểm; \`tail(wealth, 1)\` lấy mức cuối. [Source](${cumulativeDoc})

## Ghi chú

- Đây là chuỗi lợi suất của cùng khoản nắm giữ, không có dòng tiền bên ngoài. Khoản nạp vốn không phải tăng giá.
- Khi so +2% với −2% ở riêng kỳ cuối, cả hai đường vẫn kết thúc kỳ hai ở 100,8.`,
    ],
    [
      "Recalculate the March 11 balance by hand, then check it against the third printed level.",
      "Tính tay số dư ngày 11/03 rồi đối chiếu mức thứ ba được in.",
    ],
    [
      "Replace +2% by −2%. Find terminal wealth and the signed holding-period return, keeping the first two steps fixed.",
      "Thay +2% bằng −2%. Tính giá trị cuối và lợi suất cả kỳ có dấu, giữ nguyên hai bước đầu.",
    ],
    [
      "March 11 ends at 105 × 0.96 = 100.8. With the negative final move it ends at 100.8 × 0.98 = 98.784. The return on 100 is −1.216%, not −1% from adding the rates.",
      "Ngày 11/03 kết thúc tại 105 × 0,96 = 100,8. Kỳ cuối âm cho 100,8 × 0,98 = 98,784. Lợi suất trên vốn 100 là −1,216%, không phải −1% khi cộng các tỷ lệ.",
    ],
  ),
  "r-structures-r-trace": foundationReading(
    11,
    [
      `## Predict the value at each R line

The holding-period calculation has three separate objects: a vector of quoted percentage returns, a vector of unitless growth factors, and a scalar answer in percent. The dollar or VND size of the starting holding is not needed for this percentage calculation.

## Worked example: read from the inside out

1. \`move_pct\` has length three and stores 5, −4, 2. Divide every element by 100 then add one. R applies these scalar operations to each element.
2. \`prod(growth)\` reduces 1.05, 0.96, and 1.02 to one factor, 1.02816. A factor equal to one would mean no net change.
3. Remove the original one unit of capital and multiply by 100. Round only for display; keep full-precision factors for calculations.

${example("trace")}

The first line contains the factors, not the returns. The second is a total gain of 2.816%. Multiplying by 100 before subtracting the initial capital would give 102.816, an index level rather than a return.

## Notes

- Input 5 means 5%. Input 0.05 represents 5% only if you remove the division by 100 and consistently use decimal returns.
- A missing input gives an unknown product. Removing it would silently change the holding period.`,
      `## Dự đoán giá trị qua từng dòng R

Phép tính cả kỳ có ba đối tượng riêng: vector lợi suất niêm yết theo phần trăm, vector hệ số tăng trưởng không đơn vị và một kết quả phần trăm. Không cần biết vốn đầu bằng đồng hay ngoại tệ khi chỉ tính tỷ lệ này.

## Ví dụ: đọc các phép toán từ trong ra ngoài

1. \`move_pct\` có ba phần tử 5, −4, 2. Chia mỗi phần tử cho 100 rồi cộng 1. R áp phép tính với một số lên từng phần tử.
2. \`prod(growth)\` nhân 1,05; 0,96; và 1,02 thành một hệ số 1,02816. Hệ số bằng 1 nghĩa là vốn không đổi.
3. Trừ phần một đơn vị vốn gốc rồi nhân 100. Chỉ làm tròn khi hiển thị, giữ độ chính xác khi tính.

${example("trace")}

Dòng đầu chứa các hệ số, không phải lợi suất. Dòng hai là lãi cả kỳ 2,816%. Chỉ nhân hệ số với 100 mà không loại vốn ban đầu sẽ cho 102,816, là mức chỉ số chứ không phải lợi suất.

## Ghi chú

- Đầu vào 5 nghĩa là 5%. Chỉ nhập 0,05 cho 5% nếu bỏ phép chia 100 và nhất quán dùng lợi suất dạng thập phân.
- Một đầu vào thiếu làm tích chưa xác định. Bỏ điểm đó sẽ ngầm đổi kỳ nắm giữ.`,
    ],
    [
      "Predict both printed lines if all three returns are zero before running the script.",
      "Dự đoán cả hai dòng in nếu ba lợi suất bằng 0, trước khi chạy mã.",
    ],
    [
      "Use +20%, −20%, 0%. What does the trace print and why doesn't a zero arithmetic sum imply no loss?",
      "Dùng các lợi suất +20%, −20%, 0%. Mã in gì và vì sao tổng số học bằng 0 không có nghĩa là không lỗ?",
    ],
    [
      "With all zero returns, the factors are 1, 1, 1 and total is 0%. The second case gives 1.20, 0.80, 1; their product is 0.96, so the total is −4%. The 20% loss is taken from a higher balance.",
      "Khi mọi lợi suất bằng 0, hệ số là 1, 1, 1 và lợi suất tổng 0%. Trường hợp sau cho 1,20; 0,80; 1; tích là 0,96, nên lỗ 4%. Mức giảm 20% tính trên nền vốn cao hơn.",
    ],
  ),
  "simulation-concept": foundationReading(
    14,
    [
      `## From one observed path to many modeled paths

Riverbank's recorded prices tell one historical story. For planning, a simulation generates paths under a stated model, not new observed prices. A path is one sequence; its terminal value is where that sequence ends. Many draws support a summary across paths, such as the fraction ending below the initial value.

## Design an illustrative model

For each new session, assume an independent equal chance of −3%, 0%, and +2%. Replacement lets the same state occur again. This model is deliberately simple and not estimated from the four observed prices. Set a random seed so a run can be repeated using the same R random-number settings. In each path multiply the gross returns in their time order.

## Worked example: distinguish draws and wealth

Use four draws to make one path out of a 100-unit opening value. The first printed line gives the sampled moves, while the second gives the balance after each move, excluding the initial 100.

${example("draws")}

The first +2% gives 102, the second gives 104.04, and the third gives 106.1208. The final 0% is a factor of one: the amount stays 106.1208. This single rising path does not show that most paths rise. [Source](${seedDoc})

## Notes

- A new seed changes the generated sample while keeping the assumed model. A new set of states changes the model itself.
- State whether you compare money, percentage returns, or losses, and use the same horizon for all paths.`,
      `## Từ một đường quan sát đến nhiều đường mô phỏng

Giá ghi nhận của Riverbank phản ánh một diễn biến trong quá khứ. Để lập kế hoạch, mô phỏng sinh các đường theo mô hình đã nêu, không tạo thêm giá quan sát. Một đường là một chuỗi; giá trị cuối kỳ là điểm kết thúc chuỗi. Nhiều đường cho phép tóm tắt, chẳng hạn tính tỷ lệ kết thúc dưới vốn gốc.

## Xây dựng mô hình minh họa

Giả sử mỗi phiên mới có ba khả năng độc lập, đồng xác suất: −3%, 0% và +2%. Lấy mẫu có hoàn lại để một trạng thái có thể lặp. Mô hình được chọn để minh họa, không ước lượng từ bốn mức giá đã quan sát. Đặt hạt giống ngẫu nhiên để tái lập khi dùng cùng thiết lập sinh số của R. Trên từng đường, nhân các hệ số tăng trưởng theo thời gian.

## Ví dụ: phân biệt biến động và giá trị

Rút bốn lần để dựng một đường từ 100 đơn vị vốn. Dòng đầu in các biến động đã rút; dòng sau in giá trị sau từng biến động, không gồm vốn gốc 100.

${example("draws")}

Mức +2% đầu cho 102, tiếp theo 104,04 và 106,1208. Mức 0% cuối có hệ số 1, nên giữ 106,1208. Một đường tăng không chứng minh đa số đường tăng. [Source](${seedDoc})

## Ghi chú

- Đổi hạt giống làm đổi mẫu, không đổi mô hình giả định. Đổi tập trạng thái là đổi mô hình.
- Nêu rõ đang so tiền, lợi suất hay khoản lỗ và giữ cùng kỳ hạn cho mọi đường.`,
    ],
    [
      "Hold the draw sequence fixed but start at 200. Predict the first and terminal values before running R.",
      "Giữ dãy biến động nhưng bắt đầu tại 200. Dự đoán mức đầu tiên và mức cuối trước khi chạy.",
    ],
    [
      "For another path with −3%, then +2%, then 0%, starting at 100, determine if the terminal level is below the starting amount.",
      "Một đường khác có −3%, rồi +2%, rồi 0%, bắt đầu từ 100. Xác định giá trị cuối có thấp hơn vốn gốc không.",
    ],
    [
      "Starting at 200 gives 204 first and 212.2416 at the end, with the same percentage gain. The transfer path gives 100 × 0.97 × 1.02 × 1 = 98.94. It is below 100 because the +2% rebound is smaller and applies to a reduced base.",
      "Bắt đầu 200 cho 204 ở bước đầu và 212,2416 ở cuối, với lợi suất phần trăm không đổi. Đường vận dụng cho 100 × 0,97 × 1,02 × 1 = 98,94. Kết quả thấp hơn 100 vì mức hồi +2% nhỏ hơn và tính trên nền vốn đã giảm.",
    ],
  ),
};
