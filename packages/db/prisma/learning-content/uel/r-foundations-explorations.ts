import { rExample } from "./r-foundations-format";
import type { Text } from "./types";

function exploration(
  anchor: string,
  key: string,
  [title, titleVi]: Text,
  initialCode: string,
  [content, contentVi]: Text,
) {
  return {
    anchor,
    session: {
      key,
      type: "LESSON_EXPLORATION" as const,
      title,
      titleVi,
      content,
      contentVi,
      estimatedMinutes: 6,
      codingLanguage: "r",
      initialCode,
    },
  };
}

const costs = `costs <- c(18, 25, 31, 27)
print(sum(costs))
print(round(mean(costs), 1))
print(max(costs) - min(costs))`;
const costExample = rExample(costs, "[1] 101\n[1] 25.2\n[1] 13");

const textFiles = `tsv <- "code\\tamount\\n001\\t18\\n002\\t25"
table <- read.delim(text = tsv, colClasses = c("character", "numeric"))
print(table$code)

note_source <- textConnection(c("Lunch receipt", "Check taxi receipt"))
notes <- readLines(note_source)
close(note_source)
print(notes[1])`;
const textExample = rExample(textFiles, '[1] "001" "002"\n[1] "Lunch receipt"');
const excelExample = rExample(`expenses <- readxl::read_excel(
  "expenses.xlsx", sheet = "Costs", col_types = c("text", "numeric")
)
str(expenses)`);

export const chartCosts: readonly {
  code: string;
  label: Text;
  amount: number;
}[] = [
  { code: "Food", label: ["Food", "Ăn uống"], amount: 42 },
  { code: "Travel", label: ["Travel", "Đi lại"], amount: 25 },
  { code: "Supplies", label: ["Supplies", "Vật tư"], amount: 18 },
];

const bars = `costs <- c(${chartCosts.map(({ code, amount }) => `${code} = ${amount}`).join(", ")})
barplot(costs, col = "steelblue", ylab = "Thousand VND")`;
const barExample = rExample(bars);

export const rFoundationsExplorations = [
  exploration(
    "uel-finance-r-r-basics-lab",
    "explore-calculations",
    [
      "Summarize a list of amounts in R",
      "Tính tổng, trung bình và khoảng dao động trong R",
    ],
    costs,
    [
      `## From one amount to a list

Instead of calculating one account balance, suppose you want to summarize four travel receipts. The receipts were for 18, 25, 31, and 27 thousand VND. You could add each amount by hand, but using \`c()\` to collect them in one object lets you reuse the same list in several calculations.

${costExample}

The receipts total 101 thousand VND. The mean is 25.25 before rounding. For this exact halfway value, R rounds to 25.2 at one decimal place because it uses the even last digit. The largest receipt exceeds the smallest by 13 thousand VND.

### Try a variation

Add a fifth receipt of 49 thousand VND inside \`c()\`. Run the same script. Check the new total against 150, then see which receipt sets the maximum. Try \`median(costs)\` and compare it with \`mean(costs)\` after changing 49 to 490. Which summary changes more?

**Keep exploring:** [Mean](https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html) · [Median](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/median.html)`,
      `## Từ một số tiền đến một danh sách

Thử rời ví dụ tính số dư để tổng hợp bốn khoản chi đi lại: 18, 25, 31 và 27 nghìn đồng. Thay vì gõ lại từng số cho mỗi phép tính, bạn dùng \`c()\` để gom các khoản chi vào một đối tượng rồi dùng lại đối tượng đó để tính tổng, trung bình hoặc khoảng dao động.

${costExample}

Tổng chi là 101 nghìn đồng. Trung bình trước khi làm tròn là 25,25. Khi làm tròn số này đến một chữ số thập phân, R chọn 25,2 vì hai giá trị gần nhất cách đều và chữ số 2 là số chẵn. Khoản lớn nhất cao hơn khoản nhỏ nhất 13 nghìn đồng.

### Tự thử

Thêm khoản chi 49 nghìn đồng vào trong \`c()\`, rồi chạy lại đoạn mã. Đối chiếu tổng mới với 150 và xem khoản nào đang lớn nhất. Sau đó, tính thêm \`median(costs)\` để so sánh trung vị với \`mean(costs)\`. Nếu đổi 49 thành 490, số nào thay đổi nhiều hơn?

**Đọc thêm:** [Trung bình](https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html) · [Trung vị](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/median.html)`,
    ],
  ),
  exploration(
    "import-practice",
    "explore-file-formats",
    ["Read Excel workbooks and text files", "Đọc tệp Excel và tệp văn bản"],
    textFiles,
    [
      `## Pick a reader for the file you have

The Riverbank export used commas. Other files store columns in an Excel worksheet or separate fields with tabs. A plain-text note may not have columns at all. Look at how the data is arranged before choosing a function.

| File | Start with |
| --- | --- |
| Excel workbook (\`.xlsx\` or \`.xls\`) | \`readxl::read_excel()\` |
| Tab-separated table (\`.tsv\` or some \`.txt\` files) | \`read.delim()\` |
| Notes, one entry per line | \`readLines()\` |

### Run in the browser

These samples are embedded, so you don't need any files. In the first string, \`\\t\` represents a tab and \`\\n\` starts a new row. Reading the first column as text keeps its leading zeros. The notes have no columns: \`notes[1]\` retrieves the first line.

${textExample}

### Try a real workbook in local R

Create \`expenses.xlsx\` with a worksheet called \`Costs\`. Make two columns named \`code\` and \`amount\` and enter the same two rows as above. Format the code cells as **Text before entering** 001 and 002, so Excel stores the zeros. Save the workbook in your R working folder (run \`getwd()\` to find it), install \`readxl\` once with \`install.packages("readxl")\`, and run:

${excelExample}

Check that \`code\` is text and \`amount\` is numeric. For another practice in the browser, add a third TSV row with a new code. Run \`nrow(table)\` to check that all three rows were read. For an actual TSV or notes file in local R, pass its path to \`read.delim()\` or \`readLines()\`.

**Keep exploring:** [Excel sheets and types](https://readxl.tidyverse.org/reference/read_excel.html) · [Delimited tables](https://stat.ethz.ch/R-manual/R-devel/library/utils/html/read.table.html) · [Text lines](https://stat.ethz.ch/R-manual/R-devel/library/base/html/readLines.html)`,
      `## Nhìn cách tệp lưu dữ liệu trước khi đọc

Tệp CSV của Riverbank dùng dấu phẩy để tách các cột. Bạn cũng có thể gặp bảng nằm trong một trang tính Excel hoặc tệp văn bản có các cột ngăn bằng dấu tab. Nếu tệp chỉ gồm các dòng ghi chú, bạn không cần ép dữ liệu thành bảng.

| Loại tệp | Hàm nên thử |
| --- | --- |
| Tệp Excel (\`.xlsx\` hoặc \`.xls\`) | \`readxl::read_excel()\` |
| Bảng phân cách bằng tab (\`.tsv\` hoặc một số tệp \`.txt\`) | \`read.delim()\` |
| Tệp ghi chú, mỗi mục một dòng | \`readLines()\` |

### Chạy thử trên trình duyệt

Dữ liệu mẫu có sẵn trong đoạn mã nên bạn chưa cần tạo tệp. Ký hiệu \`\\t\` là dấu tab, còn \`\\n\` bắt đầu dòng mới. Đọc cột mã dưới dạng văn bản để giữ số 0 ở đầu. Với tệp ghi chú, \`notes[1]\` lấy dòng đầu tiên.

${textExample}

### Thử với tệp Excel trên máy

Tạo tệp \`expenses.xlsx\` có trang tính \`Costs\`. Đặt tên hai cột là \`code\` và \`amount\`, rồi nhập hai dòng dữ liệu như trong ví dụ. Định dạng ô chứa mã là **Text trước khi nhập** 001 và 002 để Excel giữ số 0. Lưu tệp trong thư mục làm việc của R (chạy \`getwd()\` để xem vị trí), cài \`readxl\` một lần bằng \`install.packages("readxl")\`, rồi chạy:

${excelExample}

Kiểm tra cột \`code\` là văn bản và \`amount\` là số. Nếu bạn muốn luyện tiếp trên trình duyệt, hãy thêm một dòng TSV với mã mới rồi chạy \`nrow(table)\` để kiểm tra xem R đã đọc đủ ba dòng chưa. Khi làm với tệp TSV hoặc tệp ghi chú lưu trên máy, hãy truyền đường dẫn tệp vào \`read.delim()\` hoặc \`readLines()\`.

**Đọc thêm:** [Đọc trang tính và chọn kiểu cột](https://readxl.tidyverse.org/reference/read_excel.html) · [Đọc bảng có dấu phân cách](https://stat.ethz.ch/R-manual/R-devel/library/utils/html/read.table.html) · [Đọc văn bản theo dòng](https://stat.ethz.ch/R-manual/R-devel/library/base/html/readLines.html)`,
    ],
  ),
  exploration(
    "first-plots-practice",
    "explore-chart-types",
    [
      "Choose a chart for a different question",
      "Chọn biểu đồ theo câu hỏi cần trả lời",
    ],
    bars,
    [
      `## Compare categories, not dates

A line helped you follow Riverbank's deposits over time. An expense summary by category has no timeline. If you join Food, Travel, and Supplies with a line, it can look as though one category changes into the next. Use bars to compare their amounts instead.

${barExample}

The names in \`c()\` become the labels under the bars. Run the code to reproduce the figure.

::reading-figure r-explore-expense-bars

| Question | Chart to try |
| --- | --- |
| Which expense category is largest? | Bar chart: \`barplot(costs)\` |
| How did spending change from week to week? | Line chart: \`plot(weeks, amounts, type = "b")\` |
| Do larger orders tend to have higher delivery fees? | Scatterplot: \`plot(order_size, delivery_fee)\` |

### Try a variation

Add a category named \`Other\` with a value of 33. Then try passing \`sort(costs, decreasing = TRUE)\` to \`barplot()\`. Check that Other moves to second place and still shows 33. Sorting by height can help when comparing categories. Keep chronological order for a time series.

**Keep exploring:** [Bar charts](https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/barplot.html) · [Lines and points](https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/plot.default.html)`,
      `## So sánh nhóm chi thay vì theo dõi theo ngày

Biểu đồ đường giúp bạn theo dõi tiền gửi của Riverbank theo thời gian. Nhưng các nhóm ăn uống, đi lại và vật tư không nối tiếp nhau như các ngày trong tuần. Nối các nhóm bằng đường dễ tạo cảm giác nhóm này chuyển thành nhóm kia. Dùng biểu đồ cột để so sánh số tiền giữa các nhóm.

${barExample}

Các tên trong \`c()\` trở thành nhãn dưới mỗi cột. Chạy đoạn mã để vẽ lại hình bên dưới.

::reading-figure r-explore-expense-bars

| Câu hỏi | Biểu đồ nên thử |
| --- | --- |
| Nhóm nào chi nhiều nhất? | Biểu đồ cột: \`barplot(costs)\` |
| Chi tiêu thay đổi thế nào qua từng tuần? | Biểu đồ đường: \`plot(weeks, amounts, type = "b")\` |
| Đơn hàng lớn hơn có thường tốn phí giao hàng cao hơn không? | Biểu đồ phân tán: \`plot(order_size, delivery_fee)\` |

### Tự thử

Thêm nhóm \`Other\` với số tiền 33. Sau đó, truyền \`sort(costs, decreasing = TRUE)\` vào \`barplot()\`. Kiểm tra xem cột Other có chuyển lên vị trí thứ hai và vẫn giữ giá trị 33 không. Sắp từ cao xuống thấp có ích khi so sánh các nhóm. Với dữ liệu theo thời gian, hãy giữ thứ tự trước sau của các mốc.

**Đọc thêm:** [Biểu đồ cột](https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/barplot.html) · [Biểu đồ đường và biểu đồ điểm](https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/plot.default.html)`,
    ],
  ),
];
