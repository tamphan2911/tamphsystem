import { pair as p, topic } from "../studios/model";
import { concept, type Text, type ModuleMaterial } from "./types";

function s(
  key: string,
  name: Text,
  what: Text,
  method: Text,
  worked: Text,
  caveat: Text,
  scenario: Text,
  action: Text,
  wrong: Text,
  audit: Text,
) {
  return concept(
    key,
    name,
    what,
    method,
    worked,
    caveat,
    action,
    wrong,
    scenario,
    p(`${action[0]} ${audit[0]}`, `${action[1]} ${audit[1]}`),
    audit,
  );
}
type Inputs = ReturnType<ModuleMaterial["samples"]>;
function block(
  key: string,
  topics: ModuleMaterial["topics"],
  caseStudy: ModuleMaterial["case"],
  computation: {
    title: Text;
    concept: Text;
    en: readonly [string, string, string, string];
    vi: readonly [string, string, string, string];
    rule: Text;
    cases: readonly [Inputs, Inputs, Inputs];
    meaning: Text;
    r: string;
    calculate: (a: number, b: number, c: number) => number;
    samples: ModuleMaterial["samples"];
  },
  extra: Pick<ModuleMaterial, "reading" | "video" | "localLab"> = {},
): ModuleMaterial {
  const {
    title,
    concept,
    en,
    vi,
    rule,
    cases,
    meaning,
    calculate,
    r,
    samples,
  } = computation;
  return {
    key,
    topics,
    case: caseStudy,
    studio: topic(
      `uel-finance-r-${key}`,
      title,
      concept,
      en,
      vi,
      rule,
      [
        [p("Reference case", "Trường hợp chuẩn"), cases[0]],
        [p("One change", "Đổi một đầu vào"), cases[1]],
        [p("New scenario", "Tình huống mới"), cases[2]],
      ],
      meaning,
      calculate,
    ),
    r,
    samples,
    ...extra,
  };
}
const manual = "https://cran.r-project.org/doc/manuals/r-release/R-intro.html";
function sk(
  key: string,
  title: Text,
  meaning: Text,
  method: Text,
  worked: Text,
  caution: Text,
  scenario: Text,
  action: Text,
  mistake: Text,
) {
  return s(
    key,
    title,
    meaning,
    method,
    worked,
    caution,
    scenario,
    action,
    mistake,
    method,
  );
}

const basics = block(
  "r-basics",
  [
    s(
      "objects",
      p("Objects, assignment and names", "Đối tượng, phép gán và tên"),
      p(
        "R stores data and results in objects. The arrow <- assigns a value to a name; == tests equality and returns a logical value.",
        "R lưu dữ liệu và kết quả thành đối tượng. Mũi tên <- gán giá trị cho tên; == so sánh bằng và trả về giá trị logic.",
      ),
      p(
        "Name monetary units and use parentheses for precedence. Re-run a script from a clean session so it does not depend on old console values.",
        "Đặt tên thể hiện đơn vị tiền và dùng ngoặc xác định ưu tiên. Chạy lại từ phiên sạch để không phụ thuộc giá trị cũ trong bảng điều khiển.",
      ),
      p(
        "With opening <- 100 and rate <- 0.06, opening * (1 + rate) gives 106. The rate is a fraction and opening stays 100 unless reassigned.",
        "Với opening <- 100 và rate <- 0.06, opening * (1 + rate) cho 106. Lãi suất dạng phần số và opening vẫn 100 nếu chưa gán lại.",
      ),
      p(
        "Typing a number with percent sign does not enter a percentage value in R. Convert 6 percent with 6 / 100.",
        "Không nhập tỷ lệ R bằng dấu phần trăm theo cách viết thông thường. Đổi 6 phần trăm bằng 6 / 100.",
      ),
      p(
        "An updated script refers to fee, but that variable was entered yesterday only in the console.",
        "Mã cập nhật dùng fee, nhưng hôm qua biến chỉ được nhập trong bảng điều khiển.",
      ),
      p(
        "Declare fee in the script before using it and check results in a clean session.",
        "Khai báo fee trong mã trước khi dùng và kiểm kết quả ở phiên sạch.",
      ),
      p(
        "Keep the old workspace open and assume R will remember the intended fee.",
        "Giữ vùng làm việc cũ và giả định R nhớ mức phí đúng.",
      ),
      p(
        "Print the calculation inputs and reconcile against a small hand calculation.",
        "In đầu vào tính toán và đối chiếu với một phép tính tay nhỏ.",
      ),
    ),
    s(
      "import",
      p("Import tabular financial data", "Nhập dữ liệu tài chính dạng bảng"),
      p(
        "Delimited files such as CSV store fields as text. Parsing assigns types and missing-value conventions before calculation.",
        "Tệp phân tách như CSV lưu trường dưới dạng văn bản. Đọc tệp gán kiểu và quy ước thiếu trước khi tính.",
      ),
      p(
        "Inspect names, dimensions and types with names(), dim() and str(). Declare separators, units and missing markers and protect identifiers from numeric conversion.",
        "Kiểm tên, kích thước và kiểu bằng names(), dim(), str(). Khai báo phân tách, đơn vị, ký hiệu thiếu và tránh chuyển mã thành số.",
      ),
      p(
        "A file with columns id and balance contains id '0012' and balance 400. Retaining id as character preserves the identifier while balance remains numeric.",
        "Tệp có cột id và balance chứa id '0012' và balance 400. Giữ id là ký tự để bảo toàn mã, còn balance là số.",
      ),
      p(
        "A currency string with grouping marks or locale decimal comma can parse differently from an unformatted number.",
        "Chuỗi tiền có dấu phân nhóm hoặc dấu phẩy thập phân có thể được đọc khác số chưa định dạng.",
      ),
      p(
        "A CSV preview stripped zeros from account IDs and read a quoted balance as text.",
        "Xem trước CSV mất số 0 đầu mã và đọc số dư được trích dẫn thành chữ.",
      ),
      p(
        "Set ID column type explicitly, parse balance under its declared locale, then validate.",
        "Đặt kiểu cột mã tường minh, đọc số dư theo miền đã khai báo rồi kiểm tra.",
      ),
      p(
        "Convert every column to numeric and discard rows that become missing.",
        "Ép mọi cột thành số và bỏ dòng chuyển thành thiếu.",
      ),
      p(
        "Compare row counts and totals to the source and show a record that keeps its original ID.",
        "So số dòng và tổng với nguồn, chỉ một dòng giữ đúng mã gốc.",
      ),
    ),
    s(
      "probability",
      p("Probability functions and quantiles", "Hàm xác suất và phân vị"),
      p(
        "A cumulative distribution gives probability at or below a value. A quantile reverses that mapping; a simulation generates draws.",
        "Phân phối tích lũy cho xác suất không vượt một giá trị. Phân vị đảo ánh xạ; mô phỏng tạo các lần rút.",
      ),
      p(
        "R commonly uses d, p, q and r prefixes for density or mass, cumulative probability, quantile and random generation, such as pnorm and qnorm.",
        "R thường dùng tiền tố d, p, q, r cho mật độ hay khối xác suất, xác suất tích lũy, phân vị và sinh ngẫu nhiên, ví dụ pnorm, qnorm.",
      ),
      p(
        "For a standard normal distribution pnorm(0) is 0.5 by symmetry. qnorm(0.5) answers the inverse question and returns 0.",
        "Với chuẩn tắc, pnorm(0) bằng 0,5 do đối xứng. qnorm(0.5) trả lời câu hỏi ngược và cho 0.",
      ),
      p(
        "A density is not a probability at a single point for a continuous distribution. Scenario tails may differ materially from normal tails.",
        "Mật độ không phải xác suất tại một điểm của phân phối liên tục. Đuôi dữ liệu có thể khác đáng kể đuôi chuẩn.",
      ),
      p(
        "A report asks which cutoff has 5% cumulative probability under a given normal model.",
        "Báo cáo hỏi ngưỡng nào có xác suất tích lũy 5% theo mô hình chuẩn đã cho.",
      ),
      p(
        "Use qnorm with probability 0.05 and the model's mean and standard deviation.",
        "Dùng qnorm với xác suất 0,05 và trung bình, độ lệch chuẩn đã nêu.",
      ),
      p(
        "Use dnorm(0.05) and treat the resulting density as a cutoff.",
        "Dùng dnorm(0.05) rồi coi mật độ là ngưỡng.",
      ),
      p(
        "Verify the cutoff with pnorm at the same parameters; label the distribution assumption.",
        "Kiểm ngưỡng bằng pnorm với cùng tham số; ghi giả định phân phối.",
      ),
    ),
    s(
      "first-plots",
      p(
        "Inspect with numbers and a first plot",
        "Kiểm tra bằng số và biểu đồ đầu",
      ),
      p(
        "Exploratory checks use tabulation, summaries and graphs to identify problems before modeling.",
        "Kiểm tra khám phá dùng bảng, thống kê tóm tắt và đồ thị để phát hiện vấn đề trước mô hình.",
      ),
      p(
        "Use summary() and is.na() to check spread and missingness. Pair a plot with units and explicitly state what one point represents.",
        "Dùng summary() và is.na() kiểm độ phân tán và thiếu. Ghi đơn vị và ý nghĩa một điểm trên biểu đồ.",
      ),
      p(
        "For three days with volumes 90, NA, 112, the line should break on the middle day; an average omitting NA describes the two observed days only.",
        "Ba ngày có lượng 90, NA, 112; đường nên đứt ngày giữa. Trung bình bỏ NA chỉ mô tả hai ngày đã quan sát.",
      ),
      p(
        "Removing NA silently can alter the population of the summary. Plotting in the row order of an unsorted extract can invent a trend.",
        "Bỏ NA âm thầm có thể đổi tổng thể tóm tắt. Vẽ theo thứ tự tệp chưa sắp có thể tạo xu hướng giả.",
      ),
      p(
        "A file has Monday and Wednesday amounts and a missing Tuesday amount. A plot is due.",
        "Tệp có tiền thứ hai, thứ tư và thiếu thứ ba. Cần vẽ biểu đồ.",
      ),
      p(
        "Sort by date and leave the missing observation visible as a gap.",
        "Sắp ngày và để quan sát thiếu hiện thành khoảng trống.",
      ),
      p(
        "Replace Tuesday by zero and connect the resulting line without annotation.",
        "Điền thứ ba bằng 0 rồi nối đường mà không ghi chú.",
      ),
      p(
        "Confirm the number of observed days and the units used on both axes.",
        "Xác nhận số ngày quan sát và đơn vị trên hai trục.",
      ),
    ),
  ],
  [
    p(
      "A trainee imports a mock savings ledger and must verify principal, rate and fees before reporting.",
      "Học viên nhập sổ tiết kiệm giả lập và cần kiểm vốn, lãi suất và phí trước khi báo cáo.",
    ),
    p(
      "Write the data dictionary, convert units and reconcile the net ending balance against an independent calculation.",
      "Viết từ điển, quy đổi đơn vị và đối chiếu số dư ròng cuối với phép tính độc lập.",
    ),
    p(
      "Preserve leading zeros in account references, use a decimal rate, and show the gross amount before subtracting the fee.",
      "Giữ số 0 đầu mã, dùng tỷ lệ thập phân và thể hiện giá trị gộp trước khi trừ phí.",
    ),
  ],
  {
    title: p("Net ending balance", "Số dư cuối sau phí"),
    concept: p(
      "Apply simple interest once for one period, then subtract a fixed end-of-period fee.",
      "Áp dụng lãi đơn một lần trong một kỳ, rồi trừ phí cố định cuối kỳ.",
    ),
    en: [
      "Opening balance (thousand VND)",
      "Interest rate (%)",
      "Fee (thousand VND)",
      "Ending balance (thousand VND)",
    ],
    vi: [
      "Số dư đầu (nghìn đồng)",
      "Lãi suất (%)",
      "Phí (nghìn đồng)",
      "Số dư cuối (nghìn đồng)",
    ],
    rule: p(
      "Multiply opening balance by 1 + rate / 100, then subtract the fee.",
      "Nhân số dư đầu với 1 + lãi suất / 100 rồi trừ phí.",
    ),
    cases: [
      [100, 6, 2],
      [100, 6, 4],
      [150, 8, 5],
    ],
    meaning: p(
      "A fee above interest makes the ending balance smaller than the original.",
      "Phí lớn hơn tiền lãi làm số dư cuối thấp hơn đầu.",
    ),
    r: "answer <- a * (1 + b / 100) - c",
    calculate: (a, b, c) => a * (1 + b / 100) - c,
    samples: (i) => [100 + 3 * i, 4 + (i % 6), 2 + (i % 4)],
  },
  {
    reading: [
      "An Introduction to R: Simple manipulations",
      manual + "#Simple-manipulations-numbers-and-vectors",
      p("Focus on vectors and assignment.", "Tập trung vào vectơ và phép gán."),
    ],
  },
);

const structures = block(
  "r-structures",
  [
    s(
      "containers",
      p("Vectors, matrices and arrays", "Vectơ, ma trận và mảng"),
      p(
        "An atomic vector has one type. A matrix is a rectangular two-dimensional array; arrays generalize to more dimensions.",
        "Vectơ nguyên tử có một kiểu. Ma trận là mảng hai chiều hình chữ nhật; mảng mở rộng nhiều chiều.",
      ),
      p(
        "Inspect dim() and dimnames(). Use [row, column] and retain dimensions with drop = FALSE when a later step expects a matrix.",
        "Kiểm dim() và dimnames(). Dùng [dòng, cột] và giữ chiều bằng drop = FALSE nếu bước sau cần ma trận.",
      ),
      p(
        "An asset-by-month matrix has one row per asset and one column per month. rowMeans returns a mean for each asset; colMeans returns one for each month.",
        "Ma trận tài sản-tháng có dòng là tài sản, cột là tháng. rowMeans cho trung bình tài sản; colMeans cho trung bình tháng.",
      ),
      p(
        "R fills matrices by column unless byrow = TRUE is supplied. A valid dimension does not guarantee intended orientation.",
        "R điền ma trận theo cột trừ khi bật byrow = TRUE. Kích thước hợp lệ chưa bảo đảm đúng hướng.",
      ),
      p(
        "A 3 × 2 matrix is constructed from six values ordered asset by asset.",
        "Ma trận 3 × 2 dựng từ sáu số sắp theo từng tài sản.",
      ),
      p(
        "Set the intended fill orientation, name the dimensions and verify the first row.",
        "Đặt hướng điền, ghi tên các chiều và kiểm dòng đầu.",
      ),
      p(
        "Compute colMeans and call the outputs three asset means.",
        "Tính colMeans và gọi kết quả là ba trung bình tài sản.",
      ),
      p(
        "Check dimensions and labels and manually trace one asset's monthly observations.",
        "Kiểm kích thước, nhãn và lần tay qua các tháng của một tài sản.",
      ),
    ),
    s(
      "different-types",
      p("Data frames, factors and joins", "Khung dữ liệu, factor và nối bảng"),
      p(
        "A data.frame stores columns of possibly different types with one row per observation. A factor encodes categories with levels.",
        "data.frame lưu các cột có thể khác kiểu, mỗi dòng một quan sát. Factor mã hóa nhóm bằng mức.",
      ),
      p(
        "Verify keys before merge(); many-to-many matches multiply rows. Distinguish factor labels from their internal integer codes.",
        "Kiểm khóa trước merge(); quan hệ nhiều-nhiều nhân dòng. Tách nhãn factor khỏi mã nguyên lưu nội bộ.",
      ),
      p(
        "A segment factor sorted alphabetically may store 'Wholesale' as code 2. Code 2 is not a numerical exposure level.",
        "Factor phân khúc sắp chữ cái có thể lưu 'Wholesale' là mã 2. Mã 2 không phải một mức phơi nhiễm số.",
      ),
      p(
        "Converting a factor directly with as.numeric() returns codes, not the numbers printed in its labels.",
        "Ép factor trực tiếp bằng as.numeric() trả mã, không phải số hiển thị trong nhãn.",
      ),
      p(
        "A rate column appears as factor levels '0.03', '0.05'. A direct numeric conversion returned 1 and 2.",
        "Cột lãi suất là factor nhãn '0.03', '0.05'. Ép thẳng thành số nhận 1 và 2.",
      ),
      p(
        "Parse the labels as numbers after converting to character; verify a few rows.",
        "Đọc số từ nhãn sau khi đổi sang ký tự; đối chiếu vài dòng.",
      ),
      p(
        "Use codes 1 and 2 as 100% and 200% interest rates.",
        "Dùng mã 1 và 2 như lãi suất 100% và 200%.",
      ),
      p(
        "Audit the original labels and confirm the resulting range remains plausible under the unit convention.",
        "Kiểm nhãn gốc và xác nhận khoảng kết quả hợp lý theo quy ước đơn vị.",
      ),
    ),
    s(
      "returns",
      p("Dated prices and returns", "Giá có ngày và tỷ suất sinh lợi"),
      p(
        "Simple return equals end price divided by start price minus one, before cash distributions. Log return is the natural log of the price ratio.",
        "Tỷ suất đơn bằng giá cuối chia giá đầu trừ một, trước phân phối tiền. Tỷ suất log là log tự nhiên của tỷ số giá.",
      ),
      p(
        "Sort by asset and date. Use adjusted price or model cash flows separately, distinguish daily from multi-session gaps, and do not cross from one asset to another in lag calculations.",
        "Sắp theo mã và ngày. Dùng giá điều chỉnh hoặc tính dòng tiền riêng, phân biệt ngày với nhiều phiên, và không lấy trễ qua mã khác.",
      ),
      p(
        "A move from 100 to 105 with no distribution is +5%. A move back to 100 is −4.76%, not −5%; compounding restores the initial value.",
        "Giá từ 100 lên 105 không phân phối là +5%. Về 100 là −4,76% chứ không −5%; nhân lũy kế về gốc.",
      ),
      p(
        "Log returns require positive prices; turnover and deposits are not returns without suitable capital-base adjustments.",
        "Tỷ suất log cần giá dương; doanh số và nạp tiền không phải tỷ suất nếu không điều chỉnh vốn phù hợp.",
      ),
      p(
        "Two assets have identical last dates in a concatenated file. A lag-derived return is unusually large at the start of asset B.",
        "Hai tài sản có ngày cuối giống nhau trong tệp nối. Tỷ suất theo giá trễ rất lớn ở đầu mã B.",
      ),
      p(
        "Recompute within asset after sorting and leave the first return per asset unavailable.",
        "Tính lại trong từng mã sau sắp xếp, để tỷ suất đầu mỗi mã là chưa có.",
      ),
      p(
        "Trim the largest returns without checking how the lag was constructed.",
        "Cắt tỷ suất lớn nhất mà không kiểm cách tạo giá trễ.",
      ),
      p(
        "Verify the first record for each asset, dates and gross-return product in a hand trace.",
        "Kiểm dòng đầu mỗi mã, ngày và tích tỷ số giá qua tính tay.",
      ),
    ),
    s(
      "simulation",
      p("Random draws and stochastic paths", "Rút mẫu và đường ngẫu nhiên"),
      p(
        "Random draws represent uncertainty; a stochastic process specifies how a sequence of values evolves over time.",
        "Mẫu ngẫu nhiên biểu diễn bất định; quá trình ngẫu nhiên xác định chuỗi tiến triển theo thời gian.",
      ),
      p(
        "Set a seed for reproducible demonstrations. Simulate increments separately from an aggregated path with cumsum() or cumprod().",
        "Đặt seed cho ví dụ tái lập. Mô phỏng thay đổi riêng và đường tích lũy bằng cumsum() hoặc cumprod().",
      ),
      p(
        "Starting at 100 with simulated returns 2%, −1%, the path is 100, 102, 100.98. Adding percentage points to price mixes units.",
        "Bắt đầu 100 với tỷ suất 2%, −1%, đường là 100, 102, 100,98. Cộng điểm phần trăm vào giá trộn đơn vị.",
      ),
      p(
        "A fixed seed lets others reproduce one draw sequence; it does not make one path representative of a distribution.",
        "Seed cố định giúp tái lập một đường, không khiến một đường đại diện phân phối.",
      ),
      p(
        "A report uses a single simulated price path as the expected result for all scenarios.",
        "Báo cáo dùng một đường giá mô phỏng là kỳ vọng của mọi kịch bản.",
      ),
      p(
        "Use multiple paths with documented parameters and summarize the distribution at predeclared horizons.",
        "Dùng nhiều đường có tham số ghi rõ và tóm tắt phân phối tại kỳ hạn đã định.",
      ),
      p(
        "Pick the most favorable random seed and report it as the expected path.",
        "Chọn seed thuận lợi nhất rồi báo là đường kỳ vọng.",
      ),
      p(
        "Provide seed, increments, path formula and quantiles of ending values across repeated paths.",
        "Cung cấp seed, thay đổi, công thức đường đi và phân vị cuối qua nhiều lần mô phỏng.",
      ),
    ),
  ],
  [
    p(
      "A mock data frame combines dates, prices, asset codes and balance categories. An intern created a matrix from the whole frame.",
      "Bảng giả lập trộn ngày, giá, mã và nhóm số dư. Thực tập sinh đổi cả bảng thành ma trận.",
    ),
    p(
      "Propose correct containers, compute lagged returns within asset and audit the first row and missing observations.",
      "Chọn kiểu lưu đúng, tính tỷ suất theo giá trễ trong mã và kiểm dòng đầu, quan sát thiếu.",
    ),
    p(
      "Keep mixed types in a frame, retain names after selecting numeric columns, and compare grouped results to one manually traced asset.",
      "Giữ kiểu hỗn hợp trong khung, bảo toàn tên khi chọn cột số và đối chiếu kết quả nhóm với một mã tính tay.",
    ),
  ],
  {
    title: p(
      "Cumulative holding-period return",
      "Tỷ suất lũy kế thời gian nắm giữ",
    ),
    concept: p(
      "A path return compounds the period growth factors rather than summing the percentage returns. Values here are whole percent inputs.",
      "Tỷ suất lũy kế nhân hệ số tăng của từng kỳ, không cộng tỷ suất phần trăm. Đầu vào ở dạng phần trăm.",
    ),
    en: [
      "First return (%)",
      "Second return (%)",
      "Third return (%)",
      "Cumulative return (%)",
    ],
    vi: [
      "Tỷ suất thứ nhất (%)",
      "Tỷ suất thứ hai (%)",
      "Tỷ suất thứ ba (%)",
      "Tỷ suất lũy kế (%)",
    ],
    rule: p(
      "Multiply the three factors 1 + return/100, subtract 1, and multiply the difference by 100.",
      "Nhân ba hệ số 1 + tỷ suất/100, trừ 1 rồi nhân chênh lệch với 100.",
    ),
    cases: [
      [5, -4, 2],
      [5, -4, -2],
      [8, -3, -2],
    ],
    meaning: p(
      "Positive and negative percentages do not simply cancel when the base changes.",
      "Tỷ suất âm và dương không tự triệt tiêu khi cơ sở thay đổi.",
    ),
    r: "answer <- 100 * (prod(1 + c(a, b, c) / 100) - 1)",
    calculate: (a, b, c) =>
      100 * ((1 + a / 100) * (1 + b / 100) * (1 + c / 100) - 1),
    samples: (i) => [2 + (i % 9), -(i % 7), 1 + (Math.floor(i / 7) % 13)],
  },
);

const charts = block(
  "r-charts",
  [
    sk(
      "hist",
      p("Histograms and return tails", "Histogram và đuôi tỷ suất"),
      p(
        "A histogram divides a numeric distribution into intervals and displays count or density.",
        "Histogram chia phân phối số thành khoảng và hiển thị tần số hoặc mật độ.",
      ),
      p(
        "Use shared breakpoints and percent units for return distributions. Label whether the vertical scale counts observations or density.",
        "Giữ mốc khoảng chung và đơn vị phần trăm khi so. Ghi trục đứng là số quan sát hay mật độ.",
      ),
      p(
        "Comparing a thin 1-point bin and a wide 5-point bin needs density. With the same counts, density is five times higher in the narrow bin.",
        "So khoảng 1 và 5 điểm cần mật độ. Cùng số đếm thì mật độ khoảng hẹp gấp năm.",
      ),
      p(
        "The most negative histogram bin changes when breaks shift. Report quantiles as well.",
        "Khoảng âm nhất có thể đổi khi dịch mốc. Báo thêm phân vị.",
      ),
      p(
        "Two years have different trading-day counts and histogram bin widths.",
        "Hai năm có số phiên và độ rộng khoảng histogram khác nhau.",
      ),
      p(
        "Plot shared breaks and normalized densities for both years.",
        "Vẽ cùng khoảng chia và mật độ chuẩn hóa cho hai năm.",
      ),
      p(
        "Compare unequal-height raw-count bars drawn with different widths.",
        "So cột đếm thô khác chiều cao và khác độ rộng.",
      ),
    ),
    sk(
      "paths",
      p("Time plots and rebasing", "Biểu đồ chuỗi và quy về gốc"),
      p(
        "Rebasing converts prices to indices relative to their starting observations, such as 100 × current price / starting price.",
        "Quy về gốc đổi giá sang chỉ số theo quan sát đầu, ví dụ 100 × giá hiện tại / giá đầu.",
      ),
      p(
        "Align date ranges, adjusted prices and initial trading date. Use true calendar spacing and note gaps.",
        "Căn khoảng ngày, giá điều chỉnh và ngày đầu. Giữ khoảng cách lịch thật và ghi khoảng thiếu.",
      ),
      p(
        "Price 20 rises to 24 and price 100 rises to 105. Their indices move to 120 and 105, so the cheaper asset grew more in proportion.",
        "Giá 20 lên 24 và giá 100 lên 105. Chỉ số lên 120 và 105 nên tài sản rẻ hơn tăng tỷ lệ mạnh hơn.",
      ),
      p(
        "An indexed price is not total return unless distributions and other corporate actions are treated appropriately.",
        "Chỉ số giá không phải tổng tỷ suất nếu chưa xử lý phân phối và điều chỉnh doanh nghiệp.",
      ),
      p(
        "One plot uses raw prices of assets quoted at very different levels; viewers ask which grew faster.",
        "Đồ thị dùng giá thô các tài sản có mặt bằng khác xa, người xem hỏi tài sản tăng nhanh hơn.",
      ),
      p(
        "Rebase to the same valid starting date and plot indexed values with a shared scale.",
        "Quy về cùng ngày đầu hợp lệ và vẽ chỉ số cùng thang.",
      ),
      p(
        "Declare the price series with the higher final level the stronger performer.",
        "Coi chuỗi có giá cuối cao hơn là hoạt động tốt hơn.",
      ),
    ),
    sk(
      "scatter",
      p(
        "Scatter plots, slope and correlation",
        "Biểu đồ phân tán, độ dốc và tương quan",
      ),
      p(
        "A scatter plot shows paired observations. Slope has units of the response per input unit; correlation is unitless.",
        "Biểu đồ phân tán thể hiện cặp quan sát. Độ dốc có đơn vị kết quả trên đầu vào; tương quan không có đơn vị.",
      ),
      p(
        "Match returns by dates before plotting, report scales, and compare the fitted line with the point cloud. Show unusual periods and subgroup differences.",
        "Khớp tỷ suất theo ngày trước khi vẽ, ghi thang đo, so đường khớp với đám điểm. Ghi kỳ bất thường và khác nhóm.",
      ),
      p(
        "Changing stock returns from decimal to percent multiplies slope by 100 if market units stay fixed, but leaves correlation unchanged.",
        "Đổi tỷ suất cổ phiếu từ thập phân sang phần trăm nhân độ dốc 100 nếu đơn vị thị trường giữ nguyên, nhưng không đổi tương quan.",
      ),
      p(
        "Nonlinear dependence and a single large outlier can make correlation misleading.",
        "Phụ thuộc phi tuyến và một ngoại lai lớn có thể làm tương quan gây hiểu nhầm.",
      ),
      p(
        "A colleague joined daily stock and benchmark data by row number despite missing dates.",
        "Đồng nghiệp nối tỷ suất ngày cổ phiếu và chuẩn theo số dòng dù thiếu ngày.",
      ),
      p(
        "Join by date, audit unmatched dates and plot the correctly aligned pairs.",
        "Nối theo ngày, kiểm ngày không khớp và vẽ cặp căn đúng.",
      ),
      p(
        "Use the high correlation as evidence dates must have aligned.",
        "Coi tương quan cao là bằng chứng ngày đã khớp.",
      ),
    ),
    sk(
      "comparisons",
      p(
        "Grouped charts and accessible annotation",
        "Biểu đồ nhóm và chú thích dễ đọc",
      ),
      p(
        "A grouped comparison encodes several categories against a shared scale. A labeled plot communicates quantities without relying on color.",
        "So sánh nhóm mã hóa nhiều nhóm trên thang chung. Đồ thị ghi nhãn truyền đạt số liệu không dựa riêng vào màu.",
      ),
      p(
        "Use a zero baseline for bars; show controlled time slices and label currencies, rate units, estimates and missing groups.",
        "Dùng gốc 0 cho cột; chọn kỳ so sánh thống nhất và ghi đơn vị tiền, tỷ lệ, ước lượng và nhóm thiếu.",
      ),
      p(
        "A plot of branch fee revenue should separate low rates from small transaction volumes; a matching table lets a reader compare both.",
        "Biểu đồ doanh thu phí chi nhánh cần tách tỷ lệ thấp với số lượt thấp; bảng kèm cho so cả hai.",
      ),
      p(
        "A twin axis can suggest a relationship from arbitrary scale choices. Prefer aligned separate panels when comparing units.",
        "Hai trục có thể gợi liên hệ do chọn thang tùy ý. Ưu tiên ô riêng thẳng hàng khi so đơn vị.",
      ),
      p(
        "A chart relies on red and green only to show negative and positive days.",
        "Biểu đồ chỉ dùng đỏ và xanh để phân biệt ngày âm, dương.",
      ),
      p(
        "Add signed labels, accessible contrast and a numeric table; retain a visible zero line.",
        "Thêm nhãn có dấu, độ tương phản dễ đọc và bảng số; giữ đường 0.",
      ),
      p(
        "Make the two colors more saturated and omit the legend.",
        "Tăng độ bão hòa hai màu và bỏ chú giải.",
      ),
    ),
  ],
  [
    p(
      "A report compares two investment series using different raw starting prices, unequal sampling intervals and a shared date label.",
      "Báo cáo so hai chuỗi đầu tư có giá đầu khác, kỳ lấy mẫu khác và nhãn ngày chung.",
    ),
    p(
      "Draft an indexed line chart and a separate distribution plot; document adjustments, gaps and comparable units.",
      "Phác đồ thị đường quy gốc và biểu đồ phân phối riêng; ghi điều chỉnh, khoảng thiếu và đơn vị so sánh.",
    ),
    p(
      "Check each series begins at 100 on the same date, preserve missing values and label the histogram's normalization.",
      "Kiểm hai chuỗi cùng bắt đầu 100 tại cùng ngày, giữ dữ liệu thiếu và ghi chuẩn hóa histogram.",
    ),
  ],
  {
    title: p(
      "Spread between rebased price paths",
      "Chênh chỉ số giá quy về gốc",
    ),
    concept: p(
      "Both classroom price paths start at the same reference price. Compare their rebased ending index values.",
      "Hai chuỗi giá mô phỏng có cùng giá chuẩn đầu. So chỉ số sau khi quy gốc.",
    ),
    en: [
      "Ending price A",
      "Ending price B",
      "Shared starting price",
      "Index gap (points)",
    ],
    vi: ["Giá cuối A", "Giá cuối B", "Giá đầu chung", "Chênh chỉ số (điểm)"],
    rule: p(
      "Divide each ending price by the shared starting price and multiply by 100, then subtract B's index from A's.",
      "Chia mỗi giá cuối cho giá đầu chung và nhân 100, rồi lấy chỉ số A trừ B.",
    ),
    cases: [
      [118, 107, 100],
      [122, 107, 100],
      [92, 95, 80],
    ],
    meaning: p(
      "A negative gap means A finished below B on the same scale.",
      "Chênh âm nghĩa là A thấp hơn B trên cùng thang.",
    ),
    r: "answer <- 100 * (a - b) / c",
    calculate: (a, b, c) => (100 * (a - b)) / c,
    samples: (i) => [70 + 3 * i, 82 + i, 60 + (i % 13)],
  },
  {
    reading: [
      "An Introduction to R: Graphics",
      manual + "#Graphics",
      p("Read high-level plotting functions.", "Đọc các hàm vẽ cấp cao."),
    ],
  },
);

const series = block(
  "r-series",
  [
    sk(
      "time-index",
      p("Time indexes and missing periods", "Chỉ mục thời gian và kỳ thiếu"),
      p(
        "A time series is ordered by observation time. A regular series has equal spacing; daily financial sessions are not identical to calendar days.",
        "Chuỗi thời gian có thứ tự theo mốc quan sát. Chuỗi đều có khoảng cách bằng nhau; phiên tài chính ngày không giống ngày lịch.",
      ),
      p(
        "Record frequency and check duplicate days and gaps. Use diff() only after ordering and understanding the distance between observations.",
        "Ghi tần suất, kiểm ngày trùng và thiếu. Chỉ dùng diff() sau sắp và hiểu khoảng cách quan sát.",
      ),
      p(
        "A difference from Friday to Monday spans one regular trading transition but three calendar days.",
        "Sai phân thứ sáu đến thứ hai là một lần chuyển phiên thường nhưng ba ngày lịch.",
      ),
      p(
        "Forward-filling a price for an outage can introduce zero returns and shift realized risk.",
        "Điền giá trước cho ngày sự cố có thể tạo tỷ suất 0 và làm lệch rủi ro thực hiện.",
      ),
      p(
        "An extract has a duplicate Thursday and is missing Wednesday.",
        "Tệp có thứ năm trùng và thiếu thứ tư.",
      ),
      p(
        "Check the expected calendar, resolve duplicates, and mark missing data before making lags.",
        "Kiểm lịch dự kiến, xử lý trùng và đánh dấu thiếu trước tạo độ trễ.",
      ),
      p(
        "Trust row position as calendar time without checking dates.",
        "Coi vị trí dòng là thời gian lịch không cần kiểm ngày.",
      ),
    ),
    sk(
      "stationarity",
      p("Stationarity and differencing", "Tính dừng và sai phân"),
      p(
        "Weak stationarity requires a constant mean and variance and covariance that depends on lag rather than date.",
        "Tính dừng yếu cần trung bình và phương sai cố định, hiệp phương sai phụ thuộc độ trễ thay vì mốc ngày.",
      ),
      p(
        "Plot levels and differences; compare rolling summaries and tests with distinct null hypotheses. Difference only as needed.",
        "Vẽ mức và sai phân; so tóm tắt trượt và kiểm định với giả thuyết không khác nhau. Chỉ sai phân khi cần.",
      ),
      p(
        "A growing sales level may have stable absolute changes. Log differences instead measure growth when values are strictly positive.",
        "Mức bán tăng có thể có mức thay đổi tuyệt đối ổn định. Sai phân log đo tăng trưởng khi dữ liệu dương.",
      ),
      p(
        "A one-time policy break can mimic nonstationary behavior. Over-differencing introduces noise and can harm forecasts.",
        "Gãy do chính sách một lần có thể giống không dừng. Sai phân quá mức gây nhiễu và hại dự báo.",
      ),
      p(
        "After a level shift, a test on the pooled series suggests a unit root.",
        "Sau đổi mức, kiểm định trên chuỗi gộp gợi nghiệm đơn vị.",
      ),
      p(
        "Inspect the break date and compare plausible specifications before differencing.",
        "Xem ngày gãy và so đặc tả hợp lý trước khi sai phân.",
      ),
      p(
        "Difference repeatedly until every test rejects a root.",
        "Sai phân lặp đến khi mọi kiểm định bác bỏ nghiệm.",
      ),
    ),
    sk(
      "serial",
      p("Lag dependence and residual checks", "Phụ thuộc trễ và kiểm phần dư"),
      p(
        "Autocorrelation is association between a series and its lag. Inspect the autocorrelation function (ACF) and diagnostics on fitted residuals.",
        "Tự tương quan là liên hệ chuỗi với độ trễ của nó. Xem hàm tự tương quan ACF và chẩn đoán trên phần dư.",
      ),
      p(
        "Compare residual autocorrelations at relevant lags; the Ljung–Box test examines a group of lags. Consider sample size and fitted parameters.",
        "So tự tương quan phần dư ở độ trễ liên quan; Ljung–Box xét nhóm độ trễ. Chú ý cỡ mẫu và số tham số.",
      ),
      p(
        "Residual correlations at lag 5 and 10 can signal a trading-week pattern left by a daily forecast.",
        "Tương quan phần dư ở trễ 5 và 10 có thể gợi mẫu tuần giao dịch mà dự báo ngày chưa nắm.",
      ),
      p(
        "A statistically significant residual correlation does not by itself establish which business process was omitted.",
        "Tương quan phần dư có ý nghĩa chưa tự xác định quy trình nghiệp vụ nào bị bỏ.",
      ),
      p(
        "A model fits levels well, but the residual ACF has persistent short-lag structure.",
        "Mô hình khớp mức tốt nhưng ACF phần dư còn cấu trúc ở trễ ngắn.",
      ),
      p(
        "Consider a lag specification, then compare on later dates and inspect residuals again.",
        "Xem đặc tả có độ trễ, so trên ngày sau và kiểm lại phần dư.",
      ),
      p(
        "Declare the model adequate based only on the in-sample fit.",
        "Coi mô hình phù hợp chỉ dựa độ khớp nội mẫu.",
      ),
    ),
    sk(
      "arima",
      p("AR, MA, ARMA and ARIMA", "AR, MA, ARMA và ARIMA"),
      p(
        "Autoregression (AR) combines past observations; moving average (MA) combines past innovations. An ARIMA model applies AR and MA after differencing.",
        "Tự hồi quy AR kết hợp quan sát quá khứ; trung bình trượt MA kết hợp nhiễu quá khứ. ARIMA áp AR và MA sau sai phân.",
      ),
      p(
        "In arima(), order = c(p,d,q) records AR order, difference order and MA order. Keep a chronological validation set and compare a naive forecast.",
        "Trong arima(), order = c(p,d,q) ghi bậc AR, sai phân và MA. Giữ kiểm định theo thời gian và so dự báo ngây thơ.",
      ),
      p(
        "ARIMA(0,1,0) without drift forecasts the latest level for all future horizons, with model uncertainty growing over steps.",
        "ARIMA(0,1,0) không trôi dự báo mức gần nhất cho mọi kỳ, bất định tăng theo bước.",
      ),
      p(
        "A moving average of the latest prices is not an MA(q) innovation model. Similar names do not make them interchangeable.",
        "Trung bình trượt giá gần nhất không phải mô hình nhiễu MA(q). Tên giống không đồng nghĩa thay thế được.",
      ),
      p(
        "A colleague calls an average of the last three prices an MA(3) fit.",
        "Đồng nghiệp gọi trung bình ba giá gần nhất là đã khớp MA(3).",
      ),
      p(
        "Distinguish the smoothing statistic and the model of lagged errors, then compare forecasts.",
        "Phân biệt thống kê làm trơn với mô hình sai số trễ rồi so dự báo.",
      ),
      p(
        "Assume a centered moving average can be produced at a live endpoint.",
        "Giả định trung bình trượt giữa tính được tại đầu mút thời gian thực.",
      ),
    ),
  ],
  [
    p(
      "A simulated daily price series has gaps, a calendar trend and persistent forecast residuals.",
      "Chuỗi giá ngày mô phỏng có khoảng thiếu, xu hướng và phần dư dự báo dai dẳng.",
    ),
    p(
      "Compare a latest-level baseline to an ARIMA candidate and provide an evaluation timeline and a residual diagnostic.",
      "So chuẩn mức gần nhất với ứng viên ARIMA, cung cấp trục thời gian kiểm định và chẩn đoán phần dư.",
    ),
    p(
      "Fix the time split and frequency, use only data available at each forecast origin, and report residual autocorrelation separately from test loss.",
      "Chốt chia thời gian và tần suất, chỉ dùng dữ liệu có ở mốc dự báo và báo tự tương quan phần dư riêng với lỗi kiểm tra.",
    ),
  ],
  {
    title: p("One-step autoregressive forecast", "Dự báo tự hồi quy một bước"),
    concept: p(
      "For a mean-centered autoregressive model of order one, today's forecast moves a fraction of yesterday's deviation from the long-run mean.",
      "Với tự hồi quy bậc một quanh trung bình, dự báo hôm nay dịch một phần chênh hôm qua so với trung bình dài hạn.",
    ),
    en: [
      "Previous level",
      "Long-run mean",
      "AR coefficient × 100",
      "One-step forecast",
    ],
    vi: [
      "Mức trước",
      "Trung bình dài hạn",
      "Hệ số AR × 100",
      "Dự báo một bước",
    ],
    rule: p(
      "Subtract the mean from the previous level, multiply by the coefficient divided by 100, and add the mean back.",
      "Trừ trung bình khỏi mức trước, nhân hệ số chia 100 rồi cộng lại trung bình.",
    ),
    cases: [
      [110, 100, 60],
      [110, 100, 20],
      [72, 83, 55],
    ],
    meaning: p(
      "With a coefficient between zero and one, the forecast moves toward the mean.",
      "Với hệ số giữa 0 và 1, dự báo tiến về trung bình.",
    ),
    r: "answer <- b + (c / 100) * (a - b)",
    calculate: (a, b, c) => b + (c / 100) * (a - b),
    samples: (i) => [100 + 3 * i, 92 + i, 35 + (i % 9)],
  },
  {
    reading: [
      "R stats: ARIMA documentation",
      "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/arima.html",
      p("Read order, xreg and residuals.", "Đọc mục order, xreg và residuals."),
    ],
  },
);

const risk = block(
  "r-risk",
  [
    sk(
      "filters",
      p("Return filters and extreme events", "Lọc tỷ suất và sự kiện cực đoan"),
      p(
        "A filter extracts a signal or flags unusual values under a stated rule. A risk filter should distinguish data errors from market shocks.",
        "Bộ lọc trích tín hiệu hoặc đánh dấu giá trị lạ theo quy tắc. Lọc rủi ro cần tách lỗi dữ liệu khỏi sốc thị trường.",
      ),
      p(
        "Check splits, units and stale prices first. Estimate rolling filters with past-only inputs and retain corrected and raw series.",
        "Kiểm chia tách, đơn vị và giá cũ trước. Ước lượng lọc trượt từ quá khứ, giữ chuỗi gốc và đã sửa.",
      ),
      p(
        "A two-for-one split can appear as a 50% price drop in unadjusted data, but a genuine 50% shock must not be discarded automatically.",
        "Chia cổ phiếu hai cho một có thể trông như giảm 50% ở giá thô, nhưng sốc thật 50% không được tự loại.",
      ),
      p(
        "A smoothed path systematically suppresses observed risk and should not replace the raw returns in a tail estimate without explanation.",
        "Đường làm trơn giảm rủi ro quan sát có hệ thống; không thay tỷ suất gốc trong ước lượng đuôi khi chưa giải thích.",
      ),
      p(
        "An analyst finds a single price halving on a day with a documented split.",
        "Nhà phân tích thấy giá giảm một nửa trong ngày có thông tin chia tách.",
      ),
      p(
        "Verify adjusted prices and recompute returns before classifying the event as a loss.",
        "Kiểm giá điều chỉnh và tính lại tỷ suất trước khi gọi đó là tổn thất.",
      ),
      p(
        "Delete all days with a price fall greater than 10%.",
        "Xóa mọi ngày giảm giá hơn 10%.",
      ),
    ),
    sk(
      "var",
      p("Value at Risk and exceedances", "Giá trị chịu rủi ro và vượt ngưỡng"),
      p(
        "Value at Risk (VaR) is a specified quantile of loss for a horizon and model. It is not the maximum possible loss.",
        "Giá trị chịu rủi ro VaR là phân vị tổn thất theo kỳ hạn và mô hình. Nó không phải mức lỗ tối đa.",
      ),
      p(
        "Define loss sign, portfolio, horizon and probability. Historical simulation uses quantile(losses); backtest by counting later losses above forecasts.",
        "Xác định dấu lỗ, danh mục, kỳ hạn và xác suất. Mô phỏng lịch sử dùng quantile(losses); kiểm thử bằng đếm lỗ sau vượt dự báo.",
      ),
      p(
        "A daily 95% VaR of 4 million VND means the model places about 5% probability beyond that threshold, not that losses above it equal 4 million.",
        "VaR ngày 95% là 4 triệu nghĩa là mô hình đặt khoảng 5% xác suất vượt ngưỡng, không phải lỗ vượt ngưỡng luôn là 4 triệu.",
      ),
      p(
        "Historical estimates are noisy in small tails. Serial clustering of exceptions can be a warning even when the total count is plausible.",
        "Ước lượng lịch sử nhiễu ở đuôi ít mẫu. Cụm ca vượt liên tiếp có thể cảnh báo dù tổng số hợp lý.",
      ),
      p(
        "A 99% VaR model has four exceedances clustered in one week.",
        "Mô hình VaR 99% có bốn ca vượt tập trung trong một tuần.",
      ),
      p(
        "Report exceedance frequency and timing and compare with stress results and tail losses.",
        "Báo tần suất, thời gian vượt và so với kịch bản sức chịu đựng, tổn thất đuôi.",
      ),
      p(
        "Treat VaR as a guaranteed cap and remove exceedances from analysis.",
        "Coi VaR là giới hạn bảo đảm rồi loại ca vượt khỏi phân tích.",
      ),
    ),
    sk(
      "realized",
      p(
        "Realized and conditional volatility",
        "Biến động thực hiện và có điều kiện",
      ),
      p(
        "Realized variance sums squared intraday returns over a period. Conditional variance is model-based uncertainty given available history.",
        "Phương sai thực hiện cộng bình phương tỷ suất nội ngày trong một kỳ. Phương sai có điều kiện là bất định theo lịch sử sẵn có.",
      ),
      p(
        "Maintain consistent return units. ARCH uses lagged squared innovations; GARCH also uses lagged conditional variance.",
        "Giữ đơn vị tỷ suất nhất quán. ARCH dùng bình phương nhiễu trễ; GARCH thêm phương sai có điều kiện trễ.",
      ),
      p(
        "Three log-return moves of +1%, −2%, +1% have sum of squares 6 percentage-points squared even though their sum is zero.",
        "Ba tỷ suất log +1%, −2%, +1% có tổng bình phương 6 điểm phần trăm bình phương dù tổng bằng 0.",
      ),
      p(
        "Very high-frequency quotes can contain market microstructure noise. Realized variance depends on sampling and missing intervals.",
        "Báo giá cực cao tần có nhiễu vi cấu trúc. Phương sai thực hiện phụ thuộc tần suất lấy mẫu và khoảng thiếu.",
      ),
      p(
        "Yesterday's return was zero after offsetting large swings. The risk team assumes the day was calm.",
        "Tỷ suất hôm qua bằng 0 do dao động lớn triệt tiêu. Đội rủi ro cho là yên.",
      ),
      p(
        "Inspect squared intraday returns and compare realized variance with the forecast made beforehand.",
        "Xem bình phương tỷ suất nội ngày và so phương sai thực hiện với dự báo lập trước.",
      ),
      p(
        "Use the signed daily return as realized variance.",
        "Dùng tỷ suất ngày có dấu làm phương sai thực hiện.",
      ),
    ),
    sk(
      "controls",
      p(
        "Risk limits, stress and diversification",
        "Giới hạn, sức chịu đựng và đa dạng hóa",
      ),
      p(
        "A risk limit bounds exposure to a measured quantity. A stress scenario evaluates specified adverse changes, not a probability forecast.",
        "Giới hạn rủi ro chặn phơi nhiễm theo đại lượng đo. Kịch bản sức chịu đựng xét biến cố bất lợi giả định, không dự báo xác suất.",
      ),
      p(
        "Report concentration, stress drivers and remaining exposure after any hypothetical hedge. Distinguish weights from notional and use consistent currencies.",
        "Báo tập trung, yếu tố sốc và phơi nhiễm còn lại sau phòng hộ giả định. Tách trọng số khỏi danh nghĩa và dùng tiền tệ thống nhất.",
      ),
      p(
        "Two securities in the same sector may lose together in a stress even when the portfolio holds several names.",
        "Hai chứng khoán cùng ngành có thể lỗ cùng nhau khi sốc dù danh mục có nhiều mã.",
      ),
      p(
        "Diversification does not remove systemic risks and historical correlations may change in crises.",
        "Đa dạng hóa không bỏ rủi ro hệ thống và tương quan lịch sử có thể đổi lúc khủng hoảng.",
      ),
      p(
        "Limits based on normal-period variance are met but all exposures depend on one supply chain.",
        "Giới hạn dựa phương sai thời bình đạt nhưng mọi phơi nhiễm phụ thuộc một chuỗi cung ứng.",
      ),
      p(
        "Measure combined exposure under a common shock and check a concentration limit alongside volatility.",
        "Đo phơi nhiễm chung trong sốc chung và kiểm hạn mức tập trung cùng biến động.",
      ),
      p(
        "Count the number of positions to infer independence.",
        "Đếm số vị thế để suy ra độc lập.",
      ),
    ),
  ],
  [
    p(
      "A mock desk claims that no tail loss is possible beyond its reported VaR, despite large intraday movements.",
      "Bàn giao dịch mô phỏng cho rằng không thể lỗ vượt VaR đã báo, dù nội ngày có dao động lớn.",
    ),
    p(
      "Report a model threshold, return-based realized variance, and a stress scenario as distinct quantities.",
      "Báo ngưỡng mô hình, phương sai thực hiện theo tỷ suất và một kịch bản sốc thành ba đại lượng riêng.",
    ),
    p(
      "State horizon, return units and loss sign, and reconcile the timing of forecasts, observations and limits.",
      "Nêu kỳ hạn, đơn vị tỷ suất và dấu lỗ, đối chiếu mốc dự báo, quan sát và giới hạn.",
    ),
  ],
  {
    title: p(
      "Realized variance for three intervals",
      "Phương sai thực hiện qua ba khoảng",
    ),
    concept: p(
      "Use intraday log returns in whole percentage points and do not annualize this daily measure.",
      "Dùng tỷ suất log nội ngày dạng điểm phần trăm và không năm hóa đại lượng ngày.",
    ),
    en: [
      "First return (%)",
      "Second return (%)",
      "Third return (%)",
      "Daily realized variance (percentage points squared)",
    ],
    vi: [
      "Tỷ suất thứ nhất (%)",
      "Tỷ suất thứ hai (%)",
      "Tỷ suất thứ ba (%)",
      "Phương sai ngày (điểm phần trăm bình phương)",
    ],
    rule: p(
      "Square each of the three returns and sum the squared values.",
      "Bình phương từng tỷ suất rồi cộng bình phương.",
    ),
    cases: [
      [1, -2, 1],
      [1, -3, 1],
      [2, -5, 4],
    ],
    meaning: p(
      "A larger swing raises variance regardless of whether its sign is positive or negative.",
      "Biến động lớn hơn làm tăng phương sai dù dấu dương hay âm.",
    ),
    r: "answer <- sum(c(a, b, c)^2)",
    calculate: (a, b, c) => a * a + b * b + c * c,
    samples: (i) => [1 + i, -(i % 7), 2 + (i % 5)],
  },
);

const pricing = block(
  "r-pricing",
  [
    sk(
      "excess",
      p(
        "Excess returns and market beta",
        "Tỷ suất vượt trội và beta thị trường",
      ),
      p(
        "Excess return subtracts a matching risk-free rate. Beta is the fitted slope of asset excess return on benchmark excess return.",
        "Tỷ suất vượt trội trừ lãi phi rủi ro cùng kỳ. Beta là độ dốc hồi quy tỷ suất vượt trội tài sản theo thị trường.",
      ),
      p(
        "Align time and units for asset, market and cash benchmark. Estimate lm(asset_excess ~ market_excess) on matching observations.",
        "Căn thời gian và đơn vị cho tài sản, thị trường và chuẩn tiền. Ước lượng lm(asset_excess ~ market_excess) trên quan sát khớp.",
      ),
      p(
        "Beta 1.2 means a one-point increase in market excess return is associated with a fitted 1.2-point larger asset excess return.",
        "Beta 1,2 nghĩa là thị trường vượt trội tăng một điểm đi cùng dự báo tài sản vượt trội tăng 1,2 điểm.",
      ),
      p(
        "Beta is not correlation, and a sample association is not a guaranteed future payoff.",
        "Beta không phải tương quan, liên hệ trong mẫu không bảo đảm dòng tiền tương lai.",
      ),
      p(
        "Daily returns are paired with the annual policy rate in the excess-return column.",
        "Tỷ suất ngày ghép lãi suất chính sách năm ở cột vượt trội.",
      ),
      p(
        "Convert to a matching daily rate convention and verify calendar alignment.",
        "Đổi lãi về quy ước theo ngày phù hợp và kiểm căn lịch.",
      ),
      p(
        "Subtract the annual percent value directly from every daily return.",
        "Trừ trực tiếp tỷ lệ năm khỏi từng tỷ suất ngày.",
      ),
    ),
    sk(
      "factors",
      p(
        "Multiple factors and partial slopes",
        "Đa nhân tố và độ dốc riêng phần",
      ),
      p(
        "A factor model relates returns to multiple exposures. A partial slope measures fitted change for one input holding the included others fixed.",
        "Mô hình nhân tố liên kết tỷ suất với nhiều biến nhạy. Độ dốc riêng phần đo đổi dự báo khi một biến đổi và giữ biến đã đưa khác.",
      ),
      p(
        "Specify benchmark and extra factors before fitting, inspect relationships among regressors and use the same sample for comparisons.",
        "Nêu chuẩn và nhân tố thêm trước khi khớp, xem quan hệ giữa biến giải thích và so trên cùng mẫu.",
      ),
      p(
        "A market beta can drop after adding a sector return because common variation was previously attributed to the market coefficient.",
        "Beta thị trường có thể giảm khi thêm tỷ suất ngành vì biến động chung trước dồn vào hệ số thị trường.",
      ),
      p(
        "Closely correlated factors make partial slopes unstable and standard errors large. An extra factor need not improve future prediction.",
        "Nhân tố tương quan mạnh làm độ dốc riêng phần không ổn định và sai số chuẩn lớn. Thêm biến không nhất thiết cải thiện dự báo.",
      ),
      p(
        "A factor flips sign when a near-duplicate benchmark is added.",
        "Hệ số nhân tố đổi dấu khi thêm chuẩn gần trùng.",
      ),
      p(
        "Check factor correlation and coefficient uncertainty and compare alternatives on later observations.",
        "Kiểm tương quan và bất định hệ số, so phương án trên quan sát sau.",
      ),
      p(
        "Treat any sign flip as proof the first factor changed economic meaning permanently.",
        "Coi đổi dấu là bằng chứng nhân tố đầu đổi nghĩa kinh tế vĩnh viễn.",
      ),
    ),
    sk(
      "alpha",
      p(
        "Intercept, residual and estimation uncertainty",
        "Hệ số chặn, phần dư và bất định",
      ),
      p(
        "Alpha is the fitted intercept after including the model's factors. A residual is observed excess return minus fitted excess return.",
        "Alpha là hệ số chặn sau khi đưa các nhân tố. Phần dư bằng tỷ suất vượt trội quan sát trừ khớp.",
      ),
      p(
        "Read coefficient estimates with standard errors and assumptions. Look at time-ordered residuals for changes in variance and serial structure.",
        "Đọc hệ số với sai số chuẩn và giả định. Xem phần dư theo thời gian để phát hiện đổi phương sai và phụ thuộc.",
      ),
      p(
        "An estimated monthly alpha of 0.2 points with standard error 0.5 is imprecise; a positive estimate alone does not show statistically reliable performance.",
        "Alpha ước lượng tháng 0,2 điểm với sai số chuẩn 0,5 là thiếu chính xác; dấu dương chưa chứng minh hiệu quả tin cậy.",
      ),
      p(
        "Unmodeled factor exposure can appear in alpha; it is not proof of skill or causality.",
        "Phơi nhiễm nhân tố bỏ sót có thể hiện trong alpha; không chứng minh kỹ năng hay nhân quả.",
      ),
      p(
        "A presentation labels a small positive coefficient as persistent outperformance.",
        "Bài thuyết trình gọi hệ số dương nhỏ là vượt chuẩn dai dẳng.",
      ),
      p(
        "Report the uncertainty interval and investigate persistence and omitted risk factors.",
        "Báo khoảng bất định và nghiên cứu tính dai dẳng cùng nhân tố rủi ro bỏ sót.",
      ),
      p(
        "Interpret the intercept sign as a guarantee of abnormal returns.",
        "Diễn giải dấu hệ số chặn như bảo đảm lợi suất bất thường.",
      ),
    ),
    sk(
      "windows",
      p("Rolling estimates and replication", "Ước lượng trượt và tái lập"),
      p(
        "A rolling estimate fits the same specification in successive windows to examine how estimated exposures vary.",
        "Ước lượng trượt khớp cùng đặc tả trong các cửa sổ kế tiếp để xem phơi nhiễm thay đổi.",
      ),
      p(
        "Choose and document minimum sample size, lookback and window end. Plot the estimate with uncertainty; use only data available then for forecasting.",
        "Chọn và ghi cỡ mẫu tối thiểu, kỳ nhìn lại và cuối cửa sổ. Vẽ ước lượng cùng bất định; chỉ dùng dữ liệu có khi dự báo.",
      ),
      p(
        "With a 36-month window ending December, beta for a January forecast must not include January market outcomes in fitting.",
        "Cửa sổ 36 tháng đến tháng mười hai, beta dùng dự báo tháng một không được khớp với kết quả tháng một.",
      ),
      p(
        "Short windows can show noisy estimates mistaken for structural change. Nearby rolling estimates share many rows.",
        "Cửa sổ ngắn cho ước lượng nhiễu dễ nhầm thay đổi cấu trúc. Ước lượng liền kề chung nhiều dòng.",
      ),
      p(
        "The plotted rolling betas are labeled by midpoint and used as real-time signals.",
        "Beta trượt ghi theo giữa cửa sổ và dùng thành tín hiệu thời gian thực.",
      ),
      p(
        "Relabel by the time the estimate becomes available and check real-time evaluation again.",
        "Đổi nhãn theo thời điểm ước lượng có thể dùng rồi kiểm lại đánh giá thời gian thực.",
      ),
      p(
        "Treat a midpoint label as the date when all observations were known.",
        "Coi nhãn giữa là ngày đã biết mọi quan sát.",
      ),
    ),
  ],
  [
    p(
      "A simulated asset has an apparent alpha and changing market exposure after a policy shift.",
      "Tài sản mô phỏng có alpha dường như dương và phơi nhiễm thị trường đổi sau thay đổi chính sách.",
    ),
    p(
      "Fit single and multiple factor models with the same observations. Compare fitted return, residuals and coefficient uncertainty.",
      "Khớp mô hình một và nhiều nhân tố trên cùng quan sát. So tỷ suất khớp, phần dư và bất định hệ số.",
    ),
    p(
      "Match the date and return basis, state the risk-free rate convention, and distinguish the fitted association from a causal claim.",
      "Khớp ngày và cơ sở tỷ suất, nêu quy ước phi rủi ro và phân biệt liên hệ khớp với nhân quả.",
    ),
  ],
  {
    title: p(
      "Fitted excess return from an asset model",
      "Tỷ suất vượt trội khớp từ mô hình tài sản",
    ),
    concept: p(
      "The fitted excess return is an intercept plus beta times market excess return, expressed on a consistent period basis.",
      "Tỷ suất vượt trội khớp là hệ số chặn cộng beta nhân tỷ suất vượt trội thị trường cùng kỳ.",
    ),
    en: [
      "Intercept (basis points)",
      "Market excess return (basis points)",
      "Beta × 100",
      "Fitted excess return (basis points)",
    ],
    vi: [
      "Hệ số chặn (điểm cơ bản)",
      "Tỷ suất vượt trội thị trường (điểm cơ bản)",
      "Beta × 100",
      "Tỷ suất vượt trội khớp (điểm cơ bản)",
    ],
    rule: p(
      "Convert the beta input to a coefficient by dividing by 100. Multiply it by market excess return and add intercept.",
      "Chia đầu vào beta cho 100. Nhân với tỷ suất vượt trội thị trường rồi cộng hệ số chặn.",
    ),
    cases: [
      [10, 80, 125],
      [10, 80, 80],
      [-5, -60, 110],
    ],
    meaning: p(
      "The same beta amplifies a negative or positive market move; the intercept is a separate component.",
      "Cùng beta khuếch đại biến động âm hoặc dương của thị trường; chặn là phần riêng.",
    ),
    r: "answer <- a + b * c / 100",
    calculate: (a, b, c) => a + (b * c) / 100,
    samples: (i) => [i % 17, 30 + 3 * i, 80 + (i % 6)],
  },
  {
    reading: [
      "R stats: lm",
      "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/lm.html",
      p(
        "Read model formulas and missing-value handling.",
        "Đọc công thức mô hình và xử lý thiếu.",
      ),
    ],
    video: {
      id: "wsi0jg_gH28",
      minutes: 8,
      credit: "StatQuest with Josh Starmer",
      title: p(
        "Linear regression in R, step by step",
        "Hồi quy tuyến tính với R từng bước",
      ),
      focus: p(
        "Trace how the formula names the outcome and the predictors, then find the intercept and slope in the output.",
        "Theo dõi công thức gọi tên biến kết quả và biến giải thích rồi tìm hệ số chặn và dốc trong đầu ra.",
      ),
      summary: p(
        "The lm() formula connects variables to the model specification. Read the estimated coefficients with their uncertainty, and assess predictive fit outside training.",
        "Công thức lm() nối biến với đặc tả mô hình. Đọc hệ số với bất định và đánh giá độ khớp dự báo ngoài mẫu huấn luyện.",
      ),
    },
  },
);

const advanced = block(
  "r-volatility",
  [
    sk(
      "regimes",
      p("Threshold models and regimes", "Mô hình ngưỡng và chế độ"),
      p(
        "A threshold model uses different parameters in regimes separated by an observed variable and cutoff.",
        "Mô hình ngưỡng dùng tham số khác theo chế độ được tách bởi biến quan sát và ngưỡng.",
      ),
      p(
        "Predefine which lagged variable triggers the regime and require enough observations on both sides. Compare a one-regime baseline.",
        "Định trước biến trễ kích hoạt chế độ và yêu cầu đủ quan sát hai bên. So chuẩn một chế độ.",
      ),
      p(
        "If a market-stress index exceeds a defined threshold, a forecast can use a larger conditional variance in that regime.",
        "Nếu chỉ số căng thẳng vượt ngưỡng đặt trước, dự báo có thể dùng phương sai có điều kiện lớn hơn trong chế độ đó.",
      ),
      p(
        "Searching every possible cutoff may select chance noise; standard inference may not apply directly to a threshold selected from data.",
        "Dò mọi ngưỡng có thể chọn nhiễu ngẫu nhiên; suy diễn chuẩn có thể không áp trực tiếp cho ngưỡng chọn từ dữ liệu.",
      ),
      p(
        "A stress model chooses regime using the same day's closing number, before that number is available.",
        "Mô hình căng thẳng chọn chế độ bằng số cuối ngày trước khi số có.",
      ),
      p(
        "Use a measurable lagged regime indicator and validate the full selection procedure on later dates.",
        "Dùng chỉ báo trễ có thể đo và kiểm toàn quy trình chọn trên ngày sau.",
      ),
      p(
        "Keep the future closing indicator because it improves fit.",
        "Giữ chỉ báo cuối ngày tương lai vì độ khớp cao.",
      ),
    ),
    sk(
      "portfolio-var",
      p("Portfolio Value at Risk", "Giá trị chịu rủi ro danh mục"),
      p(
        "Portfolio Value at Risk is a quantile of aggregate loss. Dependence between positions affects its magnitude.",
        "VaR danh mục là phân vị tổn thất tổng. Phụ thuộc giữa vị thế ảnh hưởng độ lớn.",
      ),
      p(
        "Compute common-scenario asset returns and portfolio weights, then form the portfolio loss before taking the quantile. Parameterized estimates must state distribution assumptions.",
        "Tính tỷ suất các tài sản trong cùng kịch bản và trọng số, rồi lập lỗ danh mục trước khi lấy phân vị. Ước lượng tham số cần nêu giả định phân phối.",
      ),
      p(
        "Assets that often fall together can create a larger portfolio tail loss than equally volatile assets that offset each other.",
        "Tài sản thường cùng giảm có thể tạo đuôi lỗ lớn hơn các tài sản cùng mức biến động nhưng triệt nhau.",
      ),
      p(
        "Marginal quantiles do not generally identify the quantile of a sum. The model can understate risk if stressed dependence is ignored.",
        "Phân vị từng phần không thường xác định phân vị của tổng. Bỏ phụ thuộc lúc sốc có thể làm thấp rủi ro.",
      ),
      p(
        "The report adds each asset's historical 95% VaR and calls it the portfolio VaR.",
        "Báo cáo cộng VaR lịch sử 95% của từng mã rồi gọi là VaR danh mục.",
      ),
      p(
        "Align return dates, form weighted losses first and estimate and backtest their tail quantile.",
        "Căn ngày tỷ suất, tính lỗ có trọng số trước rồi ước và kiểm thử phân vị đuôi.",
      ),
      p(
        "Group assets by label then always add marginal VaRs.",
        "Gom tài sản theo nhãn rồi luôn cộng VaR từng mã.",
      ),
    ),
    sk(
      "gmm",
      p("Generalized method of moments", "Phương pháp mô men tổng quát"),
      p(
        "The generalized method of moments (GMM) estimates parameters by minimizing how far sample moment conditions are from zero under a weighting matrix.",
        "Phương pháp mô men tổng quát GMM ước lượng tham số bằng tối thiểu hóa độ lệch điều kiện mô men mẫu khỏi 0 theo ma trận trọng số.",
      ),
      p(
        "Specify moments motivated by the model, check identification and scaling, and select a weighting rule. Recompute inference for the assumed dependence.",
        "Nêu mô men dựa vào mô hình, kiểm nhận dạng và thang đo, chọn trọng số. Tính suy diễn theo phụ thuộc giả định.",
      ),
      p(
        "For the one moment mean(y − μ)=0, a positive scalar weight yields μ equal to the sample mean. Extra valid moments can improve precision.",
        "Với một mô men mean(y − μ)=0, trọng số dương cho μ bằng trung bình mẫu. Mô men hợp lệ thêm có thể tăng chính xác.",
      ),
      p(
        "More moments do not rescue invalid instruments. A nearly singular weight matrix can destabilize estimates.",
        "Thêm mô men không cứu công cụ không hợp lệ. Ma trận trọng số gần suy biến có thể làm ước lượng bất ổn.",
      ),
      p(
        "An analyst doubles moment conditions using nearly duplicate instruments.",
        "Nhà phân tích nhân đôi mô men bằng công cụ gần trùng.",
      ),
      p(
        "Inspect identifying variation, drop redundant moments where justified and compare estimates across weights.",
        "Kiểm biến thiên nhận dạng, bỏ mô men dư có lý do và so ước lượng qua trọng số.",
      ),
      p(
        "Assume that adding as many instruments as possible always improves identification.",
        "Giả định thêm càng nhiều công cụ thì nhận dạng luôn tốt hơn.",
      ),
    ),
    sk(
      "variance-update",
      p(
        "Conditional variance update and validity",
        "Cập nhật phương sai điều kiện và tính hợp lệ",
      ),
      p(
        "GARCH(1,1) updates a variance using a constant, the previous squared innovation and the prior conditional variance.",
        "GARCH(1,1) cập nhật phương sai bằng hằng số, nhiễu bình phương trước và phương sai điều kiện trước.",
      ),
      p(
        "For the usual positive stationary specification, keep coefficients nonnegative and the shock-plus-persistence coefficients below one in sum.",
        "Với đặc tả dừng dương thường dùng, giữ hệ số không âm và tổng hệ số sốc và dai dẳng nhỏ hơn một.",
      ),
      p(
        "With constant 0.2, shock weight 0.1, previous squared innovation 9 and persistence 0.8 at prior variance 4, the new variance is 4.3 units squared.",
        "Hằng 0,2, trọng số sốc 0,1, nhiễu bình phương 9 và dai dẳng 0,8 ở phương sai trước 4 cho phương sai mới 4,3 đơn vị bình phương.",
      ),
      p(
        "A fitted volatility process can react sluggishly to breaks. Diagnose standardized innovations and compare forecast performance.",
        "Quá trình biến động khớp có thể phản ứng chậm khi gãy. Chẩn đoán nhiễu chuẩn hóa và so kết quả dự báo.",
      ),
      p(
        "A fitted model has shock-plus-persistence equal to 1.05 and a long-run variance was reported.",
        "Mô hình có tổng hệ số 1,05 và đã báo phương sai dài hạn.",
      ),
      p(
        "Flag the invalid stationary interpretation and revisit the fit and underlying regime change.",
        "Đánh dấu diễn giải dừng không hợp lệ và xem lại khớp, thay đổi chế độ.",
      ),
      p(
        "Report the negative stationary variance from the standard formula without question.",
        "Báo phương sai dừng âm từ công thức chuẩn mà không kiểm.",
      ),
    ),
  ],
  [
    p(
      "In a simulated regime shift, an analyst reports a stable parametric risk estimate, but residual variances rose sharply.",
      "Trong đổi chế độ mô phỏng, nhà phân tích báo rủi ro tham số ổn định dù phương sai phần dư tăng mạnh.",
    ),
    p(
      "Contrast fixed and regime-dependent variance, identify model assumptions and propose a validation time split.",
      "So phương sai cố định và theo chế độ, nêu giả định và đề xuất chia kiểm định theo thời gian.",
    ),
    p(
      "Review when the regime input is available, audit sample size per regime and compare portfolio losses and forecast exceptions.",
      "Xem khi nào có biến chế độ, kiểm cỡ mẫu mỗi chế độ và so lỗ danh mục với ca vượt dự báo.",
    ),
  ],
  {
    title: p(
      "Update one step of conditional variance",
      "Cập nhật một bước phương sai điều kiện",
    ),
    concept: p(
      "This fixed-weight model has a shock coefficient 0.10 and a persistence coefficient 0.80. All variance inputs have the same squared units.",
      "Mô hình trọng số cố định có hệ số sốc 0,10 và dai dẳng 0,80. Mọi đầu vào phương sai cùng đơn vị bình phương.",
    ),
    en: [
      "Constant variance × 100",
      "Lagged squared shock",
      "Lagged conditional variance",
      "Forecast variance",
    ],
    vi: [
      "Hằng số phương sai × 100",
      "Sốc bình phương trễ",
      "Phương sai điều kiện trễ",
      "Phương sai dự báo",
    ],
    rule: p(
      "Divide the constant input by 100 and add one tenth of the squared shock plus eight tenths of lagged variance.",
      "Chia hằng số đầu vào cho 100, cộng một phần mười sốc bình phương và tám phần mười phương sai trễ.",
    ),
    cases: [
      [20, 9, 4],
      [20, 16, 4],
      [30, 25, 5],
    ],
    meaning: p(
      "Compare the forecast variance with a squared return, not with a return in unsquared units.",
      "So phương sai dự báo với tỷ suất bình phương, không phải tỷ suất chưa bình phương.",
    ),
    r: "answer <- a / 100 + 0.10 * b + 0.80 * c",
    calculate: (a, b, c) => a / 100 + 0.1 * b + 0.8 * c,
    samples: (i) => [15 + (i % 11), 4 + 2 * i, 2 + i],
  },
);

const portfolios = block(
  "r-portfolios",
  [
    sk(
      "covariance",
      p("Portfolio weights and covariance", "Trọng số và hiệp phương sai"),
      p(
        "Portfolio return is a weighted sum. Portfolio variance includes variance terms and cross-products from covariance.",
        "Tỷ suất danh mục là tổng có trọng số. Phương sai gồm phần phương sai và tích chéo theo hiệp phương sai.",
      ),
      p(
        "Use a coherent covariance matrix estimated on aligned observations. For weights w and covariance matrix S, compute t(w) %*% S %*% w in R.",
        "Dùng ma trận hiệp phương sai từ quan sát đã căn. Với trọng số w, ma trận S, tính t(w) %*% S %*% w trong R.",
      ),
      p(
        "Two variances of 4 with equal weights yield variance 2 when covariance is zero and 4 when covariance is 4.",
        "Hai phương sai 4 với trọng số bằng nhau cho phương sai 2 nếu hiệp phương sai 0 và 4 nếu hiệp phương sai 4.",
      ),
      p(
        "Mixing monthly covariance and annual expected returns distorts comparisons; scale consistently under stated assumptions.",
        "Trộn hiệp phương sai tháng với kỳ vọng năm làm lệch so sánh; đổi thang nhất quán theo giả định.",
      ),
      p(
        "Portfolio risk was calculated by averaging two volatilities.",
        "Rủi ro danh mục được tính bằng trung bình hai độ biến động.",
      ),
      p(
        "Use a covariance matrix and quadratic form rather than an average of volatilities.",
        "Dùng ma trận hiệp phương sai và dạng toàn phương thay cho trung bình biến động.",
      ),
      p(
        "Assume covariance is irrelevant because weights sum to one.",
        "Coi hiệp phương sai không quan trọng vì trọng số cộng bằng một.",
      ),
    ),
    sk(
      "frontier",
      p(
        "Mean–variance and a long-only frontier",
        "Trung bình–phương sai và đường biên không bán khống",
      ),
      p(
        "An efficient mean–variance portfolio minimizes risk for a given expected return, or maximizes return for a given risk. Long-only weights are nonnegative.",
        "Danh mục trung bình–phương sai hiệu quả tối thiểu rủi ro với kỳ vọng đã cho hoặc tối đa kỳ vọng với rủi ro đã cho. Không bán khống nghĩa là trọng số không âm.",
      ),
      p(
        "Use budget and exposure constraints, solve across feasible target returns, and inspect weights and covariance sensitivity.",
        "Dùng ràng buộc ngân sách, phơi nhiễm, giải qua các mức kỳ vọng khả thi và xem độ nhạy trọng số, hiệp phương sai.",
      ),
      p(
        "With expected returns 4% and 7%, a fully invested long-only mix cannot reach 9% under those inputs.",
        "Với kỳ vọng 4% và 7%, danh mục đầu tư hết và không bán khống không thể đạt 9% theo đầu vào đó.",
      ),
      p(
        "An unconstrained optimum can require substantial shorting or leverage. A mathematical optimum is not automatically implementable.",
        "Tối ưu không ràng buộc có thể cần bán khống hoặc đòn bẩy lớn. Nghiệm toán không tự triển khai được.",
      ),
      p(
        "The optimizer outputs weights −0.30 and 1.30 under a long-only brief.",
        "Bộ tối ưu cho trọng số −0,30 và 1,30 trong bài toán không bán khống.",
      ),
      p(
        "Reimpose explicit nonnegative constraints and test feasibility of the target.",
        "Áp lại ràng buộc trọng số không âm và kiểm mục tiêu khả thi.",
      ),
      p(
        "Treat weights summing to one as sufficient for long-only.",
        "Coi trọng số cộng thành một là đủ không bán khống.",
      ),
    ),
    sk(
      "tangency",
      p("Tangency and risk-free benchmark", "Tiếp tuyến và chuẩn phi rủi ro"),
      p(
        "A tangency portfolio maximizes the model's Sharpe ratio, expected excess return divided by volatility, within a feasible universe.",
        "Danh mục tiếp tuyến tối đa tỷ số Sharpe mô hình, bằng kỳ vọng vượt phi rủi ro chia biến động, trong tập khả thi.",
      ),
      p(
        "Use a risk-free rate from the same horizon and measure volatility from consistent covariance. Compare constrained versus unconstrained weights.",
        "Dùng lãi phi rủi ro cùng kỳ và biến động từ hiệp phương sai nhất quán. So trọng số có và không ràng buộc.",
      ),
      p(
        "An 8% expected return, 2% risk-free rate and 12% volatility give a Sharpe ratio 0.5 in the classroom inputs.",
        "Kỳ vọng 8%, phi rủi ro 2% và biến động 12% cho Sharpe 0,5 với dữ liệu mô phỏng.",
      ),
      p(
        "Very small estimated volatility makes the ratio unstable; estimates of expected return are particularly noisy.",
        "Biến động ước lượng rất nhỏ làm tỷ số bất ổn; ước lượng kỳ vọng đặc biệt nhiễu.",
      ),
      p(
        "Two portfolios are compared using daily volatility and yearly excess return without conversion.",
        "Hai danh mục được so bằng biến động ngày và tỷ suất vượt trội năm chưa quy đổi.",
      ),
      p(
        "Put the return and volatility on the same horizon and report sensitivity to assumptions.",
        "Đưa tỷ suất và biến động về cùng kỳ và báo độ nhạy giả định.",
      ),
      p(
        "Choose the highest raw ratio calculated with mismatched conventions.",
        "Chọn tỷ số thô cao nhất từ quy ước không khớp.",
      ),
    ),
    sk(
      "regret",
      p(
        "Scenario regret and robust comparisons",
        "Tiếc nuối kịch bản và so sánh vững",
      ),
      p(
        "Scenario regret is the payoff shortfall against the best feasible alternative in the same scenario. Minimax regret minimizes the largest such shortfall.",
        "Tiếc nuối là hụt kết quả so phương án khả thi tốt nhất cùng kịch bản. Minimax regret tối thiểu hóa hụt lớn nhất.",
      ),
      p(
        "Compute each scenario's best feasible payoff, subtract each candidate payoff, then compare their maximum regrets.",
        "Tính kết quả khả thi tốt nhất mỗi kịch bản, trừ kết quả từng ứng viên rồi so tiếc nuối cực đại.",
      ),
      p(
        "Strategy A pays 10 or 3; B pays 8 or 7. The best per state is 10 or 7, yielding maximum regret 4 for A and 2 for B.",
        "A trả 10 hoặc 3; B trả 8 hoặc 7. Tốt nhất theo trạng thái là 10 hoặc 7, nên tiếc nuối cực đại A là 4 và B là 2.",
      ),
      p(
        "Results depend on which scenarios and alternatives were included. Minimax regret is not a probability-weighted expected return.",
        "Kết quả phụ thuộc kịch bản và phương án đưa vào. Minimax regret không phải kỳ vọng có trọng số xác suất.",
      ),
      p(
        "A team chooses a portfolio from scenario payoffs without credible probabilities.",
        "Đội chọn danh mục từ kết quả kịch bản mà không có xác suất đáng tin.",
      ),
      p(
        "Compare maximum regret across an explicit set of stress scenarios and show the payoff tradeoffs.",
        "So tiếc nuối cực đại qua tập sốc rõ ràng và thể hiện đánh đổi kết quả.",
      ),
      p(
        "Average equally and claim that the scenario probabilities are known.",
        "Chia đều rồi khẳng định đã biết xác suất các kịch bản.",
      ),
    ),
  ],
  [
    p(
      "A simulated portfolio committee compares a high-return unconstrained allocation with a feasible long-only allocation.",
      "Ủy ban danh mục mô phỏng so phương án lợi suất cao không ràng buộc với phương án khả thi không bán khống.",
    ),
    p(
      "Show expected return and risk under consistent inputs and report maximum regret across two adverse scenarios.",
      "Thể hiện kỳ vọng và rủi ro cùng quy ước, rồi báo tiếc nuối cực đại qua hai kịch bản bất lợi.",
    ),
    p(
      "Reconcile weights, constraints and units, include covariance, and identify why an optimizer result may be sensitive.",
      "Đối chiếu trọng số, ràng buộc, đơn vị, đưa hiệp phương sai và giải thích độ nhạy nghiệm.",
    ),
  ],
  {
    title: p(
      "Two-asset variance with fixed weights",
      "Phương sai hai tài sản với trọng số cố định",
    ),
    concept: p(
      "With weights one-half each, portfolio variance is one quarter of each asset variance plus one-half of their covariance.",
      "Trọng số mỗi mã một nửa, phương sai danh mục bằng một phần tư phương sai mỗi mã cộng một nửa hiệp phương sai.",
    ),
    en: [
      "Asset A variance",
      "Asset B variance",
      "Covariance",
      "Portfolio variance",
    ],
    vi: [
      "Phương sai A",
      "Phương sai B",
      "Hiệp phương sai",
      "Phương sai danh mục",
    ],
    rule: p(
      "Add the two variances and twice the covariance, then divide by four.",
      "Cộng hai phương sai và hai lần hiệp phương sai rồi chia bốn.",
    ),
    cases: [
      [16, 25, 8],
      [16, 25, -8],
      [36, 49, 12],
    ],
    meaning: p(
      "Changing covariance changes portfolio variance even if both individual variances stay fixed.",
      "Đổi hiệp phương sai đổi rủi ro danh mục dù phương sai riêng giữ nguyên.",
    ),
    r: "answer <- (a + b + 2 * c) / 4",
    calculate: (a, b, c) => (a + b + 2 * c) / 4,
    samples: (i) => [16 + 4 * i, 25 + 5 * i, (i % 12) - 5],
  },
);

const derivatives = block(
  "r-derivatives",
  [
    sk(
      "futures",
      p(
        "Futures, notional and a hedge",
        "Hợp đồng tương lai, danh nghĩa và phòng hộ",
      ),
      p(
        "A futures contract creates a standardized obligation with gains or losses linked to the contract price. Notional is contract price × multiplier × count.",
        "Hợp đồng tương lai tạo nghĩa vụ chuẩn hóa, lãi lỗ theo giá hợp đồng. Danh nghĩa bằng giá × hệ số nhân × số hợp đồng.",
      ),
      p(
        "Identify the existing exposure and direction. Track daily settlement and margin cash flows separately from economic exposure.",
        "Xác định phơi nhiễm hiện tại và chiều. Theo dõi thanh toán hàng ngày và ký quỹ riêng với phơi nhiễm kinh tế.",
      ),
      p(
        "A producer harmed by a declining selling price may compare a hypothetical short futures position that gains when the contract falls.",
        "Nhà sản xuất bị hại khi giá bán giảm có thể xét vị thế bán hợp đồng mô phỏng lãi khi giá tương lai giảm.",
      ),
      p(
        "The underlying exposure and contract may differ by grade, location or maturity. Basis changes can make a hedge imperfect.",
        "Phơi nhiễm và hợp đồng có thể khác cấp hàng, địa điểm hoặc đáo hạn. Basis thay đổi làm phòng hộ không hoàn hảo.",
      ),
      p(
        "A trainee calls the margin deposit the maximum possible futures loss.",
        "Học viên gọi tiền ký quỹ là mức lỗ tối đa hợp đồng.",
      ),
      p(
        "Separate notional, initial margin, daily cash settlement and possible cumulative loss.",
        "Tách danh nghĩa, ký quỹ đầu, thanh toán hàng ngày và lỗ lũy kế có thể có.",
      ),
      p(
        "Treat posted margin as a cap on losses.",
        "Coi tiền ký quỹ là mức trần lỗ.",
      ),
    ),
    sk(
      "payoff",
      p("Calls, puts and premium", "Quyền mua, quyền bán và phí quyền"),
      p(
        "At expiry a European call pays max(spot − strike, 0); a European put pays max(strike − spot, 0) per unit. Premium is paid separately.",
        "Lúc đáo hạn quyền mua châu Âu trả max(giá − giá thực hiện, 0); quyền bán trả max(giá thực hiện − giá, 0) mỗi đơn vị. Phí trả riêng.",
      ),
      p(
        "Separate payoff from profit and apply contract size. For this simple comparison ignore financing of the premium.",
        "Tách dòng tiền khỏi lợi nhuận và nhân quy mô hợp đồng. Ví dụ đơn giản bỏ qua chi phí tài trợ phí quyền.",
      ),
      p(
        "A call struck at 100 with premium 5 and ending price 103 has payoff 3 and buyer profit −2 per unit.",
        "Quyền mua giá thực hiện 100, phí 5 và giá cuối 103 trả 3, lợi nhuận bên mua −2 mỗi đơn vị.",
      ),
      p(
        "In-the-money does not guarantee positive profit after premium. The buyer and writer have opposite payoff directions.",
        "Có giá trị nội tại không bảo đảm lợi nhuận sau phí dương. Người mua và bán có chiều dòng tiền ngược.",
      ),
      p(
        "A call finishes just above strike, with intrinsic value below the premium.",
        "Quyền mua kết thúc nhỉnh hơn giá thực hiện nhưng giá trị nội tại thấp hơn phí.",
      ),
      p(
        "Report positive payoff but negative profit, stating both units and contract size.",
        "Báo dòng tiền dương nhưng lợi nhuận âm, ghi đơn vị và quy mô.",
      ),
      p(
        "Call any exercised option profitable, ignoring the premium.",
        "Gọi mọi quyền được thực hiện là có lãi, bỏ qua phí.",
      ),
    ),
    sk(
      "valuation",
      p(
        "Black–Scholes inputs and Greeks",
        "Đầu vào Black–Scholes và các hệ số Hy Lạp",
      ),
      p(
        "The Black–Scholes model prices European options under assumptions including lognormal dynamics and constant volatility. Greeks measure local sensitivities to inputs.",
        "Black–Scholes định giá quyền châu Âu dưới giả định như động lực log chuẩn và biến động cố định. Hệ số Hy Lạp đo độ nhạy cục bộ với đầu vào.",
      ),
      p(
        "Use consistent annual time, rate and volatility conventions. Delta concerns spot, gamma concerns delta's response, and vega concerns volatility.",
        "Dùng quy ước năm nhất quán cho thời gian, lãi và biến động. Delta theo giá, gamma theo thay đổi delta, vega theo biến động.",
      ),
      p(
        "A call with delta 0.6 changes by roughly 0.6 per one-unit small spot move with other inputs fixed, not by 0.6 for every possible move.",
        "Quyền mua delta 0,6 đổi xấp xỉ 0,6 khi giá đổi một đơn vị nhỏ, giữ đầu vào khác; không đúng cho mọi biến động.",
      ),
      p(
        "European valuation cannot represent early exercise of an American call on a dividend-paying asset without adjustment.",
        "Định giá châu Âu không mô tả thực hiện sớm của quyền mua Mỹ trên tài sản trả cổ tức nếu không điều chỉnh.",
      ),
      p(
        "A learner uses the European formula for an American call just before a cash dividend.",
        "Học viên dùng công thức châu Âu cho quyền mua Mỹ ngay trước cổ tức tiền.",
      ),
      p(
        "Compare holding and early exercise in a model with dividends and exercise dates.",
        "So giữ với thực hiện sớm trong mô hình có cổ tức và ngày thực hiện.",
      ),
      p(
        "Use European delta to rule out early exercise in every case.",
        "Dùng delta châu Âu để loại thực hiện sớm mọi trường hợp.",
      ),
    ),
    sk(
      "monte",
      p("Pricing with Monte Carlo", "Định giá bằng Monte Carlo"),
      p(
        "Monte Carlo approximates an expectation using many simulated draws. A European option example discounts the average risk-neutral terminal payoff.",
        "Monte Carlo xấp xỉ kỳ vọng qua nhiều mẫu. Ví dụ quyền châu Âu chiết khấu trung bình dòng tiền cuối theo xác suất trung lập rủi ro.",
      ),
      p(
        "Under the simplified lognormal model simulate terminal price with risk-neutral drift, take max(S_T−K,0), average and discount. Report simulation standard error.",
        "Với mô hình log chuẩn đơn giản, mô phỏng giá cuối theo độ trôi trung lập, lấy max(S_T−K,0), tính trung bình, chiết khấu và báo sai số mô phỏng.",
      ),
      p(
        "For discounted payoffs with sample deviation 6 and 900 draws, Monte Carlo standard error is about 0.2 in price units.",
        "Dòng tiền đã chiết khấu có độ lệch 6 và 900 mẫu thì sai số chuẩn Monte Carlo khoảng 0,2 đơn vị giá.",
      ),
      p(
        "More paths reduce sampling error, not model error. Pricing an early-exercise contract needs more than terminal payoffs.",
        "Thêm đường làm giảm sai số mẫu, không giảm lỗi mô hình. Quyền thực hiện sớm cần hơn dòng tiền cuối.",
      ),
      p(
        "Two pricing runs differ by 0.08 when reported Monte Carlo standard error is 0.20.",
        "Hai lần định giá lệch 0,08 khi sai số chuẩn Monte Carlo là 0,20.",
      ),
      p(
        "Compare the difference with simulation uncertainty and a known benchmark before drawing a conclusion.",
        "So chênh với bất định mô phỏng và chuẩn đã biết trước khi kết luận.",
      ),
      p(
        "Choose whichever seed gives the largest price estimate.",
        "Chọn seed cho giá ước lượng lớn nhất.",
      ),
    ),
  ],
  [
    p(
      "A classroom trader compares an obligation, an option payoff and the option's expected discounted value as if they were the same quantity.",
      "Người giao dịch mô phỏng so nghĩa vụ, dòng tiền quyền và kỳ vọng chiết khấu như cùng đại lượng.",
    ),
    p(
      "Build a three-price payoff table, reconcile premium and profit, then state what a pricing model adds and assumes.",
      "Lập bảng dòng tiền ba mức giá, đối chiếu phí và lợi nhuận, rồi nêu đóng góp và giả định của mô hình giá.",
    ),
    p(
      "Check the at-strike boundary, state unit and sign convention, and separate terminal payoff from today's modeled price.",
      "Kiểm điểm biên bằng giá thực hiện, nêu đơn vị và dấu, tách dòng tiền đáo hạn khỏi giá mô hình hôm nay.",
    ),
  ],
  {
    title: p(
      "Long call profit at expiry",
      "Lợi nhuận quyền mua bên mua lúc đáo hạn",
    ),
    concept: p(
      "Use a single-unit European call. Profit subtracts the premium from the payoff; ignore financing and fees.",
      "Xét quyền mua châu Âu một đơn vị. Lợi nhuận trừ phí khỏi dòng tiền; bỏ qua tài trợ và chi phí khác.",
    ),
    en: ["Spot at expiry", "Strike", "Premium", "Long call profit per unit"],
    vi: [
      "Giá lúc đáo hạn",
      "Giá thực hiện",
      "Phí quyền",
      "Lợi nhuận bên mua trên đơn vị",
    ],
    rule: p(
      "Take the larger of spot minus strike and zero, then subtract premium.",
      "Lấy số lớn hơn giữa giá trừ giá thực hiện và 0, rồi trừ phí.",
    ),
    cases: [
      [103, 100, 5],
      [111, 100, 5],
      [88, 95, 7],
    ],
    meaning: p(
      "Below strike the buyer loses just the premium in this simplified calculation.",
      "Dưới giá thực hiện bên mua lỗ đúng phí theo phép tính đơn giản này.",
    ),
    r: "answer <- max(a - b, 0) - c",
    calculate: (a, b, c) => Math.max(a - b, 0) - c,
    samples: (i) => [95 + 4 * i, 100 + i, 5 + (i % 9)],
  },
  {
    localLab: {
      title: p(
        "A benchmark for simulated European call prices",
        "Mốc đối chiếu giá quyền mua châu Âu mô phỏng",
      ),
      setup: p(
        "Run in local R using only the stats package shipped with R. The example assumes zero dividends.",
        "Chạy R trên máy, chỉ dùng gói stats có sẵn. Ví dụ giả định không có cổ tức.",
      ),
      task: p(
        "Compare Black–Scholes with a reproducible risk-neutral simulation and calculate the simulation's standard error.",
        "So Black–Scholes với mô phỏng trung lập rủi ro có thể tái lập rồi tính sai số chuẩn mô phỏng.",
      ),
      expected: p(
        "The finite simulation should be close to the analytic price, not equal to it. An estimated simulation interval has sampling uncertainty; it is not a model-validity interval.",
        "Mô phỏng hữu hạn phải gần chứ không bằng giá giải tích. Khoảng mô phỏng có bất định lấy mẫu, không phải khoảng xác nhận mô hình.",
      ),
      language: "r",
      code: "set.seed(24)\nS <- 100; K <- 105; r <- 0.03; sigma <- 0.2; T <- 1\nd1 <- (log(S / K) + (r + sigma^2 / 2) * T) / (sigma * sqrt(T))\nd2 <- d1 - sigma * sqrt(T)\nexact <- S * pnorm(d1) - K * exp(-r * T) * pnorm(d2)\nZ <- rnorm(50000)\nST <- S * exp((r - sigma^2 / 2) * T + sigma * sqrt(T) * Z)\nPV <- exp(-r * T) * pmax(ST - K, 0)\nprint(c(analytic = exact, simulated = mean(PV), simulation_se = sd(PV) / sqrt(length(PV))))",
    },
  },
);

const indicators = block(
  "r-indicators",
  [
    sk(
      "signals",
      p(
        "Prices, indicators and research hypotheses",
        "Giá, chỉ báo và giả thuyết nghiên cứu",
      ),
      p(
        "Technical indicators transform observed price or volume histories into summaries. They are not causal explanations or guarantees.",
        "Chỉ báo kỹ thuật biến lịch sử giá hoặc khối lượng thành đại lượng tóm tắt. Không phải giải thích nhân quả hay bảo đảm.",
      ),
      p(
        "Write the signal, timing and benchmark before inspecting results. Use lagged information and apply fills at an attainable later time.",
        "Viết tín hiệu, thời điểm và chuẩn trước khi xem kết quả. Dùng thông tin trễ, giả định khớp lệnh ở thời điểm sau có thể đạt.",
      ),
      p(
        "A signal from Friday's close cannot assume a trade at that same close if only known after the market closed.",
        "Tín hiệu từ giá đóng cửa thứ sáu không thể giả định giao dịch ở giá đó nếu chỉ biết sau khi đóng cửa.",
      ),
      p(
        "Backtesting many indicator combinations raises selection bias even with transparent rules.",
        "Kiểm thử nhiều tổ hợp làm tăng chệch chọn dù quy tắc rõ.",
      ),
      p(
        "A backtest observes today's close and executes at that price without bid–ask costs.",
        "Kiểm thử nhìn giá đóng hôm nay và khớp giá đó không tính chênh mua bán.",
      ),
      p(
        "Audit information and execution timing, include costs, and retest on untouched dates.",
        "Kiểm mốc biết và khớp, tính phí và kiểm lại trên ngày chưa xem.",
      ),
      p(
        "Prefer any rule with a positive in-sample annualized return.",
        "Ưu tiên mọi quy tắc có tỷ suất năm hóa nội mẫu dương.",
      ),
    ),
    sk(
      "average",
      p(
        "Simple and exponential moving averages",
        "Trung bình trượt đơn và hàm mũ",
      ),
      p(
        "A trailing simple moving average equally weights the last k observations. An exponential moving average assigns declining weights recursively.",
        "Trung bình trượt đơn phía sau cho trọng số bằng nhau k điểm cuối. Trung bình hàm mũ giảm trọng số theo truy hồi.",
      ),
      p(
        "Use the right-aligned window and document initialization. For exponential averaging update current value with weight α and previous average with 1−α.",
        "Dùng cửa sổ canh phải và ghi khởi tạo. Với hàm mũ, cập nhật giá hiện tại trọng số α và trung bình cũ 1−α.",
      ),
      p(
        "With α=0.2, prior average 100 and new price 110, the new average is 102, moving only a fraction of the price change.",
        "Với α=0,2, trung bình trước 100 và giá mới 110, trung bình mới 102, chỉ đi một phần mức đổi giá.",
      ),
      p(
        "Too short a window is noisy; long windows lag reversals. Centered windows are not valid features at a live cutoff.",
        "Cửa sổ ngắn nhiễu, cửa sổ dài trễ đảo chiều. Cửa sổ giữa không hợp lệ tại mốc đang chạy.",
      ),
      p(
        "An indicator uses a centered 11-day average to signal trading that day.",
        "Chỉ báo dùng trung bình giữa 11 ngày cho tín hiệu giao dịch ngày đó.",
      ),
      p(
        "Replace it with a trailing average using only available observations.",
        "Thay bằng trung bình trượt phía sau chỉ dùng quan sát đã có.",
      ),
      p(
        "Keep the centered line because it fits past turning points beautifully.",
        "Giữ đường giữa vì khớp đẹp các điểm đảo quá khứ.",
      ),
    ),
    sk(
      "oscillators",
      p("RSI, MACD and initialization", "RSI, MACD và khởi tạo"),
      p(
        "Relative Strength Index (RSI) compares smoothed up and down moves. Moving Average Convergence Divergence (MACD) differences fast and slow exponential averages.",
        "RSI so thay đổi tăng và giảm đã làm trơn. MACD là chênh trung bình trượt mũ nhanh và chậm.",
      ),
      p(
        "Define the window, smoothing and initial values explicitly. For RSI use comparable gain and loss series, treating zero losses and all-flat windows deliberately.",
        "Nêu rõ cửa sổ, làm trơn và giá trị đầu. RSI dùng chuỗi tăng giảm so được và quy định trường hợp không lỗ hoặc hoàn toàn phẳng.",
      ),
      p(
        "A constant price history gives equal fast and slow averages after consistent initialization, resulting in zero MACD.",
        "Lịch sử giá hằng cho trung bình nhanh, chậm bằng nhau sau khởi tạo nhất quán, nên MACD bằng 0.",
      ),
      p(
        "Oscillator ranges and thresholds are conventions, not statements of an instrument's fair value or a guaranteed reversal.",
        "Miền và ngưỡng dao động là quy ước, không phải giá trị hợp lý hay bảo đảm đảo chiều.",
      ),
      p(
        "Two packages give different early RSI observations with the same window length.",
        "Hai gói cho RSI đầu kỳ khác nhau dù chiều dài cửa sổ giống nhau.",
      ),
      p(
        "Check the initial averaging and treatment of flat periods before comparing the outputs.",
        "Kiểm trung bình khởi tạo và xử lý kỳ phẳng trước khi so.",
      ),
      p(
        "Average the two outputs and treat the mean as the true indicator.",
        "Lấy trung bình hai đầu ra rồi coi là chỉ báo đúng.",
      ),
    ),
    sk(
      "bands",
      p(
        "Bollinger Bands and out-of-sample checks",
        "Dải Bollinger và kiểm tra ngoài mẫu",
      ),
      p(
        "Bollinger Bands place a trailing mean between upper and lower limits based on a multiple of trailing standard deviation.",
        "Dải Bollinger đặt trung bình trượt giữa cận trên dưới tính theo bội số độ lệch chuẩn trượt.",
      ),
      p(
        "Use the same trailing dates for mean and deviation, define multiplier and warm-up, and compare any strategy tested with a benchmark after fees.",
        "Dùng cùng ngày trong cửa sổ cho trung bình và độ lệch, nêu bội số và số kỳ đầu, so chiến lược với chuẩn sau phí.",
      ),
      p(
        "Mean 100 and deviation 4 give bands 92 and 108 at multiplier 2. Wider bands can reflect greater variability, not necessarily higher growth.",
        "Trung bình 100 và độ lệch 4 cho dải 92, 108 với bội 2. Dải rộng có thể do biến động tăng, không nhất thiết tăng trưởng.",
      ),
      p(
        "The bands are not a formal confidence interval under arbitrary serial dependence and changing variance.",
        "Dải không phải khoảng tin cậy chính thức khi có phụ thuộc chuỗi và phương sai thay đổi tùy ý.",
      ),
      p(
        "A signal rule was selected after testing dozens of window sizes on the evaluation years.",
        "Quy tắc tín hiệu chọn sau khi thử hàng chục cửa sổ trên các năm đánh giá.",
      ),
      p(
        "Freeze a small candidate set, account for selection, and evaluate on later periods with realistic costs.",
        "Chốt tập ít ứng viên, tính đến việc chọn và đánh giá kỳ sau với chi phí thực tế.",
      ),
      p(
        "Report the best historical curve with no benchmark and no holdout.",
        "Báo đường lịch sử đẹp nhất không chuẩn và không mẫu giữ lại.",
      ),
    ),
  ],
  [
    p(
      "Two simulated analysts disagree about a signal based on the same price file but different dates and running windows.",
      "Hai nhà phân tích mô phỏng bất đồng tín hiệu từ cùng tệp giá nhưng khác ngày và cửa sổ.",
    ),
    p(
      "Specify an exact trailing indicator, initialize it, check a flat period and test a decision on a common holdout.",
      "Nêu chỉ báo trượt chính xác, khởi tạo, kiểm kỳ phẳng và thử quyết định trên mẫu giữ lại chung.",
    ),
    p(
      "Record timestamps, parameters and costs, and verify hand-computed values before trusting a backtest.",
      "Ghi mốc, tham số, chi phí và kiểm số tính tay trước khi tin kiểm thử.",
    ),
  ],
  {
    title: p(
      "Exponential moving average update",
      "Cập nhật trung bình trượt hàm mũ",
    ),
    concept: p(
      "The new exponential moving average combines today's price and the previous average in a weighted sum.",
      "Trung bình trượt mũ mới kết hợp giá hôm nay và trung bình trước trong tổng trọng số.",
    ),
    en: [
      "Prior average",
      "New price",
      "New-price weight (%)",
      "Updated average",
    ],
    vi: [
      "Trung bình trước",
      "Giá mới",
      "Trọng số giá mới (%)",
      "Trung bình cập nhật",
    ],
    rule: p(
      "Set α to the weight divided by 100. Compute (1−α) × prior average + α × new price.",
      "Đặt α bằng trọng số chia 100. Tính (1−α) × trung bình trước + α × giá mới.",
    ),
    cases: [
      [100, 110, 20],
      [100, 110, 60],
      [80, 77, 35],
    ],
    meaning: p(
      "A larger weight reacts faster to the latest observation, with less smoothing.",
      "Trọng số lớn phản ứng nhanh hơn với quan sát mới, làm trơn ít hơn.",
    ),
    r: "alpha <- c / 100\nanswer <- (1 - alpha) * a + alpha * b",
    calculate: (a, b, c) => (1 - c / 100) * a + (c / 100) * b,
    samples: (i) => [80 + 2 * i, 90 + 3 * i, 15 + (i % 13)],
  },
);

const learning = block(
  "r-ml",
  [
    sk(
      "targets",
      p(
        "Prediction target and training data",
        "Mục tiêu dự báo và dữ liệu học",
      ),
      p(
        "Supervised learning estimates a mapping from inputs to an observed target to support prediction on new cases.",
        "Học giám sát ước lượng ánh xạ từ đầu vào sang nhãn quan sát để dự báo trường hợp mới.",
      ),
      p(
        "Document the target, information window and forecast horizon. Separate model fitting, selection and final testing in time.",
        "Ghi nhãn, cửa sổ thông tin và kỳ dự báo. Tách ước lượng, chọn mô hình và kiểm cuối theo thời gian.",
      ),
      p(
        "Forecasting monthly sales at the start of a month cannot use realized monthly sales or end-of-month payment summaries as inputs.",
        "Dự báo doanh số tháng ở đầu tháng không thể dùng doanh số thực hiện hoặc tổng trả tiền cuối tháng.",
      ),
      p(
        "Predictive coefficients do not establish policy effects without a causal design.",
        "Hệ số dự báo không xác lập hiệu ứng chính sách nếu thiếu thiết kế nhân quả.",
      ),
      p(
        "A holdout prediction uses a revised future field and shows almost perfect fit.",
        "Dự báo mẫu giữ lại dùng trường tương lai đã chỉnh và khớp gần hoàn hảo.",
      ),
      p(
        "Exclude post-cutoff inputs, rerun a historical replay and compare a baseline.",
        "Loại đầu vào sau mốc, chạy mô phỏng lại theo lịch sử và so chuẩn.",
      ),
      p(
        "Retain the future field because the test score is high.",
        "Giữ trường tương lai vì điểm kiểm tra cao.",
      ),
    ),
    sk(
      "simple-fit",
      p("Univariate fitting and residual loss", "Khớp đơn biến và lỗi phần dư"),
      p(
        "A linear prediction with one input has an intercept and slope. Least squares estimates them by minimizing squared residuals.",
        "Dự báo tuyến tính một biến có hệ số chặn và dốc. Bình phương tối thiểu ước lượng bằng giảm tổng bình phương phần dư.",
      ),
      p(
        "Fit lm(y ~ x, data=train), predict on later rows and quantify test error in original target units.",
        "Khớp lm(y ~ x, data=train), dự báo trên dòng sau và đo lỗi kiểm tra theo đơn vị nhãn.",
      ),
      p(
        "If fitted expense is 20 + 2x, x=5 predicts 30. Actual 34 produces residual +4 under observed minus predicted.",
        "Nếu chi phí khớp là 20 + 2x, x=5 dự báo 30. Quan sát 34 cho phần dư +4 theo quan sát trừ dự báo.",
      ),
      p(
        "Extrapolating far beyond training inputs may be unrealistic even for a strong test fit within range.",
        "Ngoại suy xa nơi đầu vào học có thể không thực tế dù khớp kiểm tra trong khoảng tốt.",
      ),
      p(
        "A new product has volumes twice the training range.",
        "Sản phẩm mới có khối lượng cao gấp hai phạm vi huấn luyện.",
      ),
      p(
        "Flag extrapolation and evaluate a constrained or domain-informed alternative before relying on predictions.",
        "Đánh dấu ngoại suy và đánh giá phương án có ràng buộc hoặc kiến thức miền trước khi dùng.",
      ),
      p(
        "Use a high R-squared as proof extrapolation will be accurate.",
        "Coi R bình phương cao là chứng minh ngoại suy chính xác.",
      ),
    ),
    sk(
      "predictors",
      p(
        "Multiple predictors and baseline comparison",
        "Nhiều biến giải thích và so chuẩn",
      ),
      p(
        "A multiple-predictor model combines additional inputs to predict better than a simple forecast, but additional variables also increase estimation and availability costs.",
        "Mô hình nhiều biến kết hợp đầu vào thêm để cải thiện so chuẩn, nhưng làm tăng chi phí ước lượng và thu thập.",
      ),
      p(
        "Choose an evaluation split and compare lm with one and several predictors via the same outcomes. Check missing data and whether prediction rows use the same factor levels.",
        "Chọn phần đánh giá và so lm một và nhiều biến cùng kết quả. Kiểm thiếu và mức factor ở dòng dự báo.",
      ),
      p(
        "Training mean-squared error falls after adding market and customer indicators. Test RMSE may rise if the features are noisy.",
        "Lỗi bình phương huấn luyện giảm khi thêm chỉ báo thị trường, khách. RMSE kiểm tra có thể tăng nếu biến nhiễu.",
      ),
      p(
        "New factor levels can make model predictions fail. Specify an approved unknown category or update procedure before deployment.",
        "Mức factor mới có thể khiến không dự báo được. Nêu nhóm không rõ được duyệt hoặc quy trình cập nhật trước triển khai.",
      ),
      p(
        "An extended model is evaluated only on rows with complete inputs, unlike the simpler baseline.",
        "Mô hình mở rộng chỉ đánh giá trên dòng đủ đầu vào, khác chuẩn đơn giản.",
      ),
      p(
        "Compare matched evaluation rows and separately report coverage and missing-data behavior.",
        "So dòng đánh giá khớp và báo riêng độ phủ, hành vi thiếu.",
      ),
      p(
        "Attribute any score difference to the extra predictors without considering dataset coverage.",
        "Quy mọi chênh điểm cho biến thêm mà không xét độ phủ.",
      ),
    ),
    sk(
      "validation",
      p("Time-based validation and drift", "Kiểm định theo thời gian và trôi"),
      p(
        "Drift is a change over time in inputs, outcomes or relationships relevant to a model. An evaluation describes performance over a defined period.",
        "Trôi là thay đổi theo thời gian của đầu vào, nhãn hoặc quan hệ liên quan mô hình. Đánh giá mô tả hiệu quả trong kỳ xác định.",
      ),
      p(
        "Replay chronological training origins, compare a naive baseline and display residual errors by period and cohort. Use consistent evaluation units.",
        "Lặp mốc học theo thứ tự, so chuẩn ngây thơ và hiển thị lỗi theo kỳ, lứa. Dùng đơn vị đánh giá nhất quán.",
      ),
      p(
        "A model originating before a policy change can have persistent undervaluation after it. Group the errors by policy period and investigate input coverage.",
        "Mô hình trước đổi chính sách có thể dự báo thấp dai dẳng sau đó. Gom lỗi theo kỳ và kiểm độ phủ đầu vào.",
      ),
      p(
        "Recalibration on a test set invalidates that set as an independent check; reserve another later period.",
        "Hiệu chỉnh trên mẫu kiểm tra làm mất tính độc lập; dành một kỳ sau khác.",
      ),
      p(
        "The model is revised repeatedly using the only holdout's residuals.",
        "Mô hình sửa nhiều lần theo phần dư của mẫu giữ lại duy nhất.",
      ),
      p(
        "Treat that holdout as validation and reserve a new untouched chronological test.",
        "Coi mẫu giữ lại đó là kiểm định, dành mẫu thời gian mới chưa xem để kiểm tra.",
      ),
      p(
        "Report the improved test score as unbiased despite repeated revisions.",
        "Báo điểm kiểm tra tăng là không chệch dù đã sửa lặp.",
      ),
    ),
  ],
  [
    p(
      "An R forecast for monthly revenue adds two inputs and beats a simple in-sample model but is unstable after a reporting change.",
      "Dự báo doanh thu tháng bằng R thêm hai đầu vào và thắng nội mẫu, nhưng bất ổn sau đổi báo cáo.",
    ),
    p(
      "Write a replication plan: target, time cutoffs, single and multiple predictor benchmarks, error metric and failure response.",
      "Lập kế hoạch tái lập: nhãn, mốc, chuẩn một và nhiều biến, chỉ số lỗi và phương án khi lỗi.",
    ),
    p(
      "Use only known inputs, verify baseline and split alignment, and compare errors by time and missing-field coverage.",
      "Chỉ dùng đầu vào đã biết, kiểm chuẩn và phần chia, so lỗi theo thời gian và độ phủ trường thiếu.",
    ),
  ],
  {
    title: p(
      "Root mean squared prediction error",
      "Căn sai số dự báo bình phương trung bình",
    ),
    concept: p(
      "Root mean squared error (RMSE) gives a summary in target units and emphasizes larger residuals.",
      "RMSE tóm tắt sai số theo đơn vị nhãn và nhấn phần dư lớn.",
    ),
    en: [
      "Forecast error 1 (million VND)",
      "Forecast error 2 (million VND)",
      "Forecast error 3 (million VND)",
      "RMSE (million VND)",
    ],
    vi: [
      "Lỗi dự báo 1 (triệu đồng)",
      "Lỗi dự báo 2 (triệu đồng)",
      "Lỗi dự báo 3 (triệu đồng)",
      "RMSE (triệu đồng)",
    ],
    rule: p(
      "Square errors, average them, then take the square root.",
      "Bình phương lỗi, lấy trung bình rồi căn bậc hai.",
    ),
    cases: [
      [2, -3, 4],
      [2, -6, 4],
      [5, -4, 3],
    ],
    meaning: p(
      "Signs do not cancel when errors are squared. Compare this metric on identical evaluation cases.",
      "Dấu không triệt tiêu khi bình phương. So chỉ số trên cùng hồ sơ đánh giá.",
    ),
    r: "answer <- sqrt(mean(c(a, b, c)^2))",
    calculate: (a, b, c) => Math.sqrt((a * a + b * b + c * c) / 3),
    samples: (i) => [2 + i, -(4 + (i % 8)), 3 + (i % 11)],
  },
  {
    reading: [
      "R stats: predict.lm",
      "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/predict.lm.html",
      p(
        "Compare predicted mean and prediction interval.",
        "So dự báo trung bình với khoảng dự báo.",
      ),
    ],
    video: {
      id: "7ArmBVF2dCs",
      minutes: 14,
      credit: "StatQuest with Josh Starmer",
      title: p(
        "How linear regression fits the data",
        "Hồi quy tuyến tính khớp dữ liệu thế nào",
      ),
      focus: p(
        "Find which errors are squared and why the fitted line is different from simply joining observed points.",
        "Xác định lỗi nào được bình phương và vì sao đường khớp khác nối điểm quan sát.",
      ),
      summary: p(
        "Least squares minimizes squared residuals. Predictive usefulness still needs a held-out evaluation against a baseline.",
        "Bình phương tối thiểu giảm phần dư bình phương. Tính hữu dụng dự báo vẫn cần đánh giá trên mẫu giữ lại so với chuẩn.",
      ),
    },
  },
);

export const financeRModules = [
  basics,
  structures,
  charts,
  series,
  risk,
  pricing,
  advanced,
  portfolios,
  derivatives,
  indicators,
  learning,
] as const;
