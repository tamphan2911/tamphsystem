import { bilingual } from "../economics-sessions";
import { rExample } from "./r-foundations-format";
import {
  cashCheck,
  dailyCheck,
  dailyExample,
  feeCheck,
  importCheck,
  importExample,
  modelCheck,
  modelExample,
  type RCheck,
} from "./r-foundations-coding";
import type { Text } from "./types";

const accountExample = rExample(
  'opening <- 100\nrate <- 6 / 100\nfee <- 2\ninterest <- opening * rate\nclosing <- opening + interest - fee\ncat(interest, closing, "\\n")',
  "6 104",
);
const comparisonExample = rExample(
  'opening <- 100\nrate <- 6 / 100\nfees <- c(2, 4)\nclosing <- opening * (1 + rate) - fees\ncat(closing, "\\n")',
  "104 102",
);

function workshop(
  minutes: number,
  context: Text,
  steps: Text,
  check: RCheck,
  example?: string,
  review?: Text,
) {
  return {
    minutes,
    check,
    content: bilingual((lang) =>
      [
        context[lang],
        `## ${lang ? "Các bước thực hiện" : "Workflow"}\n\n${steps[lang]}`,
        example &&
          `## ${lang ? "Ví dụ có lời giải" : "Worked example"}\n\n${example}`,
        review &&
          `## ${lang ? "Đối chiếu kết quả" : "Review the result"}\n\n${review[lang]}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
  };
}

export const rFoundationsWorkshops = {
  "objects-worked": workshop(
    12,
    [
      "Riverbank's statement lists 100 thousand VND at opening, 6% interest and a fee of 2 for account 0012. A balance alone cannot tell a colleague where a discrepancy came from. Store the inputs under names and print both the interest and the balance, so the reviewer can locate the step that differs.",
      "Tài khoản 0012 có 100 nghìn đồng đầu kỳ, được hưởng lãi suất 6% và chịu phí 2 nghìn đồng vào cuối kỳ. Nếu thấy số dư trên sao kê khác với kết quả tính, bạn cần biết sai lệch nằm ở tiền lãi hay tiền phí. Hãy đặt tên cho từng khoản và in cả tiền lãi lẫn số dư cuối kỳ để tiện đối chiếu.",
    ],
    [
      "1. Assign each input using `<-`.\n2. Convert the quoted rate once. Multiply it by the opening balance to store the interest.\n3. Add interest and deduct the fee. Print the intermediate interest before the final balance.",
      "1. Dùng `<-` để gán số dư đầu kỳ, lãi suất và phí vào ba tên riêng.\n2. Chia lãi suất cho 100, nhân với số dư đầu kỳ và lưu tiền lãi vào `interest`.\n3. Cộng lãi, trừ phí rồi lưu số dư cuối kỳ. In tiền lãi trước và số dư cuối kỳ sau.",
    ],
    cashCheck(100, 6, 4),
    accountExample,
    [
      "The first number is 6 thousand VND in interest. The second is the closing balance of 104 thousand VND. If you get 106, the script is printing the balance before fees. The quick check uses the same account with a different fee.",
      "R in **6 nghìn đồng** tiền lãi, rồi **104 nghìn đồng** số dư cuối kỳ. Nếu kết quả thứ hai là 106, bạn đang in số dư trước khi trừ phí. Ở bài kiểm tra, hãy dùng lại cách tính này với mức phí mới.",
    ],
  ),
  "objects-practice": workshop(
    13,
    [
      "The desk wants a second statement reconciled with the same R workflow. Keep the original inputs visible at the top of the script so a reviewer can tell which statement you used. This time report the gain after fees.",
      "Riverbank gửi thêm một sao kê để bạn đối chiếu. Hãy giữ số dư đầu kỳ, lãi suất và mức phí ở đầu đoạn mã để người khác dễ kiểm tra số liệu bạn đã dùng. Lần này, báo số tiền tài khoản tăng hoặc giảm sau khi tính lãi và trừ phí.",
    ],
    [
      "1. Inspect the opening balance, rate and fee in the starter. Use those values rather than copying the reference values.\n2. Store interest and closing balance under separate names. Then calculate closing minus opening and store it in answer.\n3. Use Run code to inspect the result. A negative value means the fee outweighed the interest.",
      "1. Dùng số dư đầu kỳ, lãi suất và phí có sẵn trong mã bài tập.\n2. Lưu tiền lãi và số dư cuối kỳ dưới hai tên khác nhau. Lấy số dư cuối kỳ trừ số dư đầu kỳ rồi gán kết quả cho `answer`.\n3. Chạy mã để kiểm tra. Nếu kết quả âm, tiền phí đã vượt tiền lãi.",
    ],
    cashCheck(150, 8, 5, "change"),
  ),
  "uel-finance-r-r-basics-lab": workshop(
    15,
    [
      "Riverbank is comparing two fee policies for account 0012 before issuing the report. The policies differ only in the fee. Use the comparison tool to see which input changes, then recreate the comparison in R so the result is reproducible.",
      "Riverbank đang cân nhắc hai mức phí cho tài khoản 0012. Số dư đầu kỳ và lãi suất như nhau, nên bạn có thể thấy rõ phần chênh lệch do phí. Xem số liệu trong bảng so sánh, rồi viết mã R để kiểm tra lại.",
    ],
    [
      "1. In the comparison tool, open the reference case and the one-change case. Confirm that both use 100 thousand VND at opening and 6% interest.\n2. In R, put the two fees into a vector using `c()`. Subtract the whole vector from the single gross balance. R applies the subtraction once per fee.\n3. Use the same approach in the coding check with its revised fees. The comparison tool uses the original numbers.",
      "1. Trong bảng, so sánh hai cột đầu. Cả hai đều có 100 nghìn đồng đầu kỳ và lãi suất 6%; chỉ mức phí khác nhau.\n2. Dùng `c()` để tạo vectơ gồm hai mức phí. Lấy số dư trước phí trừ vectơ đó; R sẽ thực hiện phép trừ cho từng mức phí.\n3. Sang bài kiểm tra, dùng lại cách tính trên với các mức phí mới trong mã.",
    ],
    feeCheck(3, 7, "change"),
    comparisonExample,
    [
      "The console prints 104 and 102 in fee order. Both use the same gross balance of 106. Compare the two closing balances after R computes them.",
      "Với phí 2 và 4 nghìn đồng, R lần lượt in **104** và **102**. Cả hai phương án đều có 106 nghìn đồng trước phí. Chênh lệch ở số dư cuối kỳ đến từ mức phí.",
    ],
  ),
  "import-worked": workshop(
    14,
    [
      "The desk adds the reconciled balance for account 0012 to its end-of-period CSV. Some balances are missing, and account codes have leading zeros because they are labels. A useful import keeps the codes intact and makes available balances usable for arithmetic.",
      "Riverbank đã đưa số dư cuối kỳ của tài khoản 0012 vào bảng CSV. Một vài tài khoản khác chưa có số liệu. Khi đọc tệp, bạn cần giữ nguyên mã tài khoản để đối chiếu với sao kê, đồng thời bảo đảm R đọc cột số dư dưới dạng số để tính tổng.",
    ],
    [
      "1. Use `read.csv(text = raw, ...)` so the sample runs without a file.\n2. Set `colClasses` by column name and inspect the result with `str()`.\n3. Use a missing count alongside the sum. A total that ignores missing values must be described as an observed total.",
      "1. Dùng `read.csv(text = raw, ...)` để đọc dữ liệu mẫu ngay trong mã.\n2. Khai báo kiểu của từng cột bằng `colClasses`, rồi dùng `str()` để kiểm tra.\n3. Khi báo tổng, ghi kèm số tài khoản còn thiếu số dư để người đọc biết tổng đó dựa trên những dòng nào.",
    ],
    importCheck(["0007,250", "0012,104"], "types", "character numeric"),
    importExample,
  ),
  "import-practice": workshop(
    15,
    [
      "Riverbank receives a corrected CSV. The balance for one account is now a confirmed zero, and another row is missing. Your report needs the current observed total and the number of accounts that remain unverified.",
      "Bản CSV mới xác nhận một tài khoản có số dư bằng 0, nhưng vẫn còn một tài khoản chưa có số liệu. Báo cáo cần hai con số: tổng các số dư đã biết và số tài khoản còn thiếu số dư.",
    ],
    [
      "1. Import the provided CSV with explicit column types.\n2. Use `is.na()` and `sum()` on its balance column. Count missing values separately, then sum the known balances with `na.rm = TRUE`.\n3. Print both results and check that the zero row counts as observed.",
      "1. Đọc tệp CSV. Khai báo mã tài khoản là kiểu ký tự và số dư là kiểu số.\n2. Dùng `sum(is.na(...))` để đếm giá trị thiếu trong cột số dư. Sau đó, dùng `sum(..., na.rm = TRUE)` để cộng các khoản đã biết.\n3. In cả hai kết quả. Số dư bằng 0 đã được xác nhận nên không tính là giá trị thiếu.",
    ],
    importCheck(
      ["0012,104", "0045,0", "0007,250", "0030,NA"],
      "summary",
      "1 354",
    ),
  ),
  "probability-worked": workshop(
    15,
    [
      "The report includes a forecast assumption for weekly deposit growth at Riverbank: a normal model with mean 2% and standard deviation 4 percentage points. The desk wants a threshold to flag unusually weak weeks. This is a modeled benchmark for deposit growth.",
      "Riverbank giả định tốc độ tăng tiền gửi hằng tuần có phân phối chuẩn với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Bạn sẽ tìm một ngưỡng để nhận biết tuần có mức tăng thấp theo mô hình, rồi dùng hàm xác suất tích lũy để kiểm tra lại ngưỡng vừa tìm.",
    ],
    [
      "1. Pass the tail probability to `qnorm()` with the model mean and standard deviation.\n2. Pass the exact threshold to `pnorm()` with the same parameters.\n3. Round only when printing. Use the returned probability to verify that you chose the left tail.",
      "1. Dùng `qnorm()` với xác suất cần tìm, trung bình và độ lệch chuẩn đã cho.\n2. Đưa ngưỡng vừa tính vào `pnorm()` với cùng trung bình và độ lệch chuẩn.\n3. Giữ nguyên giá trị khi tính và chỉ làm tròn khi in. Xác suất in ra phải khớp với xác suất đã nhập ở bước đầu.",
    ],
    modelCheck(0.1, "verify", "-3.1262 0.1"),
    modelExample,
  ),
  "probability-practice": workshop(
    13,
    [
      "The deposit team now has a fixed reporting threshold and asks how often growth falls below it under the same model. Use the same two model parameters, and name the output so its unit is clear.",
      "Ở bài trước, bạn biết xác suất và đi tìm ngưỡng. Lần này, Riverbank đã có ngưỡng tăng trưởng và muốn biết xác suất tiền gửi tăng không quá mức đó. Bạn vẫn dùng mô hình của bài trước với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm.",
    ],
    [
      "1. Find the threshold provided in the starter. It is already on the percentage scale used by the model.\n2. Use `pnorm()` to get the fraction at or below it.\n3. Keep the console value on the 0-to-1 probability scale and round only on the supplied output line.",
      "1. Đọc giá trị `target` trong mã bài tập. Giá trị này đã ở cùng thang đo với trung bình và độ lệch chuẩn.\n2. Dùng `pnorm()` để tính xác suất tốc độ tăng trưởng nhỏ hơn hoặc bằng ngưỡng.\n3. In xác suất dưới dạng số từ 0 đến 1. Chỉ làm tròn ở dòng in có sẵn.",
    ],
    modelCheck(1, "probability", "0.4013"),
  ),
  "uel-finance-r-r-basics-practice": workshop(
    14,
    [
      "A revised policy gives Riverbank an opportunity to recover some of the amount lost to fees. Keep account 0012's original balance and rate fixed and produce a short comparison the desk can paste into its report.",
      "Riverbank muốn biết nếu giảm phí thì khách hàng giữ lại thêm bao nhiêu tiền. Với tài khoản 0012, giữ nguyên số dư đầu kỳ và lãi suất. Báo số dư cuối kỳ theo từng mức phí và khoản chênh lệch để đưa vào báo cáo.",
    ],
    [
      "1. Calculate the common gross balance in R before dealing with either fee.\n2. Subtract each fee and store the results as a two-value vector named closing.\n3. Keep the starter's last line. It outputs both balances followed by the signed difference.",
      "1. Dùng R tính số dư trước phí. Hai phương án có cùng số dư ở bước này.\n2. Trừ lần lượt hai mức phí và lưu hai số dư cuối kỳ vào vectơ `closing`.\n3. Giữ dòng in cuối. R sẽ in hai số dư theo thứ tự mức phí, rồi in số dư thứ hai trừ số dư thứ nhất.",
    ],
    feeCheck(9, 2, "recovered"),
    comparisonExample,
  ),
  "r-basics-r-code": workshop(
    16,
    [
      "Riverbank wants a reusable script to reconcile a new account submitted with the same one-period fee policy. Enter the calculation as code so the desk can change the inputs in the future without rewriting the result.",
      "Riverbank cần một đoạn mã có thể dùng cho những tài khoản khác áp dụng cùng cách tính lãi và phí. Viết phép tính dựa trên số dư, lãi suất và mức phí ở đầu mã. Sau này, nhóm chỉ cần đổi ba giá trị đó để đối soát một sao kê mới.",
    ],
    [
      "1. Inspect the three input values and preserve their names.\n2. Convert the percentage rate to a decimal and calculate interest. Add interest to the opening balance, subtract the fee and assign the result to answer.\n3. Print only the closing balance using the supplied line. Check solution runs the code and checks the output.",
      "1. Xem số dư đầu kỳ, lãi suất và phí đã cho. Giữ nguyên tên các biến.\n2. Chia lãi suất cho 100 rồi tính tiền lãi. Cộng lãi vào số dư đầu kỳ, trừ phí và gán số dư cuối kỳ cho `answer`.\n3. Giữ dòng in có sẵn để R chỉ in số dư cuối kỳ. Chọn **Kiểm thử bài làm** để nộp.",
    ],
    cashCheck(150, 8, 5),
  ),
  "first-plots-worked": workshop(
    15,
    [
      "Riverbank's daily deposit file arrives out of order after a reporting delay. The center date is present but its amount is missing. Sorting only the dates would attach valid deposit amounts to the wrong rows.",
      "Bảng tiền gửi theo ngày của Riverbank chưa được sắp xếp, còn ngày ở giữa chưa có số tiền. Hãy giữ ngày và số tiền tương ứng đi cùng nhau khi sắp xếp, rồi dùng biểu đồ để xem ngày nào còn thiếu dữ liệu.",
    ],
    [
      "1. Convert the dates using `as.Date()`. Save the positions returned by `order(dates)`.\n2. Reindex dates and deposits with the same position vector. Then run `plot()` to inspect the time ordering and check for a gap.\n3. Confirm the count of known amounts and compute their mean.",
      "1. Dùng `as.Date()` để chuyển văn bản thành ngày. Lưu thứ tự do `order(dates)` trả về.\n2. Dùng cùng thứ tự đó để sắp xếp `dates` và `deposits`. Vẽ bằng `plot()` để kiểm tra vị trí của các điểm và ngày để trống.\n3. Dùng R đếm số ngày có số liệu và tính tiền gửi bình quân của những ngày đó.",
    ],
    dailyCheck("115, 85, NA", "sort", "85"),
    dailyExample,
    [
      "The console reports 2 days and a mean of 101 thousand VND. The plot shows two points with no connecting line across the missing date.",
      "R in **2** ngày có số liệu và mức bình quân **101 nghìn đồng/ngày**. Biểu đồ chỉ có hai điểm, không có đường nối qua ngày thiếu số liệu.",
    ],
  ),
  "first-plots-practice": workshop(
    15,
    [
      "The desk refreshes the March report and confirms that March 10 had zero deposits, rather than an unknown amount. The updated chart and the output should both account for the confirmed zero.",
      "Riverbank xác nhận ngày 10/03 không phát sinh tiền gửi. Ngày này trước đây bị bỏ trống vì chưa có số liệu. Khi đã có số 0 chính thức, hãy đưa ngày đó vào cả phép tính lẫn biểu đồ.",
    ],
    [
      "1. Use the raw dates and revised amounts already in the editor. Sort both together and run the chart.\n2. Count the days with observed amounts with `sum(!is.na(deposits))`. Sum those amounts without excluding the confirmed zero.\n3. Print the count and total in that order. The center date should be a point at zero.",
      "1. Dùng ngày và số tiền đã cập nhật trong mã bài tập. Sắp hai vectơ theo cùng thứ tự rồi vẽ lại biểu đồ.\n2. Dùng `sum(!is.na(deposits))` để đếm số ngày có số liệu. Tính tổng tiền gửi và giữ ngày có giá trị 0 trong bảng.\n3. In số ngày trước, tổng tiền sau. Trên biểu đồ, ngày 10/03 phải có điểm nằm ở mức 0.",
    ],
    dailyCheck("120, 75, 0", "coverage", "3 195"),
  ),
  "r-basics-decision-memo": workshop(
    18,
    [
      "Riverbank's report is ready for review. Your job is to reproduce a few numbers directly in R, then write a short explanation that a colleague could use to trace where the numbers came from.",
      "Bạn đã có các phần của báo cáo Riverbank. Hãy viết một đoạn mã để tính lại số dư tài khoản 0012 và kiểm tra bảng số dư, rồi ghi một lời giải thích ngắn để người khác biết từng số đến từ đâu.",
    ],
    [
      "1. Reconcile the closing balance of account 0012 after interest and the fee.\n2. Import the balance extract with character IDs. Sum observed balances and count unresolved values.\n3. Run the code and use the three printed figures in your draft. Label all monetary values in thousand VND. Explain why the observed total does not establish the complete portfolio balance.\n4. Use the probability and chart exercises as appendices: cite the assumed normal model and mark the date that has no recorded value.",
      "1. Tính số dư cuối kỳ của tài khoản 0012 sau khi cộng lãi và trừ phí.\n2. Đọc bảng số dư, giữ mã tài khoản ở kiểu ký tự. Tính tổng các số dư đã biết và đếm số tài khoản chưa có số liệu.\n3. Dùng ba kết quả R in ra để viết bản đối soát. Ghi các khoản tiền theo nghìn đồng và giải thích vì sao chưa thể coi tổng này là tổng số dư của tất cả tài khoản.\n4. Kèm kết quả bài xác suất và biểu đồ. Nêu giả định phân phối chuẩn và chỉ rõ ngày còn thiếu số liệu.",
    ],
    {
      instructions: [
        "Complete the three placeholders. The console should print the account's closing balance, the observed balance total, and the number of missing balances in that order.",
        "Hoàn thiện phép tính và lệnh đọc CSV trong mã mẫu. Giữ dòng in cuối để báo theo thứ tự: số dư cuối kỳ của tài khoản 0012, tổng các số dư đã biết và số tài khoản còn thiếu số dư.",
      ],
      starter:
        'opening <- 100\nrate_percent <- 6\nfee <- 2\nraw <- "account_id,balance\\n0012,104\\n0045,NA\\n0007,250"\n\nclosing <- NA_real_\nledger <- NULL\nobserved_total <- NA_real_\nmissing_count <- NA_integer_\ncat(closing, observed_total, missing_count, "\\n")',
      expected: "104 354 1",
    },
  ),
};
