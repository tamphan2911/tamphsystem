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
      "Sao kê Riverbank ghi tài khoản 0012 có 100 nghìn đồng đầu kỳ, lãi 6% và phí 2. Chỉ nhìn số dư chưa đủ để truy ra sai lệch. Lưu đầu vào dưới tên rõ ràng rồi in tiền lãi và số dư để người kiểm tra xác định bước nào bị lệch.",
    ],
    [
      "1. Assign each input using `<-`.\n2. Convert the quoted rate once. Multiply it by the opening balance to store the interest.\n3. Add interest and deduct the fee. Print the intermediate interest before the final balance.",
      "1. Gán từng đầu vào bằng `<-`.\n2. Quy đổi lãi suất một lần. Nhân với số dư đầu kỳ rồi lưu tiền lãi.\n3. Cộng lãi và trừ phí. In tiền lãi trung gian trước số dư cuối.",
    ],
    cashCheck(100, 6, 4),
    accountExample,
    [
      "The first number is 6 thousand VND in interest. The second is the closing balance of 104 thousand VND. If you get 106, the script is printing the balance before fees. The quick check uses the same account with a different fee.",
      "Số đầu là 6 nghìn đồng tiền lãi. Số thứ hai là số dư cuối 104 nghìn đồng. Nếu ra 106, mã đang in số dư trước phí. Bài kiểm tra giữ nguyên tài khoản nhưng đổi phí.",
    ],
  ),
  "objects-practice": workshop(
    13,
    [
      "The desk wants a second statement reconciled with the same R workflow. Keep the original inputs visible at the top of the script so a reviewer can tell which statement you used. This time report the gain after fees.",
      "Bộ phận tiết kiệm muốn đối soát sao kê thứ hai bằng cùng quy trình R. Giữ đầu vào rõ ở đầu mã để người kiểm tra biết bạn dùng sao kê nào. Lần này hãy báo mức tăng sau phí.",
    ],
    [
      "1. Inspect the opening balance, rate and fee in the starter. Use those values rather than copying the reference values.\n2. Store interest and closing balance under separate names. Then calculate closing minus opening and store it in answer.\n3. Use Run code to inspect the result. A negative value means the fee outweighed the interest.",
      "1. Xem số dư đầu kỳ, lãi suất và phí trong mã mẫu. Dùng các giá trị đó thay cho số liệu ví dụ.\n2. Lưu tiền lãi và số dư cuối dưới hai tên. Tính số dư cuối trừ đầu rồi gán vào answer.\n3. Chạy mã để xem kết quả. Số âm nghĩa là phí cao hơn tiền lãi.",
    ],
    cashCheck(150, 8, 5, "change"),
  ),
  "uel-finance-r-r-basics-lab": workshop(
    15,
    [
      "Riverbank is comparing two fee policies for account 0012 before issuing the report. The policies differ only in the fee. Use the comparison tool to see which input changes, then recreate the comparison in R so the result is reproducible.",
      "Riverbank đang so sánh hai chính sách phí cho tài khoản 0012. Hai chính sách chỉ khác phí. Dùng công cụ so sánh để xem đầu vào nào đổi, rồi tái tạo phép so sánh bằng R.",
    ],
    [
      "1. In the comparison tool, open the reference case and the one-change case. Confirm that both use 100 thousand VND at opening and 6% interest.\n2. In R, put the two fees into a vector using `c()`. Subtract the whole vector from the single gross balance. R applies the subtraction once per fee.\n3. Use the same approach in the coding check with its revised fees. The comparison tool uses the original numbers.",
      "1. Mở trường hợp chuẩn và trường hợp đổi một đầu vào. Xác nhận cả hai cùng dùng 100 nghìn đồng đầu kỳ và lãi suất 6%.\n2. Trong R, dùng `c()` để tạo vectơ hai mức phí. Trừ cả vectơ khỏi số dư trước phí; R thực hiện phép trừ riêng cho từng phí.\n3. Áp dụng cách đó cho mức phí mới trong bài kiểm tra. Công cụ so sánh vẫn dùng số liệu gốc.",
    ],
    feeCheck(3, 7, "change"),
    comparisonExample,
    [
      "The console prints 104 and 102 in fee order. Both use the same gross balance of 106. Compare the two closing balances after R computes them.",
      "Bảng điều khiển in 104 và 102 theo thứ tự mức phí. Cả hai dùng cùng số dư trước phí 106. So sánh hai số dư cuối sau khi R tính xong.",
    ],
  ),
  "import-worked": workshop(
    14,
    [
      "The desk adds the reconciled balance for account 0012 to its end-of-period CSV. Some balances are missing, and account codes have leading zeros because they are labels. A useful import keeps the codes intact and makes available balances usable for arithmetic.",
      "Bộ phận tiết kiệm đưa số dư đã đối soát của tài khoản 0012 vào CSV cuối kỳ. Một số số dư bị thiếu và mã có số 0 đầu vì mã là nhãn. Bản nhập đúng giữ nguyên mã và cho phép tính toán trên số dư còn đủ.",
    ],
    [
      "1. Use `read.csv(text = raw, ...)` so the sample runs without a file.\n2. Set `colClasses` by column name and inspect the result with `str()`.\n3. Use a missing count alongside the sum. A total that ignores missing values must be described as an observed total.",
      "1. Dùng `read.csv(text = raw, ...)` để chạy mẫu mà không cần tệp.\n2. Đặt `colClasses` theo tên cột và kiểm tra bằng `str()`.\n3. Báo số ô thiếu cùng với tổng. Tổng bỏ ô thiếu là tổng quan sát được.",
    ],
    importCheck(["0007,250", "0012,104"], "types", "character numeric"),
    importExample,
  ),
  "import-practice": workshop(
    15,
    [
      "Riverbank receives a corrected CSV. The balance for one account is now a confirmed zero, and another row is missing. Your report needs the current observed total and the number of accounts that remain unverified.",
      "Riverbank nhận CSV đã sửa. Một tài khoản đã xác nhận số dư bằng 0, còn một dòng khác bị thiếu. Báo cáo cần tổng đã quan sát và số tài khoản còn chưa xác minh.",
    ],
    [
      "1. Import the provided CSV with explicit column types.\n2. Use `is.na()` and `sum()` on its balance column. Count missing values separately, then sum the known balances with `na.rm = TRUE`.\n3. Print both results and check that the zero row counts as observed.",
      "1. Đọc CSV cho sẵn với kiểu cột tường minh.\n2. Dùng `is.na()` và `sum()` trên cột số dư. Đếm ô thiếu riêng rồi cộng số dư đã biết với `na.rm = TRUE`.\n3. In cả hai kết quả và kiểm tra dòng bằng 0 được tính là có quan sát.",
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
      "Báo cáo dùng giả định dự báo tăng trưởng tiền gửi tuần tại Riverbank: mô hình chuẩn có trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Nhóm muốn có một ngưỡng để đánh dấu tuần tăng trưởng yếu. Đây là ngưỡng tham chiếu theo mô hình.",
    ],
    [
      "1. Pass the tail probability to `qnorm()` with the model mean and standard deviation.\n2. Pass the exact threshold to `pnorm()` with the same parameters.\n3. Round only when printing. Use the returned probability to verify that you chose the left tail.",
      "1. Truyền xác suất đuôi vào `qnorm()` cùng trung bình và độ lệch chuẩn.\n2. Truyền ngưỡng chưa làm tròn vào `pnorm()` với cùng tham số.\n3. Chỉ làm tròn khi in. Dùng xác suất trả về để kiểm tra đúng đuôi trái.",
    ],
    modelCheck(0.1, "verify", "-3.1262 0.1"),
    modelExample,
  ),
  "probability-practice": workshop(
    13,
    [
      "The deposit team now has a fixed reporting threshold and asks how often growth falls below it under the same model. Use the same two model parameters, and name the output so its unit is clear.",
      "Nhóm tiền gửi nay có ngưỡng báo cáo cố định và hỏi theo cùng mô hình tăng trưởng thấp hơn ngưỡng với xác suất bao nhiêu. Giữ hai tham số và ghi rõ đơn vị của đầu ra.",
    ],
    [
      "1. Find the threshold provided in the starter. It is already on the percentage scale used by the model.\n2. Use `pnorm()` to get the fraction at or below it.\n3. Keep the console value on the 0-to-1 probability scale and round only on the supplied output line.",
      "1. Xác định ngưỡng trong mã. Ngưỡng đã ở cùng thang phần trăm với mô hình.\n2. Dùng `pnorm()` để tính phần xác suất không vượt ngưỡng.\n3. Giữ dạng xác suất từ 0 đến 1 và chỉ làm tròn trên dòng in cho sẵn.",
    ],
    modelCheck(1, "probability", "0.4013"),
  ),
  "uel-finance-r-r-basics-practice": workshop(
    14,
    [
      "A revised policy gives Riverbank an opportunity to recover some of the amount lost to fees. Keep account 0012's original balance and rate fixed and produce a short comparison the desk can paste into its report.",
      "Chính sách mới giúp Riverbank giảm phần hao hụt do phí. Giữ số dư đầu và lãi suất của tài khoản 0012 rồi lập đối chiếu ngắn để nhóm đưa vào báo cáo.",
    ],
    [
      "1. Calculate the common gross balance in R before dealing with either fee.\n2. Subtract each fee and store the results as a two-value vector named closing.\n3. Keep the starter's last line. It outputs both balances followed by the signed difference.",
      "1. Tính số dư trước phí chung trong R trước khi xét từng phí.\n2. Trừ từng phí và lưu hai kết quả trong vectơ closing.\n3. Giữ dòng cuối. Dòng này in hai số dư rồi đến chênh lệch có dấu.",
    ],
    feeCheck(9, 2, "recovered"),
    comparisonExample,
  ),
  "r-basics-r-code": workshop(
    16,
    [
      "Riverbank wants a reusable script to reconcile a new account submitted with the same one-period fee policy. Enter the calculation as code so the desk can change the inputs in the future without rewriting the result.",
      "Riverbank cần mã dùng lại để đối soát tài khoản mới theo cùng chính sách phí một kỳ. Viết phép tính bằng mã để nhóm có thể đổi đầu vào về sau mà không phải viết lại kết quả.",
    ],
    [
      "1. Inspect the three input values and preserve their names.\n2. Convert the percentage rate to a decimal and calculate interest. Add interest to the opening balance, subtract the fee and assign the result to answer.\n3. Print only the closing balance using the supplied line. Check solution runs the code and checks the output.",
      "1. Xem ba giá trị đầu vào và giữ tên của chúng.\n2. Đổi lãi suất sang thập phân và tính lãi. Cộng lãi vào số dư đầu, trừ phí rồi gán cho answer.\n3. Chỉ in số dư cuối bằng dòng in có sẵn. Nút kiểm thử chạy mã và kiểm tra đầu ra.",
    ],
    cashCheck(150, 8, 5),
  ),
  "first-plots-worked": workshop(
    15,
    [
      "Riverbank's daily deposit file arrives out of order after a reporting delay. The center date is present but its amount is missing. Sorting only the dates would attach valid deposit amounts to the wrong rows.",
      "Tệp tiền gửi theo ngày của Riverbank đến không đúng thứ tự sau khi báo cáo chậm. Có ngày ở giữa nhưng thiếu số tiền. Nếu chỉ sắp ngày, số tiền đúng sẽ bị ghép vào dòng sai.",
    ],
    [
      "1. Convert the dates using `as.Date()`. Save the positions returned by `order(dates)`.\n2. Reindex dates and deposits with the same position vector. Then run `plot()` to inspect the time ordering and check for a gap.\n3. Confirm the count of known amounts and compute their mean.",
      "1. Đổi ngày bằng `as.Date()`. Lưu các vị trí từ `order(dates)`.\n2. Dùng cùng vectơ vị trí để sắp ngày và tiền gửi. Chạy `plot()` để kiểm tra thứ tự và khoảng trống.\n3. Kiểm tra số ngày có số liệu và tính trung bình.",
    ],
    dailyCheck("115, 85, NA", "sort", "85"),
    dailyExample,
    [
      "The console reports 2 days and a mean of 101 thousand VND. The plot shows two points with no connecting line across the missing date.",
      "Bảng điều khiển báo 2 ngày và trung bình 101 nghìn đồng. Biểu đồ có hai điểm, không nối qua ngày thiếu.",
    ],
  ),
  "first-plots-practice": workshop(
    15,
    [
      "The desk refreshes the March report and confirms that March 10 had zero deposits, rather than an unknown amount. The updated chart and the output should both account for the confirmed zero.",
      "Nhóm cập nhật báo cáo tháng 3 và xác nhận ngày 10 tháng 3 không phát sinh tiền gửi. Biểu đồ mới và đầu ra đều cần tính số 0 đã xác nhận.",
    ],
    [
      "1. Use the raw dates and revised amounts already in the editor. Sort both together and run the chart.\n2. Count the days with observed amounts with `sum(!is.na(deposits))`. Sum those amounts without excluding the confirmed zero.\n3. Print the count and total in that order. The center date should be a point at zero.",
      "1. Dùng ngày và số tiền đã sửa trong trình soạn thảo. Sắp cả hai rồi chạy biểu đồ.\n2. Đếm ngày có số liệu bằng `sum(!is.na(deposits))`. Cộng số tiền, vẫn giữ số 0 đã xác nhận.\n3. In số ngày trước rồi in tổng. Ngày giữa phải có điểm ở mức 0.",
    ],
    dailyCheck("120, 75, 0", "coverage", "3 195"),
  ),
  "r-basics-decision-memo": workshop(
    18,
    [
      "Riverbank's report is ready for review. Your job is to reproduce a few numbers directly in R, then write a short explanation that a colleague could use to trace where the numbers came from.",
      "Báo cáo Riverbank đã sẵn sàng rà soát. Hãy tái tạo vài số liệu trực tiếp bằng R rồi viết giải thích ngắn để đồng nghiệp lần theo nguồn của từng số.",
    ],
    [
      "1. Reconcile the closing balance of account 0012 after interest and the fee.\n2. Import the balance extract with character IDs. Sum observed balances and count unresolved values.\n3. Run the code and use the three printed figures in your draft. Label all monetary values in thousand VND. Explain why the observed total does not establish the complete portfolio balance.\n4. Use the probability and chart exercises as appendices: cite the assumed normal model and mark the date that has no recorded value.",
      "1. Đối soát số dư cuối của tài khoản 0012 sau lãi và phí.\n2. Đọc bảng số dư với mã dạng ký tự. Cộng số dư đã biết và đếm ô chưa xác minh.\n3. Chạy mã và dùng ba số in ra trong bản nháp. Ghi tiền theo nghìn đồng. Giải thích vì sao tổng quan sát chưa phải tổng danh mục đầy đủ.\n4. Dùng bài xác suất và biểu đồ làm phụ lục: ghi giả định chuẩn và chỉ ra ngày thiếu.",
    ],
    {
      instructions: [
        "Complete the three placeholders. The console should print the account's closing balance, the observed balance total, and the number of missing balances in that order.",
        "Hoàn thiện ba chỗ trống. In lần lượt số dư cuối của tài khoản, tổng số dư đã biết và số số dư bị thiếu.",
      ],
      starter:
        'opening <- 100\nrate_percent <- 6\nfee <- 2\nraw <- "account_id,balance\\n0012,104\\n0045,NA\\n0007,250"\n\nclosing <- NA_real_\nledger <- NULL\nobserved_total <- NA_real_\nmissing_count <- NA_integer_\ncat(closing, observed_total, missing_count, "\\n")',
      expected: "104 354 1",
    },
  ),
};
